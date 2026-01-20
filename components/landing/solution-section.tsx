"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Cloud, Server, Shield, Cpu, Users, Zap } from "lucide-react";
import { useLanguage } from "@/lib/language-context";

export function SolutionSection() {
  const { language } = useLanguage();

  const tiers = [
    {
      name: language === "ar" ? "اشتراك سحابي" : "Cloud Subscription",
      icon: Cloud,
      description: language === "ar" ? "أدوات الذكاء الاصطناعي فقط" : "AI Tools Only",
      features:
        language === "ar"
          ? [
              "5 وكلاء ذكاء اصطناعي",
              "3 نماذج لغوية",
              "+1.2 مليون سابقة",
              "بنية سحابية خليجية",
            ]
          : [
              "5 AI Agents",
              "All 3 LLMs",
              "1.2M+ Precedents",
              "GCC Cloud Infrastructure",
            ],
      highlight: language === "ar" ? "بداية سريعة" : "Fast Start",
      setup: language === "ar" ? "48 ساعة" : "48 hours",
      bestFor:
        language === "ar"
          ? "تجربة الذكاء الاصطناعي، اختبار سير العمل، المكاتب ذات الميزانية المحدودة"
          : "Piloting AI, Testing workflows, Budget-conscious firms",
    },
    {
      name: language === "ar" ? "نيكسس كلاود بريميوم" : "Nexus Cloud Premium",
      icon: Server,
      description:
        language === "ar"
          ? "ذكاء اصطناعي + إدارة ممارسة"
          : "AI + Practice Management",
      features:
        language === "ar"
          ? [
              "كل ما في السحابي",
              "إدارة ممارسة كاملة",
              "إدارة القضايا/الملفات",
              "بوابة العملاء",
              "الوقت والفوترة",
              "تنسيق متقدم (أسرع 10 مرات)",
            ]
          : [
              "Everything in Cloud",
              "Full Practice Management",
              "Case/matter management",
              "Client portal",
              "Time & billing",
              "Advanced orchestration (10x faster)",
            ],
      highlight: language === "ar" ? "حل متكامل" : "Complete Solution",
      featured: true,
      setup: language === "ar" ? "1-2 أسبوع" : "1–2 weeks",
      bestFor:
        language === "ar"
          ? "دمج الأدوات التقنية، معظم مكاتب المحاماة، 25-500 محامي"
          : "Consolidating tech stack, Most law firms, 25–500 attorneys",
    },
    {
      name: language === "ar" ? "السيادة (محلي)" : "Sovereignty (On-Prem)",
      icon: Shield,
      description:
        language === "ar"
          ? "النظام الكامل + أجهزتك"
          : "Full Stack + Your Hardware",
      features:
        language === "ar"
          ? [
              "كل ما في نيكسس كلاود",
              "صفر اعتماد على السحابة",
              "عزل معزز بالأجهزة",
              "قابل للعزل الكامل",
              "أنت تتحكم بمفاتيح التشفير",
            ]
          : [
              "Everything in Nexus Cloud",
              "Zero Cloud Dependencies",
              "Hardware-enforced isolation",
              "Air-gappable",
              "You control encryption keys",
            ],
      highlight: language === "ar" ? "أقصى تحكم" : "Maximum Control",
      setup: language === "ar" ? "2-4 أسابيع" : "2–4 weeks",
      bestFor:
        language === "ar"
          ? "المكاتب المنظمة، الجهات الحكومية، الممارسات الكبيرة، الملكية الفكرية الحساسة"
          : "Regulated firms, Government, Large practices, Sensitive IP",
    },
  ];

  const coreFeatures = [
    {
      icon: Cpu,
      title: language === "ar" ? "5 وكلاء ذكاء اصطناعي" : "5 AI Agents",
      description:
        language === "ar"
          ? "وكلاء العقود والبحث والتقاضي والتواصل والفوترة يعملون معاً"
          : "Contract, Research, Litigation, Communication, and Billing agents working together",
    },
    {
      icon: Users,
      title: language === "ar" ? "3 نماذج لغوية متخصصة" : "3 Specialized LLMs",
      description:
        language === "ar"
          ? "نماذج القطاع الخاص والحكومة والقضاء مدربة على بيانات متخصصة"
          : "Private Sector, Government, and Judicial models trained on domain-specific data",
    },
    {
      icon: Zap,
      title: language === "ar" ? "+1.2 مليون سابقة خليجية" : "1.2M+ GCC Precedents",
      description:
        language === "ar"
          ? "الكويت، الإمارات، السعودية، البحرين، عمان، قطر—كلها مفهرسة وقابلة للبحث"
          : "Kuwait, UAE, KSA, Bahrain, Oman, Qatar—all indexed and searchable",
    },
  ];

  return (
    <section id="solutions" className="py-16 sm:py-24 lg:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight sm:text-4xl text-balance">
            {language === "ar"
              ? "منصة واحدة. ثلاث خيارات نشر. تحكم كامل."
              : "One Platform. Three Deployment Options. Complete Control."}
          </h2>
          <p className="mt-3 sm:mt-4 text-base sm:text-lg text-muted-foreground">
            {language === "ar"
              ? "اختر مستوى التكامل الذي يناسب احتياجات مؤسستك."
              : "Choose the level of integration that fits your organization's needs."}
          </p>
        </div>

        {/* Core Features */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 mb-10 sm:mb-16">
          {coreFeatures.map((feature) => (
            <Card key={feature.title} className="border-border/50 bg-muted/30">
              <CardContent className="p-4 sm:p-6">
                <feature.icon className="w-6 sm:w-8 h-6 sm:h-8 mb-3 sm:mb-4 text-foreground" />
                <h3 className="font-semibold mb-2 text-sm sm:text-base">
                  {feature.title}
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Tier Cards */}
        <div className="grid lg:grid-cols-3 gap-4 sm:gap-6">
          {tiers.map((tier) => (
            <Card
              key={tier.name}
              className={`relative overflow-hidden ${
                tier.featured
                  ? "border-foreground bg-foreground text-background"
                  : "border-border/50"
              }`}
            >
              {tier.featured && (
                <div className="absolute top-0 right-0 bg-background text-foreground px-3 py-1 text-xs font-medium">
                  {language === "ar" ? "الأكثر شيوعاً" : "Most Popular"}
                </div>
              )}
              <CardContent className="p-4 sm:p-6 lg:p-8">
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className={`w-8 sm:w-10 h-8 sm:h-10 rounded-xl flex items-center justify-center ${
                      tier.featured ? "bg-background/20" : "bg-muted"
                    }`}
                  >
                    <tier.icon className="w-4 sm:w-5 h-4 sm:h-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-sm sm:text-base">
                      {tier.name}
                    </h3>
                    <p
                      className={`text-xs sm:text-sm ${
                        tier.featured ? "text-background/70" : "text-muted-foreground"
                      }`}
                    >
                      {tier.description}
                    </p>
                  </div>
                </div>

                <div
                  className={`inline-block px-3 py-1 rounded-full text-xs font-medium mb-4 sm:mb-6 ${
                    tier.featured
                      ? "bg-background/20 text-background"
                      : "bg-muted text-foreground"
                  }`}
                >
                  {tier.highlight}
                </div>

                <ul className="space-y-2 sm:space-y-3 mb-4 sm:mb-6">
                  {tier.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2 text-xs sm:text-sm"
                    >
                      <span
                        className={`mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0 ${
                          tier.featured ? "bg-background" : "bg-foreground"
                        }`}
                      />
                      {feature}
                    </li>
                  ))}
                </ul>

                <div
                  className={`pt-3 sm:pt-4 border-t text-xs sm:text-sm ${
                    tier.featured ? "border-background/20" : "border-border"
                  }`}
                >
                  <div className="flex justify-between mb-2">
                    <span
                      className={
                        tier.featured ? "text-background/70" : "text-muted-foreground"
                      }
                    >
                      {language === "ar" ? "وقت الإعداد:" : "Setup Time:"}
                    </span>
                    <span className="font-medium">{tier.setup}</span>
                  </div>
                  <p
                    className={`text-[10px] sm:text-xs ${
                      tier.featured ? "text-background/60" : "text-muted-foreground"
                    }`}
                  >
                    {language === "ar" ? "الأفضل لـ:" : "Best for:"} {tier.bestFor}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
