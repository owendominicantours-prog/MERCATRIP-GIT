import { prisma } from "@/lib/prisma";
import type { Prisma } from "@prisma/client";
import { TourCard } from "@/components/public/TourCard";
import { HIDDEN_TRANSFER_SLUG } from "@/lib/hiddenTours";
import { Locale, translate } from "@/lib/translations";
import { getTourReviewSummaryForTours, type TourReviewSummary } from "@/lib/tourReviews";
import { getActiveOfferPriceMapForTours } from "@/lib/offerPricing";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import {
  getStaticTours,
  getStaticTourShortDescription,
  getStaticTourTitle,
  type StaticTour
} from "@/data/staticCatalog";
import { USE_PUBLIC_STATIC_CATALOG } from "@/lib/staticMode";

let tourTranslationTableExists: boolean | null = null;

const checkTourTranslationTable = async () => {
  if (tourTranslationTableExists !== null) return tourTranslationTableExists;
  try {
    const result = await prisma.$queryRaw<
      { exists: boolean }[]
    >`SELECT EXISTS (
      SELECT 1 FROM information_schema.tables
      WHERE table_schema = 'public' AND table_name = 'TourTranslation'
    ) AS "exists"`;
    tourTranslationTableExists = result[0]?.exists ?? false;
  } catch (error) {
    console.warn("[FeaturedToursSection] Falling back without translation table", error);
    tourTranslationTableExists = false;
  }
  return tourTranslationTableExists;
};

const fetchFeaturedTours = async (
  locale: Locale,
  filters?: { countries?: string[]; destinations?: string[] }
): Promise<FeaturedTourRow[]> => {
  const staticTours = mapStaticFeaturedTours(locale, filters);
  if (USE_PUBLIC_STATIC_CATALOG) {
    return staticTours;
  }

  const hasTranslations = await checkTourTranslationTable();
  const select: Prisma.TourSelect = {
    id: true,
    title: true,
    slug: true,
    price: true,
    shortDescription: true,
    heroImage: true,
    gallery: true,
    location: true,
    duration: true,
    capacity: true
  };

  if (hasTranslations) {
    select.translations = {
      where: { locale },
      select: {
        locale: true,
        title: true,
        shortDescription: true,
        description: true
      }
    };
  }

  const where: Prisma.TourWhereInput = {
    status: "published",
    slug: { not: HIDDEN_TRANSFER_SLUG }
  };

  if (filters?.countries?.length || filters?.destinations?.length) {
    where.departureDestination = {
      is: {
        ...(filters.countries?.length ? { country: { slug: { in: filters.countries } } } : {}),
        ...(filters.destinations?.length ? { slug: { in: filters.destinations } } : {})
      }
    };
  }

  const tours = await prisma.tour
    .findMany({
      where,
      orderBy: [
        { featured: "desc" },
        { createdAt: "desc" }
      ],
      take: 20,
      select
    })
    .catch((error) => {
      console.warn("[FeaturedToursSection] Falling back without tours", error);
      return [];
    });
  return tours.length ? (tours as FeaturedTourRow[]) : staticTours;
};

type FeaturedTourRow = {
  id: string;
  title: string;
  slug: string;
  price: number;
  shortDescription: string | null;
  heroImage: string | null;
  gallery: string | null;
  location: string | null;
  duration: string | null;
  capacity: number | null;
  translations?: {
    locale?: string;
    title: string | null;
    shortDescription: string | null;
    description?: string | null;
  }[];
};

const mapStaticFeaturedTours = (
  locale: Locale,
  filters?: { countries?: string[]; destinations?: string[] }
): FeaturedTourRow[] =>
  getStaticTours({
    country: filters?.countries?.[0],
    destination: filters?.destinations?.[0]
  })
    .sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)))
    .map((tour: StaticTour) => ({
      id: tour.id,
      title: getStaticTourTitle(tour, locale),
      slug: tour.slug,
      price: tour.price,
      shortDescription: getStaticTourShortDescription(tour, locale),
      heroImage: tour.heroImage,
      gallery: JSON.stringify(tour.gallery),
      location: tour.location,
      duration: tour.duration,
      capacity: tour.capacity ?? null,
      translations: []
    }));

const formatDurationValue = (value?: string | null) => {
  if (!value) return "4 horas";
  try {
    const parsed = JSON.parse(value);
    if (parsed?.value && parsed?.unit) {
      if (typeof parsed.value === "string" && /[a-zA-Z]/.test(parsed.value)) {
        return parsed.value;
      }
      return `${parsed.value} ${parsed.unit}`;
    }
  } catch {
    // ignore
  }
  return value;
};

