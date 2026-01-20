"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Building2, Landmark, Scale } from "lucide-react";

const llms = [
  {
    icon: Building2,
    name: "Private Sector LLM",
    tagline: "The AI for Contracts, Mergers, and Business Law",
    trainingData: [
      "420,000+ GCC commercial contracts",
      "380,000+ commercial court rulings",
      "15,000+ M&A transaction documents",
      "8,200+ corporate governance templates",
    ],
    capabilities: [
      {
        title: "Commercial Contract Intelligence",
        items: ["M&A documents (SPA, SHA, NDA)", "Contract review and redlining", "Clause comparison", "Compliance validation"],
      },
      {
        title: "M&A & Corporate Governance",
        items: ["Due diligence", "Regulatory approval requirements", "Corporate housekeeping", "Deal structure recommendations"],
      },
      {
        title: "IP & Commercial Disputes",
        items: ["Trademark/patent drafting", "Licensing agreements", "Infringement analysis", "Arbitration support"],
      },
    ],
    bestFor: ["Corporate law firms", "In-house legal teams", "Real estate practices", "IP specialists", "Commercial litigation"],
    caseStudy: {
      title: "150-Attorney M&A Firm (Kuwait)",
      results: [
        { metric: "Contract drafting", before: "60 hours", after: "8 hours", improvement: "87% reduction" },
        { metric: "Due diligence", before: "40 hours", after: "12 hours", improvement: "70% reduction" },
        { metric: "Deal capacity", before: "18/year", after: "47/year", improvement: "161% increase" },
      ],
      roi: "920% Year 1",
    },
  },
  {
    icon: Landmark,
    name: "Government LLM",
    tagline: "The AI for Public Procurement and Regulatory Compliance",
    trainingData: [
      "280,000+ government contracts",
      "190,000+ administrative law rulings",
      "45,000+ ministerial decisions",
      "8,600+ tender documents",
    ],
    capabilities: [
      {
        title: "Public Procurement",
        items: ["RFP/RFQ/ITB drafting", "Bid evaluation criteria", "Vendor qualification", "Contract award justification"],
      },
      {
        title: "Regulatory Drafting",
        items: ["Draft regulations", "Regulatory impact assessments", "Cross-jurisdictional comparisons", "Compliance guidance"],
      },
      {
        title: "Administrative Law",
        items: ["Administrative decisions", "Licensing frameworks", "Judicial review risk assessment", "Policy research"],
      },
    ],
    bestFor: ["Ministries", "Procurement offices", "Regulatory authorities", "State-owned enterprises", "Law firms with government clients"],
    caseStudy: {
      title: "Ministry of Finance — Procurement Unit",
      results: [
        { metric: "Tender review", before: "8 hours", after: "45 min", improvement: "91% reduction" },
        { metric: "Challenge rate", before: "12%", after: "3%", improvement: "75% reduction" },
        { metric: "Tender capacity", before: "4,200/year", after: "6,800/year", improvement: "Same staff" },
      ],
      roi: "$45M+ value Year 1",
    },
  },
  {
    icon: Scale,
    name: "Judicial LLM",
    tagline: "The AI for Courts, Constitutions, and Deep Legal Reasoning",
    trainingData: [
      "520,000+ judicial opinions",
      "180,000+ legal commentaries",
      "12,000+ constitutional cases",
      "95,000+ administrative law decisions",
    ],
    capabilities: [
      {
        title: "Judicial Decision Support",
        items: ["Legal issue identification", "Precedent research", "Judgment structure drafting", "Appellate review analysis"],
      },
      {
        title: "Constitutional Law",
        items: ["Constitutionality analysis", "Fundamental rights balancing", "Separation of powers", "Legislative intent"],
      },
      {
        title: "Procedural Matters",
        items: ["Jurisdictional requirements", "Standing analysis", "Evidentiary rules", "Statute of limitations"],
      },
    ],
    bestFor: ["Judges and clerks", "Constitutional courts", "Administrative tribunals", "Legal research institutes", "Appellate litigation teams"],
    caseStudy: {
      title: "Appellate Court (GCC Jurisdiction)",
      results: [
        { metric: "Precedent research", before: "12 hours", after: "35 min", improvement: "95% reduction" },
        { metric: "Case resolution", before: "18 months", after: "9 months", improvement: "50% faster" },
        { metric: "Reversal rate", before: "8%", after: "4%", improvement: "Better quality" },
      ],
      roi: "1,200 additional cases/year",
    },
  },
];

export function LLMCards() {
  return (
    <section className="py-24 lg:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl text-balance">
            Choose the LLM for Your Practice
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Each model is trained exclusively on domain-specific legal data.
          </p>
        </div>

        {/* LLM Cards */}
        <div className="space-y-12">
          {llms.map((llm, index) => (
            <Card key={llm.name} className="border-border/50 overflow-hidden">
              <CardContent className="p-0">
                {/* Header */}
                <div className={`p-6 lg:p-8 ${index % 2 === 1 ? "bg-foreground text-background" : "bg-muted/50"}`}>
                  <div className="flex items-center gap-4 mb-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${index % 2 === 1 ? "bg-background/20" : "bg-background"}`}>
                      <llm.icon className={`w-6 h-6 ${index % 2 === 1 ? "text-background" : ""}`} />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold">{llm.name}</h3>
                      <p className={`text-sm ${index % 2 === 1 ? "text-background/70" : "text-muted-foreground"}`}>
                        {llm.tagline}
                      </p>
                    </div>
                  </div>

                  {/* Training Data */}
                  <div className="flex flex-wrap gap-2 mt-4">
                    {llm.trainingData.map((data) => (
                      <span
                        key={data}
                        className={`px-3 py-1 rounded-full text-xs ${
                          index % 2 === 1 ? "bg-background/10 text-background" : "bg-background text-foreground"
                        }`}
                      >
                        {data}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Capabilities Grid */}
                <div className="grid lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-border">
                  {llm.capabilities.map((cap) => (
                    <div key={cap.title} className="p-6">
                      <h4 className="font-semibold text-sm mb-3">{cap.title}</h4>
                      <ul className="space-y-2">
                        {cap.items.map((item) => (
                          <li key={item} className="text-sm text-muted-foreground flex items-start gap-2">
                            <span className="w-1 h-1 rounded-full bg-muted-foreground mt-2 flex-shrink-0" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                {/* Best For + Case Study */}
                <div className="grid lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-border border-t border-border">
                  {/* Best For */}
                  <div className="p-6">
                    <h4 className="font-semibold text-sm mb-3">Best For</h4>
                    <div className="flex flex-wrap gap-2">
                      {llm.bestFor.map((item) => (
                        <span
                          key={item}
                          className="px-3 py-1 rounded-full text-xs bg-muted"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Case Study */}
                  <div className="p-6 bg-muted/30">
                    <h4 className="font-semibold text-sm mb-3">{llm.caseStudy.title}</h4>
                    <div className="space-y-2">
                      {llm.caseStudy.results.map((result) => (
                        <div key={result.metric} className="flex items-center justify-between text-xs">
                          <span className="text-muted-foreground">{result.metric}:</span>
                          <span className="font-medium">{result.before} → {result.after}</span>
                        </div>
                      ))}
                      <div className="pt-2 border-t border-border flex justify-between items-center">
                        <span className="text-xs text-muted-foreground">ROI:</span>
                        <span className="font-semibold text-sm">{llm.caseStudy.roi}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
