"use client";

import { CheckCircle2 } from "lucide-react";

const deploymentSteps = [
  {
    step: "01",
    title: "Security Assessment",
    description:
      "Our team conducts a comprehensive security review of your infrastructure and requirements.",
    duration: "1-2 weeks",
  },
  {
    step: "02",
    title: "Hardware Configuration",
    description:
      "Custom configuration of your appliance based on workload requirements and security policies.",
    duration: "1 week",
  },
  {
    step: "03",
    title: "Secure Delivery",
    description:
      "Tamper-evident shipping with chain of custody documentation and hardware verification.",
    duration: "3-5 days",
  },
  {
    step: "04",
    title: "On-Site Installation",
    description:
      "Professional installation by certified engineers with full security protocol compliance.",
    duration: "1-2 days",
  },
  {
    step: "05",
    title: "Data Migration",
    description:
      "Secure migration of your existing legal data with verification and validation.",
    duration: "1-2 weeks",
  },
  {
    step: "06",
    title: "Training & Handoff",
    description:
      "Comprehensive training for your IT team and legal staff with ongoing support.",
    duration: "3-5 days",
  },
];

const supportFeatures = [
  "24/7 priority technical support",
  "Remote monitoring and diagnostics",
  "Quarterly security updates",
  "Annual hardware maintenance",
  "Dedicated customer success manager",
  "Emergency on-site support within 24 hours",
];

export function AppliancesDeployment() {
  return (
    <section className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-foreground mb-4 text-balance">
            Deployment Process
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            White-glove service from assessment to operational excellence
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {deploymentSteps.map((item, index) => (
            <div
              key={index}
              className="p-6 rounded-2xl bg-muted/30 hover:bg-muted/50 transition-colors"
            >
              <div className="text-4xl font-light text-muted-foreground/50 mb-4">
                {item.step}
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                {item.title}
              </h3>
              <p className="text-muted-foreground text-sm mb-4">
                {item.description}
              </p>
              <div className="text-xs font-medium text-muted-foreground/70 uppercase tracking-wider">
                {item.duration}
              </div>
            </div>
          ))}
        </div>

        <div className="bg-foreground text-background rounded-3xl p-8 md:p-12">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl md:text-3xl font-semibold mb-4 text-balance">
                Enterprise Support Included
              </h3>
              <p className="text-background/70 text-pretty">
                Every appliance comes with comprehensive support to ensure your
                legal AI infrastructure operates at peak performance.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-3">
              {supportFeatures.map((feature, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-background/70 flex-shrink-0" />
                  <span className="text-background/90">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
