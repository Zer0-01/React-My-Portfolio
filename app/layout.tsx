import type { Metadata } from "next";
import { Geist_Mono } from "next/font/google";
import localFont from "next/font/local";

import { BackToTop } from "@/components/custom/BackToTop";
import { JsonLd } from "@/components/custom/JsonLd";
import { Providers } from "@/app/providers";
import { FloatingNav } from "@/components/custom/FloatingNav";
import { PortfolioButton } from "@/components/custom/PortfolioButton";
import { SectionReveal } from "@/components/custom/SectionReveal";
import { SiteFooter } from "@/components/custom/SiteFooter";
import { education } from "@/data/education";
import { experience } from "@/data/experience";
import { githubHref, linkedinHref } from "@/data/profile";
import { techStack } from "@/data/tech-stack";
import {
  personId,
  profileImage,
  siteDescription,
  siteLanguage,
  siteLocale,
  siteName,
  siteTitle,
  siteUrl,
  websiteId,
} from "@/lib/seo";

import "./globals.css";

/** Font files are fetched by scripts/fetch-fonts.mjs; their license forbids committing them. */
const clashDisplay = localFont({
  variable: "--font-clash-display",
  src: "../assets/fonts/clash-display-600.woff2",
  weight: "600",
});

const generalSans = localFont({
  variable: "--font-general-sans",
  src: [
    { path: "../assets/fonts/general-sans-400.woff2", weight: "400" },
    { path: "../assets/fonts/general-sans-500.woff2", weight: "500" },
    { path: "../assets/fonts/general-sans-600.woff2", weight: "600" },
  ],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: "%s | Anas Zulkifli",
  },
  description: siteDescription,
  authors: [{ name: siteName, url: siteUrl }],
  creator: siteName,
  openGraph: {
    type: "website",
    locale: siteLocale,
    url: siteUrl,
    siteName,
    title: siteTitle,
    description: siteDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

/** Engineering skills only; the AI tools group is not a field of expertise. */
const skills = techStack
  .filter((group) => group.title !== "AI tools")
  .flatMap((group) => group.technologies);

const currentEmployer = experience.find((entry) => entry.period.end === null);

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": personId,
      name: siteName,
      url: siteUrl,
      image: `${siteUrl}${profileImage}`,
      jobTitle: "Software Engineer",
      ...(currentEmployer && { worksFor: { "@type": "Organization", name: currentEmployer.company } }),
      alumniOf: education.map((entry) => ({ "@type": "CollegeOrUniversity", name: entry.institution })),
      homeLocation: {
        "@type": "Place",
        name: "Kuala Lumpur, Malaysia",
        address: { "@type": "PostalAddress", addressLocality: "Kuala Lumpur", addressCountry: "MY" },
      },
      sameAs: [linkedinHref, githubHref],
      knowsAbout: ["Software engineering", "Mobile app development", "Web development", ...skills],
    },
    {
      "@type": "WebSite",
      "@id": websiteId,
      url: siteUrl,
      name: siteName,
      description: siteDescription,
      inLanguage: siteLanguage,
      author: { "@id": personId },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang={siteLanguage} suppressHydrationWarning>
      <body
        className={`${clashDisplay.variable} ${generalSans.variable} ${geistMono.variable} min-h-screen bg-background text-foreground antialiased`}
      >
        <JsonLd data={structuredData} />
        <Providers>
          {/* First focusable element: skips the navigation for keyboard and screen reader users. */}
          <PortfolioButton
            asChild
            className="sr-only focus-visible:not-sr-only focus-visible:fixed focus-visible:px-4 focus-visible:py-2 focus-visible:top-4 focus-visible:left-4 focus-visible:z-(--z-toast)"
          >
            <a href="#main-content">Skip to content</a>
          </PortfolioButton>
          <FloatingNav />
          {children}
          <SiteFooter />
          <BackToTop />
          <SectionReveal />
        </Providers>
      </body>
    </html>
  );
}
