import { redirect } from "next/navigation";

export const metadata = {
  title: "Tours | Mercatrip",
  description: "Explora tours, traslados y experiencias operadas por Mercatrip."
};

export default function SupplierTourOpportunitiesPage() {
  redirect("/tours");
}
