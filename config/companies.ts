/**
 * Companies/Projects Showcase Configuration
 * 
 * Configure the main companies or projects you want to highlight.
 * These are displayed with videos and detailed descriptions.
 */

import type { CompanyShowcase } from "./types"

export const companies: CompanyShowcase[] = [
  {
    id: "company-1",
    name: "Your Company",
    logo: "/icons/company-1-logo.svg",
    url: "https://your-company.com",
    videoEmbed: "https://www.youtube.com/embed/your-video-id",
    translationKey: "companies.company1",
  },
  {
    id: "company-2",
    name: "Your Project",
    logo: "/icons/company-2-logo.svg",
    url: "https://your-project.com",
    videoEmbed: "https://www.youtube.com/embed/your-video-id",
    translationKey: "companies.company2",
  },
  // Add more companies/projects as needed
]

export default companies
