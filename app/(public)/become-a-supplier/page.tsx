import { redirect } from "next/navigation";

export const metadata = {
  title: "Contacto | Funjet",
  description: "Contacta a Funjet para coordinar tours, traslados, rent a car y experiencias privadas."
};

export default function BecomeSupplierPage() {
  redirect("/contact");
}
