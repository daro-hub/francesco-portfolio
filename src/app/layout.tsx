import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter, Newsreader, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { content } from "@/resources/content";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
});
const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const newsreader = Newsreader({
  subsets: ["latin"],
  style: ["italic"],
  variable: "--font-voice",
});
// Solo segnaletica: date, indici, etichette piccole (DESIGN.md).
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
});

// URL pubblica reale (dominio custom francesco.is-a.dev, puntato via CNAME
// a GitHub Pages — vedi public/CNAME e next.config.mjs), usata per i tag
// SEO/social che vogliono un URL assoluto (canonical, Open Graph, Twitter
// card, JSON-LD). È una costante indipendente da NEXT_PUBLIC_BASE_PATH:
// quel valore cambia in base all'ambiente di build (vuoto in locale), ma i
// metadati devono sempre puntare al sito pubblicato, non a dove sta
// girando la build.
const siteUrl = "https://francescodarinzanco.is-a.dev/";
const pageTitle = `${content.personal.fullName} — ${content.personal.tagline}`;
const ogImagePath = "images/francesco.jpg";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: pageTitle,
    template: `%s — ${content.personal.fullName}`,
  },
  description: content.summary,
  keywords: [
    content.personal.fullName,
    content.personal.tagline,
    ...content.skills.flatMap((group) => group.skills),
  ],
  authors: [{ name: content.personal.fullName, url: content.personal.contact.github }],
  creator: content.personal.fullName,
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    title: pageTitle,
    description: content.summary,
    url: siteUrl,
    siteName: pageTitle,
    images: [{ url: ogImagePath, width: 640, height: 640, alt: content.personal.fullName }],
    locale: "en_US",
    type: "profile",
  },
  twitter: {
    card: "summary",
    title: pageTitle,
    description: content.summary,
    images: [ogImagePath],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#0b0c10",
};

// Person schema (JSON-LD): aiuta i motori di ricerca a collegare questo
// sito all'identità reale di Francesco (rich result "Persona" invece di
// una generica pagina web).
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: content.personal.fullName,
  jobTitle: content.personal.tagline,
  url: siteUrl,
  image: `${siteUrl}${ogImagePath}`,
  sameAs: [content.personal.contact.linkedin, content.personal.contact.github],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${newsreader.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body>
        <Header />
        {children}
      </body>
    </html>
  );
}
