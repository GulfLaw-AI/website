import { Metadata } from "next";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { AIProductsHero } from "@/components/ai-products/ai-products-hero";
import { AISpecialization } from "@/components/ai-products/ai-specialization";
import { LLMCards } from "@/components/ai-products/llm-cards";
import { LLMComparison } from "@/components/ai-products/llm-comparison";
import { AIProductsCTA } from "@/components/ai-products/ai-products-cta";

export const metadata: Metadata = {
  title: "AI Products | Specialized Legal LLMs | GulfLaw.AI",
  description:
    "Three legal minds. One platform. Choose the AI trained for your practice—Private Sector, Government, or Judicial LLMs.",
};

export default function AIProductsPage() {
  return (
    <>
      <Navigation />
      <main>
        <AIProductsHero />
        <AISpecialization />
        <LLMCards />
        <LLMComparison />
        <AIProductsCTA />
      </main>
      <Footer />
    </>
  );
}
