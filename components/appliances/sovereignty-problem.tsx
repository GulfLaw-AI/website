"use client";

import { Card, CardContent } from "@/components/ui/card";
import { AlertTriangle, X, Check, Shield } from "lucide-react";

const cloudRisks = [
  "Parent company can access data (US law supersedes)",
  "Encryption keys held by cloud provider (not you)",
  "Multi-tenant architecture (your data shares hardware)",
  "Internet dependency (attack surface exposure)",
];

const onPremBenefits = [
  "Appliance ships to YOUR datacenter",
  "Your IT team installs in your rack",
  "Never connects to external servers (air-gappable)",
  "All processing happens on-premises (zero data export)",
];

const hardwareSecurity = [
  "Secure enclaves (encryption keys never leave secure module)",
  "TPM validates boot integrity",
  "Multi-tenant isolation (hardware partitioning)",
  "Tamper detection (alerts if physical access attempted)",
];

const complianceFeatures = [
  "You generate encryption keys (we never see them)",
  "You control access policies (role-based, biometric, MFA)",
  "You audit all activity (immutable logs on local storage)",
  "You own the data (export anytime, no proprietary formats)",
];

export function SovereigntyProblem() {
  return (
    <section className="py-24 lg:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl text-balance">
            Why Cloud AI Is a Compliance Risk in the GCC
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            For regulated legal work, cloud AI = compliance risk you can{"'"}t afford.
          </p>
        </div>

        {/* Regulations */}
        <Card className="border-border/50 bg-muted/30 mb-12">
          <CardContent className="p-6 lg:p-8">
            <div className="flex items-center gap-2 text-foreground mb-4">
              <AlertTriangle className="w-5 h-5" />
              <h3 className="font-semibold">GCC Data Protection Requirements</h3>
            </div>
            <div className="grid md:grid-cols-3 gap-6 text-sm">
              <div>
                <p className="font-medium mb-1">UAE Federal Law No. 45/2021</p>
                <p className="text-muted-foreground">
                  {'"'}Personal data of UAE residents must be stored and processed within UAE territory{'"'}
                </p>
              </div>
              <div>
                <p className="font-medium mb-1">KSA PDPL</p>
                <p className="text-muted-foreground">
                  {'"'}Personal data must not be transferred outside the Kingdom without SDAIA approval{'"'}
                </p>
              </div>
              <div>
                <p className="font-medium mb-1">Kuwait Data Protection</p>
                <p className="text-muted-foreground">
                  {'"'}Sensitive data must remain within Kuwait jurisdiction with hardware-level controls{'"'}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Cloud vs On-Prem */}
        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {/* Cloud Risks */}
          <Card className="border-destructive/20 bg-destructive/5">
            <CardContent className="p-6 lg:p-8">
              <div className="flex items-center gap-2 text-destructive mb-4">
                <X className="w-5 h-5" />
                <h3 className="font-semibold">{'"'}GCC Regions{'"'} of Cloud Providers</h3>
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                AWS, Azure, Google Cloud (US-based, subject to CLOUD Act, FISA)
              </p>
              <div className="space-y-3">
                {cloudRisks.map((risk) => (
                  <div key={risk} className="flex items-start gap-3">
                    <X className="w-4 h-4 text-destructive flex-shrink-0 mt-0.5" />
                    <span className="text-sm">{risk}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* On-Prem Benefits */}
          <Card className="border-foreground/10 bg-foreground text-background">
            <CardContent className="p-6 lg:p-8">
              <div className="flex items-center gap-2 mb-4">
                <Shield className="w-5 h-5" />
                <h3 className="font-semibold">GulfLaw On-Premises</h3>
              </div>
              <p className="text-sm text-background/70 mb-4">
                Physical deployment in YOUR datacenter
              </p>
              <div className="space-y-3">
                {onPremBenefits.map((benefit) => (
                  <div key={benefit} className="flex items-start gap-3">
                    <Check className="w-4 h-4 text-background flex-shrink-0 mt-0.5" />
                    <span className="text-sm">{benefit}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Security Features */}
        <div className="grid md:grid-cols-2 gap-8">
          <Card className="border-border/50 bg-background">
            <CardContent className="p-6">
              <h3 className="font-semibold mb-4">Hardware-Enforced Security</h3>
              <div className="space-y-3">
                {hardwareSecurity.map((feature) => (
                  <div key={feature} className="flex items-start gap-3">
                    <Check className="w-4 h-4 text-foreground flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-muted-foreground">{feature}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="border-border/50 bg-background">
            <CardContent className="p-6">
              <h3 className="font-semibold mb-4">Compliance Architecture</h3>
              <div className="space-y-3">
                {complianceFeatures.map((feature) => (
                  <div key={feature} className="flex items-start gap-3">
                    <Check className="w-4 h-4 text-foreground flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-muted-foreground">{feature}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tagline */}
        <div className="mt-12 text-center">
          <p className="text-lg font-medium">
            This is compliance by design, not policy.
          </p>
        </div>
      </div>
    </section>
  );
}
