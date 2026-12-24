import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import "./globals.css";
import { ChatWidget } from "@/components/chat-widget";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { shareImage } from "@/content/page-metadata";
import { profile, siteUrl } from "@/content/profile";

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], display: "swap", variable: "--font-archivo" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Dinupa Devinda | AI/ML Engineer | Software Engineer",
    template: "%s | Dinupa Devinda"
  },
  description:
    "Dinupa Devinda's AI/ML and software engineering portfolio: computer vision, language models, RAG, audio and sensor-based ML, and model deployment.",
  alternates: {
    canonical: "/"
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    title: "Dinupa Devinda | AI/ML Engineer | Software Engineer",
    description:
      "Computer vision, language models, RAG, and applied AI systems by Dinupa Devinda.",
    siteName: "Dinupa Devinda Portfolio",
    images: [shareImage]
  },
  twitter: {
    card: "summary_large_image",
    title: "Dinupa Devinda | AI/ML Engineer | Software Engineer",
    description:
      "Computer vision, language models, RAG, and applied AI systems by Dinupa Devinda.",
    images: [shareImage.url]
  },
  icons: {
    icon: profile.portrait
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: "Trainee - Software Engineer (AI/ML)",
    worksFor: { "@type": "Organization", name: "Scicom MSC Berhad" },
    url: siteUrl,
    email: profile.email,
    sameAs: [profile.links.github, profile.links.linkedin, profile.links.kaggle]
  };

  return (
    <html lang="en" className={archivo.variable}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <a className="skip-link" href="#content">Skip to content</a>
        <SiteHeader />
        <main id="content" tabIndex={-1} className="page-shell">{children}</main>
        <SiteFooter />
        <ChatWidget />
      </body>
    </html>
  );
}
