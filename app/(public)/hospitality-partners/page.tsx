import { redirect } from "next/navigation";

export const metadata = {
  title: "Contacto | Mercatrip",
  description: "Contacta a Mercatrip para coordinar alojamientos, traslados y experiencias turisticas."
};

export default function HospitalityPartnersPage() {
  redirect("/contact");
}
