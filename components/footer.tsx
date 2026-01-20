"use client";

import Link from "next/link";
import Image from "next/image";
import { useLanguage } from "@/lib/language-context";

export function Footer() {
  const { t, dir } = useLanguage();

  const footerLinks = {
    products: [
      { name: t("footer.links.nexusCloud"), href: "/nexus-cloud" },
      { name: t("footer.links.aiProducts"), href: "/ai-products" },
      { name: t("footer.links.appliances"), href: "/appliances" },
      { name: t("footer.links.pricing"), href: "/#pricing" },
    ],
    company: [
      { name: t("footer.links.about"), href: "/#about" },
      { name: t("footer.links.careers"), href: "#" },
      { name: t("footer.links.contact"), href: "/#contact" },
      { name: t("footer.links.blog"), href: "#" },
    ],
    legal: [
      { name: t("footer.links.privacy"), href: "#" },
      { name: t("footer.links.terms"), href: "#" },
      { name: t("footer.links.security"), href: "#" },
      { name: t("footer.links.compliance"), href: "#" },
    ],
  };

  return (
    <footer className="bg-foreground text-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12 sm:py-16 lg:px-8 lg:py-24">
        <div className="grid grid-cols-2 gap-8 lg:grid-cols-5">
          {/* Brand */}
          <div className="col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-6">
              <Image
                src="/logo.png"
                alt="GulfLaw.AI Logo"
                width={40}
                height={40}
                className="w-10 h-10 invert"
              />
              <span className="font-semibold text-lg tracking-tight">
                GulfLaw.AI
              </span>
            </Link>
            <p className="text-sm text-background/60 max-w-xs leading-relaxed">
              {t("footer.description")}
            </p>
            <div className="mt-6 flex gap-4">
              <span className="text-xs text-background/40">
                {dir === "rtl" ? "تقنية قيد براءة الاختراع" : "Patent-Pending Technology"}
              </span>
            </div>
          </div>

          {/* Products */}
          <div>
            <h3 className="text-sm font-semibold mb-4">
              {t("footer.products")}
            </h3>
            <ul className="space-y-3">
              {footerLinks.products.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-background/60 hover:text-background transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-sm font-semibold mb-4">
              {t("footer.company")}
            </h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-background/60 hover:text-background transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-sm font-semibold mb-4">{t("footer.legal")}</h3>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-background/60 hover:text-background transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 sm:mt-16 pt-8 border-t border-background/10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <p className="text-sm text-background/40">{t("footer.copyright")}</p>
          <div className="flex flex-wrap gap-2 sm:gap-4 text-xs sm:text-sm text-background/40">
            <span>
              {dir === "rtl"
                ? "متوافق مع قانون الإمارات 45/2021"
                : "UAE Law 45/2021 Compliant"}
            </span>
            <span>•</span>
            <span>
              {dir === "rtl"
                ? "متوافق مع نظام السعودية PDPL"
                : "KSA PDPL Compliant"}
            </span>
            <span>•</span>
            <span>
              {dir === "rtl"
                ? "متوافق مع قانون الكويت 32/2021"
                : "Kuwait Law 32/2021 Compliant"}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
