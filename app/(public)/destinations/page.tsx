import type { Metadata } from "next";
import { es } from "@/lib/translations";
import PublicDestinationsPage from "@/components/public/PublicDestinationsPage";

const canonicalUrl = "https://funjet.tours/destinos";

export const metadata: Metadata = {
  title: "Destinos verificados | Tours y traslados en Funjet",
  description:
    "Explora destinos con tours, excursiones y traslados privados. Compara zonas, actividades y precios claros con soporte 24/7 en Funjet.",
  keywords: ["destinos", "tours", "excursiones", "traslados", "actividades", "Funjet"],
  alternates: {
    canonical: canonicalUrl,
    languages: {
      es: "/destinos",
      en: "/en/destinos",
      fr: "/fr/destinos"
    }
  }
};

export default function SpanishDestinationsPage() {
  return <PublicDestinationsPage locale={es} />;
}
