/**
 * Portfolio Configuration - Main Export
 * 
 * This file exports all configuration modules.
 * Import from here for convenience: import { siteConfig, portfolioItems } from "@/config"
 */

// Types
export * from "./types"

// Site Configuration
export { siteConfig } from "./site"

// Social & Contact
export { socialLinks, contactInfo } from "./social"

// Navigation
export { navigationItems } from "./navigation"

// Portfolio
export { portfolioCategories, portfolioItems } from "./portfolio"

// Talks & Events
export { talkCategories, talks } from "./talks"

// Clients
export { clients } from "./clients"

// Companies Showcase
export { companies } from "./companies"

// Hero Section
export { heroConfig } from "./hero"

// About Section
export { aboutConfig, certifications } from "./about"

// Translations
export { translations } from "./translations"

// =============================================================================
// HELPER FUNCTIONS
// =============================================================================

import { translations } from "./translations"
import type { Language, TranslationStrings } from "./types"

/**
 * Get translation string by key path
 * @param lang - Current language
 * @param key - Dot-notation key path (e.g., "hero.title")
 * @returns Translated string or the key if not found
 */
export function getTranslation(lang: Language, key: string): string {
  const keys = key.split(".")
  let value: unknown = translations[lang]
  
  for (const k of keys) {
    if (value && typeof value === "object" && k in value) {
      value = (value as Record<string, unknown>)[k]
    } else {
      return key // Return key if path not found
    }
  }
  
  return typeof value === "string" ? value : key
}

/**
 * Get all translations for a language
 * @param lang - Language code
 * @returns TranslationStrings object
 */
export function getTranslations(lang: Language): TranslationStrings {
  return translations[lang]
}

/**
 * Parse markdown-style formatting in text
 * Converts **text** to <strong> and *text* to <em>
 * @param text - Text with markdown formatting
 * @returns Text with HTML tags
 */
export function parseMarkdown(text: string): string {
  return text
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/\*([^*]+)\*/g, "<em>$1</em>")
}
