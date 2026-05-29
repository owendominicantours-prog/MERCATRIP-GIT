import type { Metadata } from "next";
import HonorClientsPage from "@/components/public/HonorClientsPage";
import { getActiveHonorClients } from "@/lib/honorClients";

const canonical = "https://funjet.tours/fr/cliente-de-honor";

export const metadata: Metadata = {
  title: "Client d'Honneur | Funjet VIP",
  description:
    "Nous reconnaissons les clients qui ont cru en nous des le debut. Mur VIP exclusif Funjet.",
  alternates: {
    canonical
  },
  openGraph: {
    title: "Client d'Honneur | Funjet VIP",
    description: "Mur exclusif de reconnaissance pour les clients elite de Funjet.",
    url: canonical,
    siteName: "Funjet",
    type: "website"
  }
};

export default async function HonorClientsPublicPageFr() {
  const clients = await getActiveHonorClients();
  return <HonorClientsPage clients={clients} locale="fr" />;
}
