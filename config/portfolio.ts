/**
 * Portfolio Configuration
 * 
 * Configure your portfolio categories and project items.
 * Images should be placed in /public/images/portfolio/
 */

import type { PortfolioCategory, PortfolioItem } from "./types"

export const portfolioCategories: PortfolioCategory[] = [
  {
    id: "product",
    labelKey: "portfolio.categories.product",
    icon: "🎨",
  },
  {
    id: "marketing",
    labelKey: "portfolio.categories.marketing",
    icon: "🤝",
  },
  // Add more categories as needed
]

export const portfolioItems: PortfolioItem[] = [
  // ==========================================================================
  // PRODUCT DESIGN PROJECTS
  // ==========================================================================
  {
    id: "project-1",
    title: "Project Alpha",
    description: "A fintech platform for seamless payments",
    image: "/images/portfolio/project-1.png",
    link: "https://your-case-study-link.com/project-1",
    category: "product",
    delay: 0,
    tags: ["fintech", "UX", "web3"],
    featured: true,
  },
  {
    id: "project-2",
    title: "Project Beta",
    description: "E-commerce redesign with improved UX",
    image: "/images/portfolio/project-2.png",
    link: "https://your-case-study-link.com/project-2",
    category: "product",
    delay: 100,
    tags: ["e-commerce", "UX", "mobile"],
  },
  {
    id: "project-3",
    title: "Project Gamma",
    description: "SaaS dashboard for analytics",
    image: "/images/portfolio/project-3.png",
    link: "https://your-case-study-link.com/project-3",
    category: "product",
    delay: 200,
    tags: ["SaaS", "dashboard", "B2B"],
  },
  {
    id: "project-4",
    title: "Project Delta",
    description: "Mobile app for health tracking",
    image: "/images/portfolio/project-4.png",
    link: "https://your-case-study-link.com/project-4",
    category: "product",
    delay: 300,
    tags: ["mobile", "health", "iOS"],
  },
  
  // ==========================================================================
  // MARKETING & COMMUNITY PROJECTS
  // ==========================================================================
  {
    id: "marketing-1",
    title: "Brand Campaign",
    description: "Growth strategy for tech startup",
    image: "/images/portfolio/marketing-1.png",
    link: "https://your-case-study-link.com/marketing-1",
    category: "marketing",
    delay: 0,
    tags: ["growth", "marketing", "startup"],
  },
  {
    id: "marketing-2",
    title: "Community Event",
    description: "Tech conference organization",
    image: "/images/portfolio/marketing-2.png",
    link: "https://your-case-study-link.com/marketing-2",
    category: "marketing",
    delay: 100,
    tags: ["community", "events", "tech"],
  },
  
  // Add more portfolio items as needed
]

export default { portfolioCategories, portfolioItems }
