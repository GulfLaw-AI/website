"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, ArrowLeft, Shield, Database, Scale } from "lucide-react";
import { useLanguage } from "@/lib/language-context";

export function HeroSection() {
  const { t, dir, language } = useLanguage();

  const trustItems = [
    {
      icon: Shield,
      text:
        language === "ar"
          ? "ذكاء اصطناعي قانوني متعدد الوكلاء قيد براءة الاختراع"
          : "Patent-Pending Multi-Agent Legal AI",
    },
    {
      icon: Database,
      text:
        language === "ar" ? "+1.2 مليون سابقة خليجية" : "1.2M+ GCC Precedents",
    },
    {
      icon: Scale,
      text:
        language === "ar"
          ? "متوافق مع الإمارات والسعودية والكويت"
          : "UAE, KSA & Kuwait Compliant",
    },
  ];

  const Arrow = dir === "rtl" ? ArrowLeft : ArrowRight;

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background pt-20">
      {/* Subtle gradient background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-muted via-background to-background" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 py-16 sm:py-24 lg:px-8 lg:py-32">
        <div className="text-center max-w-4xl mx-auto">
          {/* Pre-headline */}
          <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 rounded-full bg-muted border border-border mb-6 sm:mb-8">
            <span className="text-xs sm:text-sm font-medium text-muted-foreground">
              {t("hero.badge")}
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-foreground text-balance leading-tight">
            {language === "ar" ? (
              <>
                منصة واحدة.{" "}
                <span className="text-muted-foreground">تحكم كامل بالممارسة.</span>
              </>
            ) : (
              <>
                Consolidate Your Legal Tech Stack Into One{" "}
                <span className="text-muted-foreground">Sovereign Platform</span>
              </>
            )}
          </h1>

          {/* Subheadline */}
          <p className="mt-4 sm:mt-6 text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed text-pretty px-4">
            {t("hero.subtitle")}
          </p>

          {/* Trust Bar */}
          <div className="mt-6 sm:mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-6 text-xs sm:text-sm text-muted-foreground">
            {trustItems.map((item) => (
              <div key={item.text} className="flex items-center gap-2">
                <item.icon className="w-4 h-4 shrink-0" />
                <span>{item.text}</span>
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="mt-8 sm:mt-12 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 px-4">
            <Button
              asChild
              size="lg"
              className="rounded-full px-6 sm:px-8 h-12 text-base w-full sm:w-auto"
            >
              <Link href="#early-access" className="flex items-center gap-2">
                {t("hero.cta")}
                <Arrow className="w-4 h-4" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="rounded-full px-6 sm:px-8 h-12 text-base bg-transparent w-full sm:w-auto"
            >
              <Link href="#demo">{t("hero.ctaSecondary")}</Link>
            </Button>
          </div>

          {/* Social Proof */}
          <div className="mt-12 sm:mt-16 pt-6 sm:pt-8 border-t border-border">
            <p className="text-xs sm:text-sm text-muted-foreground mb-4">
              {language === "ar"
                ? "موثوق من قبل أكثر من 47 مؤسسة قانونية في الخليج"
                : "Trusted by 47+ legal organizations across the GCC"}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-8 opacity-60">
              <div className="text-sm sm:text-lg font-semibold tracking-tight">
                {language === "ar" ? "مكاتب محاماة رائدة" : "Leading Law Firms"}
              </div>
              <div className="w-px h-6 bg-border hidden sm:block" />
              <div className="text-sm sm:text-lg font-semibold tracking-tight">
                {language === "ar" ? "جهات حكومية" : "Government Agencies"}
              </div>
              <div className="w-px h-6 bg-border hidden md:block" />
              <div className="text-sm sm:text-lg font-semibold tracking-tight hidden md:block">
                {language === "ar" ? "أنظمة قضائية" : "Judicial Systems"}
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator - Hidden on mobile */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center gap-2 animate-bounce">
          <span className="text-xs text-muted-foreground">
            {language === "ar"
              ? "اكتشف كيف توفر المكاتب 156 ألف دولار/سنوياً"
              : "Discover how firms save $156K/year"}
          </span>
          <div className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex items-start justify-center p-2">
            <div className="w-1 h-2 bg-muted-foreground/50 rounded-full" />
          </div>
        </div>
      </div>
    </section>
  );
}
