import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { errorOnce } from "@/lib/logOnce";
import { HIDDEN_TRANSFER_SLUG } from "@/lib/hiddenTours";
import {
  STATIC_COUNTRIES,
  STATIC_DESTINATIONS,
  getStaticTours,
  getStaticTourTitle
} from "@/data/staticCatalog";
import { USE_PUBLIC_STATIC_CATALOG } from "@/lib/staticMode";

const safePrismaArray = async <T>(label: string, fn: () => Promise<T[]>): Promise<T[]> => {
  try {
    return await fn();
  } catch (error) {
    errorOnce(`destinations-array-${label}`, `Prisma error ${label}:`, error);
    return [];
  }
};

const safePrismaSingle = async <T>(label: string, fn: () => Promise<T | null>): Promise<T | null> => {
  try {
    return await fn();
  } catch (error) {
    errorOnce(`destinations-single-${label}`, `Prisma error ${label}:`, error);
    return null;
  }
};

const publishedTourWhereBase: Prisma.TourWhereInput = {
  status: "published",
  slug: { not: HIDDEN_TRANSFER_SLUG }
};

const staticCountryBySlug = (slug: string) => STATIC_COUNTRIES.find((country) => country.slug === slug) ?? null;
const staticDestinationBySlug = (slug: string) => STATIC_DESTINATIONS.find((destination) => destination.slug === slug) ?? null;
const staticDestinationBySlugs = (countrySlug: string, destinationSlug: string) =>
  STATIC_DESTINATIONS.find((destination) => destination.slug === destinationSlug && destination.countrySlug === countrySlug) ?? null;

const mapStaticTourForCard = (tour: ReturnType<typeof getStaticTours>[number]): TourForCard => ({
  id: tour.id,
  slug: tour.slug,
  title: getStaticTourTitle(tour, "es"),
  price: tour.price,
  duration: tour.duration,
  location: tour.location,
  heroImage: tour.heroImage,
  departureDestination: {
    name: tour.destinationName,
    slug: tour.destinationSlug
  }
});

export type CountryWithMeta = {
  id: string;
  name: string;
  slug: string;
  code?: string | null;
  shortDescription?: string | null;
  heroImage?: string | null;
  toursCount: number;
};

export type DestinationWithCountry = {
  id: string;
  name: string;
  slug: string;
  shortDescription?: string | null;
  heroImage?: string | null;
  country: {
    id: string;
    name: string;
    slug: string;
    code?: string | null;
  };
};

export type TourForCard = {
  id: string;
  slug: string;
  title: string;
  price: number;
  duration: string;
  location: string;
  heroImage?: string | null;
  departureDestination?: {
    name: string;
    slug: string;
  } | null;
};

type TourWithDestination = {
  id: string;
  slug: string;
  title: string;
  price: number;
  duration: string;
  location: string;
  heroImage?: string | null;
  departureDestination?: {
    name: string;
    slug: string;
    country: {
      slug: string;
    };
  } | null;
};

const buildDestinationCountMaps = async () => {
  try {
    const grouped = await prisma.tour.groupBy({
      by: ["departureDestinationId"],
      where: {
        ...publishedTourWhereBase,
        departureDestinationId: {
          not: null
        }
      },
      _count: {
        id: true
      }
    });

    const perDestination = new Map<string, number>();
    grouped.forEach((entry) => {
      if (!entry.departureDestinationId) return;
      perDestination.set(entry.departureDestinationId, entry._count.id);
    });

    const destinations = await prisma.destination.findMany({
      select: {
        id: true,
        countryId: true
      }
    });

    const perCountry = new Map<string, number>();
    destinations.forEach((destination) => {
      const count = perDestination.get(destination.id) ?? 0;
      perCountry.set(destination.countryId, (perCountry.get(destination.countryId) ?? 0) + count);
    });

    return { perCountry };
  } catch (error) {
    errorOnce("destinations-counts-fallback", "Prisma error building destination counts:", error);
    return { perCountry: new Map<string, number>() };
  }
};

