import React from "react"
import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { Tajawal, Zain } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { LanguageProvider } from "@/lib/language-context";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const tajawal = Tajawal({
  subsets: ["arabic"],
  weight: ["200", "300", "400", "500", "700", "800"],
  variable: "--font-tajawal",
  display: "swap",
});

const zain = Zain({
  subsets: ["arabic"],
  weight: ["200", "300", "400", "700", "800", "900"],
  variable: "--font-zain",
  display: "swap",
});

export const metadata: Metadata = {
  title: "GulfLaw.AI | The Gulf's First AI-Native Legal Operating System",
  description:
    "Consolidate your legal tech stack into one sovereign platform. Practice management, AI agents, and GCC compliance in a unified system trusted by 47+ legal organizations.",
  generator: "v0.app",
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${tajawal.variable} ${zain.variable} font-sans antialiased`}
      >
        <LanguageProvider>{children}</LanguageProvider>
        <Analytics />
      </body>
    </html>
  );
}
