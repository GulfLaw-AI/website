"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Cloud, Server, Shield } from "lucide-react";

const deploymentOptions = [
  {
    icon: Cloud,
    name: "Cloud Subscription",
    features: ["All 3 LLMs included", "GCC cloud infrastructure", "Fast deployment (48 hours)"],
  },
  {
    icon: Server,
    name: "Nexus Cloud Premium",
    features: ["All 3 LLMs + Practice Management", "Advanced orchestration (10x faster)", "Embedded in workflows"],
  },
  {
    icon: Shield,
    name: "Sovereignty (On-Premises)",
    features: ["All 3 LLMs + Full stack on your hardware", "Zero cloud dependencies", "Requires GL-203/302/401 Appliance"],
  },
];

export function AIProductsCTA() {
  return (
    <section id="early-access" className="py-24 lg:py-32 bg-foreground text-background">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl text-balance">
            Request Early Access to Specialized Legal LLMs
          </h2>
          <p className="mt-4 text-lg text-background/70">
            All LLMs available in every deployment option.
          </p>
        </div>

        {/* Deployment Options */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {deploymentOptions.map((option) => (
            <Card key={option.name} className="bg-background/10 border-background/20">
              <CardContent className="p-6">
                <div className="w-10 h-10 rounded-xl bg-background/20 flex items-center justify-center mb-4">
                  <option.icon className="w-5 h-5 text-background" />
                </div>
                <h3 className="font-semibold text-background mb-3">{option.name}</h3>
                <ul className="space-y-2">
                  {option.features.map((feature) => (
                    <li key={feature} className="text-sm text-background/70 flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-background/50 mt-2 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Benefits */}
        <div className="text-center mb-12">
          <div className="inline-flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-background/70">
            <span>Founder pricing (3-year lock)</span>
            <span className="text-background/30">|</span>
            <span>Access to all 3 LLMs</span>
            <span className="text-background/30">|</span>
            <span>Priority deployment</span>
            <span className="text-background/30">|</span>
            <span>Quarterly model updates</span>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <Button
            asChild
            size="lg"
            className="rounded-full px-8 h-12 text-base bg-background text-foreground hover:bg-background/90"
          >
            <Link href="/#early-access">
              Request Early Access
              <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
