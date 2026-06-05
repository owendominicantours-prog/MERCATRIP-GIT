import type { Metadata } from "next";
import PremiumTransferLandingPage from "@/components/public/PremiumTransferLandingPage";
import {
  buildPremiumTransferKeywords,
  buildPremiumTransferLanguageAlternates,
  buildPremiumTransferSeoDescription,
  buildPremiumTransferSeoTitle
} from "@/lib/premiumTransferSeo";
import { getPremiumTransferContentOverrides } from "@/lib/siteContent";
import { FUNJET_URL } from "@/lib/seo";
import { ensureLeadingCapital } from "@/lib/text-format";

export async function generateMetadata(): Promise<Metadata> {
  const content = await getPremiumTransferContentOverrides("es");
  const path = "/punta-cana/premium-transfer-services";
  const canonical = `${FUNJET_URL}${path}`;
  const image = content.heroBackgroundImage || "/transfer/suv.png";
  const seoTitle = ensureLeadingCapital(
    buildPremiumTransferSeoTitle("es", content.seoTitle ?? "Punta Cana Premium Transfer Services | Mercatrip")
  );
  const seoDescription = buildPremiumTransferSeoDescription("es", content.seoDescription);
  return {
    title: seoTitle,
    description: seoDescription,
    robots: {
      index: true,
      follow: true
    },
    keywords: buildPremiumTransferKeywords("es", "traslado premium Punta Cana"),
    alternates: {
      canonical,
      languages: buildPremiumTransferLanguageAlternates(path)
    },
    openGraph: {
      title: seoTitle,
      description: seoDescription,
      url: canonical,
      siteName: "Mercatrip",
      type: "website",
      locale: "es_DO",
      images: [image]
    },
    twitter: {
      card: "summary_large_image",
      title: seoTitle,
      description: seoDescription,
      images: [image]
    }
  };
}

export default async function Page() {
  return <PremiumTransferLandingPage locale="es" />;
}
