"use client";

import { Button } from "@/components/ui/button";
import { ArrowRight, Phone, FileText } from "lucide-react";
import Link from "next/link";

export function AppliancesCta() {
  return (
    <section className="py-24 md:py-32 bg-muted/30">
      <div className="container mx-auto px-6 max-w-4xl text-center">
        <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-foreground mb-6 text-balance">
          Ready for Complete Data Sovereignty?
        </h2>
        <p className="text-lg md:text-xl text-muted-foreground mb-12 max-w-2xl mx-auto text-pretty">
          Schedule a consultation to discuss your security requirements and find
          the right appliance solution for your organization.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <Button size="lg" className="gap-2 text-base px-8" asChild>
            <Link href="#contact">
              Schedule Security Consultation
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="gap-2 text-base px-8 bg-transparent"
            asChild
          >
            <Link href="#specs">
              <FileText className="w-4 h-4" />
              Download Technical Specs
            </Link>
          </Button>
        </div>

        <div className="grid sm:grid-cols-3 gap-8 pt-12 border-t border-border">
          <div>
            <div className="text-3xl font-semibold text-foreground mb-2">
              100%
            </div>
            <div className="text-sm text-muted-foreground">
              Data remains on-premises
            </div>
          </div>
          <div>
            <div className="text-3xl font-semibold text-foreground mb-2">
              {"<"}24hr
            </div>
            <div className="text-sm text-muted-foreground">
              Emergency support response
            </div>
          </div>
          <div>
            <div className="text-3xl font-semibold text-foreground mb-2">
              99.9%
            </div>
            <div className="text-sm text-muted-foreground">Uptime guarantee</div>
          </div>
        </div>

        <div className="mt-16 p-8 rounded-2xl bg-background border border-border">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center">
                <Phone className="w-5 h-5 text-foreground" />
              </div>
              <div className="text-left">
                <div className="font-medium text-foreground">
                  Speak with a Solutions Architect
                </div>
                <div className="text-sm text-muted-foreground">
                  Get expert guidance on your deployment
                </div>
              </div>
            </div>
            <Button variant="outline" className="bg-transparent" asChild>
              <Link href="tel:+971-4-XXX-XXXX">Call +971-4-XXX-XXXX</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
