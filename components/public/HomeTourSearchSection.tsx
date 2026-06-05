import { prisma } from "@/lib/prisma";
import type { Prisma } from "@prisma/client";
import { HIDDEN_TRANSFER_SLUG } from "@/lib/hiddenTours";
import { Locale } from "@/lib/translations";
import HomeTourSearch from "@/components/public/HomeTourSearch";
import { getStaticTours, getStaticTourTitle } from "@/data/staticCatalog";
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
    console.warn("[HomeTourSearchSection] Falling back without translation table", error);
    tourTranslationTableExists = false;
  }
  return tourTranslationTableExists;
};

type TourSearchItemRow = {
  id: string;
  title: string;
  slug: string;
  heroImage: string | null;
  location: string | null;
  translations?: { title: string | null }[];
};

const fetchTourSearchItems = async (locale: Locale): Promise<TourSearchItemRow[]> => {
  const staticTours = getStaticTours().map((tour) => ({
    id: tour.id,
    title: getStaticTourTitle(tour, locale),
    slug: tour.slug,
    heroImage: tour.heroImage,
    location: tour.location,
    translations: []
  }));

  if (USE_PUBLIC_STATIC_CATALOG) {
    return staticTours;
  }

  const hasTranslations = await checkTourTranslationTable();
  const select: Prisma.TourSelect = {
    id: true,
    title: true,
    slug: true,
    heroImage: true,
    location: true
  };

  if (hasTranslations) {
    select.translations = {
      where: { locale },
      select: {
        title: true
      }
    };
  }

  const tours = await prisma.tour
    .findMany({
      where: {
        status: "published",
        slug: { not: HIDDEN_TRANSFER_SLUG }
      },
      orderBy: { createdAt: "desc" },
      take: 200,
      select
    })
    .catch((error) => {
      console.warn("[HomeTourSearchSection] Falling back without tours", error);
      return [];
    });
  return tours.length ? (tours as TourSearchItemRow[]) : staticTours;
};

type Props = {
  locale: Locale;
};

export default async function HomeTourSearchSection({ locale }: Props) {
  const tours = await fetchTourSearchItems(locale);
  const searchItems = tours.map((tour) => ({
    id: tour.id,
    slug: tour.slug,
    title: tour.translations?.[0]?.title ?? tour.title,
    image: tour.heroImage,
    location: tour.location
  }));

  return <HomeTourSearch locale={locale} tours={searchItems} />;
}
