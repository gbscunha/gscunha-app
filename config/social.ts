/**
 * Social Links & Contact Configuration
 * 
 * Configure your social media profiles and contact information.
 * Icons should be SVG files placed in the /public/icons/ directory.
 */

import type { SocialLink, ContactInfo } from "./types"

export const socialLinks: SocialLink[] = [
  {
    platform: "twitter",
    label: "Twitter / X",
    url: "https://twitter.com/your_handle",
    icon: "/icons/x.svg",
    showInFooter: true,
    showInMain: true,
  },
  {
    platform: "instagram",
    label: "Instagram",
    url: "https://instagram.com/your_handle",
    icon: "/icons/instagram.svg",
    showInFooter: true,
    showInMain: true,
  },
  {
    platform: "linkedin",
    label: "LinkedIn",
    url: "https://linkedin.com/in/your-profile",
    icon: "/icons/linkedin.svg",
    showInFooter: true,
    showInMain: true,
  },
  {
    platform: "github",
    label: "GitHub",
    url: "https://github.com/your-username",
    icon: "/icons/github.svg",
    showInFooter: true,
    showInMain: false,
  },
  {
    platform: "medium",
    label: "Medium",
    url: "https://medium.com/@your_handle",
    icon: "/icons/medium.svg",
    showInFooter: true,
    showInMain: false,
  },
  // Add more social links as needed
]

export const contactInfo: ContactInfo = {
  email: "gabrielalternativo09@gmail.com",
  phone: "+5521995890014", // Optional
  whatsapp: "5521995890014", // Just the number, no + or spaces
  whatsappLink: "https://wa.me/5521995890014?text=Hello!", // Pre-filled message link
}

export default { socialLinks, contactInfo }
