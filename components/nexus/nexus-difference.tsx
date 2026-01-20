"use client";

import { Card, CardContent } from "@/components/ui/card";
import { X, Check } from "lucide-react";

const comparisons = [
  {
    aspect: "Architecture",
    traditional: "Two separate systems",
    nexus: "One unified platform",
  },
  {
    aspect: "Context Awareness",
    traditional: "AI doesn't know case details",
    nexus: "AI sees full matter context automatically",
  },
  {
    aspect: "Workflow",
    traditional: "Manual copy/paste between systems",
    nexus: "Seamless (AI embedded)",
  },
  {
    aspect: "Audit Trail",
    traditional: "Split across systems",
    nexus: "Unified (every action logged)",
  },
  {
    aspect: "Billing Capture",
    traditional: "Manual time entry",
    nexus: "Auto-logged activities",
  },
  {
    aspect: "Learning Curve",
    traditional: "Learn 2+ systems",
    nexus: "One interface",
  },
  {
    aspect: "Integration Risk",
    traditional: "Updates break connections",
    nexus: "Zero (no integration needed)",
  },
  {
    aspect: "GCC Compliance",
    traditional: "Generic (US-focused)",
    nexus: "Purpose-built (240+ GCC regulations)",
  },
  {
    aspect: "Bilingual",
    traditional: "Translation layer (errors)",
    nexus: "Native Arabic + English",
  },
];

export function NexusDifference() {
  return (
    <section id="comparison" className="py-24 lg:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl text-balance">
            Bolt-On AI vs. Built-In AI
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Why architecture matters when it comes to legal AI.
          </p>
        </div>

        {/* Key Insight */}
        <Card className="border-border/50 bg-muted/30 mb-12">
          <CardContent className="p-6 lg:p-8 text-center">
            <p className="text-lg italic text-muted-foreground mb-2">
              {'"'}Bolt-on AI is like adding a GPS to a horse-drawn carriage. AI-native is like Tesla—the intelligence is built into the vehicle itself.{'"'}
            </p>
            <p className="text-sm font-medium">
              Nexus Cloud wasn{"'"}t adapted for AI. It was architected FOR AI.
            </p>
          </CardContent>
        </Card>

        {/* Comparison Table */}
        <div className="overflow-hidden rounded-2xl border border-border">
          {/* Header */}
          <div className="grid grid-cols-3 bg-muted/50">
            <div className="p-4 lg:p-6 font-semibold text-sm">Aspect</div>
            <div className="p-4 lg:p-6 font-semibold text-sm text-center border-l border-border">
              Traditional PM + AI
            </div>
            <div className="p-4 lg:p-6 font-semibold text-sm text-center border-l border-border bg-foreground text-background">
              Nexus Cloud (AI-Native)
            </div>
          </div>

          {/* Rows */}
          {comparisons.map((row, index) => (
            <div
              key={row.aspect}
              className={`grid grid-cols-3 ${
                index !== comparisons.length - 1 ? "border-b border-border" : ""
              }`}
            >
              <div className="p-4 lg:p-6 text-sm font-medium">{row.aspect}</div>
              <div className="p-4 lg:p-6 text-sm text-muted-foreground border-l border-border flex items-center gap-2">
                <X className="w-4 h-4 text-destructive flex-shrink-0" />
                <span>{row.traditional}</span>
              </div>
              <div className="p-4 lg:p-6 text-sm border-l border-border bg-foreground/5 flex items-center gap-2">
                <Check className="w-4 h-4 text-foreground flex-shrink-0" />
                <span>{row.nexus}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
