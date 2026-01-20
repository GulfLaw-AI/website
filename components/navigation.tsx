"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Menu, X, ChevronDown, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/lib/language-context";

export function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const { language, setLanguage, t, dir } = useLanguage();

  const navigation = [
    {
      name: t("nav.products"),
      href: "#",
      children: [
        {
          name: t("nav.nexusCloud"),
          href: "/nexus-cloud",
          description: t("nav.nexusCloudDesc"),
        },
        {
          name: t("nav.aiProducts"),
          href: "/ai-products",
          description: t("nav.aiProductsDesc"),
        },
        {
          name: t("nav.appliances"),
          href: "/appliances",
          description: t("nav.appliancesDesc"),
        },
      ],
    },
    { name: t("nav.solutions"), href: "/#solutions" },
    { name: t("nav.pricing"), href: "/#pricing" },
    { name: t("nav.about"), href: "/#about" },
  ];

  const toggleLanguage = () => {
    setLanguage(language === "en" ? "ar" : "en");
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 sm:py-4 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 sm:gap-3">
          <Image
            src="/logo.png"
            alt="GulfLaw.AI Logo"
            width={36}
            height={36}
            className="w-8 h-8 sm:w-10 sm:h-10"
          />
          <span className="font-semibold text-base sm:text-lg tracking-tight">
            GulfLaw.AI
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex lg:items-center lg:gap-8">
          {navigation.map((item) => (
            <div
              key={item.name}
              className="relative"
              onMouseEnter={() => item.children && setOpenDropdown(item.name)}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              {item.children ? (
                <button className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors">
                  {item.name}
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${dir === "rtl" ? "rotate-180" : ""}`}
                  />
                </button>
              ) : (
                <Link
                  href={item.href}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  {item.name}
                </Link>
              )}

              {/* Dropdown */}
              {item.children && openDropdown === item.name && (
                <div
                  className={`absolute top-full pt-2 w-64 ${dir === "rtl" ? "right-0" : "left-0"}`}
                >
                  <div className="bg-card rounded-xl shadow-lg border border-border p-2">
                    {item.children.map((child) => (
                      <Link
                        key={child.name}
                        href={child.href}
                        className="block px-4 py-3 rounded-lg hover:bg-muted transition-colors"
                      >
                        <div className="font-medium text-sm">{child.name}</div>
                        <div className="text-xs text-muted-foreground">
                          {child.description}
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* CTA Buttons & Language Switcher */}
        <div className="hidden lg:flex lg:items-center lg:gap-4">
          {/* Language Switcher */}
          <button
            onClick={toggleLanguage}
            className="flex items-center gap-2 px-3 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors rounded-lg hover:bg-muted"
            aria-label={
              language === "en" ? "Switch to Arabic" : "التبديل إلى الإنجليزية"
            }
          >
            <Globe className="w-4 h-4" />
            <span className="font-medium">
              {language === "en" ? "العربية" : "English"}
            </span>
          </button>

          <Link
            href="/#contact"
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            {t("nav.contact")}
          </Link>
          <Button asChild size="sm" className="rounded-full px-6">
            <Link href="/#early-access">{t("nav.earlyAccess")}</Link>
          </Button>
        </div>

        {/* Mobile: Language Switcher & Menu Button */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            onClick={toggleLanguage}
            className="p-2 text-muted-foreground hover:text-foreground transition-colors rounded-lg hover:bg-muted"
            aria-label={
              language === "en" ? "Switch to Arabic" : "التبديل إلى الإنجليزية"
            }
          >
            <Globe className="w-5 h-5" />
          </button>
          <button
            type="button"
            className="p-2 -m-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-background border-b border-border">
          <div className="px-4 sm:px-6 py-4 space-y-4">
            {navigation.map((item) => (
              <div key={item.name}>
                {item.children ? (
                  <div className="space-y-2">
                    <span className="text-sm font-medium">{item.name}</span>
                    <div
                      className={`${dir === "rtl" ? "pr-4" : "pl-4"} space-y-2`}
                    >
                      {item.children.map((child) => (
                        <Link
                          key={child.name}
                          href={child.href}
                          className="block text-sm text-muted-foreground hover:text-foreground py-2"
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          {child.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : (
                  <Link
                    href={item.href}
                    className="block text-sm text-muted-foreground hover:text-foreground py-2"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                )}
              </div>
            ))}
            <div className="pt-4 border-t border-border space-y-3">
              {/* Mobile Language Indicator */}
              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <span>{language === "en" ? "Language" : "اللغة"}</span>
                <button
                  onClick={toggleLanguage}
                  className="font-medium text-foreground"
                >
                  {language === "en" ? "العربية" : "English"}
                </button>
              </div>
              <Button asChild className="w-full rounded-full">
                <Link
                  href="/#early-access"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {t("nav.earlyAccess")}
                </Link>
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
