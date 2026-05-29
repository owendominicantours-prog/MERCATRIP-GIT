import { redirect } from "next/navigation";

export const metadata = {
  title: "Contacto | Funjet",
  description: "Contacta a Funjet para coordinar alojamientos, traslados y experiencias turisticas."
};

export default function HospitalityPartnersPage() {
  redirect("/contact");
}