const parseGalleryImages = (gallery?: string | null) => {
  if (!gallery) return [];
  try {
    const parsed = JSON.parse(gallery);
    return Array.isArray(parsed) ? parsed.filter((item): item is string => typeof item === "string" && item.trim().length > 0) : [];
  } catch {
    return [];
  }
};

const selectRotatingTours = (tours: FeaturedTourRow[]) => {
  if (!tours.length) return [];
  const copy = [...tours];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, Math.min(8, copy.length));
};

type Props = {
  locale: Locale;
};

export default async function FeaturedToursSection({ locale }: Props) {
  const session = USE_PUBLIC_STATIC_CATALOG
    ? null
    : await getServerSession(authOptions).catch((error) => {
        console.warn("[FeaturedToursSection] Falling back without session", error);
        return null;
      });
  const userId = (session?.user as { id?: string } | null)?.id ?? null;
  const preference = !USE_PUBLIC_STATIC_CATALOG && userId
    ? await prisma.customerPreference
        .findUnique({
          where: { userId },
          select: { preferredCountries: true, preferredDestinations: true, completedAt: true, discountEligible: true, discountRedeemedAt: true }
        })
        .catch((error) => {
          console.warn("[FeaturedToursSection] Falling back without customer preference", error);
          return null;
        })
    : null;
  const preferredCountries = (preference?.preferredCountries as string[] | undefined) ?? [];
  const preferredDestinations = (preference?.preferredDestinations as string[] | undefined) ?? [];
  const discountPercent =
    preference?.completedAt && preference?.discountEligible && !preference?.discountRedeemedAt ? 10 : 0;

  const tours = await fetchFeaturedTours(locale, {
    countries: preferredCountries,
    destinations: preferredDestinations
  });
  const displayedTours = selectRotatingTours(tours);

  if (!tours.length) {
    return (
      <div className="rounded-[28px] border border-slate-200 bg-white p-8 text-center text-sm text-slate-500 shadow-[0_35px_80px_rgba(15,23,42,0.12)]">
        <p className="text-lg font-semibold text-slate-900">{translate(locale, "featured.tours.empty.title")}</p>
        <p>{translate(locale, "featured.tours.empty.body")}</p>
      </div>
    );
  }

  const reviewSummary = USE_PUBLIC_STATIC_CATALOG
    ? ({} as Record<string, TourReviewSummary>)
    : await getTourReviewSummaryForTours(tours.map((tour) => tour.id)).catch((error) => {
        console.warn("[FeaturedToursSection] Falling back without review summary", error);
        return {} as Record<string, TourReviewSummary>;
      });
  const offerPriceMap = USE_PUBLIC_STATIC_CATALOG
    ? new Map()
    : await getActiveOfferPriceMapForTours(tours.map((tour) => ({ id: tour.id, price: tour.price }))).catch((error) => {
        console.warn("[FeaturedToursSection] Falling back without active offers", error);
        return new Map();
      });

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {displayedTours.map((tour) => (
        (() => {
          const offer = offerPriceMap.get(tour.id);
          const offerLabel = offer
            ? offer.discountType === "PERCENT"
              ? `-${Math.round(offer.discountValue)}% oferta`
              : `-${Math.round(offer.discountValue)} USD oferta`
            : undefined;
          return (
        <TourCard
          locale={locale}
          key={tour.id}
          slug={tour.slug}
          title={
            tour.translations?.[0]?.title ??
            tour.title
          }
          location={tour.location ?? "Destino Premium"}
          zone={tour.location ? tour.location.split(",")[0] : "Punta Cana"}
          price={tour.price}
          image={tour.heroImage ?? "/fototours/fototour.jpeg"}
          images={[
            tour.heroImage ?? "/fototours/fototour.jpeg",
            ...parseGalleryImages(tour.gallery).filter((item) => item !== tour.heroImage)
          ]}
          description={
            tour.translations?.[0]?.shortDescription ??
            tour.translations?.[0]?.description ??
            tour.shortDescription ??
            undefined
          }
          tags={[translate(locale, "tour.card.tag.topExperience")]}
          rating={reviewSummary[tour.id]?.average ?? 0}
          reviewCount={reviewSummary[tour.id]?.count ?? 0}
          discountPercent={discountPercent}
          discountedPrice={offer?.finalPrice}
          discountLabel={offerLabel}
          maxPax={tour.capacity ?? 15}
          duration={formatDurationValue(tour.duration)}
          pickupIncluded={true}
          compact
        />
          );
        })()
      ))}
    </div>
  );
}
