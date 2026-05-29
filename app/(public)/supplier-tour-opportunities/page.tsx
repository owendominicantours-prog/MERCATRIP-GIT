import { redirect } from "next/navigation";

export const metadata = {
  title: "Tours | Funjet",
  description: "Explora tours, traslados y experiencias operadas por Funjet."
};

export default function SupplierTourOpportunitiesPage() {
  redirect("/tours");
}
