/**
 * Hero Section Configuration
 * 
 * Configure the hero section's visual elements and content.
 */

import type { HeroConfig } from "./types"

export const heroConfig: HeroConfig = {
  // Profile image shown in the hero
  profileImage: "/images/profile.png",
  
  // Background image (will be displayed with low opacity)
  backgroundImage: "/images/background.jpg",
  
  // Floating icons around the title
  floatingIcons: [
    {
      image: "/images/figma.png",
      alt: "Figma - Design Tool",
      position: "top-left",
    },
    {
      image: "/icons/v0logo.svg",
      alt: "v0 - AI Development",
      position: "bottom-left",
    },
    {
      image: "/images/growth.png",
      alt: "Growth Strategy",
      position: "top-right",
    },
    // Add or remove floating icons as needed
  ],
  
  // Stats cards in the hero section
  // Icons are emojis, translationKey refers to the translation file
  statsCards: [
    {
      icon: "📱",
      translationKey: "hero.cards.0",
    },
    {
      icon: "🤖",
      translationKey: "hero.cards.1",
    },
    {
      icon: "🌍",
      translationKey: "hero.cards.2",
    },
    {
      icon: "🚀",
      translationKey: "hero.cards.3",
    },
  ],
}

export default heroConfig
