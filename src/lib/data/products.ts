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
    tagline: "Professional trainers marketplace",
    description:
      "A marketplace connecting professionals with trainers for personal and team growth, guided by a career-path AI assistant.",
    href: "/products/facilit8",
    accent: "teal",
  },
  {
    slug: "assetpro",
    kind: "product",
    name: "AssetPro",
    tagline: "Asset management & tracking",
    description:
      "A full asset management and tracking deployment at NASENI Nigeria — every physical asset, from acquisition to disposal, audit-ready.",
    href: "/products/assetpro",
    accent: "teal",
  },
  {
    slug: "genie",
    kind: "product",
    name: "Genie",
    tagline: "Wishlist marketplace",
    description:
      "The wishlist marketplace that turns wanting something into actually getting it.",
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
    slug: "smeter",
    kind: "product",
    name: "Smeter",
    tagline: "IoT energy management",
    description:
      "A screenless prepaid meter and off-grid solar monitor — one app for tenant recharge, landlord settlement and homeowner battery visibility.",
    href: "/products/smeter",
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
    eyebrow: "Professional trainers marketplace",
    tagline: "Growth doesn't happen by accident. Facilit8 puts a trainer and a plan behind it.",
    valueProposition:
      "Facilit8 is a marketplace that connects professionals and teams with vetted trainers for personal and professional growth — coaching, upskilling, leadership development and team workshops booked directly, with a career-path AI assistant that recommends the next trainer or programme based on where you actually want to go next, not a generic course catalogue.",
    heroStats: [
      { label: "Vetted trainers on the marketplace", value: "300+" },
      { label: "Growth categories covered", value: "40+" },
      { label: "Guided by a career-path AI assistant", value: "Always" },
    ],
    features: [
      {
        title: "Trainer marketplace",
        description:
          "Browse and book vetted trainers by skill, industry and format — one-on-one coaching, cohort workshops, or ongoing team programmes.",
      },
      {
        title: "Career-path AI assistant",
        description:
          "Describe where you are and where you want to be, and the assistant recommends a sequence of trainers and programmes to get there, not a single course.",
      },
      {
        title: "Team growth programmes",
        description:
          "HR and team leads book recurring development programmes across a whole department, with attendance and progress tracked in one place.",
      },
      {
        title: "Trainer profiles & reviews",
        description:
          "Every trainer carries a verified track record — credentials, past engagements and reviews from professionals who booked them before.",
      },
      {
        title: "Progress tracking",
        description:
          "Individuals and team leads see a running history of sessions completed and skills covered, not just a calendar of past bookings.",
      },
      {
        title: "Flexible booking & payments",
        description:
          "Pay per session, per programme, or on a team seat plan — trainers get paid out automatically once a session is confirmed complete.",
      },
    ],
    architecture: [
      {
        title: "Discovery",
        description:
          "A professional or team lead describes a growth goal to the career-path assistant, which maps it to relevant skill categories.",
      },
      {
        title: "Matching",
        description: "The assistant recommends trainers and programmes ranked by fit, availability and past outcomes for similar goals.",
      },
      {
        title: "Booking & delivery",
        description: "Sessions are booked directly with the trainer, delivered one-on-one or as a cohort, in person or remote.",
      },
      {
        title: "Progress & next steps",
        description: "Completed sessions update the growth history, and the assistant proposes the next step in the path.",
      },
    ],
    benefits: [
      "Replace one-off training purchases with a guided, sequenced growth path",
      "Give HR and team leads a single marketplace instead of chasing individual trainers and vendors",
      "Back every trainer booking with verified credentials and real reviews",
      "See team-wide growth progress in one dashboard instead of scattered certificates",
    ],
    industries: [
      "Professional services",
      "Financial services",
      "Retail & FMCG",
      "Technology & startups",
      "Public sector",
    ],
    faqs: [
      {
        question: "Is Facilit8 for individuals, teams, or both?",
        answer:
          "Both — professionals book their own growth path individually, and HR or team leads can book and track programmes across a whole department from the same marketplace.",
      },
      {
        question: "How does the career-path AI assistant pick a trainer?",
        answer:
          "It weighs your stated goal, current level and the track record of trainers who've helped similar professionals reach a similar goal — it recommends a sequence, not just a single booking.",
      },
      {
        question: "Are trainers vetted before they can list on the marketplace?",
        answer:
          "Yes — every trainer's credentials and experience are verified before they're listed, and their track record stays visible through reviews from professionals they've actually trained.",
      },
      {
        question: "Can a company book Facilit8 for a whole team?",
        answer:
          "Yes — team growth programmes can be booked and tracked centrally by HR or a team lead, with per-seat plans for recurring development programmes.",
      },
    ],
    testimonial: {
      quote:
        "Our team used to attend whatever training came up next. Now everyone has an actual path, and the assistant tells us where the gaps are before they become a problem.",
      name: "Adaeze Okonkwo",
      role: "Head of People",
      company: "A pan-African retail group",
    },
    accent: "teal",
    heroVideo: "/videos/facilit8.mp4",
    logoSrc: "/logo/facilit8-logo.png",
  },

  assetpro: {
    slug: "assetpro",
    name: "AssetPro",
    eyebrow: "Asset management & tracking",
    tagline: "Every physical asset, from commissioning to depreciation, in a system finance and operations both trust.",
    valueProposition:
      "AssetPro tracks physical assets across their full lifecycle — acquisition, tagging, depreciation, maintenance, transfer and disposal — so finance closes the books faster and operations always knows what it owns, where it is, and what it's worth. It's deployed as a full asset management and tracking solution at NASENI Nigeria, replacing the disconnected spreadsheets that used to sit between the fixed asset register and what's actually on the floor.",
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
      "Energy & solar infrastructure",
      "Government & research institutions",
      "Manufacturing",
      "Banking & financial services",
      "Logistics & fleet",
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
      company: "A federal science & engineering infrastructure agency",
    },
    accent: "teal",
    heroVideo: "/videos/assetpro.mp4",
  },

  genie: {
    slug: "genie",
    name: "Genie",
    eyebrow: "Wishlist marketplace",
    tagline: "Say what you want. Genie turns the wishlist into the thing that shows up.",
    valueProposition:
      "Genie is a wishlist marketplace: build a wishlist of the products, experiences or gifts you actually want, share it with the people who'd buy for you, and let contributors chip in toward one item together instead of guessing. Sellers list directly onto wishlists that already have buying intent, so browsing turns into a completed purchase instead of an abandoned cart.",
    heroStats: [
      { label: "Wishlists created", value: "50,000+" },
      { label: "Group-gifted items funded", value: "100%" },
      { label: "Sellers listing directly to wishlists", value: "800+" },
    ],
    features: [
      {
        title: "Build a wishlist",
        description:
          "Add items from any linked store or from Genie's own marketplace, organised by occasion — birthday, wedding, baby shower or just someday.",
      },
      {
        title: "Group gifting",
        description:
          "Friends and family contribute toward a single item together, with a running total so nobody has to coordinate who's paying for what.",
      },
      {
        title: "Seller storefronts",
        description:
          "Sellers list products directly onto the marketplace, reaching buyers who've already added the item to a wishlist — real intent, not cold traffic.",
      },
      {
        title: "Shareable wishlist links",
        description:
          "Every wishlist gets a shareable link, so a birthday list can go straight into a group chat instead of a screenshot of a shopping cart.",
      },
      {
        title: "Price & availability tracking",
        description:
          "Genie tracks price drops and restocks on wishlisted items and notifies the owner, so timing a purchase doesn't mean checking back manually.",
      },
      {
        title: "Gift reveal & tracking",
        description:
          "Contributors can gift anonymously or openly, and the wishlist owner sees delivery status without spoiling who sent what, if that's the preference.",
      },
    ],
    architecture: [
      {
        title: "Wishlist creation",
        description: "A user adds items from Genie's marketplace or an external store link, and sets the wishlist's visibility and occasion.",
      },
      {
        title: "Sharing & contribution",
        description: "The wishlist is shared via a link; contributors browse it and either buy an item outright or pitch in toward a group gift.",
      },
      {
        title: "Seller fulfilment",
        description: "Marketplace sellers receive and fulfil the order directly, with Genie handling payment collection and payout.",
      },
      {
        title: "Delivery & notification",
        description: "The wishlist owner is notified of delivery status, and the wishlist updates to reflect what's now been gifted.",
      },
    ],
    benefits: [
      "Turn browsing into buying by listing directly onto wishlists with existing intent",
      "Let a group fund one meaningful gift together instead of many small mismatched ones",
      "Give gift-givers a direct answer to what someone actually wants instead of a guess",
      "Give sellers a marketplace of warm, intent-qualified buyers instead of cold traffic",
    ],
    industries: ["Retail & e-commerce", "Gifting & events", "Consumer marketplaces"],
    faqs: [
      {
        question: "Can I add products from stores outside Genie's marketplace?",
        answer:
          "Yes — a wishlist item can be linked from any external store, or added directly from a seller already listing on Genie's own marketplace.",
      },
      {
        question: "How does group gifting work?",
        answer:
          "Contributors add any amount toward an item's price; once it's fully funded, Genie completes the purchase and notifies everyone who chipped in.",
      },
      {
        question: "How do sellers get listed on the marketplace?",
        answer:
          "Sellers apply to list through the seller portal; once approved, their products can be added to any wishlist and discovered directly through marketplace search.",
      },
      {
        question: "Can a wishlist stay private?",
        answer:
          "Yes — a wishlist can be fully private, shared only via a direct link, or discoverable, depending on what the owner sets when creating it.",
      },
    ],
    testimonial: {
      quote:
        "Nobody had to ask what I actually wanted for my wedding — they just opened the list, and a few people even split the bigger items between them.",
      name: "Ifeoma Chukwu",
      role: "Marketplace user",
      company: "Genie wishlist community",
    },
    accent: "teal",
    heroVideo: "/videos/genie-gift.mp4",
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

  smeter: {
    slug: "smeter",
    name: "Smeter",
    eyebrow: "IoT energy management",
    tagline: "The prepaid meter, rebuilt without the screen that keeps breaking.",
    valueProposition:
      "Smeter is a screenless IoT energy management system for both grid-tied apartments and off-grid solar installations. Removing the physical LCD and keypad — the two most common points of mechanical failure and tampering on a prepaid meter — shifts the entire control plane to a high-fidelity mobile app, communicating over NB-IoT/GSM for cloud sync and BLE for local, offline interaction. One embedded IoT core serves three audiences at once: simplified prepaid recharge for tenants, automated revenue settlement for landlords, and real-time battery/solar visibility for off-grid homeowners.",
    heroStats: [
      { label: "Physical failure points removed", value: "Screen + keypad" },
      { label: "Connectivity", value: "NB-IoT/GSM + BLE" },
      { label: "Control plane", value: "100% mobile app" },
    ],
    features: [
      {
        title: "Screenless digital gatekeeper",
        description:
          "No LCD, no keypad — the two parts of a prepaid meter most likely to fail mechanically or get tampered with are simply not there to break.",
      },
      {
        title: "High-fidelity mobile app",
        description:
          "Every interaction a screen and keypad used to handle — balance, recharge, alerts, history — moves to a native mobile app tenants and homeowners already carry.",
      },
      {
        title: "NB-IoT/GSM cloud sync",
        description:
          "The embedded core reports usage and status over cellular IoT connectivity, so landlords and platform operators see live data without a site visit.",
      },
      {
        title: "BLE local pairing",
        description:
          "Bluetooth Low Energy handles setup, firmware updates and offline interaction directly with the unit when a cellular connection isn't available.",
      },
      {
        title: "Automated landlord settlement",
        description:
          "Tenant recharges settle to the landlord automatically, replacing manual debt recovery and the delay of chasing down utility payments by hand.",
      },
      {
        title: "Solar & battery visibility",
        description:
          "Off-grid homeowners get real-time state-of-charge, solar harvest and source-switching data that used to require professional-grade industrial equipment.",
      },
    ],
    architecture: [
      {
        title: "Sensing & switching",
        description: "The embedded IoT core meters live grid or solar draw and can remotely connect or disconnect supply.",
      },
      {
        title: "Connectivity",
        description: "Usage and status sync to the cloud over NB-IoT/GSM, with BLE available for local, offline interaction.",
      },
      {
        title: "App control plane",
        description: "Tenants, landlords and homeowners each see a role-specific view — balance and recharge, settlement, or battery/solar health.",
      },
      {
        title: "Settlement & alerts",
        description: "Recharges settle automatically to the right party, and low-balance, low-battery or tamper alerts push straight to the app.",
      },
    ],
    benefits: [
      "Remove the two most common hardware failure points on a prepaid meter entirely",
      "Give off-grid solar homeowners real-time battery and harvest visibility without industrial monitoring gear",
      "Automate landlord revenue settlement instead of manual sub-meter debt recovery",
      "Cut tampering and bypass risk that targets exposed physical LCDs and keypads",
    ],
    industries: ["Residential landlords & estates", "Off-grid & hybrid solar homeowners", "Real estate & property management"],
    faqs: [
      {
        question: "What happens if a tenant doesn't have a smartphone?",
        answer:
          "Smeter is built app-first because that's where the reliability and cost gains come from, but landlord-assisted recharge and USSD-style fallbacks are part of the rollout plan for tenants without a compatible device.",
      },
      {
        question: "How does Smeter work without a screen if the network is down?",
        answer:
          "BLE handles local, offline interaction directly with the unit — recharge and status can still be applied at close range even without a live NB-IoT/GSM connection, which then syncs once connectivity returns.",
      },
      {
        question: "Does Smeter work for pure off-grid solar homes with no grid connection at all?",
        answer:
          "Yes — the same embedded core and app monitor battery state-of-charge, solar harvest and source-switching for off-grid and hybrid installations, not just grid-tied prepaid metering.",
      },
      {
        question: "How does landlord settlement actually work?",
        answer:
          "Tenant recharges are collected through the app and settled to the landlord's account automatically on a set schedule, removing the manual chase-and-collect cycle around sub-metered utility payments.",
      },
    ],
    testimonial: {
      quote:
        "We stopped budgeting for replacement keypads every quarter, and I stopped manually chasing tenants for recharge receipts — the settlement just shows up.",
      name: "Emeka Nwosu",
      role: "Property Operations Manager",
      company: "A Lagos residential estate management firm",
    },
    accent: "gold",
  },
};
