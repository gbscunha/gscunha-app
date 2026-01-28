/**
 * Site Configuration
 * 
 * Configure your portfolio's metadata, SEO settings, and author information.
 * These values are used across the site for metadata and structured data.
 */

import type { SiteConfig } from "./types"

export const siteConfig: SiteConfig = {
  // Basic Information
  name: "Gabriel Cunha",
  description: "A modern portfolio showcasing full stack development, devops and cloud architecture. Built with Next.js and Tailwind CSS.",
  url: "https://gbscunha.com",
  
  // Language Settings
  defaultLanguage: "en",
  languages: ["en", "pt-BR"],
  
  // Author/Owner Information
  author: {
    name: "Gabriel Cunha",
    alternateName: "gbscunha", // Optional: shorter name or alias
    email: "gabrielalternativo09@gmail.com",
    jobTitles: [
      "Full Stack Developer",
      "DevOps Engineer",
      "Cloud Architect",  
    ],
    location: "Rio de Janeiro, Brazil",
    birthPlace: "Rio de Janeiro, Brazil", // Optional
  },
  
  // SEO Keywords
  keywords: [
    "portfolio",
    "full stack developer",
    "UX design",
    "devops engineer",
    "cloud architect",
    "software development",
    "web development",
    "mobile development",
    "full stack development",
    "full stack developer",
    "devops engineer",
    "cloud architect",
    "software development",
    "web development",
  ],
  
  // Open Graph (Social Sharing)
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: "pt_BR",
    images: [
      {
        url: "/images/og-image.png", // Create this image: 1200x630px
        width: 1200,
        height: 630,
        alt: "Your Name - Portfolio",
      },
    ],
  },
  
  // Twitter/X Card
  twitter: {
    card: "summary_large_image",
    creator: "@your_twitter_handle", // Optional
  },
  
  // Favicon
  favicon: "/favicon.png",
}

export default siteConfig
