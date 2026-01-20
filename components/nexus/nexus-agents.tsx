"use client";

import { Card, CardContent } from "@/components/ui/card";
import { FileSignature, Search, Scale, MessageSquare, Receipt } from "lucide-react";

const agents = [
  {
    icon: FileSignature,
    name: "Contract Agent",
    tagline: "Draft GCC-compliant contracts in 22 minutes",
    features: [
      "Learns your firm's templates and style",
      "Auto-populates jurisdiction-specific clauses",
      "Real-time validation against 240+ GCC regulations",
      "Simultaneous Arabic + English generation",
      "Complete audit trail for malpractice defense",
    ],
    example: {
      from: 'Matter intake: "New M&A deal, UAE, $50M valuation"',
      to: "Completed draft: Fully compliant NDA, SHA, SPA in 22 minutes",
    },
  },
  {
    icon: Search,
    name: "Research Agent",
    tagline: "Find precedents in <30 seconds from 1.2M+ GCC cases",
    features: [
      "Natural language queries",
      "Ranked results with procedural history",
      "Cross-jurisdictional analysis",
      "Bilingual research memos with citations",
      "Auto-updates when precedents overturned",
    ],
    example: {
      from: '"Can we pierce corporate veil in UAE free zones?"',
      to: "Complete memo with 15 precedents, 3-jurisdiction comparison, 28 seconds",
    },
  },
  {
    icon: Scale,
    name: "Litigation Agent",
    tagline: "Never miss a deadline. Ever.",
    features: [
      "Auto-calculates ALL procedural deadlines",
      "Tracks across Kuwait 4-tier, UAE Federal, KSA circuits",
      "E-court integration (real-time filing status)",
      "Escalates urgent matters automatically",
      "Predictive alerts 7 days before deadline",
    ],
    example: {
      from: "Litigation initiated in Kuwait Court of First Instance",
      to: "All 47 procedural deadlines calculated, tracked, escalated",
    },
  },
  {
    icon: MessageSquare,
    name: "Communication Agent",
    tagline: "24/7 client engagement without overhead",
    features: [
      "Automated updates (WhatsApp, email, portal)",
      "Routine inquiry handling (70% reduction in admin)",
      "Instant routing of urgent matters",
      "Bilingual (Arabic + English)",
      "Complete interaction logging",
    ],
    example: {
      from: '"What\'s the status of my trademark application?"',
      to: "Bilingual update sent within 2 minutes, interaction logged",
    },
  },
  {
    icon: Receipt,
    name: "Billing Agent",
    tagline: "Capture every billable minute automatically",
    features: [
      "Activity logging (edits, research, calls, emails)",
      "Real-time billing calculations",
      "Profit analytics per matter",
      "Revenue leakage detection",
      "Client-friendly invoice generation",
    ],
    example: {
      from: "47 min drafting, 12 min research, 23 min client call",
      to: "1.37 hours captured, described, validated—zero manual entry",
    },
  },
];

export function NexusAgents() {
  return (
    <section className="py-24 lg:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl text-balance">
            5 Specialized AI Agents
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Each agent is a domain expert, trained specifically for its function in legal practice.
          </p>
        </div>

        {/* Agents Grid */}
        <div className="space-y-6">
          {agents.map((agent, index) => (
            <Card
              key={agent.name}
              className={`overflow-hidden ${
                index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
              }`}
            >
              <CardContent className="p-0">
                <div className="grid lg:grid-cols-2">
                  {/* Info */}
                  <div className="p-6 lg:p-8">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 rounded-xl bg-foreground flex items-center justify-center">
                        <agent.icon className="w-5 h-5 text-background" />
                      </div>
                      <div>
                        <h3 className="font-semibold">{agent.name}</h3>
                        <p className="text-sm text-muted-foreground">{agent.tagline}</p>
                      </div>
                    </div>
                    <ul className="space-y-2">
                      {agent.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2 text-sm">
                          <span className="w-1.5 h-1.5 rounded-full bg-foreground mt-2 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Example */}
                  <div className="bg-muted/50 p-6 lg:p-8 flex flex-col justify-center">
                    <div className="space-y-4">
                      <div>
                        <p className="text-xs text-muted-foreground mb-1 uppercase tracking-wide">
                          Input
                        </p>
                        <p className="text-sm font-medium">{agent.example.from}</p>
                      </div>
                      <div className="w-8 h-px bg-border" />
                      <div>
                        <p className="text-xs text-muted-foreground mb-1 uppercase tracking-wide">
                          Output
                        </p>
                        <p className="text-sm font-medium">{agent.example.to}</p>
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
