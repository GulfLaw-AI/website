"use client";

import { CheckCircle2, X } from "lucide-react";

const comparisonData = [
  {
    feature: "Complete data sovereignty",
    cloud: false,
    edge: true,
    rack: true,
  },
  {
    feature: "Zero internet dependency",
    cloud: false,
    edge: true,
    rack: true,
  },
  {
    feature: "Air-gap deployment option",
    cloud: false,
    edge: false,
    rack: true,
  },
  {
    feature: "Hardware security modules",
    cloud: false,
    edge: false,
    rack: true,
  },
  {
    feature: "On-premises AI processing",
    cloud: false,
    edge: true,
    rack: true,
  },
  {
    feature: "Automatic updates",
    cloud: true,
    edge: true,
    rack: "Optional",
  },
  {
    feature: "Multi-office support",
    cloud: true,
    edge: false,
    rack: true,
  },
  {
    feature: "Unlimited concurrent users",
    cloud: true,
    edge: false,
    rack: true,
  },
  {
    feature: "Physical security control",
    cloud: false,
    edge: true,
    rack: true,
  },
  {
    feature: "Custom compliance audits",
    cloud: false,
    edge: true,
    rack: true,
  },
];

function StatusCell({ value }: { value: boolean | string }) {
  if (typeof value === "string") {
    return <span className="text-muted-foreground text-sm">{value}</span>;
  }
  return value ? (
    <CheckCircle2 className="w-5 h-5 text-foreground" />
  ) : (
    <X className="w-5 h-5 text-muted-foreground/40" />
  );
}

export function ApplianceComparison() {
  return (
    <section className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-foreground mb-4 text-balance">
            Deployment Comparison
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            See how our appliances compare to cloud-based solutions
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-4 px-4 font-medium text-muted-foreground min-w-[200px]">
                  Feature
                </th>
                <th className="text-center py-4 px-4 font-medium text-muted-foreground">
                  Cloud
                </th>
                <th className="text-center py-4 px-4 font-medium text-foreground bg-muted/50 rounded-t-lg">
                  Edge Appliance
                </th>
                <th className="text-center py-4 px-4 font-medium text-foreground">
                  Rack System
                </th>
              </tr>
            </thead>
            <tbody>
              {comparisonData.map((row, index) => (
                <tr
                  key={index}
                  className="border-b border-border/50 hover:bg-muted/30 transition-colors"
                >
                  <td className="py-4 px-4 text-foreground">{row.feature}</td>
                  <td className="py-4 px-4 text-center">
                    <div className="flex justify-center">
                      <StatusCell value={row.cloud} />
                    </div>
                  </td>
                  <td className="py-4 px-4 text-center bg-muted/30">
                    <div className="flex justify-center">
                      <StatusCell value={row.edge} />
                    </div>
                  </td>
                  <td className="py-4 px-4 text-center">
                    <div className="flex justify-center">
                      <StatusCell value={row.rack} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
