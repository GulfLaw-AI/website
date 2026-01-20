import { Metadata } from "next";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { NexusHero } from "@/components/nexus/nexus-hero";
import { NexusDifference } from "@/components/nexus/nexus-difference";
import { NexusCapabilities } from "@/components/nexus/nexus-capabilities";
import { NexusAgents } from "@/components/nexus/nexus-agents";
import { NexusMigration } from "@/components/nexus/nexus-migration";
import { NexusCTA } from "@/components/nexus/nexus-cta";

export const metadata: Metadata = {
  title: "Nexus Cloud | AI-Native Practice Management | GulfLaw.AI",
  description:
    "The practice management system that thinks. Combine traditional practice management with AI agents embedded in every workflow.",
};

export default function NexusCloudPage() {
  return (
    <>
      <Navigation />
      <main>
        <NexusHero />
        <NexusDifference />
        <NexusCapabilities />
        <NexusAgents />
        <NexusMigration />
        <NexusCTA />
      </main>
      <Footer />
    </>
  );
}
