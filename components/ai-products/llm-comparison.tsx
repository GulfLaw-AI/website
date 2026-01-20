"use client";

import { Card, CardContent } from "@/components/ui/card";

const comparisonData = [
  {
    aspect: "Primary Use Case",
    private: "Commercial law",
    government: "Public sector legal work",
    judicial: "Court reasoning & judgments",
  },
  {
    aspect: "Training Data",
    private: "420K+ contracts, 380K+ rulings",
    government: "280K+ gov contracts, 190K+ admin rulings",
    judicial: "520K+ opinions, 180K+ scholarly articles",
  },
  {
    aspect: "Top Capabilities",
    private: "M&A, Due diligence, IP, Corp. governance",
    government: "Tenders, Procurement, Regulations, Admin law",
    judicial: "Case analysis, Precedent research, Judgment drafting",
  },
  {
    aspect: "Best For",
    private: "Law firms, Corp. legal, M&A teams",
    government: "Ministries, Procurement, Regulators, SOEs",
    judicial: "Courts, Appellate teams, Legal academics",
  },
  {
    aspect: "Output Style",
    private: "Transactional (contracts, memos)",
    government: "Policy & regulatory (guidance)",
    judicial: "Judicial opinion format",
  },
  {
    aspect: "Update Frequency",
    private: "Quarterly",
    government: "Quarterly + emergency (new regs)",
    judicial: "Weekly (continuous precedents)",
  },
];

const combinations = [
  {
    title: "Full-Service Law Firms",
    llms: "Private Sector LLM + Judicial LLM",
    description: "Corporate practice uses Private Sector LLM, litigation uses Judicial LLM",
  },
  {
    title: "Government Legal Departments",
    llms: "Government LLM + Judicial LLM",
    description: "Procurement and policy use Government LLM, litigation defense uses Judicial LLM",
  },
  {
    title: "Large Firms with Government Practice",
    llms: "All Three LLMs",
    description: "Commercial clients → Private Sector, Government clients → Government, Litigation → Judicial",
  },
];

export function LLMComparison() {
  return (
    <section id="comparison" className="py-24 lg:py-32 bg-muted/30">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl text-balance">
            Which LLM Is Right for Your Practice?
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Compare capabilities across all three specialized models.
          </p>
        </div>

        {/* Comparison Table */}
        <div className="overflow-x-auto mb-16">
          <div className="min-w-[640px] rounded-2xl border border-border overflow-hidden">
            {/* Header */}
            <div className="grid grid-cols-4 bg-muted/50">
              <div className="p-4 lg:p-6 font-semibold text-sm">Aspect</div>
              <div className="p-4 lg:p-6 font-semibold text-sm text-center border-l border-border">
                Private Sector
              </div>
              <div className="p-4 lg:p-6 font-semibold text-sm text-center border-l border-border">
                Government
              </div>
              <div className="p-4 lg:p-6 font-semibold text-sm text-center border-l border-border">
                Judicial
              </div>
            </div>

            {/* Rows */}
            {comparisonData.map((row, index) => (
              <div
                key={row.aspect}
                className={`grid grid-cols-4 ${
                  index !== comparisonData.length - 1 ? "border-b border-border" : ""
                }`}
              >
                <div className="p-4 lg:p-6 text-sm font-medium bg-background">{row.aspect}</div>
                <div className="p-4 lg:p-6 text-sm text-muted-foreground border-l border-border">
                  {row.private}
                </div>
                <div className="p-4 lg:p-6 text-sm text-muted-foreground border-l border-border">
                  {row.government}
                </div>
                <div className="p-4 lg:p-6 text-sm text-muted-foreground border-l border-border">
                  {row.judicial}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Multi-LLM Combinations */}
        <div>
          <h3 className="text-xl font-semibold text-center mb-8">
            Many Organizations Need More Than One
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            {combinations.map((combo) => (
              <Card key={combo.title} className="border-border/50 bg-background">
                <CardContent className="p-6">
                  <h4 className="font-semibold mb-2">{combo.title}</h4>
                  <p className="text-sm font-medium text-foreground mb-3">{combo.llms}</p>
                  <p className="text-sm text-muted-foreground">{combo.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
          <p className="text-center text-sm text-muted-foreground mt-6">
            Contact for multi-LLM bundling (Early Access discounts available)
          </p>
        </div>
      </div>
    </section>
  );
}
