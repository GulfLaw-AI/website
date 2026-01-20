"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, ArrowLeft, Database, Target, Globe, Layers } from "lucide-react";
import { useLanguage } from "@/lib/language-context";

export function AIProductsHero() {
  const { language, dir } = useLanguage();
  const Arrow = dir === "rtl" ? ArrowLeft : ArrowRight;

  const stats = [
    {
      icon: Database,
      label: language === "ar" ? "+1.2 مليون سابقة خليجية" : "1.2M+ GCC precedents",
    },
    {
      icon: Target,
      label: language === "ar" ? "99.2% دقة الامتثال" : "99.2% compliance accuracy",
    },
    {
      icon: Globe,
      label: language === "ar" ? "ثنائي اللغة عربي + إنجليزي" : "Bilingual Arabic + English",
    },
    {
      icon: Layers,
      label: language === "ar" ? "جميع مستويات النشر" : "All deployment tiers",
    },
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background pt-20">
      {/* Subtle gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-muted via-background to-background" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 py-16 sm:py-24 lg:px-8 lg:py-32">
        <div className="text-center max-w-4xl mx-auto">
          {/* Pre-headline */}
          <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 rounded-full bg-muted border border-border mb-6 sm:mb-8">
            <span className="text-xs sm:text-sm font-medium text-muted-foreground">
              {language === "ar" ? "منتجات GulfLaw الذكية" : "GulfLaw AI Products"}
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl text-balance leading-tight">
            {language === "ar" ? (
              <>
                ثلاثة عقول قانونية.{" "}
                <span className="text-muted-foreground">منصة واحدة.</span>
              </>
            ) : (
              <>
                Three Legal Minds.{" "}
                <span className="text-muted-foreground">One Platform.</span>
              </>
            )}
          </h1>

          {/* Subheadline */}
          <p className="mt-4 sm:mt-6 text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed text-pretty px-4">
            {language === "ar"
              ? "الذكاء الاصطناعي العام تدرب على الإنترنت بأكمله. نماذج GulfLaw اللغوية المتخصصة تدربت حصرياً على مجالها—القانون التجاري للقطاع الخاص، المشتريات الحكومية، أو المنطق القضائي. النتيجة: مخرجات دقيقة لدرجة أنها تبدو كأنها من شريكك الأول."
              : "Generic AI was trained on the entire internet. GulfLaw's specialized LLMs were trained exclusively on their domain—Private Sector commercial law, Government procurement, or Judicial reasoning. The result: outputs so accurate, they sound like they came from your senior partner."}
          </p>

          {/* Stats */}
          <div className="mt-8 sm:mt-10 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col items-center gap-2 p-3 sm:p-4 rounded-xl bg-muted/50"
              >
                <stat.icon className="w-4 sm:w-5 h-4 sm:h-5 text-muted-foreground" />
                <span className="text-xs sm:text-sm text-center">{stat.label}</span>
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
                {language === "ar" ? "طلب الوصول المبكر" : "Request Early Access"}
                <Arrow className="w-4 h-4" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="rounded-full px-6 sm:px-8 h-12 text-base bg-transparent w-full sm:w-auto"
            >
              <Link href="#comparison">
                {language === "ar" ? "قارن النماذج اللغوية" : "Compare LLMs"}
              </Link>
            </Button>
          </div>
        </div>

        {/* Visual Diagram - Hidden on mobile for cleaner view */}
        <div className="mt-16 sm:mt-20 hidden sm:flex justify-center">
          <div className="relative">
            {/* Core */}
            <div className="w-40 sm:w-48 h-40 sm:h-48 rounded-full border-2 border-border flex items-center justify-center bg-background">
              <div className="text-center">
                <div className="font-semibold text-sm sm:text-base">
                  {language === "ar" ? "GulfLaw الأساسي" : "GulfLaw Core"}
                </div>
                <div className="text-xs text-muted-foreground mt-1">
                  {language === "ar" ? "النموذج الأساسي" : "Foundation Model"}
                </div>
                <div className="text-xs text-muted-foreground">
                  {language === "ar" ? "+1.2 مليون سابقة" : "1.2M+ Precedents"}
                </div>
              </div>
            </div>
            {/* Branches */}
            <div className="absolute -left-24 sm:-left-32 top-1/2 -translate-y-1/2 w-20 sm:w-24 h-20 sm:h-24 rounded-xl border border-border bg-muted/50 flex items-center justify-center">
              <div className="text-center">
                <div className="text-xs font-medium">
                  {language === "ar" ? "القطاع" : "Private"}
                </div>
                <div className="text-xs font-medium">
                  {language === "ar" ? "الخاص" : "Sector"}
                </div>
              </div>
            </div>
            <div className="absolute -right-24 sm:-right-32 top-1/2 -translate-y-1/2 w-20 sm:w-24 h-20 sm:h-24 rounded-xl border border-border bg-muted/50 flex items-center justify-center">
              <div className="text-center">
                <div className="text-xs font-medium">
                  {language === "ar" ? "النموذج" : "Judicial"}
                </div>
                <div className="text-xs font-medium">
                  {language === "ar" ? "القضائي" : "LLM"}
                </div>
              </div>
            </div>
            <div className="absolute left-1/2 -translate-x-1/2 -bottom-16 sm:-bottom-20 w-20 sm:w-24 h-20 sm:h-24 rounded-xl border border-border bg-muted/50 flex items-center justify-center">
              <div className="text-center">
                <div className="text-xs font-medium">
                  {language === "ar" ? "النموذج" : "Government"}
                </div>
                <div className="text-xs font-medium">
                  {language === "ar" ? "الحكومي" : "LLM"}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
