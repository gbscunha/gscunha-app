/**
 * About Section Configuration
 *
 * Configure the about section's visual elements and certifications.
 */

import type { AboutConfig, Certification } from "./types";

export const certifications: Certification[] = [
  {
    name: "Certification Name",
    issuer: "Issuing Organization",
    image: "/images/certifications/cert-1.png",
    url: "https://certification-verification-url.com",
  },
  {
    name: "Another Certification",
    issuer: "Another Organization",
    image: "/images/certifications/cert-2.png",
    url: "https://another-verification-url.com",
  },
  // Add more certifications as needed
];

export const aboutConfig: AboutConfig = {
  // Profile image for the about section
  profileImage: "/images/profile.png",

  // Certifications to display
  certifications,

  // Links to highlight in the bio text
  // These placeholders will be replaced with actual links
  highlightedLinks: [
    {
      placeholder: "[Company Name]",
      url: "https://your-company.com",
      label: "Company Name",
    },
    {
      placeholder: "[Project Name]",
      url: "https://your-project.com",
      label: "Project Name",
    },
    // Add more highlighted links as needed
  ],
};

export default aboutConfig;
