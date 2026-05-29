import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProDiscoveryPlannerPage from "@/components/public/ProDiscoveryPlannerPage";
import {
  buildProDiscoveryPlannerMetadata,
  isProDiscoveryPlannerSlug,
  titleFromPlannerSlug
} from "@/lib/prodiscoveryPlannerLanding";
import { es } from "@/lib/translations";

type Params = {
  plannerSlug: string;
};

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { plannerSlug } = await params;
  return buildProDiscoveryPlannerMetadata(es, plannerSlug);
}

export default async function ProDiscoveryGroupPlannerLanding({ params }: { params: Promise<Params> }) {
  const { plannerSlug } = await params;
  if (!isProDiscoveryPlannerSlug(plannerSlug)) notFound();

  return <ProDiscoveryPlannerPage locale={es} initialCity={titleFromPlannerSlug(plannerSlug)} landingSlug={plannerSlug} />;
}
