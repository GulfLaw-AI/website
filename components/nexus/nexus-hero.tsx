"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, ArrowLeft, Sparkles, Clock, Globe, FileCheck } from "lucide-react";
import { useLanguage } from "@/lib/language-context";

export function NexusHero() {
  const { language, dir } = useLanguage();
  const Arrow = dir === "rtl" ? ArrowLeft : ArrowRight;

  const stats = [
    {
      icon: FileCheck,
      label:
        language === "ar"
          ? "يحل محل Clio + MyCase + Karpel + أدوات AI"
          : "Replaces Clio + MyCase + Karpel + AI tools",
    },
    {
      icon: Sparkles,
      label:
        language === "ar"
          ? "$156K/سنة متوسط التوفير"
          : "$156K/year average savings",
    },
    {
      icon: Clock,
      label: language === "ar" ? "عقود أسرع 94%" : "94% faster contracts",
    },
    {
      icon: Globe,
      label:
        language === "ar"
          ? "عربي + إنجليزي أصلي"
          : "Native Arabic + English",
    },
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-foreground text-background pt-20">
      {/* Subtle pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,_currentColor_1px,_transparent_1px),linear-gradient(to_bottom,_currentColor_1px,_transparent_1px)] bg-[size:4rem_4rem]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 py-16 sm:py-24 lg:px-8 lg:py-32">
        <div className="text-center max-w-4xl mx-auto">
          {/* Pre-headline */}
          <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 rounded-full bg-background/10 border border-background/20 mb-6 sm:mb-8">
            <span className="text-xs sm:text-sm font-medium text-background/80">
              {language === "ar" ? "نيكسس كلاود بريميوم" : "Nexus Cloud Premium"}
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl text-balance leading-tight">
            {language === "ar" ? (
              <>
                نظام إدارة الممارسة{" "}
                <span className="text-background/60">الذي يفكر</span>
              </>
            ) : (
              <>
                The Practice Management System{" "}
                <span className="text-background/60">That Thinks</span>
              </>
            )}
          </h1>

          {/* Subheadline */}
          <p className="mt-4 sm:mt-6 text-base sm:text-lg text-background/70 max-w-2xl mx-auto leading-relaxed text-pretty px-4">
            {language === "ar"
              ? "نيكسس كلاود يجمع بين إدارة الممارسة التقليدية ووكلاء الذكاء الاصطناعي المدمجين في كل سير عمل—حتى تصاغ العقود ذاتياً في 22 دقيقة، وتظهر السوابق في 30 ثانية، ولا تُفوَّت المواعيد النهائية أبداً، وتُسجَّل كل دقيقة قابلة للفوترة تلقائياً."
              : "Nexus Cloud combines traditional practice management with AI agents embedded in every workflow—so contracts draft themselves in 22 minutes, precedents appear in 30 seconds, deadlines never get missed, and every billable minute gets captured automatically."}
          </p>

          {/* Stats */}
          <div className="mt-8 sm:mt-10 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col items-center gap-2 p-3 sm:p-4 rounded-xl bg-background/5"
              >
                <stat.icon className="w-4 sm:w-5 h-4 sm:h-5 text-background/60" />
                <span className="text-xs sm:text-sm text-background/80 text-center">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="mt-8 sm:mt-12 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 px-4">
            <Button
              asChild
              size="lg"
              className="rounded-full px-6 sm:px-8 h-12 text-base bg-background text-foreground hover:bg-background/90 w-full sm:w-auto"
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
              className="rounded-full px-6 sm:px-8 h-12 text-base border-background/30 text-background hover:bg-background/10 bg-transparent w-full sm:w-auto"
            >
              <Link href="#comparison">
                {language === "ar"
                  ? "قارن مع PM التقليدي"
                  : "Compare vs. Traditional PM"}
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
