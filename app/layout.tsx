import type { CSSProperties } from "react";
import type { Metadata, Viewport } from "next";
import { Anton, Inter } from "next/font/google";
import { site } from "@/config/site";
import "./globals.css";

const display = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
  display: "swap",
});

const body = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const programs = site.programs.map((program) => program.title).join(", ");
const description = `${site.name} is a coach-led gym in ${site.city}. ${
  programs ? `${programs}.` : ""
} ${site.tagline} Book a free trial.`;

export const metadata: Metadata = {
  metadataBase: new URL(site.siteUrl),
  title: `${site.name} — ${site.tagline}`,
  description,
  applicationName: site.name,
  keywords: [site.name, "gym", site.city, ...site.programs.map((p) => p.title)],
  robots: site.demoMode
    ? { index: false, follow: false, nocache: true }
    : { index: true, follow: true },
  openGraph: {
    type: "website",
    title: `${site.name} — ${site.tagline}`,
    description,
    siteName: site.name,
    url: site.siteUrl,
    images: [
      {
        url: site.hero.image,
        width: site.hero.imageWidth ?? 1800,
        height: site.hero.imageHeight ?? 1050,
        alt: `${site.name} training floor`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.tagline}`,
    description,
    images: [site.hero.image],
  },
};

export const viewport: Viewport = {
  colorScheme: "dark",
  themeColor: "#0B0C0E",
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "HealthClub",
  name: site.name,
  description,
  url: site.siteUrl,
  image: new URL(site.hero.image, site.siteUrl).toString(),
  telephone: site.phone,
  email: site.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address,
    addressLocality: site.city,
  },
  sameAs: [site.instagram],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable}`}
      style={{ "--accent": site.colors.accent } as CSSProperties}
    >
      <body className="min-h-screen bg-night font-sans text-ink antialiased">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        {!site.demoMode && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
          />
        )}
        {children}
      </body>
    </html>
  );
}
