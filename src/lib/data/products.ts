import type { ProductPageContent, ServiceSummary } from "@/types";

/**
 * Content for the four "product" style service pages. Each one drives
 * <ServicePageTemplate /> (src/components/services/ServicePageTemplate.tsx),
 * which implements the section list from the brief (section 6): value
 * proposition, feature grid, architecture overview, benefits, industries
 * served, FAQs, testimonial, CTA.
 *
 * Swap this file for `prisma.product.findMany()` once the CMS (brief
 * section 8) is wired to a live database — the template doesn't care where
 * the data comes from.
 */

export const SERVICES_SUMMARY: ServiceSummary[] = [
  {
    slug: "facilit8",
    kind: "product",
    name: "Facilit8",
    tagline: "Facilities & maintenance management",
    description:
      "Every work order, PPM schedule and vendor in one place, so nothing gets fixed twice and nothing gets forgotten.",
    href: "/products/facilit8",
    accent: "teal",
  },
  {
    slug: "assetpro",
    kind: "product",
    name: "AssetPro",
    tagline: "Asset lifecycle & audit-ready reporting",
    description:
      "Track every physical asset from purchase order to disposal, with depreciation and audit trails finance can trust.",
    href: "/products/assetpro",
    accent: "teal",
  },
  {
    slug: "genie",
    kind: "product",
    name: "Genie",
    tagline: "AI workspace assistant",
    description:
      "Describe the task once. Genie plans it, touches the right systems, and reports back — instead of you doing it by hand.",
    href: "/products/genie",
    accent: "teal",
  },
  {
    slug: "solar",
    kind: "solar",
    name: "Solar",
    tagline: "Commercial, industrial & residential power",
    description:
      "Design, installation, financing and maintenance for solar and battery systems that keep operations running through outages.",
    href: "/solar",
    accent: "gold",
  },
  {
    slug: "consulting",
    kind: "consulting",
    name: "Consulting",
    tagline: "Strategy, architecture & delivery",
    description:
      "The senior engineers and architects who scope the system, then stay to build it properly the first time.",
    href: "/services/consulting",
    accent: "gold",
  },
];