export async function getCountriesWithTours(): Promise<CountryWithMeta[]> {
  if (USE_PUBLIC_STATIC_CATALOG) {
    return STATIC_COUNTRIES.map((country) => ({
      id: country.code ?? country.slug,
      name: country.name,
      slug: country.slug,
      code: country.code ?? null,
      shortDescription: null,
      heroImage: null,
      toursCount: getStaticTours({ country: country.slug }).length
    }));
  }

  const { perCountry } = await buildDestinationCountMaps();

  const countries = await safePrismaArray("fetching countries with tours", () =>
    prisma.country.findMany({
      where: {
        destinations: {
          some: {
            tours: {
              some: publishedTourWhereBase
            }
          }
        }
      },
      select: {
        id: true,
        name: true,
        slug: true,
        code: true,
        shortDescription: true,
        heroImage: true
      },
      orderBy: {
        name: "asc"
      }
    })
  );

  const mapped = countries.map((country) => ({
    ...country,
    toursCount: perCountry.get(country.id) ?? 0
  }));
  return mapped.length ? mapped : STATIC_COUNTRIES.map((country) => ({
    id: country.code ?? country.slug,
    name: country.name,
    slug: country.slug,
    code: country.code ?? null,
    shortDescription: null,
    heroImage: null,
    toursCount: getStaticTours({ country: country.slug }).length
  }));
}

export async function getCountryBySlug(slug: string) {
  const staticCountry = staticCountryBySlug(slug);
  if (USE_PUBLIC_STATIC_CATALOG) {
    return staticCountry
      ? {
          id: staticCountry.code ?? staticCountry.slug,
          name: staticCountry.name,
          slug: staticCountry.slug,
          code: staticCountry.code ?? null,
          shortDescription: null,
          heroImage: null
        }
      : null;
  }
  return (await safePrismaSingle("fetching country by slug", () =>
    prisma.country.findFirst({
      where: { slug },
      select: {
        id: true,
        name: true,
        slug: true,
        code: true,
        shortDescription: true,
        heroImage: true
      }
    })
  )) ?? (staticCountry
    ? {
        id: staticCountry.code ?? staticCountry.slug,
        name: staticCountry.name,
        slug: staticCountry.slug,
        code: staticCountry.code ?? null,
        shortDescription: null,
        heroImage: null
      }
    : null);
}

export async function getDestinationsByCountrySlug(slug: string) {
  const staticDestinations = STATIC_DESTINATIONS.filter((destination) => destination.countrySlug === slug).map((destination) => ({
    id: destination.id ?? `static-destination-${destination.slug}`,
    name: destination.name,
    slug: destination.slug,
    shortDescription: null,
    heroImage: null
  }));
  if (USE_PUBLIC_STATIC_CATALOG) return staticDestinations;
  const destinations = await safePrismaArray("fetching destinations by country", () =>
    prisma.destination.findMany({
      where: {
        country: {
          slug
        }
      },
      select: {
        id: true,
        name: true,
        slug: true,
        shortDescription: true,
        heroImage: true
      },
      orderBy: {
        name: "asc"
      }
    })
  );
  return destinations.length ? destinations : staticDestinations;
}

export async function getDestinationBySlugs(countrySlug: string, destinationSlug: string): Promise<DestinationWithCountry | null> {
  const staticDestination = staticDestinationBySlugs(countrySlug, destinationSlug);
  const staticCountry = staticDestination ? staticCountryBySlug(staticDestination.countrySlug) : null;
  const staticResult: DestinationWithCountry | null = staticDestination && staticCountry
    ? {
        id: staticDestination.id ?? `static-destination-${staticDestination.slug}`,
        name: staticDestination.name,
        slug: staticDestination.slug,
        shortDescription: null,
        heroImage: null,
        country: {
          id: staticCountry.code ?? staticCountry.slug,
          name: staticCountry.name,
          slug: staticCountry.slug,
          code: staticCountry.code ?? null
        }
      }
    : null;
  if (USE_PUBLIC_STATIC_CATALOG) return staticResult;
  return (await safePrismaSingle("fetching destination by slugs", () =>
    prisma.destination.findFirst({
      where: {
        slug: destinationSlug,
        country: {
          slug: countrySlug
        }
      },
      select: {
        id: true,
        name: true,
        slug: true,
        shortDescription: true,
        heroImage: true,
        country: {
          select: {
            id: true,
            name: true,
            slug: true,
            code: true
          }
        }
      }
    })
  )) ?? staticResult;
}

