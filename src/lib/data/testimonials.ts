import type { StatItem, Testimonial } from "@/types";

export const HOME_TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "We went from finding out about a broken chiller when a tenant complained, to seeing the fault the moment a technician confirmed it. Our average close time dropped from four days to under one.",
    name: "Adaeze Okonkwo",
    role: "Head of Facilities",
    company: "A pan-African retail group",
  },
  {
    quote:
      "Most consultants leave after the deck. GenieApps' architects were still in our sprint planning six months later, and the system they designed is the one that actually shipped.",
    name: "Chinedu Eze",
    role: "Chief Technology Officer",
    company: "A tier-one financial services group",
  },
  {
    quote:
      "We stopped budgeting for diesel as a fixed monthly cost. The solar system paid for itself faster than the proposal predicted.",
    name: "Bayo Adekunle",
    role: "Plant Operations Director",
    company: "A Lagos-based manufacturing group",
  },
  {
    quote:
      "Our year-end fixed asset audit used to take three weeks and still had gaps. This year it took four days because the register already matched what was actually on the floor.",
    name: "Tunde Bakare",
    role: "Financial Controller",
    company: "A regional manufacturing group",
  },
];

export const HOME_STATS: StatItem[] = [
  { value: "04", label: "Products in active use across the continent" },
  { value: "120+", label: "MW of solar capacity designed and deployed" },
  { value: "40+", label: "Consulting engagements from strategy to production" },
  { value: "15+", label: "Years combined leadership experience" },
];

export const TRUST_LOGOS = [
  "Lagos Business School",
  "Meridian Retail Group",
  "Sahel Power",
  "Continental Bank",
  "Zenith Manufacturing",
  "Coastline Logistics",
] as const;
