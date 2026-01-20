"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { ArrowRight, ArrowLeft, AlertTriangle } from "lucide-react";
import { useLanguage } from "@/lib/language-context";

export function ProblemSection() {
  const { language, dir } = useLanguage();
  const [selectedItems, setSelectedItems] = useState<string[]>([]);

  const Arrow = dir === "rtl" ? ArrowLeft : ArrowRight;

  const techStackItems = [
    {
      id: "practice",
      label:
        language === "ar"
          ? "إدارة الممارسة (Clio, MyCase, Karpel)"
          : "Practice management (Clio, MyCase, Karpel)",
      cost: 2500,
    },
    {
      id: "research",
      label:
        language === "ar"
          ? "البحث القانوني (Lexis, Westlaw، قواعد بيانات محلية)"
          : "Legal research (Lexis, Westlaw, local databases)",
      cost: 1500,
    },
    {
      id: "documents",
      label:
        language === "ar"
          ? "إدارة المستندات (NetDocuments, iManage)"
          : "Document management (NetDocuments, iManage)",
      cost: 1200,
    },
    {
      id: "billing",
      label:
        language === "ar"
          ? "تتبع الوقت والفوترة"
          : "Time tracking & billing",
      cost: 800,
    },
    {
      id: "portal",
      label: language === "ar" ? "بوابة العملاء" : "Client portal",
      cost: 600,
    },
    {
      id: "calendar",
      label:
        language === "ar"
          ? "إدارة التقويم والمواعيد النهائية"
          : "Calendar/deadline management",
      cost: 400,
    },
    {
      id: "email",
      label:
        language === "ar"
          ? "تكامل البريد الإلكتروني"
          : "Email integration",
      cost: 300,
    },
    {
      id: "ai",
      label:
        language === "ar"
          ? "أدوات الذكاء الاصطناعي (ChatGPT، مساعدون قانونيون)"
          : "AI tools (ChatGPT, legal AI assistants)",
      cost: 500,
    },
    {
      id: "contracts",
      label: language === "ar" ? "قوالب العقود" : "Contract templates",
      cost: 400,
    },
    {
      id: "compliance",
      label: language === "ar" ? "تتبع الامتثال" : "Compliance tracking",
      cost: 600,
    },
  ];

  const toggleItem = (id: string) => {
    setSelectedItems((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const totalCost = selectedItems.reduce((acc, id) => {
    const item = techStackItems.find((item) => item.id === id);
    return acc + (item?.cost || 0);
  }, 0);

  const annualCost = totalCost * 12;
  const estimatedSavings = Math.round(annualCost * 0.65);

  return (
    <section id="problem" className="py-16 sm:py-24 lg:py-32 bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight sm:text-4xl text-balance">
            {language === "ar"
              ? "كم نظاماً تحتاج لإدارة ممارستك القانونية؟"
              : "How Many Systems Does It Take to Run Your Legal Practice?"}
          </h2>
          <p className="mt-3 sm:mt-4 text-base sm:text-lg text-muted-foreground">
            {language === "ar"
              ? "أحصِ أدواتك التقنية واكتشف التكاليف الخفية للتفتت."
              : "Count your tech stack and discover the hidden costs of fragmentation."}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12">
          {/* Interactive Quiz */}
          <Card className="border-border/50">
            <CardContent className="p-4 sm:p-6 lg:p-8">
              <h3 className="text-base sm:text-lg font-semibold mb-4 sm:mb-6">
                {language === "ar" ? "أحصِ أدواتك التقنية:" : "Count Your Tech Stack:"}
              </h3>
              <div className="space-y-2 sm:space-y-4">
                {techStackItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-3 p-2 sm:p-3 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer"
                    onClick={() => toggleItem(item.id)}
                  >
                    <Checkbox
                      id={item.id}
                      checked={selectedItems.includes(item.id)}
                      onCheckedChange={() => toggleItem(item.id)}
                    />
                    <label
                      htmlFor={item.id}
                      className="text-xs sm:text-sm cursor-pointer flex-1"
                    >
                      {item.label}
                    </label>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Results Panel */}
          <div className="space-y-4 sm:space-y-6">
            {/* Current Stack Analysis */}
            <Card className="border-destructive/20 bg-destructive/5">
              <CardContent className="p-4 sm:p-6 lg:p-8">
                <div className="flex items-center gap-2 text-destructive mb-3 sm:mb-4">
                  <AlertTriangle className="w-4 sm:w-5 h-4 sm:h-5" />
                  <h3 className="font-semibold text-sm sm:text-base">
                    {language === "ar"
                      ? "تحليل أدواتك التقنية الحالية"
                      : "Your Current Tech Stack Analysis"}
                  </h3>
                </div>
                <div className="space-y-2 sm:space-y-3 text-xs sm:text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">
                      {language === "ar" ? "الأنظمة المستخدمة:" : "Systems in use:"}
                    </span>
                    <span className="font-semibold">
                      {selectedItems.length}{" "}
                      {language === "ar" ? "منصات منفصلة" : "separate platforms"}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">
                      {language === "ar"
                        ? "تقدير التكلفة الشهرية:"
                        : "Monthly cost estimate:"}
                    </span>
                    <span className="font-semibold">
                      ${totalCost.toLocaleString()}/
                      {language === "ar" ? "شهر" : "month"}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">
                      {language === "ar" ? "التكلفة السنوية:" : "Annual cost:"}
                    </span>
                    <span className="font-semibold">
                      ${annualCost.toLocaleString()}/
                      {language === "ar" ? "سنة" : "year"}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">
                      {language === "ar" ? "فجوات التكامل:" : "Integration gaps:"}
                    </span>
                    <span className="font-semibold">
                      {Math.max(0, selectedItems.length - 1)}{" "}
                      {language === "ar" ? "تسليمات يدوية" : "manual handoffs"}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* GulfLaw Solution */}
            <Card className="border-foreground/10 bg-foreground text-background">
              <CardContent className="p-4 sm:p-6 lg:p-8">
                <h3 className="font-semibold mb-3 sm:mb-4 flex items-center gap-2 text-sm sm:text-base">
                  <span className="w-5 h-5 rounded-full bg-background/20 flex items-center justify-center text-xs">
                    ✓
                  </span>
                  {language === "ar" ? "مع دمج GulfLaw" : "With GulfLaw Consolidation"}
                </h3>
                <div className="space-y-2 sm:space-y-3 text-xs sm:text-sm">
                  <div className="flex justify-between">
                    <span className="text-background/70">
                      {language === "ar" ? "جميع الوظائف:" : "All functions:"}
                    </span>
                    <span className="font-semibold">
                      {language === "ar"
                        ? "منصة واحدة متكاملة"
                        : "One integrated platform"}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-background/70">
                      {language === "ar" ? "التوفير المقدر:" : "Estimated savings:"}
                    </span>
                    <span className="font-semibold text-base sm:text-lg">
                      ${estimatedSavings.toLocaleString()}/
                      {language === "ar" ? "سنة" : "year"}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-background/70">
                      {language === "ar" ? "فجوات التكامل:" : "Integration gaps:"}
                    </span>
                    <span className="font-semibold">
                      {language === "ar" ? "صفر (بنية موحدة)" : "Zero (unified architecture)"}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-background/70">
                      {language === "ar" ? "موقع البيانات:" : "Data location:"}
                    </span>
                    <span className="font-semibold">
                      {language === "ar"
                        ? "اختيارك (سحابي أو محلي)"
                        : "Your choice (cloud or on-premises)"}
                    </span>
                  </div>
                </div>
                <div className="mt-4 sm:mt-6 pt-3 sm:pt-4 border-t border-background/20">
                  <p className="text-[10px] sm:text-xs text-background/60 mb-3 sm:mb-4">
                    {language === "ar"
                      ? "مزايا إضافية: لا تبديل بين السياقات، مصدر واحد للحقيقة، فوترة موحدة، برنامج تدريب واحد"
                      : "Additional benefits: No context switching, single source of truth, unified billing, one training program"}
                  </p>
                  <Button
                    asChild
                    variant="secondary"
                    className="w-full rounded-full bg-background text-foreground hover:bg-background/90 text-sm"
                  >
                    <a href="#early-access" className="flex items-center justify-center gap-2">
                      {language === "ar"
                        ? "طلب الوصول المبكر — احصل على عرض مخصص"
                        : "Request Early Access — See Custom Proposal"}
                      <Arrow className="w-4 h-4" />
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
