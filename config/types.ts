/**
 * Portfolio Template - Type Definitions
 * 
 * This file contains all TypeScript interfaces for the configuration system.
 * Modify these types if you need to extend the template's capabilities.
 */

// =============================================================================
// LANGUAGE & INTERNATIONALIZATION
// =============================================================================

export type Language = "en" | "pt-BR"

export interface TranslationStrings {
  // Navigation
  nav: {
    home: string
    about: string
    portfolio: string
    articles: string
    talks: string
    contact: string
  }
  
  // Hero Section
  hero: {
    greeting: string
    title: string
    subtitle: string
    cards: string[]
  }
  
  // Trusted By Section
  trustedBy: {
    title: string
    subtitle: string
  }
  
  // Portfolio Section
  portfolio: {
    title: string
    subtitle: string
    categories: {
      [key: string]: string
    }
    viewCaseStudy: string
  }
  
  // About Section
  about: {
    title: string
    bio: string[]
    linksTitle: string
    cta: string
  }
  
  // Companies/Projects Section
  companies: {
    [key: string]: {
      title: string
      description: string
      button: string
    }
  }
  
  // Talks Section
  talks: {
    title: string
    description: string
    cta: string
    categories: {
      [key: string]: string
    }
  }
  
  // Blog Section
  blog: {
    title: string
    subtitle: string
    readMore: string
    noArticles: string
    viewAll: string
  }
  
  // Footer
  footer: {
    portfolio: string
    portfolioDesign: string
    about: string
    aboutBio: string
    aboutTalks: string
    aboutArticles: string
    connect: string
    connectProject: string
    connectTouch: string
    madeBy: string
  }
}

export type Translations = {
  [key in Language]: TranslationStrings
}

// =============================================================================
// SITE CONFIGURATION
// =============================================================================

export interface SiteConfig {
  /** Site name displayed in browser tabs and metadata */
  name: string
  /** Short description for SEO */
  description: string
  /** Full URL of the site (without trailing slash) */
  url: string
  /** Default language */
  defaultLanguage: Language
  /** Available languages */
  languages: Language[]
  /** Author/Owner information */
  author: {
    name: string
    alternateName?: string
    email: string
    jobTitles: string[]
    location: string
    birthPlace?: string
  }
  /** SEO keywords */
  keywords: string[]
  /** Open Graph configuration */
  openGraph: {
    type: "website" | "profile"
    locale: string
    alternateLocale?: string
    images: {
      url: string
      width: number
      height: number
      alt: string
    }[]
  }
  /** Twitter/X configuration */
  twitter: {
    card: "summary" | "summary_large_image"
    creator?: string
  }
  /** Favicon path */
  favicon: string
}

// =============================================================================
// SOCIAL LINKS
// =============================================================================

export interface SocialLink {
  /** Platform name */
  platform: "twitter" | "instagram" | "linkedin" | "medium" | "github" | "youtube" | "tiktok" | "custom"
  /** Display label */
  label: string
  /** Full URL */
  url: string
  /** Icon path (SVG recommended) */
  icon: string
  /** Whether to show in footer */
  showInFooter: boolean
  /** Whether to show in hero/about sections */
  showInMain: boolean
}

export interface ContactInfo {
  email: string
  phone?: string
  whatsapp?: string
  /** WhatsApp message link with pre-filled text */
  whatsappLink?: string
}

// =============================================================================
// NAVIGATION
// =============================================================================

export interface NavItem {
  /** Unique identifier */
  id: string
  /** Translation key (e.g., "nav.home") */
  labelKey: string
  /** Scroll target ID or URL */
  href: string
  /** Whether it's an external link */
  external?: boolean
  /** Whether to show in main navigation */
  showInNav: boolean
  /** Whether to show in footer */
  showInFooter: boolean
}

// =============================================================================
// PORTFOLIO
// =============================================================================

export interface PortfolioCategory {
  /** Unique identifier */
  id: string
  /** Translation key for category name */
  labelKey: string
  /** Icon/emoji for the category */
  icon: string
}

export interface PortfolioItem {
  /** Unique identifier */
  id: string
  /** Project title */
  title: string
  /** Short description (optional) */
  description?: string
  /** Thumbnail image path */
  image: string
  /** Link to case study or project */
  link: string
  /** Category ID */
  category: string
  /** Animation delay (in ms) */
  delay?: number
  /** Tags for filtering */
  tags?: string[]
  /** Whether item is featured */
  featured?: boolean
}

// =============================================================================
// COMPANIES/PROJECTS SHOWCASE
// =============================================================================

export interface CompanyShowcase {
  /** Unique identifier */
  id: string
  /** Company/Project name */
  name: string
  /** Logo path */
  logo: string
  /** Website URL */
  url: string
  /** Embedded video URL (YouTube, Vimeo, etc.) */
  videoEmbed?: string
  /** Translation key prefix for title/description (e.g., "companies.eluter") */
  translationKey: string
}

// =============================================================================
// TRUSTED BY / CLIENTS
// =============================================================================

export interface Client {
  /** Client/Company name */
  name: string
  /** Logo path */
  logo: string
  /** Website URL (optional) */
  url?: string
}

// =============================================================================
// TALKS & EVENTS
// =============================================================================

export interface TalkCategory {
  /** Unique identifier */
  id: string
  /** Translation key for category name */
  labelKey: string
}

export interface Talk {
  /** Event/Conference name */
  name: string
  /** Category ID */
  category: string
  /** Event URL (optional) */
  url?: string
  /** Date (optional) */
  date?: string
  /** Location (optional) */
  location?: string
}

// =============================================================================
// CERTIFICATIONS & BADGES
// =============================================================================

export interface Certification {
  /** Certification name */
  name: string
  /** Issuing organization */
  issuer: string
  /** Badge/Logo image path */
  image: string
  /** Verification URL */
  url: string
}

// =============================================================================
// HERO SECTION
// =============================================================================

export interface HeroConfig {
  /** Profile image path */
  profileImage: string
  /** Background image path */
  backgroundImage: string
  /** Floating icons around the hero */
  floatingIcons: {
    image: string
    alt: string
    position: "top-left" | "top-right" | "bottom-left" | "bottom-right"
  }[]
  /** Stats cards configuration */
  statsCards: {
    icon: string
    translationKey: string
  }[]
}

// =============================================================================
// ABOUT SECTION
// =============================================================================

export interface AboutConfig {
  /** Profile image path */
  profileImage: string
  /** Certifications to display */
  certifications: Certification[]
  /** Links to highlight (e.g., Eluter, DESAFIA) */
  highlightedLinks: {
    placeholder: string // e.g., "[Eluter]"
    url: string
    label: string
  }[]
}

// =============================================================================
// COMPLETE CONFIG TYPE
// =============================================================================

export interface PortfolioConfig {
  site: SiteConfig
  social: SocialLink[]
  contact: ContactInfo
  navigation: NavItem[]
  portfolio: {
    categories: PortfolioCategory[]
    items: PortfolioItem[]
  }
  companies: CompanyShowcase[]
  clients: Client[]
  talks: {
    categories: TalkCategory[]
    items: Talk[]
  }
  hero: HeroConfig
  about: AboutConfig
  translations: Translations
}
