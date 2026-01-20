"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Quote } from "lucide-react";
import { useLanguage } from "@/lib/language-context";

export function TestimonialsSection() {
  const { language, t } = useLanguage();

  const testimonials = [
    {
      quote:
        language === "ar"
          ? "دمجنا ستة أنظمة منفصلة في GulfLaw Nexus Cloud. انخفضت تكاليفنا التقنية الشهرية بمقدار 13,000 دولار، وأخيراً أصبح لفريقنا عرض موحد لكل ملف عميل."
          : "We consolidated six separate systems into GulfLaw Nexus Cloud. Our monthly tech costs dropped by $13,000, and our team finally has one unified view of every client matter.",
      author: language === "ar" ? "الشريك الإداري" : "Managing Partner",
      company:
        language === "ar"
          ? "مكتب محاماة 150 محامياً متخصص في الاندماج والاستحواذ"
          : "150-Attorney M&A Firm",
      location: language === "ar" ? "الكويت" : "Kuwait",
    },
    {
      quote:
        language === "ar"
          ? "إدارة الممارسة ثنائية اللغة كانت العامل الحاسم. عملاؤنا يتلقون تحديثات البوابة بالعربية، العقود تُنشأ بكلتا اللغتين في آن واحد، والتحقق من الامتثال يحدث في الوقت الفعلي. لا يوجد نظام آخر يفعل هذا."
          : "The bilingual practice management was the deciding factor. Our clients receive portal updates in Arabic, contracts are generated in both languages simultaneously, and compliance validation happens in real-time. No other system does this.",
      author: language === "ar" ? "شريك أول" : "Senior Partner",
      company:
        language === "ar" ? "ممارسة المصرفية والتمويل" : "Banking & Finance Practice",
      location: language === "ar" ? "الإمارات" : "UAE",
    },
    {
      quote:
        language === "ar"
          ? "سيادة البيانات كانت غير قابلة للتفاوض للعمل الحكومي. نشر GulfLaw المحلي يعني أن بياناتنا القضائية لا تغادر بنيتنا التحتية أبداً. تحكم كامل."
          : "Data sovereignty was non-negotiable for government work. GulfLaw's on-premises deployment means our judicial data never leaves our infrastructure. Complete control.",
      author: language === "ar" ? "المدير" : "Director",
      company:
        language === "ar" ? "الوحدة القانونية بوزارة العدل" : "Ministry of Justice Legal Unit",
      location: language === "ar" ? "دول مجلس التعاون" : "GCC",
    },
  ];

  const caseStudy = {
    title:
      language === "ar"
        ? "مكتب 150 محامياً (الكويت)"
        : "150-Attorney Firm (Kuwait)",
    before: {
      items: [
        {
          label: language === "ar" ? "إدارة ممارسة Clio" : "Clio practice management",
          cost: "$13,350/" + (language === "ar" ? "شهر" : "month"),
        },
        {
          label: language === "ar" ? "بحث قانوني Lexis" : "Lexis legal research",
          cost: "$2,100/" + (language === "ar" ? "شهر" : "month"),
        },
        {
          label: language === "ar" ? "إدارة المستندات" : "Document management",
          cost: "$1,800/" + (language === "ar" ? "شهر" : "month"),
        },
        {
          label: language === "ar" ? "بوابة العملاء (منفصلة)" : "Client portal (separate)",
          cost: "$900/" + (language === "ar" ? "شهر" : "month"),
        },
        {
          label: language === "ar" ? "تتبع الوقت" : "Time tracking",
          cost: "$750/" + (language === "ar" ? "شهر" : "month"),
        },
        {
          label:
            language === "ar"
              ? "أدوات الذكاء الاصطناعي (ChatGPT Plus)"
              : "AI tools (ChatGPT Plus)",
          cost: "$600/" + (language === "ar" ? "شهر" : "month"),
        },
      ],
      total: "$234,000/" + (language === "ar" ? "سنة" : "year"),
    },
    after: {
      savings: "$156,000/" + (language === "ar" ? "سنة" : "year"),
      benefits:
        language === "ar"
          ? [
              "صفر فجوات تكامل",
              "توليد عقود أسرع 94%",
              "احتفاظ بالعملاء أعلى 31%",
              "امتثال كامل لدول الخليج",
            ]
          : [
              "Zero integration gaps",
              "94% faster contract generation",
              "31% higher client retention",
              "Complete GCC compliance",
            ],
      roi:
        language === "ar"
          ? "780% العائد في السنة الأولى"
          : "780% Year 1 ROI",
    },
  };

  return (
    <section id="case-studies" className="py-16 sm:py-24 lg:py-32 bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight sm:text-4xl text-balance">
            {t("testimonials.title")}
          </h2>
          <p className="mt-3 sm:mt-4 text-base sm:text-lg text-muted-foreground">
            {t("testimonials.subtitle")}
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 mb-10 sm:mb-16">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="border-border/50 bg-background">
              <CardContent className="p-4 sm:p-6 lg:p-8">
                <Quote className="w-6 sm:w-8 h-6 sm:h-8 text-muted-foreground/30 mb-3 sm:mb-4" />
                <blockquote className="text-xs sm:text-sm leading-relaxed mb-4 sm:mb-6">
                  {'"'}
                  {testimonial.quote}
                  {'"'}
                </blockquote>
                <div className="pt-3 sm:pt-4 border-t border-border">
                  <p className="font-medium text-xs sm:text-sm">{testimonial.author}</p>
                  <p className="text-xs sm:text-sm text-muted-foreground">
                    {testimonial.company} ({testimonial.location})
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Case Study */}
        <Card className="border-border/50 bg-background overflow-hidden">
          <CardContent className="p-0">
            <div className="grid lg:grid-cols-2">
              {/* Before */}
              <div className="p-4 sm:p-6 lg:p-8 bg-muted/50">
                <h3 className="text-base sm:text-lg font-semibold mb-2">
                  {language === "ar" ? "دراسة حالة الدمج:" : "Consolidation Case Study:"}{" "}
                  {caseStudy.title}
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground mb-4 sm:mb-6">
                  {language === "ar" ? "الأدوات التقنية السابقة" : "Previous Tech Stack"}
                </p>
                <div className="space-y-2 sm:space-y-3">
                  {caseStudy.before.items.map((item) => (
                    <div key={item.label} className="flex justify-between text-xs sm:text-sm">
                      <span className="text-muted-foreground">{item.label}</span>
                      <span className="font-medium">{item.cost}</span>
                    </div>
                  ))}
                  <div className="pt-2 sm:pt-3 border-t border-border flex justify-between text-xs sm:text-sm">
                    <span className="font-semibold">
                      {language === "ar" ? "الإجمالي" : "Total"}
                    </span>
                    <span className="font-semibold text-destructive">
                      {caseStudy.before.total}
                    </span>
                  </div>
                </div>
              </div>

              {/* After */}
              <div className="p-4 sm:p-6 lg:p-8 bg-foreground text-background">
                <h3 className="text-base sm:text-lg font-semibold mb-2">
                  {language === "ar"
                    ? "بعد GulfLaw Nexus Cloud"
                    : "After GulfLaw Nexus Cloud"}
                </h3>
                <p className="text-xs sm:text-sm text-background/70 mb-4 sm:mb-6">
                  {language === "ar"
                    ? "جميع الوظائف مدمجة"
                    : "All functions consolidated"}
                </p>

                <div className="mb-4 sm:mb-6">
                  <p className="text-xs sm:text-sm text-background/70">
                    {language === "ar"
                      ? "التوفير المقدر في التكاليف"
                      : "Estimated cost savings"}
                  </p>
                  <p className="text-2xl sm:text-3xl font-semibold">
                    {caseStudy.after.savings}
                  </p>
                </div>

                <div className="space-y-2 mb-4 sm:mb-6">
                  {caseStudy.after.benefits.map((benefit) => (
                    <div key={benefit} className="flex items-center gap-2 text-xs sm:text-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-background" />
                      {benefit}
                    </div>
                  ))}
                </div>

                <div className="pt-3 sm:pt-4 border-t border-background/20">
                  <p className="text-xs sm:text-sm text-background/70">
                    {language === "ar" ? "العائد على الاستثمار" : "Return on Investment"}
                  </p>
                  <p className="text-xl sm:text-2xl font-semibold">{caseStudy.after.roi}</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
