import type { Metadata } from "next";
import RentCarIndexPage from "@/components/rentals/RentCarIndexPage";
import { getRentCarCopy } from "@/data/rentCarFleet";
import { getRentCarFleetSettings } from "@/lib/rentCarSettings";

export const revalidate = 86400;

const copy = getRentCarCopy("en");

export const metadata: Metadata = {
  title: `${String(copy.rootTitle)} | Mercatrip`,
  description: String(copy.rootDescription),
  alternates: { canonical: "https://funjet.tours/en/rent-a-car" }
};

export default async function Page() {
  const settings = await getRentCarFleetSettings();
  return <RentCarIndexPage locale="en" settings={settings} />;
}
