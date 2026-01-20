"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Check, ArrowRight } from "lucide-react";

const phases = [
  {
    number: "1",
    title: "Discovery & Planning",
    duration: "Week 1",
    items: [
      "Audit current system configuration",
      "Map data schema (matters, clients, documents)",
      "Identify custom fields and workflows",
      "Create migration timeline",
      "Assign dedicated migration specialist",
    ],
  },
  {
    number: "2",
    title: "Data Migration",
    duration: "Week 2",
    items: [
      "Extract data from current system",
      "Validate data integrity (no records lost)",
      "Import into GulfLaw Nexus Cloud",
      "Test sample matters for accuracy",
      "Configure templates and workflows",
    ],
  },
  {
    number: "3",
    title: "Parallel Operation",
    duration: "Week 3-4",
    items: [
      "Run both systems simultaneously",
      "Train staff (practice group by group)",
      "Monitor for issues (daily check-ins)",
      "Validate billing accuracy",
      "Ensure client communication continuity",
    ],
  },
  {
    number: "4",
    title: "Go-Live & Support",
    duration: "Week 5+",
    items: [
      "Full cutover to GulfLaw",
      "Decommission old system (we assist)",
      "30-day hyper-support period",
      "Quarterly optimization reviews",
    ],
  },
];

const supportedSystems = ["Clio (most common)", "MyCase", "Karpel (GCC-specific)", "PracticePanther", "Custom systems", "Hybrid (multiple systems)"];

const whatGetsMigrated = [
  "All client and matter data",
  "Complete document libraries",
  "Time entries and billing history",
  "Calendar and deadline entries",
  "Email threads (Outlook/Gmail)",
  "Templates and precedents",
  "Custom fields and workflows",
  "User permissions and roles",
];

export function NexusMigration() {
  return (
    <section className="py-24 lg:py-32 bg-muted/30">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl text-balance">
            Switching Is Easier Than You Think
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            We handle the migration. You focus on clients.
          </p>
        </div>

        {/* Supported Systems */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <Card className="border-border/50 bg-background">
            <CardContent className="p-6 lg:p-8">
              <h3 className="font-semibold mb-4">Supported Migrations From:</h3>
              <div className="flex flex-wrap gap-2">
                {supportedSystems.map((system) => (
                  <span
                    key={system}
                    className="px-3 py-1 bg-muted rounded-full text-sm"
                  >
                    {system}
                  </span>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="border-border/50 bg-background">
            <CardContent className="p-6 lg:p-8">
              <h3 className="font-semibold mb-4">What Gets Migrated:</h3>
              <div className="grid grid-cols-2 gap-2">
                {whatGetsMigrated.map((item) => (
                  <div key={item} className="flex items-center gap-2 text-sm">
                    <Check className="w-4 h-4 text-foreground flex-shrink-0" />
                    {item}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Migration Timeline */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {phases.map((phase, index) => (
            <div key={phase.number} className="relative">
              <Card className="border-border/50 bg-background h-full">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-8 h-8 rounded-full bg-foreground text-background flex items-center justify-center text-sm font-semibold">
                      {phase.number}
                    </div>
                    <div>
                      <h3 className="font-semibold text-sm">{phase.title}</h3>
                      <p className="text-xs text-muted-foreground">{phase.duration}</p>
                    </div>
                  </div>
                  <ul className="space-y-2">
                    {phase.items.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-xs text-muted-foreground">
                        <span className="w-1 h-1 rounded-full bg-muted-foreground mt-1.5 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
              {/* Arrow */}
              {index < phases.length - 1 && (
                <div className="hidden lg:flex absolute top-1/2 -right-3 transform -translate-y-1/2 z-10">
                  <ArrowRight className="w-6 h-6 text-muted-foreground/30" />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-8 text-sm text-muted-foreground">
            <span>Average: 4–6 weeks from kickoff</span>
            <span className="w-px h-4 bg-border" />
            <span className="font-semibold text-foreground">Success rate: 100%</span>
          </div>
        </div>
      </div>
    </section>
  );
}
