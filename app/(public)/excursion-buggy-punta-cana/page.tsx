import BuggyLandingPage from "@/components/public/BuggyLandingPage";
import { buildBuggyLandingMetadata } from "@/lib/buggyLanding";
import { buggyLandingAlternates, buggyLandingContent } from "@/lib/buggyLandingContent";

export async function generateMetadata() {
  return buildBuggyLandingMetadata(buggyLandingContent.es, {
    canonical: buggyLandingContent.es.pageUrl,
    languages: buggyLandingAlternates.languages
  });
}

export default async function SpanishBuggyLandingPage() {
  return <BuggyLandingPage content={buggyLandingContent.es} />;
}
