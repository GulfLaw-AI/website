"use client";

import { Card, CardContent } from "@/components/ui/card";
import { X, Check } from "lucide-react";

const generalAIProblems = [
  "Cites non-existent cases (\"hallucinations\")",
  "Suggests US legal principles (wrong jurisdiction)",
  "Translates Arabic poorly (loses legal precision)",
  "Misses GCC-specific compliance requirements",
  "No audit trail (can't defend in court)",
  "Generic risk analysis (not jurisdiction-aware)",
];

const gulfLawSolutions = [
  "99.2% compliance accuracy (third-party verified)",
  "Zero hallucinations (only cites verified precedents)",
  "Jurisdiction-aware recommendations (Kuwait ≠ UAE ≠ KSA)",
  "Bilingual native precision (not translation errors)",
  "Complete audit trail (every output cites sources)",
  "Domain-specific risk analysis",
];

const trainingData = [
  "1.2M+ verified GCC court rulings",
  "GCC-specific legal corpora",
  "Bilingual legal language",
  "Domain-specific reasoning patterns",
  "240+ GCC regulatory frameworks",
  "Jurisdiction-specific procedural rules",
];

export function AISpecialization() {
  return (
    <section className="py-24 lg:py-32 bg-muted/30">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl text-balance">
            Why General AI Fails at GCC Legal Work
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            One mistake in a $50M M&A deal = malpractice claim. General AI isn{"'"}t good enough for legal work.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* General AI Problems */}
          <Card className="border-destructive/20 bg-destructive/5">
            <CardContent className="p-6 lg:p-8">
              <h3 className="font-semibold mb-2">ChatGPT & General AI</h3>
              <p className="text-sm text-muted-foreground mb-6">
                Trained on mostly US/UK precedents, English contracts, generic business documents
              </p>
              <div className="space-y-3">
                {generalAIProblems.map((problem) => (
                  <div key={problem} className="flex items-start gap-3">
                    <X className="w-4 h-4 text-destructive flex-shrink-0 mt-0.5" />
                    <span className="text-sm">{problem}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* GulfLaw Solutions */}
          <Card className="border-foreground/10 bg-foreground text-background">
            <CardContent className="p-6 lg:p-8">
              <h3 className="font-semibold mb-2">GulfLaw Specialized LLMs</h3>
              <p className="text-sm text-background/70 mb-6">
                Trained EXCLUSIVELY on verified GCC legal data
              </p>
              <div className="space-y-3">
                {gulfLawSolutions.map((solution) => (
                  <div key={solution} className="flex items-start gap-3">
                    <Check className="w-4 h-4 text-background flex-shrink-0 mt-0.5" />
                    <span className="text-sm">{solution}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Training Data */}
        <div className="mt-12">
          <Card className="border-border/50 bg-background">
            <CardContent className="p-6 lg:p-8">
              <h3 className="font-semibold mb-6 text-center">What Our LLMs Are Trained On</h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {trainingData.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 p-3 rounded-lg bg-muted/50"
                  >
                    <Check className="w-4 h-4 text-foreground flex-shrink-0" />
                    <span className="text-sm">{item}</span>
                  </div>
                ))}
              </div>
              <p className="mt-6 text-center text-sm text-muted-foreground">
                Specialization = reliability for high-stakes legal work.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
