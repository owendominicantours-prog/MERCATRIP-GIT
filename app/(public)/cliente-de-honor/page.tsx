import type { Metadata } from "next";
import HonorClientsPage from "@/components/public/HonorClientsPage";
import { getActiveHonorClients } from "@/lib/honorClients";

const canonical = "https://funjet.tours/cliente-de-honor";

export const metadata: Metadata = {
  title: "Cliente de Honor | Mercatrip VIP",
  description:
    "Reconociendo a los clientes que creyeron en nosotros desde el principio. Muro exclusivo VIP de Mercatrip.",
  alternates: {
    canonical
  },
  openGraph: {
    title: "Cliente de Honor | Mercatrip VIP",
    description:
      "Reconociendo a los clientes que creyeron en nosotros desde el principio. Seccion oficial de clientes elite.",
    url: canonical,
    siteName: "Mercatrip",
    type: "website"
  }
};

export default async function HonorClientsPublicPage() {
  const clients = await getActiveHonorClients();
  return <HonorClientsPage clients={clients} locale="es" />;
}
