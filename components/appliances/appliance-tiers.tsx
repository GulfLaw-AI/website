"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Server, Building2, Layers } from "lucide-react";

const appliances = [
  {
    icon: Server,
    model: "GL-203",
    name: "Departmental Appliance",
    tagline: "Perfect for specialized practices and single courts",
    specs: {
      formFactor: "4U rack-mount",
      gpu: "NVIDIA L40S (48GB)",
      performance: "100+ tokens/second",
      workflows: "1–4 concurrent",
      users: "Up to 50",
      storage: "8TB NVMe",
      latency: "<50ms",
      power: "1,500W max",
      setup: "1 week",
    },
    bestFor: ["Boutique law firms (10–50 attorneys)", "Specialized practices", "Single court or tribunal", "Pilot deployments"],
    caseStudy: {
      title: "50-Attorney IP Practice (UAE)",
      highlight: "Client IP data never touches the internet",
      results: ["48ms latency (vs 300-500ms cloud)", "Zero internet dependency", "Compliance peace of mind"],
    },
  },
  {
    icon: Building2,
    model: "GL-302",
    name: "Enterprise Appliance",
    tagline: "Built for mid-to-large firms and multi-court systems",
    featured: true,
    specs: {
      formFactor: "8U rack-mount",
      gpu: "2× NVIDIA H100 (160GB)",
      performance: "300+ tokens/second",
      workflows: "8–16 concurrent",
      users: "Up to 500",
      storage: "32TB NVMe RAID",
      latency: "<30ms",
      power: "3,000W max",
      setup: "2 weeks",
    },
    bestFor: ["Mid-to-large law firms (50–500 attorneys)", "Multi-location firms", "Ministry of Justice", "Corporate legal teams (100+ lawyers)"],
    caseStudy: {
      title: "Ministry of Justice (GCC)",
      highlight: "50% faster case resolution",
      results: ["2,400 additional cases/year", "Citizen satisfaction +41%", "Zero sovereignty violations"],
    },
  },
  {
    icon: Layers,
    model: "GL-401",
    name: "Hyperscaler Appliance",
    tagline: "Maximum performance for mega-firms and regional systems",
    specs: {
      formFactor: "Full 42U rack",
      gpu: "8× NVIDIA H100 (640GB)",
      performance: "600+ tokens/second",
      workflows: "32+ concurrent",
      users: "5,000+",
      storage: "128TB NVMe RAID",
      latency: "<20ms",
      power: "12,000W max",
      setup: "4 weeks",
    },
    bestFor: ["Mega-firms (500–2,000+ attorneys)", "Regional law firm networks", "National judicial systems", "GCC judicial consortiums"],
    caseStudy: {
      title: "GCC-Wide Judicial Coordination",
      highlight: "Federated search across 6 nations",
      results: ["500M+ documents indexed", "Divergent rulings -68%", "99.98% uptime"],
    },
  },
];

export function ApplianceTiers() {
  return (
    <section className="py-24 lg:py-32 bg-muted/30">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl text-balance">
            Scalable From Boutique Firms to National Judicial Systems
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Three appliance tiers to match your organization{"'"}s capacity needs.
          </p>
        </div>

        {/* Appliance Cards */}
        <div className="space-y-8">
          {appliances.map((appliance) => (
            <Card
              key={appliance.model}
              className={`overflow-hidden ${
                appliance.featured
                  ? "border-foreground ring-1 ring-foreground"
                  : "border-border/50"
              }`}
            >
              {appliance.featured && (
                <div className="bg-foreground text-background text-center py-2 text-sm font-medium">
                  Most Popular
                </div>
              )}
              <CardContent className="p-0">
                <div className="grid lg:grid-cols-3">
                  {/* Header & Specs */}
                  <div className="p-6 lg:p-8 border-b lg:border-b-0 lg:border-r border-border">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center">
                        <appliance.icon className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold">{appliance.model}</h3>
                        <p className="text-sm text-muted-foreground">{appliance.name}</p>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground mb-6">{appliance.tagline}</p>

                    {/* Key Specs */}
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">GPU</span>
                        <span className="font-medium">{appliance.specs.gpu}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Performance</span>
                        <span className="font-medium">{appliance.specs.performance}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Users</span>
                        <span className="font-medium">{appliance.specs.users}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Latency</span>
                        <span className="font-medium">{appliance.specs.latency}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Setup</span>
                        <span className="font-medium">{appliance.specs.setup}</span>
                      </div>
                    </div>
                  </div>

                  {/* Best For */}
                  <div className="p-6 lg:p-8 border-b lg:border-b-0 lg:border-r border-border bg-background">
                    <h4 className="font-semibold mb-4">Best For</h4>
                    <ul className="space-y-2">
                      {appliance.bestFor.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-sm">
                          <span className="w-1.5 h-1.5 rounded-full bg-foreground mt-2 flex-shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Case Study */}
                  <div className="p-6 lg:p-8 bg-foreground text-background">
                    <h4 className="font-semibold mb-1">{appliance.caseStudy.title}</h4>
                    <p className="text-sm text-background/70 mb-4">{appliance.caseStudy.highlight}</p>
                    <ul className="space-y-2">
                      {appliance.caseStudy.results.map((result) => (
                        <li key={result} className="flex items-start gap-2 text-sm">
                          <span className="w-1.5 h-1.5 rounded-full bg-background mt-2 flex-shrink-0" />
                          {result}
                        </li>
                      ))}
                    </ul>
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
