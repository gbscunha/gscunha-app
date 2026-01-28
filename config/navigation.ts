/**
 * Navigation Configuration
 * 
 * Configure the navigation menu items and their behavior.
 * Items with external: true will open in a new tab.
 */

import type { NavItem } from "./types"

export const navigationItems: NavItem[] = [
  {
    id: "home",
    labelKey: "nav.home",
    href: "#home",
    showInNav: true,
    showInFooter: false,
  },
  {
    id: "about",
    labelKey: "nav.about",
    href: "#about",
    showInNav: true,
    showInFooter: true,
  },
  {
    id: "portfolio",
    labelKey: "nav.portfolio",
    href: "#portfolio",
    showInNav: true,
    showInFooter: true,
  },
  {
    id: "talks",
    labelKey: "nav.talks",
    href: "#talks",
    showInNav: true,
    showInFooter: true,
  },
  {
    id: "articles",
    labelKey: "nav.articles",
    href: "#articles",
    showInNav: true,
    showInFooter: true,
  },
  {
    id: "contact",
    labelKey: "nav.contact",
    href: "#contact",
    showInNav: true,
    showInFooter: false,
  },
  // Example external link:
  // {
  //   id: "blog",
  //   labelKey: "nav.blog",
  //   href: "https://your-blog.com",
  //   external: true,
  //   showInNav: true,
  //   showInFooter: true,
  // },
]

export default navigationItems
