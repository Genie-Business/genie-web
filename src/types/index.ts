/**
 * Shared domain types.
 *
 * These mirror the shape of the Prisma models in prisma/schema.prisma so
 * that swapping src/lib/data/*.ts for real database queries later is a
 * drop-in change — the components never need to know whether the data
 * came from a static file or `prisma.product.findMany()`.
 */

export interface NavLink {
  label: string;
  href: string;
  description?: string;
}

export interface ServiceSummary {
  slug: string;
  kind: "product" | "consulting" | "solar";
  name: string;
  tagline: string;
  description: string;
  href: string;
  accent: "teal" | "gold";
}

export interface FeatureItem {
  title: string;
  description: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  company: string;
}

export interface ArchitectureStep {
  title: string;
  description: string;
}

export interface ProductPageContent {
  slug: string;
  name: string;
  eyebrow: string;
  tagline: string;
  valueProposition: string;
  heroStats: { label: string; value: string }[];
  features: FeatureItem[];
  architecture: ArchitectureStep[];
  benefits: string[];
  industries: string[];
  faqs: FAQItem[];
  testimonial: Testimonial;
  accent: "teal" | "gold";
  /** Optional background video for the page hero (e.g. /videos/facilit8.mp4). */
  heroVideo?: string;
  /** Optional product-specific logo, shown alongside the eyebrow in the hero. */
  logoSrc?: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  authorRole: string;
  date: string;
  readingMinutes: number;
  content: string[];
}

export interface CareerListing {
  id: string;
  title: string;
  department: string;
  location: string;
  type: "Full-time" | "Contract" | "Internship";
  summary: string;
}

export interface StatItem {
  value: string;
  label: string;
}

export interface ContactFormValues {
  name: string;
  email: string;
  company?: string;
  service: string;
  message: string;
}
