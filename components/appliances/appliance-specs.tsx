"use client";

import { Cpu, HardDrive, Zap, Shield, Server, Gauge } from "lucide-react";

const specs = [
  {
    icon: Cpu,
    label: "Processing",
    edge: "NVIDIA Jetson AGX Orin",
    rack: "8x NVIDIA H100 GPUs",
  },
  {
    icon: HardDrive,
    label: "Storage",
    edge: "2TB NVMe SSD",
    rack: "100TB+ Enterprise NVMe",
  },
  {
    icon: Zap,
    label: "Inference Speed",
    edge: "< 100ms latency",
    rack: "< 50ms latency",
  },
  {
    icon: Shield,
    label: "Security",
    edge: "Hardware encryption",
    rack: "HSM + Air-gap capable",
  },
  {
    icon: Server,
    label: "Deployment",
    edge: "Plug-and-play",
    rack: "Professional installation",
  },
  {
    icon: Gauge,
    label: "Concurrent Users",
    edge: "Up to 50",
    rack: "Unlimited",
  },
];

export function ApplianceSpecs() {
  return (
    <section className="py-24 md:py-32 bg-muted/30">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-foreground mb-4 text-balance">
            Technical Specifications
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Enterprise-grade hardware designed for demanding legal AI workloads
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-4 px-4 font-medium text-muted-foreground">
                  Specification
                </th>
                <th className="text-left py-4 px-4 font-medium text-foreground">
                  Edge Appliance
                </th>
                <th className="text-left py-4 px-4 font-medium text-foreground">
                  Rack System
                </th>
              </tr>
            </thead>
            <tbody>
              {specs.map((spec, index) => (
                <tr
                  key={index}
                  className="border-b border-border/50 hover:bg-muted/50 transition-colors"
                >
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-3">
                      <spec.icon className="w-5 h-5 text-muted-foreground" />
                      <span className="font-medium text-foreground">
                        {spec.label}
                      </span>
                    </div>
                  </td>
                  <td className="py-4 px-4 text-muted-foreground">
                    {spec.edge}
                  </td>
                  <td className="py-4 px-4 text-muted-foreground">
                    {spec.rack}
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
