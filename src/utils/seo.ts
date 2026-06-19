import { Metadata } from "next";

interface SEOProps {
  title: string;
  description: string;
  path?: string;
  ogImage?: string;
  keywords?: string[];
}

export function constructMetadata({
  title,
  description,
  path = "",
  ogImage = "/images/og-image.jpg",
  keywords = ["football predictions", "football ai", "sports analytics", "soccer telemetry", "predictive odds", "match stats"],
}: SEOProps): Metadata {
  const baseUrl = "https://football-ai-hub.vercel.app"; // Default Vercel production domain
  const fullUrl = `${baseUrl}${path}`;

  return {
    title: `${title} | Football AI Hub`,
    description,
    keywords: keywords.join(", "),
    authors: [{ name: "Football AI Hub Team" }],
    metadataBase: new URL(baseUrl),
    alternates: {
      canonical: fullUrl,
    },
    openGraph: {
      title: `${title} | Football AI Hub`,
      description,
      url: fullUrl,
      siteName: "Football AI Hub",
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: `${title} Preview`,
        },
      ],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | Football AI Hub`,
      description,
      images: [ogImage],
      creator: "@football_ai_hub",
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}
