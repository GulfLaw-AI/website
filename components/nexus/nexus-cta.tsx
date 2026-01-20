"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const benefits = [
  "Founder Pricing (3-year lock, immune to rate increases)",
  "Migration Services Included ($15K–$30K value)",
  "Priority Implementation (skip waitlist)",
  "Quarterly Executive Strategy Reviews",
  "Direct Roadmap Input (your features get built)",
  "24/7 Support for First 90 Days",
];

const whatYouReceive = [
  "Current tech stack audit",
  "Migration complexity analysis",
  "Custom consolidation proposal",
  "ROI projection (savings + performance gains)",
  "Timeline and implementation plan",
];

export function NexusCTA() {
  return (
    <section id="early-access" className="py-24 lg:py-32 bg-foreground text-background">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          {/* Header */}
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl text-balance">
            Join the Nexus Cloud Founder Program
          </h2>
          <p className="mt-4 text-lg text-background/70">
            11 Slots Remaining. Program Closes April 15, 2026.
          </p>

          {/* Benefits */}
          <div className="mt-10 grid sm:grid-cols-2 gap-4 text-left">
            {benefits.map((benefit) => (
              <div key={benefit} className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-background/80 flex-shrink-0 mt-0.5" />
                <span className="text-sm text-background/90">{benefit}</span>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-12">
            <Button
              asChild
              size="lg"
              className="rounded-full px-8 h-12 text-base bg-background text-foreground hover:bg-background/90"
            >
              <Link href="/#early-access">
                Request Early Access — Get Migration Assessment
                <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </Button>
          </div>

          {/* What You'll Receive */}
          <div className="mt-12 pt-8 border-t border-background/20">
            <p className="text-sm font-medium mb-4">What You{"'"}ll Receive:</p>
            <div className="flex flex-wrap justify-center gap-4">
              {whatYouReceive.map((item, index) => (
                <div key={item} className="flex items-center gap-2 text-sm text-background/70">
                  <span className="w-5 h-5 rounded-full bg-background/20 flex items-center justify-center text-xs">
                    {index + 1}
                  </span>
                  {item}
                </div>
              ))}
            </div>
            <p className="mt-6 text-xs text-background/50">
              No obligation. Just see what consolidation would look like for your firm.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
