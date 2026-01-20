"use client";

import { createContext, useContext, useState, useEffect, type ReactNode } from "react";

type Language = "en" | "ar";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  dir: "ltr" | "rtl";
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>("en");

  useEffect(() => {
    const saved = localStorage.getItem("gulflaw-language") as Language;
    if (saved && (saved === "en" || saved === "ar")) {
      setLanguageState(saved);
    }
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem("gulflaw-language", lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  };

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  }, [language]);

  const t = (key: string): string => {
    const keys = key.split(".");
    let value: unknown = translations[language];
    for (const k of keys) {
      if (value && typeof value === "object") {
        value = (value as Record<string, unknown>)[k];
      } else {
        return key;
      }
    }
    return typeof value === "string" ? value : key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, dir: language === "ar" ? "rtl" : "ltr" }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}

// Translations
const translations: Record<Language, Record<string, unknown>> = {
  en: {
    nav: {
      products: "Products",
      solutions: "Solutions",
      pricing: "Pricing",
      about: "About",
      contact: "Contact",
      earlyAccess: "Request Early Access",
      nexusCloud: "Nexus Cloud",
      nexusCloudDesc: "AI-Native Practice Management",
      aiProducts: "AI Products",
      aiProductsDesc: "Specialized Legal LLMs",
      appliances: "Appliances",
      appliancesDesc: "Sovereign Infrastructure",
    },
    hero: {
      badge: "The Gulf's First AI-Native Legal Operating System",
      title: "One Platform. Total Practice Command.",
      subtitle: "Consolidate your legal tech stack into one sovereign platform. Practice management, AI agents, and GCC compliance in a unified system trusted by 47+ legal organizations.",
      cta: "Request Early Access",
      ctaSecondary: "See How It Works",
      stats: {
        organizations: "47+",
        organizationsLabel: "Legal Organizations",
        precedents: "1.2M+",
        precedentsLabel: "GCC Precedents",
        regulations: "240+",
        regulationsLabel: "Regulations Validated",
        accuracy: "99.7%",
        accuracyLabel: "Citation Accuracy",
      },
    },
    problem: {
      title: "The Hidden Cost of Tool Sprawl",
      subtitle: "Most GCC law firms run 8–12 disconnected legal tools. The result? Chaos that costs you clients.",
      problems: {
        silos: {
          title: "Data Silos",
          description: "Case notes in one system, billing in another, documents scattered across three platforms. No single source of truth.",
        },
        admin: {
          title: "Manual Admin Overload",
          description: "Partners spend 4+ hours daily on non-billable tasks. Associates drown in document formatting instead of legal analysis.",
        },
        compliance: {
          title: "Compliance Blind Spots",
          description: "Generic AI doesn't understand GCC regulations. One missed citation or outdated precedent can cost you the case—and your reputation.",
        },
        security: {
          title: "Security Gaps",
          description: "Sensitive client data flows through multiple vendors, each a potential breach point. You can't control what you don't own.",
        },
      },
      impact: {
        title: "The Real Impact",
        revenue: "Revenue leaked to administrative overhead",
        revenueValue: "23%",
        risk: "Higher malpractice risk from scattered systems",
        riskValue: "3.2×",
        time: "Average time lost per matter to tool-switching",
        timeValue: "2.4 hrs",
      },
    },
    solution: {
      title: "The GulfLaw Difference",
      subtitle: "Built for GCC Legal Professionals",
      features: {
        unified: {
          title: "Unified Intelligence",
          description: "Every function—practice management, AI research, document automation, billing—in one system with shared context. No more copy-paste between tools.",
        },
        sovereign: {
          title: "Sovereign Architecture",
          description: "Your data stays in your jurisdiction. On-premises options with hardware-enforced isolation. You control the keys.",
        },
        gcc: {
          title: "GCC-Native AI",
          description: "Our LLMs are trained on 1.2M+ GCC precedents across UAE, KSA, Qatar, Kuwait, Oman, and Bahrain. They understand your jurisdiction.",
        },
        compliant: {
          title: "Built-In Compliance",
          description: "240+ regulatory frameworks pre-validated. AI agents flag conflicts before they become problems. Complete audit trails.",
        },
      },
    },
    pricing: {
      title: "Simple, Transparent Pricing",
      subtitle: "Choose the tier that matches your firm's needs. All plans include core features.",
      tiers: {
        cloud: {
          name: "Cloud",
          price: "$299",
          period: "/attorney/month",
          description: "For firms ready to start their AI journey",
          features: [
            "AI Legal Research Assistant",
            "Document Drafting with Templates",
            "Basic Practice Management",
            "GCC-Hosted Cloud Infrastructure",
            "Email Support",
          ],
          cta: "Start Free Trial",
        },
        nexus: {
          name: "Nexus Cloud",
          price: "$599",
          period: "/attorney/month",
          popular: true,
          description: "For firms ready to consolidate their stack",
          features: [
            "Everything in Cloud, plus:",
            "Full Nexus Practice Management",
            "All AI Agents (Contracts, Research, Drafting)",
            "Client Portal & Intake Automation",
            "Advanced Analytics & Reporting",
            "Priority Support & Training",
          ],
          cta: "Request Demo",
        },
        sovereignty: {
          name: "Sovereignty",
          price: "Custom",
          period: "",
          description: "For firms requiring complete control",
          features: [
            "Everything in Nexus Cloud, plus:",
            "On-Premises Hardware Appliance",
            "Air-Gapped Deployment Option",
            "Custom LLM Fine-Tuning",
            "Dedicated Success Manager",
            "White-Glove Migration",
          ],
          cta: "Contact Sales",
        },
      },
      founder: {
        title: "Founder Access Program",
        description: "Join our founding members and lock in 40% lifetime discount. Limited to 50 firms.",
        cta: "Apply Now",
      },
    },
    testimonials: {
      title: "Trusted by Leading GCC Legal Teams",
      subtitle: "See what legal professionals across the Gulf are saying.",
    },
    faq: {
      title: "Common Questions About Consolidation",
      subtitle: "Everything you need to know about making the switch.",
    },
    cta: {
      title: "Ready to Consolidate Your Practice?",
      subtitle: "Join 47+ GCC legal organizations who have unified their operations.",
      form: {
        name: "Full Name",
        email: "Work Email",
        firm: "Firm Name",
        size: "Firm Size",
        sizes: {
          solo: "Solo (1 attorney)",
          small: "Small (2-10 attorneys)",
          medium: "Medium (11-50 attorneys)",
          large: "Large (51-200 attorneys)",
          enterprise: "Enterprise (200+ attorneys)",
        },
        interest: "Primary Interest",
        interests: {
          cloud: "Cloud Tier",
          nexus: "Nexus Cloud",
          sovereignty: "Sovereignty (On-Premises)",
          migration: "Migration Services",
          demo: "Just want a demo",
        },
        submit: "Request Early Access",
        submitting: "Submitting...",
      },
      benefits: {
        title: "What You Get",
        items: [
          "Priority access to new features",
          "40% lifetime discount (Founder Program)",
          "White-glove onboarding",
          "Direct line to product team",
        ],
      },
    },
    footer: {
      description: "The Gulf's first AI-native legal operating system. Purpose-built for GCC law firms, courts, and legal departments.",
      products: "Products",
      company: "Company",
      legal: "Legal",
      newsletter: {
        title: "Stay Updated",
        description: "Get the latest on GCC legal tech innovation.",
        placeholder: "Enter your email",
        subscribe: "Subscribe",
      },
      links: {
        nexusCloud: "Nexus Cloud",
        aiProducts: "AI Products",
        appliances: "Appliances",
        pricing: "Pricing",
        about: "About Us",
        careers: "Careers",
        contact: "Contact",
        blog: "Blog",
        privacy: "Privacy Policy",
        terms: "Terms of Service",
        security: "Security",
        compliance: "Compliance",
      },
      copyright: "© 2025 GulfLaw.AI. All rights reserved.",
    },
  },
  ar: {
    nav: {
      products: "المنتجات",
      solutions: "الحلول",
      pricing: "الأسعار",
      about: "عن الشركة",
      contact: "تواصل معنا",
      earlyAccess: "طلب الوصول المبكر",
      nexusCloud: "نيكسس كلاود",
      nexusCloudDesc: "إدارة الممارسة القانونية بالذكاء الاصطناعي",
      aiProducts: "منتجات الذكاء الاصطناعي",
      aiProductsDesc: "نماذج لغوية قانونية متخصصة",
      appliances: "الأجهزة",
      appliancesDesc: "بنية تحتية سيادية",
    },
    hero: {
      badge: "أول نظام تشغيل قانوني أصلي بالذكاء الاصطناعي في الخليج",
      title: "منصة واحدة. تحكم كامل بالممارسة.",
      subtitle: "ادمج جميع أدواتك القانونية في منصة سيادية واحدة. إدارة الممارسة والوكلاء الذكية والامتثال لدول مجلس التعاون في نظام موحد تثق به أكثر من 47 مؤسسة قانونية.",
      cta: "طلب الوصول المبكر",
      ctaSecondary: "شاهد طريقة العمل",
      stats: {
        organizations: "+47",
        organizationsLabel: "مؤسسة قانونية",
        precedents: "+1.2 مليون",
        precedentsLabel: "سابقة قضائية خليجية",
        regulations: "+240",
        regulationsLabel: "لائحة معتمدة",
        accuracy: "99.7%",
        accuracyLabel: "دقة الاستشهاد",
      },
    },
    problem: {
      title: "التكلفة الخفية لتعدد الأدوات",
      subtitle: "معظم مكاتب المحاماة الخليجية تستخدم 8-12 أداة قانونية منفصلة. النتيجة؟ فوضى تكلفك عملاءك.",
      problems: {
        silos: {
          title: "صوامع البيانات",
          description: "ملاحظات القضايا في نظام، والفواتير في آخر، والوثائق متناثرة عبر ثلاث منصات. لا يوجد مصدر واحد للحقيقة.",
        },
        admin: {
          title: "عبء العمل الإداري اليدوي",
          description: "يقضي الشركاء أكثر من 4 ساعات يومياً في مهام غير قابلة للفوترة. المحامون الجدد يغرقون في تنسيق المستندات بدلاً من التحليل القانوني.",
        },
        compliance: {
          title: "ثغرات الامتثال",
          description: "الذكاء الاصطناعي العام لا يفهم أنظمة دول الخليج. استشهاد واحد مفقود أو سابقة قديمة يمكن أن يكلفك القضية—وسمعتك.",
        },
        security: {
          title: "ثغرات أمنية",
          description: "بيانات العملاء الحساسة تمر عبر موردين متعددين، كل منهم نقطة اختراق محتملة. لا يمكنك التحكم فيما لا تملكه.",
        },
      },
      impact: {
        title: "الأثر الحقيقي",
        revenue: "إيرادات مهدرة على العبء الإداري",
        revenueValue: "23%",
        risk: "مخاطر أعلى للمسؤولية المهنية من الأنظمة المتفرقة",
        riskValue: "3.2×",
        time: "متوسط الوقت المهدر لكل قضية في التنقل بين الأدوات",
        timeValue: "2.4 ساعة",
      },
    },
    solution: {
      title: "تميز GulfLaw",
      subtitle: "مصمم للمحترفين القانونيين الخليجيين",
      features: {
        unified: {
          title: "ذكاء موحد",
          description: "كل وظيفة—إدارة الممارسة، البحث بالذكاء الاصطناعي، أتمتة المستندات، الفوترة—في نظام واحد بسياق مشترك. لا مزيد من النسخ واللصق بين الأدوات.",
        },
        sovereign: {
          title: "بنية سيادية",
          description: "بياناتك تبقى في نطاق ولايتك القضائية. خيارات محلية مع عزل معزز بالأجهزة. أنت تتحكم بالمفاتيح.",
        },
        gcc: {
          title: "ذكاء اصطناعي خليجي أصيل",
          description: "نماذجنا اللغوية مدربة على أكثر من 1.2 مليون سابقة خليجية من الإمارات والسعودية وقطر والكويت وعمان والبحرين. تفهم ولايتك القضائية.",
        },
        compliant: {
          title: "امتثال مدمج",
          description: "أكثر من 240 إطاراً تنظيمياً معتمداً مسبقاً. الوكلاء الذكية تنبه للتعارضات قبل أن تصبح مشاكل. سجلات مراجعة كاملة.",
        },
      },
    },
    pricing: {
      title: "أسعار بسيطة وشفافة",
      subtitle: "اختر المستوى الذي يناسب احتياجات مكتبك. جميع الخطط تشمل الميزات الأساسية.",
      tiers: {
        cloud: {
          name: "السحابي",
          price: "$299",
          period: "/محامي/شهر",
          description: "للمكاتب المستعدة لبدء رحلة الذكاء الاصطناعي",
          features: [
            "مساعد البحث القانوني بالذكاء الاصطناعي",
            "صياغة المستندات مع القوالب",
            "إدارة ممارسة أساسية",
            "بنية سحابية خليجية",
            "دعم عبر البريد الإلكتروني",
          ],
          cta: "ابدأ التجربة المجانية",
        },
        nexus: {
          name: "نيكسس كلاود",
          price: "$599",
          period: "/محامي/شهر",
          popular: true,
          description: "للمكاتب المستعدة لدمج أدواتها",
          features: [
            "كل ما في السحابي، بالإضافة إلى:",
            "إدارة ممارسة نيكسس الكاملة",
            "جميع الوكلاء الذكية (العقود، البحث، الصياغة)",
            "بوابة العملاء وأتمتة الاستقبال",
            "تحليلات وتقارير متقدمة",
            "دعم وتدريب ذو أولوية",
          ],
          cta: "طلب عرض توضيحي",
        },
        sovereignty: {
          name: "السيادة",
          price: "مخصص",
          period: "",
          description: "للمكاتب التي تتطلب تحكماً كاملاً",
          features: [
            "كل ما في نيكسس كلاود، بالإضافة إلى:",
            "جهاز محلي",
            "خيار النشر المعزول",
            "تخصيص النموذج اللغوي",
            "مدير نجاح مخصص",
            "هجرة بخدمة متميزة",
          ],
          cta: "تواصل مع المبيعات",
        },
      },
      founder: {
        title: "برنامج الوصول للمؤسسين",
        description: "انضم للأعضاء المؤسسين واحصل على خصم 40% مدى الحياة. محدود لـ 50 مكتباً.",
        cta: "تقدم الآن",
      },
    },
    testimonials: {
      title: "موثوق من قبل فرق قانونية خليجية رائدة",
      subtitle: "اطلع على ما يقوله المحترفون القانونيون في الخليج.",
    },
    faq: {
      title: "أسئلة شائعة حول الدمج",
      subtitle: "كل ما تحتاج معرفته لاتخاذ قرار التحول.",
    },
    cta: {
      title: "مستعد لدمج ممارستك؟",
      subtitle: "انضم لأكثر من 47 مؤسسة قانونية خليجية وحدت عملياتها.",
      form: {
        name: "الاسم الكامل",
        email: "البريد الإلكتروني للعمل",
        firm: "اسم المكتب",
        size: "حجم المكتب",
        sizes: {
          solo: "فردي (محامي واحد)",
          small: "صغير (2-10 محامين)",
          medium: "متوسط (11-50 محامياً)",
          large: "كبير (51-200 محامياً)",
          enterprise: "مؤسسي (200+ محامياً)",
        },
        interest: "الاهتمام الرئيسي",
        interests: {
          cloud: "المستوى السحابي",
          nexus: "نيكسس كلاود",
          sovereignty: "السيادة (محلي)",
          migration: "خدمات الهجرة",
          demo: "أريد عرضاً توضيحياً فقط",
        },
        submit: "طلب الوصول المبكر",
        submitting: "جاري الإرسال...",
      },
      benefits: {
        title: "ما ستحصل عليه",
        items: [
          "أولوية الوصول للميزات الجديدة",
          "خصم 40% مدى الحياة (برنامج المؤسسين)",
          "تأهيل بخدمة متميزة",
          "خط مباشر لفريق المنتج",
        ],
      },
    },
    footer: {
      description: "أول نظام تشغيل قانوني أصلي بالذكاء الاصطناعي في الخليج. مصمم خصيصاً لمكاتب المحاماة والمحاكم والأقسام القانونية الخليجية.",
      products: "المنتجات",
      company: "الشركة",
      legal: "القانونية",
      newsletter: {
        title: "ابق على اطلاع",
        description: "احصل على آخر أخبار التقنية القانونية الخليجية.",
        placeholder: "أدخل بريدك الإلكتروني",
        subscribe: "اشترك",
      },
      links: {
        nexusCloud: "نيكسس كلاود",
        aiProducts: "منتجات الذكاء الاصطناعي",
        appliances: "الأجهزة",
        pricing: "الأسعار",
        about: "عن الشركة",
        careers: "الوظائف",
        contact: "تواصل معنا",
        blog: "المدونة",
        privacy: "سياسة الخصوصية",
        terms: "شروط الخدمة",
        security: "الأمان",
        compliance: "الامتثال",
      },
      copyright: "© 2025 GulfLaw.AI. جميع الحقوق محفوظة.",
    },
  },
};

export { translations };
