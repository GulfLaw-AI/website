"use client";

import { Shield, Fingerprint, Lock, Server, Cpu, Wifi } from "lucide-react";

const innovations = [
  {
    icon: Shield,
    title: "Secure Enclave Processing",
    description:
      "All AI inference occurs within hardware-isolated secure enclaves, preventing any possibility of data extraction even with physical access.",
  },
  {
    icon: Fingerprint,
    title: "Tamper-Evident Design",
    description:
      "Physical intrusion detection with automatic data wiping. Any attempt to open the chassis triggers security protocols.",
  },
  {
    icon: Lock,
    title: "Zero-Knowledge Architecture",
    description:
      "Even GulfLaw.AI cannot access your data. All encryption keys are generated and stored locally on your hardware.",
  },
  {
    icon: Server,
    title: "Redundant Storage",
    description:
      "RAID configuration with hot-swappable drives ensures continuous operation even in the event of hardware failure.",
  },
  {
    icon: Cpu,
    title: "Dedicated AI Accelerators",
    description:
      "Purpose-built neural processing units optimized for legal language models, delivering 10x faster inference than general-purpose GPUs.",
  },
  {
    icon: Wifi,
    title: "Optional Air-Gap Mode",
    description:
      "Complete network isolation capability for the most sensitive environments. Updates delivered via secure physical media.",
  },
];

export function ApplianceInnovations() {
  return (
    <section className="py-24 md:py-32 bg-muted/30">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-foreground mb-4 text-balance">
            Security Innovations
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Purpose-built hardware with security at every layer
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {innovations.map((item, index) => (
            <div key={index} className="group">
              <div className="w-12 h-12 rounded-xl bg-foreground/5 flex items-center justify-center mb-4 group-hover:bg-foreground/10 transition-colors">
                <item.icon className="w-6 h-6 text-foreground" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                {item.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
