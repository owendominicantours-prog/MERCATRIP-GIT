import type { Metadata } from "next";
import { fr } from "@/lib/translations";
import PublicDestinationsPage from "@/components/public/PublicDestinationsPage";

const canonicalUrl = "https://funjet.tours/fr/destinos";

export const metadata: Metadata = {
  title: "Destinations verifiees | Tours et transferts avec Mercatrip",
  description:
    "Decouvrez des destinations avec tours, excursions et transferts prives. Comparez zones, activites et prix clairs avec support 24/7 Mercatrip.",
  keywords: ["destinations", "tours", "excursions", "transferts", "activites", "Mercatrip"],
  alternates: {
    canonical: canonicalUrl,
    languages: {
      es: "/destinos",
      en: "/en/destinos",
      fr: "/fr/destinos"
    }
  }
};

export default function FrenchDestinationsPage() {
  return <PublicDestinationsPage locale={fr} />;
}
