import { redirect } from "next/navigation";

export const metadata = {
  title: "Contacto | Mercatrip",
  description: "Contacta a Mercatrip para coordinar tours, traslados, rent a car y experiencias privadas."
};

export default function BecomeSupplierPage() {
  redirect("/contact");
}
