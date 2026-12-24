import type { Metadata } from "next";

export const shareImage = {
  url: "/data/avatar/share-card.png",
  width: 1200,
  height: 630,
  alt: "Dinupa Devinda, machine learning for cameras, microphones, motion sensors and text"
};

/** Title, description, canonical link and share preview for one page. */
export function pageMetadata(title: string, description: string, path: string): Metadata {
  const heading = `${title} | Dinupa Devinda`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", url: path, title: heading, description, siteName: "Dinupa Devinda Portfolio", images: [shareImage] },
    twitter: { card: "summary_large_image", title: heading, description, images: [shareImage.url] }
  };
}
