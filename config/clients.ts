/**
 * Clients Configuration
 *
 * Configure the companies and organizations you've worked with.
 * Logos should be placed in /public/images/clients/
 */

import type { Client } from "./types";

export const clients: Client[] = [
  {
    name: "Fundação Getúlio Vargas",
    logo: "/images/clients/wodpay.png",
    url: "https://company-a.com",
  },
  {
    name: "Food Fighters",
    logo: "/images/clients/wodpay.png",
    url: "https://company-b.com",
  },
  {
    name: "Dolly Dimples",
    logo: "/images/clients/wodpay.png",
    url: "https://company-c.com",
  },
  {
    name: "Zaptec",
    logo: "/images/clients/wodpay.png",
    url: "https://company-d.com",
  },
  {
    name: "Grafira",
    logo: "/images/clients/wodpay.png",
  },
  {
    name: "Zanardi & Monteiro",
    logo: "/images/clients/wodpay.png",
    url: "https://company-f.com",
  },
  {
    name: "Alonso Produções",
    logo: "/images/clients/wodpay.png",
    url: "https://company-g.com",
  },
  {
    name: "Edificar",
    logo: "/images/clients/wodpay.png",
    url: "https://company-h.com",
  },
  {
    name: "Movi Solutions",
    logo: "/images/clients/wodpay.png",
    url: "https://company-i.com",
  },
  // Add more clients as needed
  // The carousel will automatically adjust to the number of clients
];

export default clients;
