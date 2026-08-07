import type { NavLink } from "@/types";

export const SITE = {
  name: "GenieApps Digital Solutions",
  shortName: "Genie",
  legalName: "GenieApps Digital Solutions Limited",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.genieapps.co",
  description:
    "GenieApps builds enterprise SaaS, runs technology consulting, and delivers solar power projects for Africa's most ambitious companies.",
  email: "partners@genieapps.co",
  phone: "+234 1 234 5678",
  address: "12 Adeola Odeku Street, Victoria Island, Lagos, Nigeria",
} as const;

export const SOCIAL_LINKS = [
  { label: "LinkedIn", href: "https://www.linkedin.com/company/genieapps" },
  { label: "X (Twitter)", href: "https://x.com/genieapps" },
  { label: "Instagram", href: "https://instagram.com/genieapps" },
] as const;

export const SERVICES_NAV: NavLink[] = [
  { label: "Facilit8", href: "/products/facilit8", description: "Professional trainers marketplace" },
  { label: "AssetPro", href: "/products/assetpro", description: "Asset management & tracking" },
  { label: "Genie", href: "/products/genie", description: "Wishlist marketplace" },
  { label: "Solar", href: "/solar", description: "Commercial, industrial & residential power" },
  { label: "Smeter", href: "/products/smeter", description: "IoT energy management" },
  { label: "Consulting", href: "/services/consulting", description: "Strategy, architecture & delivery" },
];

export const MAIN_NAV: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
];

export const FOOTER_LINKS = {
  company: [
    { label: "About us", href: "/about" },
    { label: "Careers", href: "/careers" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ],
  services: SERVICES_NAV,
  legal: [
    { label: "Privacy policy", href: "/privacy" },
    { label: "Terms of service", href: "/terms" },
  ],
} as const;
