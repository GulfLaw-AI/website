"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, ArrowLeft, Shield, Cpu, Lock, Building } from "lucide-react";
import { useLanguage } from "@/lib/language-context";

export function AppliancesHero() {
  const { language, dir } = useLanguage();
  const Arrow = dir === "rtl" ? ArrowLeft : ArrowRight;

  const stats = [
    {
      icon: Shield,
      label:
        language === "ar" ? "بنية قيد براءة الاختراع" : "Patent-Pending Architecture",
    },
    {
      icon: Cpu,
      label:
        language === "ar"
          ? "مصمم لظروف الخليج"
          : "Designed for Gulf Conditions",
    },
    {
      icon: Lock,
      label:
        language === "ar"
          ? "تشفير معزز بالأجهزة"
          : "Hardware-Enforced Encryption",
    },
    {
      icon: Building,
      label:
        language === "ar" ? "+47 مؤسسة منشورة" : "47+ Organizations Deployed",
    },
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-foreground text-background pt-20">
      {/* Grid pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,_currentColor_1px,_transparent_1px),linear-gradient(to_bottom,_currentColor_1px,_transparent_1px)] bg-[size:6rem_6rem]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 py-16 sm:py-24 lg:px-8 lg:py-32">
        <div className="text-center max-w-4xl mx-auto">
          {/* Pre-headline */}
          <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 rounded-full bg-background/10 border border-background/20 mb-6 sm:mb-8">
            <span className="text-xs sm:text-sm font-medium text-background/80">
              {language === "ar"
                ? "أجهزة GulfLaw (قيد براءة الاختراع)"
                : "GulfLaw Appliances (Patent-Pending)"}
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl text-balance leading-tight">
            {language === "ar" ? (
              <>
                الأجهزة التي{" "}
                <span className="text-background/60">تضمن السيادة</span>
              </>
            ) : (
              <>
                The Hardware That{" "}
                <span className="text-background/60">Guarantees Sovereignty</span>
              </>
            )}
          </h1>

          {/* Subheadline */}
          <p className="mt-4 sm:mt-6 text-base sm:text-lg text-background/70 max-w-2xl mx-auto leading-relaxed text-pretty px-4">
            {language === "ar"
              ? "GL-203، GL-302، و GL-401 ليست مجرد خوادم—إنها أجهزة ذكاء اصطناعي قانوني مصممة خصيصاً داخلياً للخليج. عزل بيانات معزز بالأجهزة. نشر قابل للعزل الكامل. بياناتك لا تغادر جدرانك الأربعة أبداً."
              : "GL-203, GL-302, and GL-401 aren't just servers—they're purpose-built legal AI appliances engineered in-house for the Gulf. Hardware-enforced data isolation. Air-gappable deployment. Your data never leaves your four walls."}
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
                {language === "ar" ? "طلب ورقة المواصفات" : "Request Spec Sheet"}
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
                {language === "ar" ? "قارن الأجهزة" : "Compare Appliances"}
              </Link>
            </Button>
          </div>

          {/* Visual - Hidden on small mobile */}
          <div className="mt-16 sm:mt-20 hidden sm:flex justify-center">
            <div className="relative w-64 sm:w-80 h-40 sm:h-48 rounded-2xl border border-background/20 bg-background/5 flex items-center justify-center">
              <div className="text-center">
                <div className="text-xl sm:text-2xl font-semibold mb-1">GL-302</div>
                <div className="text-xs sm:text-sm text-background/60">
                  {language === "ar" ? "جهاز المؤسسات" : "Enterprise Appliance"}
                </div>
                <div className="mt-4 flex justify-center gap-2">
                  {[...Array(8)].map((_, i) => (
                    <div key={i} className="w-2 h-2 rounded-full bg-background/30" />
                  ))}
                </div>
              </div>
              {/* Decorative elements */}
              <div className="absolute top-4 left-4 w-3 h-3 rounded-full bg-background/20" />
              <div className="absolute top-4 right-4 w-8 h-1 rounded-full bg-background/20" />
              <div className="absolute bottom-4 left-4 w-12 h-1 rounded-full bg-background/20" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
