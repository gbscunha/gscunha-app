/**
 * Talks & Events Configuration
 * 
 * Configure your speaking engagements, workshops, and events.
 */

import type { TalkCategory, Talk } from "./types"

export const talkCategories: TalkCategory[] = [
  {
    id: "local",
    labelKey: "talks.categories.local",
  },
  {
    id: "international",
    labelKey: "talks.categories.international",
  },
  // Add more categories as needed (e.g., "workshops", "podcasts")
]

export const talks: Talk[] = [
  // ==========================================================================
  // LOCAL EVENTS
  // ==========================================================================
  {
    name: "Tech Conference 2024",
    category: "local",
    location: "Your City",
    date: "2024-03-15",
    url: "https://conference-link.com",
  },
  {
    name: "UX Meetup",
    category: "local",
    location: "Your City",
    date: "2024-02-20",
  },
  {
    name: "Startup Weekend",
    category: "local",
    location: "Your City",
    date: "2024-01-10",
  },
  
  // ==========================================================================
  // INTERNATIONAL EVENTS
  // ==========================================================================
  {
    name: "Web Summit",
    category: "international",
    location: "Lisbon, Portugal",
    date: "2023-11-15",
    url: "https://websummit.com",
  },
  {
    name: "Design Conference",
    category: "international",
    location: "Berlin, Germany",
    date: "2023-09-20",
  },
  
  // Add more talks as needed
]

export default { talkCategories, talks }
