import { redirect } from "next/navigation";

export const metadata = {
  title: "Contacto | Mercatrip",
  description: "Contacta a Mercatrip para coordinar ventas, grupos y experiencias turisticas."
};

export default function AgencyPartnershipPage() {
  redirect("/contact");
}
