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
    default: "Dinupa Devinda | AI/ML Engineer and Software Developer",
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
    title: "Dinupa Devinda | AI/ML Engineer and Software Developer",
    description:
      "Computer vision, language models, RAG, and applied AI systems by Dinupa Devinda.",
    siteName: "Dinupa Devinda Portfolio",
    images: [shareImage]
  },
  twitter: {
    card: "summary_large_image",
    title: "Dinupa Devinda | AI/ML Engineer and Software Developer",
    description:
      "Computer vision, language models, RAG, and applied AI systems by Dinupa Devinda.",
    images: [shareImage.url]
  }
};

/**
 * GitHub Pages cannot send security headers, so the policy travels in the page.
 * Turnstile runs from challenges.cloudflare.com; the chat Worker is the only other server the site talks to.
 */
const chatOrigin = process.env.NEXT_PUBLIC_CHAT_API_URL ? new URL(process.env.NEXT_PUBLIC_CHAT_API_URL).origin : "";
const turnstile = "https://challenges.cloudflare.com";
// Cloudflare adds its Web Analytics script to the live pages.
const analyticsScript = "https://static.cloudflareinsights.com";
const analyticsReport = "https://cloudflareinsights.com";
const contentPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' ${turnstile} ${analyticsScript}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  `connect-src 'self' ${turnstile} ${analyticsReport} ${chatOrigin}`.trim(),
  `frame-src ${turnstile}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'"
].join("; ");

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: "Trainee - Software Engineer (AI/ML)",
    worksFor: { "@type": "Organization", name: "Scicom MSC Berhad" },
    url: siteUrl,
    image: `${siteUrl}${profile.portrait}`,
    description: "AI/ML engineer and software developer in Colombo, Sri Lanka.",
    alumniOf: [
      { "@type": "CollegeOrUniversity", name: "SLIIT" },
      { "@type": "CollegeOrUniversity", name: "University of Kelaniya" }
    ],
    email: profile.email,
    sameAs: [profile.links.github, profile.links.linkedin, profile.links.kaggle]
  };

  return (
    <html lang="en" className={archivo.variable}>
      {process.env.NODE_ENV === "production" ? (
        <head>
          <meta httpEquiv="Content-Security-Policy" content={contentPolicy} />
          <meta name="referrer" content="strict-origin-when-cross-origin" />
        </head>
      ) : null}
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
