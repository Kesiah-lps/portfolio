import "../globals.css";
import "@fontsource-variable/inter";
import "@fontsource-variable/space-grotesk";
import "@fontsource-variable/jetbrains-mono";
import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { LANGS, type Lang } from "@/content/types";
import { profile, site } from "@/content/profile";

export const dynamicParams = false;
export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

export const viewport: Viewport = { themeColor: "#07080D", width: "device-width", initialScale: 1 };

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = (await params) as { lang: Lang };
  const title = `${profile.fullName} · ${profile.title[lang]}`;
  const description = `${profile.tagline[lang]} ${profile.availability[lang]}.`;
  return {
    metadataBase: new URL(site.url),
    title: { default: title, template: `%s · ${profile.fullName}` },
    description,
    alternates: { canonical: `/${lang}/`, languages: { en: "/en/", fr: "/fr/" } },
    openGraph: {
      type: "profile",
      title,
      description,
      url: `/${lang}/`,
      siteName: profile.fullName,
      locale: lang === "fr" ? "fr_FR" : "en_GB",
      images: [{ url: "/og.png", width: 1200, height: 630, alt: `${profile.fullName}: Big Bang` }],
    },
    twitter: { card: "summary_large_image", title, description, images: ["/og.png"] },
    icons: { icon: "/favicon.svg" },
  };
}

export default async function LangLayout({ children, params }: { children: React.ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!LANGS.includes(lang as Lang)) notFound();

  // Données structurées « Person » pour Google
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.fullName,
    url: site.url,
    email: `mailto:${profile.email}`,
    jobTitle: profile.title[lang as Lang],
    alumniOf: [{ "@type": "CollegeOrUniversity", name: "ENSC – Bordeaux INP" }],
    knowsAbout: ["Quantitative finance", "Risk management", "Monte Carlo simulation", "Value at Risk", "Statistics", "Machine learning", "Python"],
    knowsLanguage: ["fr", "en", "de"],
    sameAs: [profile.linkedin, profile.github],
  };

  return (
    <html lang={lang} className="no-js">
      <head>
        <script dangerouslySetInnerHTML={{ __html: "var d=document.documentElement;d.classList.remove('no-js');if(location.hash.length>1)d.classList.add('no-intro')" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
