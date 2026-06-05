import type { Metadata } from "next";
import { en } from "@/lib/translations";
import PublicDestinationsPage from "@/components/public/PublicDestinationsPage";

const canonicalUrl = "https://funjet.tours/en/destinos";

export const metadata: Metadata = {
  title: "Verified destinations | Tours and transfers with Mercatrip",
  description:
    "Explore destinations with tours, excursions, and private transfers. Compare zones, activities, and clear prices with 24/7 support from Mercatrip.",
  keywords: ["destinations", "tours", "excursions", "transfers", "activities", "Mercatrip"],
  alternates: {
    canonical: canonicalUrl,
    languages: {
      es: "/destinos",
      en: "/en/destinos",
      fr: "/fr/destinos"
    }
  }
};

export default function EnglishDestinationsPage() {
  return <PublicDestinationsPage locale={en} />;
}
