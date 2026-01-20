"use client";

import { Card, CardContent } from "@/components/ui/card";
import {
  Briefcase,
  Users,
  FileText,
  Clock,
  Globe,
  Calendar,
  FileSignature,
  Mail,
  BarChart3,
  Shield,
} from "lucide-react";

const capabilities = [
  {
    icon: Briefcase,
    title: "Case & Matter Management",
    description:
      "AI suggests similar precedents on intake, creates task checklists based on matter type, and predicts timelines based on court tier.",
  },
  {
    icon: Users,
    title: "Client Relationship Management",
    description:
      "Bilingual client portal with automated status updates, AI-generated plain-language summaries, and sentiment analysis to flag unhappy clients.",
  },
  {
    icon: FileText,
    title: "Document Management",
    description:
      "AI-organized folders that learn your firm's taxonomy, version control with change summaries, full-text search, and automatic redaction.",
  },
  {
    icon: Clock,
    title: "Time Tracking & Billing",
    description:
      "Auto-capture every edit, research query, and call. AI-suggested billing descriptions, realization analytics, and revenue leakage detection.",
  },
  {
    icon: Globe,
    title: "Bilingual Processing",
    description:
      "Native Arabic + English—not translation. Simultaneous generation with full legal nuance preserved across both languages.",
  },
  {
    icon: Calendar,
    title: "Calendar & Deadlines",
    description:
      "Auto-calculates all procedural deadlines across Kuwait 4-tier, UAE Federal, and KSA circuits. Predictive alerts 7 days before due dates.",
  },
  {
    icon: FileSignature,
    title: "Contract Drafting",
    description:
      "AI-powered drafting with 22-minute turnaround. Auto-populates jurisdiction-specific clauses and validates against 240+ GCC regulations.",
  },
  {
    icon: Mail,
    title: "Email Integration",
    description:
      "Seamless Outlook and Gmail sync. Emails automatically linked to matters, with AI-suggested follow-up actions.",
  },
  {
    icon: BarChart3,
    title: "Reporting & Analytics",
    description:
      "Real-time dashboards with profit-per-matter insights, utilization rates, and performance benchmarks.",
  },
  {
    icon: Shield,
    title: "Compliance Tracking",
    description:
      "240+ GCC regulations validated in real-time. UAE Law 45/2021, KSA PDPL, Kuwait Law 32/2021 compliance built-in.",
  },
];

export function NexusCapabilities() {
  return (
    <section className="py-24 lg:py-32 bg-muted/30">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl text-balance">
            What Nexus Cloud Actually Does
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Traditional PM: You manage the system. Nexus Cloud: The system helps manage your practice.
          </p>
        </div>

        {/* Capabilities Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {capabilities.map((capability) => (
            <Card key={capability.title} className="border-border/50 bg-background">
              <CardContent className="p-6">
                <div className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center mb-4">
                  <capability.icon className="w-5 h-5" />
                </div>
                <h3 className="font-semibold mb-2">{capability.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {capability.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Summary */}
        <div className="mt-12 text-center">
          <p className="text-lg text-muted-foreground">
            All in Arabic + English. All GCC-compliant. All in one login.
          </p>
        </div>
      </div>
    </section>
  );
}
