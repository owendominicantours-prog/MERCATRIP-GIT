import type { Metadata } from "next";
import HonorClientsPage from "@/components/public/HonorClientsPage";
import { getActiveHonorClients } from "@/lib/honorClients";

const canonical = "https://funjet.tours/en/cliente-de-honor";

export const metadata: Metadata = {
  title: "Honor Client | Mercatrip VIP",
  description:
    "Recognizing clients who trusted us from the beginning. Exclusive VIP recognition wall by Mercatrip.",
  alternates: {
    canonical
  },
  openGraph: {
    title: "Honor Client | Mercatrip VIP",
    description: "Exclusive recognition wall for Mercatrip elite clients.",
    url: canonical,
    siteName: "Mercatrip",
    type: "website"
  }
};

export default async function HonorClientsPublicPageEn() {
  const clients = await getActiveHonorClients();
  return <HonorClientsPage clients={clients} locale="en" />;
}
