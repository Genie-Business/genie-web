import type { FAQItem, Testimonial } from "@/types";

export const SOLAR_SEGMENTS = [
  {
    key: "commercial",
    name: "Commercial",
    description:
      "Offices, retail and hospitality sites that need to cut diesel spend and keep the lights, POS systems and air conditioning running through grid outages.",
    bullets: ["Rooftop & car-park solar arrays", "Hybrid inverter + battery backup", "Load-shedding-aware switching"],
  },
  {
    key: "industrial",
    name: "Industrial",
    description:
      "Manufacturing plants and warehouses where downtime has a direct production cost, sized against real load profiles rather than a rule of thumb.",
    bullets: ["High-capacity ground-mount arrays", "Three-phase industrial inverters", "Generator hybrid integration"],
  },
  {
    key: "residential",
    name: "Residential",
    description:
      "Homes and estates that want dependable, quiet power without a diesel generator running through the night.",
    bullets: ["Rooftop residential solar", "Battery storage for night-time use", "Financing plans from 12 to 60 months"],
  },
] as const;

export const SOLAR_SERVICES = [
  {
    title: "System design & sizing",
    description:
      "We size the array and battery bank against your actual load profile and outage pattern, not a generic package, using twelve months of consumption data where available.",
  },
  {
    title: "EPC — engineering, procurement & construction",
    description:
      "In-house EPC delivery from permitting through commissioning, with a single point of accountability instead of separate designer, supplier and installer contracts.",
  },
  {
    title: "Batteries & inverters",
    description:
      "Lithium battery storage and hybrid inverters sized for your critical loads, with monitoring so you can see state of charge and generation in real time.",
  },
  {
    title: "Maintenance & monitoring",
    description:
      "Scheduled panel cleaning, inverter health checks and remote performance monitoring, with alerts before output degrades enough to notice on a bill.",
  },
  {
    title: "Financing",
    description:
      "Outright purchase, lease-to-own and power purchase agreement structures, so the up-front cost doesn't have to compete with this quarter's budget.",
  },
];

export const SOLAR_PROCESS = [
  { title: "Site & load assessment", description: "An engineer reviews consumption data and inspects the site to establish real system requirements." },
  { title: "Design & proposal", description: "A sized system design with expected output, payback period and financing options, specific to your site." },
  { title: "Installation & commissioning", description: "In-house EPC teams install and commission the system, with grid compliance and safety sign-off." },
  { title: "Monitoring & maintenance", description: "Ongoing remote monitoring and scheduled maintenance keep output at spec for the life of the system." },
];

export const SOLAR_CASE_STUDIES = [
  {
    title: "220kW rooftop array for a Lagos manufacturing plant",
    result: "Cut diesel generator run-hours by 71% and paid back the system in under 4 years.",
  },
  {
    title: "Hybrid battery backup for a 40-branch retail chain",
    result: "Eliminated POS and refrigeration downtime during load-shedding across all 40 sites.",
  },
  {
    title: "Residential estate solar rollout, 86 homes",
    result: "Delivered financed installs across the estate with a shared maintenance contract.",
  },
];

export const SOLAR_FAQS: FAQItem[] = [
  {
    question: "How do you size a system instead of just selling a standard package?",
    answer:
      "We request at least twelve months of utility bills or meter data where available, inspect the site, and size the array and battery bank against your actual peak and average load rather than a fixed package size.",
  },
  {
    question: "What happens during a load-shedding outage?",
    answer:
      "Hybrid inverters switch to battery and solar automatically within milliseconds, so critical loads like servers, POS systems and refrigeration don't drop.",
  },
  {
    question: "Do you offer financing, or is it purchase-only?",
    answer:
      "Outright purchase, lease-to-own over 12 to 60 months, and power purchase agreements are all available; the right structure depends on your site and budget.",
  },
  {
    question: "Who handles maintenance after installation?",
    answer:
      "Our own maintenance teams, not a subcontractor — scheduled cleaning and inverter checks are included in every install contract for the first year, with renewal options after.",
  },
  {
    question: "Do you handle regulatory approval and grid connection?",
    answer:
      "Yes, permitting, grid compliance documentation and connection sign-off are handled as part of the EPC scope, not left to the client to chase separately.",
  },
];

export const SOLAR_TESTIMONIAL: Testimonial = {
  quote:
    "We stopped budgeting for diesel as a fixed monthly cost. The system paid for itself faster than the proposal predicted, and the monitoring dashboard means we see a problem before production does.",
  name: "Bayo Adekunle",
  role: "Plant Operations Director",
  company: "A Lagos-based manufacturing group",
};
