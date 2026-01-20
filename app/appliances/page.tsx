import { Metadata } from "next";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { AppliancesHero } from "@/components/appliances/appliances-hero";
import { SovereigntyProblem } from "@/components/appliances/sovereignty-problem";
import { ApplianceTiers } from "@/components/appliances/appliance-tiers";
import { ApplianceComparison } from "@/components/appliances/appliance-comparison";
import { ApplianceInnovations } from "@/components/appliances/appliance-innovations";
import { AppliancesCta } from "@/components/appliances/appliances-cta";

export const metadata: Metadata = {
  title: "AI Appliances | Sovereign Infrastructure | GulfLaw.AI",
  description:
    "The hardware that guarantees sovereignty. GL-203, GL-302, and GL-401 appliances for on-premises legal AI deployment.",
};

export default function AppliancesPage() {
  return (
    <>
      <Navigation />
      <main>
        <AppliancesHero />
        <SovereigntyProblem />
        <ApplianceTiers />
        <ApplianceComparison />
        <ApplianceInnovations />
        <AppliancesCta />
      </main>
      <Footer />
    </>
  );
}
