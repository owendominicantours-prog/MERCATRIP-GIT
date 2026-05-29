import { redirect } from "next/navigation";

export const metadata = {
  title: "Contacto | Funjet",
  description: "Contacta a Funjet para coordinar ventas, grupos y experiencias turisticas."
};

export default function AgencyPartnershipPage() {
  redirect("/contact");
}