export const PRODUCTS: Record<string, ProductPageContent> = {
  facilit8: {
    slug: "facilit8",
    name: "Facilit8",
    eyebrow: "Facilities & maintenance",
    tagline:
      "The facilities platform for teams who are tired of finding out about problems from a phone call.",
    valueProposition:
      "Facilit8 gives facilities and operations teams a single system for reactive maintenance, preventive maintenance schedules, vendor management and site inspections — replacing the mix of WhatsApp groups, spreadsheets and paper logbooks most African facilities teams are still running on. Every request is logged, assigned, tracked and closed with a paper trail, across as many sites as you run.",
    heroStats: [
      { label: "Average response time drop", value: "63%" },
      { label: "Sites managed on one dashboard", value: "1 to 500+" },
      { label: "Work orders tracked to close", value: "100%" },
    ],
    features: [
      {
        title: "Work order management",
        description:
          "Requests come in from a QR code, a mobile app or email, get routed to the right technician automatically, and stay visible until they're actually closed — not just marked done.",
      },
      {
        title: "Preventive maintenance schedules",
        description:
          "Set a schedule once for HVAC, generators, fire safety or lifts, and Facilit8 raises the work order and reminds the right person before something breaks.",
      },
      {
        title: "Vendor & contractor management",
        description:
          "Store contracts, SLAs and performance history per vendor, so renewal decisions are based on data instead of who you remember calling last.",
      },
      {
        title: "Multi-site dashboards",
        description:
          "See open requests, overdue PPMs and spend across every site from one screen, then drill into any single location in two clicks.",
      },
      {
        title: "Mobile technician app",
        description:
          "Technicians see their queue, update job status, attach photos and capture a signature on-site, even with patchy connectivity.",
      },
      {
        title: "Cost & spend tracking",
        description:
          "Every work order carries a cost, so facilities spend rolls up by site, category or vendor without a separate spreadsheet.",
      },
    ],
    architecture: [
      {
        title: "Request intake",
        description:
          "A fault is reported via QR scan, mobile app, or the web portal, and is timestamped and geo-tagged to the asset or site.",
      },
      {
        title: "Automated routing",
        description:
          "Rules assign the ticket to the right technician or vendor based on category, site and current workload.",
      },
      {
        title: "Execution & tracking",
        description:
          "The technician updates status from the mobile app; SLA timers run in the background and escalate if a job stalls.",
      },
      {
        title: "Close-out & reporting",
        description:
          "Completed jobs feed a live reporting layer — uptime, response time, and spend, by site or portfolio.",
      },
    ],
    benefits: [
      "Cut average repair response time by replacing ad-hoc reporting with routed, tracked tickets",
      "Reduce reactive maintenance spend as PPM schedules catch problems before they become emergencies",
      "Give operations leadership a single source of truth across every site instead of per-site logbooks",
      "Hold vendors accountable with SLA and performance data attached to every contract",
    ],
    industries: [
      "Commercial real estate",
      "Retail chains",
      "Manufacturing & industrial sites",
      "Healthcare facilities",
      "Hospitality",
    ],
    faqs: [
      {
        question: "Can Facilit8 handle multiple sites with different teams?",
        answer:
          "Yes — Facilit8 is built for portfolios first. Each site has its own team, assets and vendors, while ops leadership gets a rolled-up view across all of them.",
      },
      {
        question: "Do technicians need training to use the mobile app?",
        answer:
          "Most technicians are productive within a single shift. The app mirrors how a work order already moves in real life: assigned, in progress, done, verified.",
      },
      {
        question: "Does it work without reliable internet at the site?",
        answer:
          "The technician app queues updates offline and syncs once a connection is available, which matters for basements, warehouses and rural sites.",
      },
      {
        question: "Can we import our existing asset list?",
        answer:
          "Yes — our implementation team migrates your asset register, vendor list and open work orders as part of onboarding, at no extra cost on annual plans.",
      },
    ],
    testimonial: {
      quote:
        "We went from finding out about a broken chiller when a tenant complained, to seeing the fault the moment a sensor and a technician both flagged it. Our average close time dropped from four days to under one.",
      name: "Adaeze Okonkwo",
      role: "Head of Facilities",
      company: "A pan-African retail group",
    },
    accent: "teal",
  },

  assetpro: {
    slug: "assetpro",
    name: "AssetPro",
    eyebrow: "Asset lifecycle management",
    tagline: "Every asset, from purchase order to disposal, in a system finance and operations both trust.",
    valueProposition:
      "AssetPro tracks physical assets across their full lifecycle — acquisition, tagging, depreciation, maintenance, transfer and disposal — so finance closes the books faster and operations always knows what it owns, where it is, and what it's worth. It replaces the disconnected spreadsheets that usually sit between the finance team's fixed asset register and operations' actual equipment list.",
    heroStats: [
      { label: "Faster year-end asset audits", value: "4x" },
      { label: "Depreciation methods supported", value: "6" },
      { label: "Asset transfers logged automatically", value: "100%" },
    ],
    features: [
      {
        title: "Barcode & RFID tagging",
        description:
          "Tag assets once at intake and scan for instant verification during audits, transfers or stocktakes — no manual lookup required.",
      },
      {
        title: "Automated depreciation",
        description:
          "Straight-line, reducing balance and other methods run automatically each period, feeding directly into your financial close.",
      },
      {
        title: "Audit-ready trails",
        description:
          "Every change to an asset — location, custodian, condition, value — is timestamped and attributable, so audits take days, not weeks.",
      },
      {
        title: "Transfer & disposal workflows",
        description:
          "Moving an asset between sites or writing it off follows an approval workflow, so the register never drifts from reality.",
      },
      {
        title: "Maintenance history per asset",
        description:
          "See every service event tied to a specific asset, useful for warranty claims and deciding when to replace versus repair.",
      },
      {
        title: "Finance-ready exports",
        description:
          "Export depreciation schedules and asset registers in the format your ERP or auditor already expects.",
      },
    ],
    architecture: [
      {
        title: "Asset intake",
        description:
          "New assets are registered with a tag, category, cost basis and depreciation method at the point of purchase.",
      },
      {
        title: "Lifecycle events",
        description:
          "Transfers, maintenance, revaluations and condition changes are logged against the asset as they happen.",
      },
      {
        title: "Depreciation engine",
        description: "Scheduled jobs recalculate book value each period per the asset's assigned method.",
      },
      {
        title: "Reporting & export",
        description: "Finance and operations pull live registers, depreciation schedules and audit trails on demand.",
      },
    ],
    benefits: [
      "Close year-end faster with a fixed asset register that already matches physical reality",
      "Stop losing track of equipment moved between sites without a paper trail",
      "Make replace-vs-repair decisions using real maintenance cost history per asset",
      "Give auditors a defensible, timestamped trail instead of a reconstructed one",
    ],
    industries: [
      "Manufacturing",
      "Banking & financial services",
      "Healthcare",
      "Logistics & fleet",
      "Public sector",
    ],
    faqs: [
      {
        question: "Does AssetPro integrate with our existing ERP?",
        answer:
          "AssetPro exports in common formats (CSV, and structured JSON via API) that map to major ERPs. Direct integrations are scoped case-by-case during onboarding.",
      },
      {
        question: "Which depreciation methods are supported?",
        answer:
          "Straight-line, reducing balance, sum-of-years-digits, units of production, and two configurable custom methods for local statutory requirements.",
      },
      {
        question: "Can operations and finance see different views of the same asset?",
        answer:
          "Yes — role-based views mean operations sees condition and location, finance sees book value and depreciation, and both are looking at the same underlying record.",
      },
      {
        question: "How long does implementation take?",
        answer:
          "Typically four to eight weeks depending on how many existing assets need migrating and tagging, run alongside your normal operations.",
      },
    ],
    testimonial: {
      quote:
        "Our year-end fixed asset audit used to take three weeks and still had gaps. This year it took four days because the register already matched what was actually on the floor.",
      name: "Tunde Bakare",
      role: "Financial Controller",
      company: "A regional manufacturing group",
    },
    accent: "teal",
  },

  genie: {
    slug: "genie",
    name: "Genie",
    eyebrow: "AI workspace assistant",
    tagline: "Say what you need done. Genie plans it, does it across your systems, and shows its work.",
    valueProposition:
      "Genie is an AI assistant that sits across the tools your team already uses — email, calendars, spreadsheets, your CRM, Facilit8 and AssetPro — and turns a plain-language request into a completed task. Instead of another dashboard to check, it's a place to ask for something and get it handled, with every action logged so you can see exactly what it did and why.",
    heroStats: [
      { label: "Manual admin hours saved per user, monthly", value: "~9" },
      { label: "Business systems it can act across", value: "12+" },
      { label: "Every action logged & reversible", value: "Always" },
    ],
    features: [
      {
        title: "Plain-language requests",
        description:
          "Ask for what you want — \u201cchase the three overdue invoices from last month and summarise the replies\u201d — and Genie breaks it into steps.",
      },
      {
        title: "Cross-system actions",
        description:
          "Genie reads and writes across connected tools instead of just answering questions about them, so it can actually finish the task.",
      },
      {
        title: "Full action log",
        description:
          "Every step Genie takes is recorded in plain language, so anyone can audit exactly what changed and reverse it if needed.",
      },
      {
        title: "Approval gates for sensitive actions",
        description:
          "You decide which actions need a human sign-off first — sending external emails or approving spend, for instance — and which can run automatically.",
      },
      {
        title: "Team-shared workflows",
        description:
          "Save a request as a repeatable workflow so the next person on the team doesn't have to re-explain it from scratch.",
      },
      {
        title: "Works inside Facilit8 & AssetPro",
        description:
          "Ask Genie to raise a work order, chase an overdue PPM, or pull an asset's maintenance history without switching screens.",
      },
    ],
    architecture: [
      {
        title: "Request parsing",
        description:
          "Genie turns a plain-language request into a task plan, identifying which systems and data it needs to touch.",
      },
      {
        title: "Permission check",
        description: "Each planned action is checked against your workspace's permission and approval rules before it runs.",
      },
      {
        title: "Execution",
        description: "Genie carries out the plan across connected systems, pausing at any step that needs human approval.",
      },
      {
        title: "Reporting",
        description:
          "A plain-language summary and full action log are returned, so the result is checkable, not just trusted.",
      },
    ],
    benefits: [
      "Reclaim hours per week per employee currently lost to repetitive cross-system admin",
      "Reduce errors from manual copy-paste between systems that don't talk to each other",
      "Keep a defensible audit trail of every automated action, not a black box",
      "Roll out team-wide without retraining — requests are just plain language",
    ],
    industries: [
      "Professional services",
      "Retail & FMCG operations",
      "Facilities & real estate",
      "Financial services back office",
    ],
    faqs: [
      {
        question: "What happens if Genie gets a request wrong?",
        answer:
          "Every action is logged in plain language before and after it runs, and sensitive actions (sending money, external emails, deletions) require explicit approval by default, so mistakes are visible and reversible rather than silent.",
      },
      {
        question: "Which systems can Genie connect to?",
        answer:
          "Email and calendar providers, spreadsheets, most CRMs, and — natively, with no extra setup — Facilit8 and AssetPro. Additional systems can be connected during onboarding.",
      },
      {
        question: "Is our data used to train models for other customers?",
        answer:
          "No. Your workspace data is used only to serve your own requests and is not used to train models shared across customers.",
      },
      {
        question: "How is this different from a generic AI chatbot?",
        answer:
          "A chatbot answers questions about your systems. Genie is authorised to act inside them — raising tickets, updating records, sending the follow-up — within the permission boundaries you set.",
      },
    ],
    testimonial: {
      quote:
        "I stopped being the person who manually cross-references three spreadsheets every Monday morning. I ask Genie for the summary and it's in my inbox before my coffee is done.",
      name: "Ifeoma Chukwu",
      role: "Operations Manager",
      company: "A logistics & distribution company",
    },
    accent: "teal",
  },

  consulting: {
    slug: "consulting",
    name: "Consulting",
    eyebrow: "Strategy, architecture & delivery",
    tagline: "The team you call before the RFP, and keep after the contract is signed.",
    valueProposition:
      "GenieApps Consulting pairs enterprise architects with the engineers who actually build the software, so the strategy phase and the delivery phase are staffed by the same people — not handed off between a slide deck and a separate build team. We scope digital transformation, systems architecture and technology strategy for organisations investing seriously in software, and stay through implementation.",
    heroStats: [
      { label: "Years combined leadership experience", value: "15+" },
      { label: "Engagements from strategy to production", value: "40+" },
      { label: "Sectors served", value: "8" },
    ],
    features: [
      {
        title: "Technology strategy & roadmapping",
        description: "A prioritised, funded roadmap tied to business outcomes — not a slide of trends with no sequencing.",
      },
      {
        title: "Systems architecture",
        description: "Architecture decisions documented with the trade-offs made explicit, so the next engineer to join understands why, not just what.",
      },
      {
        title: "Vendor & build evaluation",
        description: "An independent view on buy-versus-build and vendor selection from people who aren't selling you the software.",
      },
      {
        title: "Digital transformation delivery",
        description: "Programme management that tracks business outcomes, not just sprint velocity, across cross-functional teams.",
      },
      {
        title: "Legacy system modernisation",
        description: "Incremental migration plans that keep the business running while the underlying system changes underneath it.",
      },
      {
        title: "Embedded engineering",
        description: "Senior engineers who join your team for the build phase, with knowledge transfer built into the engagement from day one.",
      },
    ],
    architecture: [
      {
        title: "Discovery",
        description: "Structured stakeholder interviews and systems audit to establish the real constraints, not the assumed ones.",
      },
      {
        title: "Strategy & roadmap",
        description: "A sequenced, resourced roadmap prioritised against business outcomes and technical risk.",
      },
      {
        title: "Architecture & design",
        description:
          "Detailed technical design with documented trade-offs, reviewed with your internal engineering leadership.",
      },
      {
        title: "Delivery & handover",
        description:
          "Embedded delivery through to production, with structured knowledge transfer so the team you keep can maintain what we built.",
      },
    ],
    benefits: [
      "Get a roadmap sequenced against real technical constraints, not idealised timelines",
      "Avoid the strategy-to-delivery handoff gap by keeping the same senior team through both phases",
      "Make vendor and build decisions with an advisor who isn't selling the alternative",
      "Leave the engagement with documentation and a team that can actually maintain what was built",
    ],
    industries: [
      "Financial services",
      "Retail & FMCG",
      "Energy & utilities",
      "Public sector",
      "Telecommunications",
    ],
    faqs: [
      {
        question: "Do you only work with clients who adopt Facilit8, AssetPro or Genie?",
        answer:
          "No — consulting engagements are independent of our product suite. We recommend our own products when they're genuinely the best fit, and say so plainly when they aren't.",
      },
      {
        question: "How is an engagement typically structured?",
        answer:
          "Most engagements start with a fixed-scope discovery and roadmap phase (typically 3 to 6 weeks), followed by an embedded delivery phase scoped and priced separately once the roadmap is agreed.",
      },
      {
        question: "Can you work alongside our existing engineering team?",
        answer:
          "Yes — most engagements are embedded alongside an internal team by design, with knowledge transfer as an explicit deliverable rather than an afterthought.",
      },
      {
        question: "What sectors do you have the deepest experience in?",
        answer:
          "Financial services, retail operations and energy are our deepest benches, though the underlying architecture and delivery discipline transfers across sectors.",
      },
    ],
    testimonial: {
      quote:
        "Most consultants leave after the deck. GenieApps' architects were still in our sprint planning six months later, and the system they designed is the one that actually shipped.",
      name: "Chinedu Eze",
      role: "Chief Technology Officer",
      company: "A tier-one financial services group",
    },
    accent: "gold",
  },
};