export async function getDestinationBySlug(slug: string): Promise<DestinationWithCountry | null> {
  const staticDestination = staticDestinationBySlug(slug);
  const staticCountry = staticDestination ? staticCountryBySlug(staticDestination.countrySlug) : null;
  const staticResult: DestinationWithCountry | null = staticDestination && staticCountry
    ? {
        id: staticDestination.id ?? `static-destination-${staticDestination.slug}`,
        name: staticDestination.name,
        slug: staticDestination.slug,
        shortDescription: null,
        heroImage: null,
        country: {
          id: staticCountry.code ?? staticCountry.slug,
          name: staticCountry.name,
          slug: staticCountry.slug,
          code: staticCountry.code ?? null
        }
      }
    : null;
  if (USE_PUBLIC_STATIC_CATALOG) return staticResult;
  return (await safePrismaSingle("fetching destination by slug", () =>
    prisma.destination.findFirst({
      where: { slug },
      select: {
        id: true,
        name: true,
        slug: true,
        shortDescription: true,
        heroImage: true,
        country: {
          select: {
            id: true,
            name: true,
            slug: true,
            code: true
          }
        }
      }
    })
  )) ?? staticResult;
}

export async function getAllDestinationSlugs() {
  const staticSlugs = STATIC_DESTINATIONS.map((destination) => ({ slug: destination.slug }));
  if (USE_PUBLIC_STATIC_CATALOG) return staticSlugs;
  const slugs = await safePrismaArray("fetching destination slugs", () =>
    prisma.destination.findMany({
      select: {
        slug: true
      }
    })
  );
  return slugs.length ? slugs : staticSlugs;
}

const selectTourForCard = Prisma.validator<Prisma.TourSelect>()({
  id: true,
  slug: true,
  title: true,
  price: true,
  duration: true,
  location: true,
  heroImage: true,
  departureDestination: {
    select: {
      name: true,
      slug: true,
      country: {
        select: {
          slug: true
        }
      }
    }
  }
});

const mapToTourForCard = (tour: TourWithDestination): TourForCard => ({
  id: tour.id,
  slug: tour.slug,
  title: tour.title,
  price: tour.price,
  duration: tour.duration,
  location: tour.location,
  heroImage: tour.heroImage,
  departureDestination:
    tour.departureDestination && tour.departureDestination.country.slug
      ? {
          name: tour.departureDestination.name,
          slug: tour.departureDestination.slug
        }
      : tour.departureDestination
});

export async function getToursByCountrySlug(countrySlug: string): Promise<TourForCard[]> {
  const staticTours = getStaticTours({ country: countrySlug }).map(mapStaticTourForCard);
  if (USE_PUBLIC_STATIC_CATALOG) return staticTours;
  const tours = await safePrismaArray("fetching tours by country", () =>
    prisma.tour.findMany({
      where: {
        ...publishedTourWhereBase,
        departureDestination: {
          country: {
            slug: countrySlug
          }
        }
      },
      select: selectTourForCard,
      orderBy: {
        title: "asc"
      }
    })
  );

  const mapped = tours.map(mapToTourForCard);
  return mapped.length ? mapped : staticTours;
}

export async function getToursByDestinationSlug(countrySlug: string, destinationSlug: string): Promise<TourForCard[]> {
  const staticTours = getStaticTours({ country: countrySlug, destination: destinationSlug }).map(mapStaticTourForCard);
  if (USE_PUBLIC_STATIC_CATALOG) return staticTours;
  const tours = await safePrismaArray("fetching tours by destination", () =>
    prisma.tour.findMany({
      where: {
        ...publishedTourWhereBase,
        departureDestination: {
          slug: destinationSlug,
          country: {
            slug: countrySlug
          }
        }
      },
      select: selectTourForCard,
      orderBy: {
        title: "asc"
      }
    })
  );

  const mapped = tours.map(mapToTourForCard);
  return mapped.length ? mapped : staticTours;
}

export async function getAllTours(): Promise<TourForCard[]> {
  const staticTours = getStaticTours().map(mapStaticTourForCard);
  if (USE_PUBLIC_STATIC_CATALOG) return staticTours;
  const tours = await safePrismaArray("fetching all tours", () =>
    prisma.tour.findMany({
      where: publishedTourWhereBase,
      select: selectTourForCard,
      orderBy: {
        title: "asc"
      }
    })
  );

  const mapped = tours.map(mapToTourForCard);
  return mapped.length ? mapped : staticTours;
}
