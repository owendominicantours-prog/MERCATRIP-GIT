import type { Metadata } from "next";
import HonorClientsPage from "@/components/public/HonorClientsPage";
import { getActiveHonorClients } from "@/lib/honorClients";

const canonical = "https://funjet.tours/en/cliente-de-honor";

export const metadata: Metadata = {
  title: "Honor Client | Funjet VIP",
  description:
    "Recognizing clients who trusted us from the beginning. Exclusive VIP recognition wall by Funjet.",
  alternates: {
    canonical
  },
  openGraph: {
    title: "Honor Client | Funjet VIP",
    description: "Exclusive recognition wall for Funjet elite clients.",
    url: canonical,
    siteName: "Funjet",
    type: "website"
  }
};

export default async function HonorClientsPublicPageEn() {
  const clients = await getActiveHonorClients();
  return <HonorClientsPage clients={clients} locale="en" />;
}
