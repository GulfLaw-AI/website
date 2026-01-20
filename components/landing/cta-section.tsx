"use client";

import React from "react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { CheckCircle2, ArrowRight, ArrowLeft } from "lucide-react";
import { useLanguage } from "@/lib/language-context";

export function CTASection() {
  const { language, dir, t } = useLanguage();
  const [formData, setFormData] = useState({
    organizationType: "",
    name: "",
    email: "",
    organization: "",
    attorneys: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const Arrow = dir === "rtl" ? ArrowLeft : ArrowRight;

  const benefits =
    language === "ar"
      ? [
          "أسعار المؤسسين (مثبتة لمدة 3 سنوات)",
          "تنفيذ ذو أولوية (تجاوز قائمة انتظار 6 أشهر)",
          "حزمة خدمات الهجرة (قيمة: $15K–$30K)",
          "مراجعات استراتيجية تنفيذية ربع سنوية",
          "مدخلات مباشرة على خارطة المنتج",
          "ضمان أجهزة ممتد (5 سنوات)",
        ]
      : [
          "Founder Pricing (locked for 3 years)",
          "Priority Implementation (skip 6-month waitlist)",
          "Migration Services Package (value: $15K–$30K)",
          "Quarterly Executive Strategy Reviews",
          "Direct Product Roadmap Input",
          "Extended Hardware Warranty (5 years)",
        ];

  const organizationTypes =
    language === "ar"
      ? ["مكتب محاماة", "جهة حكومية", "قسم قانوني مؤسسي", "مستثمر"]
      : ["Law Firm", "Government Agency", "Corporate Legal", "Investor"];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="early-access"
      className="py-16 sm:py-24 lg:py-32 bg-foreground text-background"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-start">
          {/* Left: Value Proposition */}
          <div>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight sm:text-4xl text-balance">
              {language === "ar"
                ? "انضم لبرنامج الوصول المبكر"
                : "Join the Early Access Program"}
            </h2>
            <p className="mt-3 sm:mt-4 text-base sm:text-lg text-background/70">
              {language === "ar"
                ? "توفر محدود لمكاتب المحاماة والجهات الحكومية الملتزمة بدمج أدواتها القانونية التقنية."
                : "Limited availability for law firms and government agencies committed to consolidating their legal tech stack."}
            </p>

            {/* Benefits */}
            <div className="mt-6 sm:mt-8 space-y-3 sm:space-y-4">
              {benefits.map((benefit) => (
                <div key={benefit} className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 sm:w-5 h-4 sm:h-5 text-background/80 flex-shrink-0 mt-0.5" />
                  <span className="text-sm sm:text-base text-background/90">{benefit}</span>
                </div>
              ))}
            </div>

            {/* Scarcity */}
            <div className="mt-6 sm:mt-8 p-3 sm:p-4 rounded-xl bg-background/10">
              <p className="text-xs sm:text-sm text-background/80 mb-2">
                {language === "ar" ? "القيمة الإجمالية: +$182,000" : "Total Value: $182,000+"}
              </p>
              <div className="flex flex-wrap gap-4 sm:gap-6 text-xs sm:text-sm">
                <div>
                  <span className="font-semibold">
                    {language === "ar" ? "مكاتب المحاماة:" : "Law Firms:"}
                  </span>
                  <span className="text-background/70 ms-2">
                    {language === "ar" ? "11 من 15 مقعداً" : "11 of 15 slots"}
                  </span>
                </div>
                <div>
                  <span className="font-semibold">
                    {language === "ar" ? "الحكومة:" : "Government:"}
                  </span>
                  <span className="text-background/70 ms-2">
                    {language === "ar" ? "4 من 5 مقاعد" : "4 of 5 slots"}
                  </span>
                </div>
              </div>
              <p className="text-[10px] sm:text-xs text-background/60 mt-2">
                {language === "ar"
                  ? "ينتهي البرنامج: 15 أبريل 2026"
                  : "Program Closes: April 15, 2026"}
              </p>
            </div>
          </div>

          {/* Right: Form */}
          <Card className="bg-background text-foreground">
            <CardContent className="p-4 sm:p-6 lg:p-8">
              {submitted ? (
                <div className="text-center py-6 sm:py-8">
                  <div className="w-12 sm:w-16 h-12 sm:h-16 bg-foreground/10 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                    <CheckCircle2 className="w-6 sm:w-8 h-6 sm:h-8 text-foreground" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-semibold mb-2">
                    {language === "ar" ? "تم استلام الطلب" : "Request Received"}
                  </h3>
                  <p className="text-sm sm:text-base text-muted-foreground">
                    {language === "ar"
                      ? "سنتواصل معك خلال 48 ساعة لجدولة مكالمة استراتيجية."
                      : "We'll be in touch within 48 hours to schedule your strategy call."}
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
                  <h3 className="text-base sm:text-lg font-semibold">
                    {language === "ar" ? "طلب الوصول المبكر" : "Request Early Access"}
                  </h3>

                  {/* Organization Type */}
                  <div className="space-y-2 sm:space-y-3">
                    <Label className="text-sm">
                      {language === "ar" ? "أنا:" : "I am a:"}
                    </Label>
                    <RadioGroup
                      value={formData.organizationType}
                      onValueChange={(value) =>
                        setFormData({ ...formData, organizationType: value })
                      }
                      className="grid grid-cols-2 gap-2"
                    >
                      {organizationTypes.map((type) => (
                        <div key={type} className="flex items-center space-x-2 rtl:space-x-reverse">
                          <RadioGroupItem value={type} id={type} />
                          <Label
                            htmlFor={type}
                            className="text-xs sm:text-sm font-normal cursor-pointer"
                          >
                            {type}
                          </Label>
                        </div>
                      ))}
                    </RadioGroup>
                  </div>

                  {/* Name */}
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-sm">
                      {language === "ar" ? "اسمك" : "Your Name"}
                    </Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder={language === "ar" ? "الاسم الكامل" : "Full name"}
                      required
                      className="text-sm"
                    />
                  </div>

                  {/* Email */}
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-sm">
                      {language === "ar" ? "البريد الإلكتروني" : "Email"}
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder={
                        language === "ar"
                          ? "you@organization.com"
                          : "you@organization.com"
                      }
                      required
                      className="text-sm"
                    />
                  </div>

                  {/* Organization */}
                  <div className="space-y-2">
                    <Label htmlFor="organization" className="text-sm">
                      {language === "ar" ? "اسم المؤسسة" : "Organization Name"}
                    </Label>
                    <Input
                      id="organization"
                      value={formData.organization}
                      onChange={(e) =>
                        setFormData({ ...formData, organization: e.target.value })
                      }
                      placeholder={
                        language === "ar" ? "مكتبك أو جهتك" : "Your firm or agency"
                      }
                      required
                      className="text-sm"
                    />
                  </div>

                  {/* Number of Attorneys */}
                  <div className="space-y-2">
                    <Label htmlFor="attorneys" className="text-sm">
                      {language === "ar"
                        ? "عدد المحترفين القانونيين"
                        : "Number of Legal Professionals"}
                    </Label>
                    <Input
                      id="attorneys"
                      type="number"
                      value={formData.attorneys}
                      onChange={(e) =>
                        setFormData({ ...formData, attorneys: e.target.value })
                      }
                      placeholder={language === "ar" ? "مثال: 50" : "e.g., 50"}
                      className="text-sm"
                    />
                  </div>

                  <Button
                    type="submit"
                    className="w-full rounded-full h-11 sm:h-12 text-sm sm:text-base"
                    size="lg"
                  >
                    {language === "ar" ? "إرسال الطلب" : "Submit Request"}
                    <Arrow className="ms-2 w-4 h-4" />
                  </Button>

                  <p className="text-[10px] sm:text-xs text-muted-foreground text-center">
                    {language === "ar"
                      ? "ماذا يحدث بعد ذلك: مكالمة استراتيجية خلال 48 ساعة، تحليل دمج مخصص، عرض مباشر مخصص لسير عملك"
                      : "What happens next: Strategy call within 48 hours, custom consolidation analysis, live demo tailored to your workflows"}
                  </p>
                </form>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
