import type { BlogPost } from "@/types";

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "why-most-facilities-teams-still-run-on-whatsapp",
    title: "Why most facilities teams in Africa still run on WhatsApp — and what it costs them",
    excerpt:
      "A fault reported in a group chat is a fault with no owner, no timestamp, and no way to prove it was ever fixed. Here's what that actually costs a facilities team over a year.",
    category: "Facilities",
    author: "GenieApps Editorial",
    authorRole: "Product & Insights",
    date: "2026-06-02",
    readingMinutes: 6,
    content: [
      "Walk into almost any facilities or operations office across Lagos, Nairobi or Accra and you'll find the same tool doing the heaviest lifting: a WhatsApp group. A tenant messages that the lift is down. A security guard sends a photo of a leaking pipe. A generator technician confirms he's on his way. It works, in the sense that information moves. It fails in almost every other sense that matters.",
      "The core problem isn't the app — it's that a chat thread has no structure. A fault reported in a group has no owner until someone volunteers, no SLA clock until someone starts one manually, and no record that survives past the next hundred messages pushing it off screen. Ask a facilities manager how long the average repair takes and most can't answer with a number, only an impression.",
      "That absence of structure has a cost, and it's larger than it looks. Faults that would take a technician forty minutes to fix get logged, forgotten, and rediscovered three days later when someone complains a second time — at which point it's often a bigger, more expensive job. Vendors get chosen from memory rather than performance history, because there is no performance history. And when a portfolio-level report is needed for a board meeting, someone spends two days manually reconstructing it from chat logs.",
      "The fix isn't a stricter WhatsApp policy. It's giving every fault a structure the moment it's reported: an owner, a timestamp, a status, and a place it lives that isn't a scrolling feed. That's a small process change with a compounding effect — once every request is tracked to close, patterns become visible. Which sites raise the most reactive tickets. Which vendors miss SLAs. Which equipment is about to become a bigger problem than a work order.",
      "None of this requires an enterprise transformation. It requires treating a fault report as a record, not a message. That's the entire premise behind how we built Facilit8 — every request becomes a tracked ticket from the moment it's raised, whether it comes in from a QR code, a mobile app, or yes, even a message someone forwards from the group chat during the transition period.",
    ],
  },
  {
    slug: "sizing-solar-for-load-shedding-not-brochures",
    title: "Sizing a solar system for load-shedding, not for a sales brochure",
    excerpt:
      "The most common mistake in commercial solar isn't the panels — it's sizing the system against a generic package instead of the site's actual load profile.",
    category: "Solar",
    author: "GenieApps Editorial",
    authorRole: "Solar Division",
    date: "2026-05-14",
    readingMinutes: 7,
    content: [
      "Ask three solar installers to quote the same commercial building and you'll often get three different system sizes — not because they disagree on panel efficiency, but because two of them are selling a standard package and one is actually sizing against the building's load.",
      "A standard package is easy to sell: pick a kW rating, quote a price, install fast. It's also frequently wrong. A retail unit with heavy refrigeration load has a completely different consumption curve to an office with the same floor area. A manufacturing site running three shifts needs a system sized against its overnight minimum, not its daytime peak. Sell the wrong size and you get one of two outcomes: an oversized system with a payback period nobody wants to explain to finance, or an undersized one that still needs the diesel generator every time load spikes.",
      "Proper sizing starts with data most sites already have and rarely use: twelve months of utility bills, or better, interval meter data showing consumption by hour. That data reveals the shape of demand — the baseline load that never drops, the peaks, and how much of the day is actually covered by daylight hours versus needing battery discharge. From there, sizing an array and a battery bank is closer to engineering than sales.",
      "The second most common mistake compounds the first: treating the inverter as an afterthought. A hybrid inverter is what actually decides whether a load-shedding outage is invisible to your operation or a ten-second scramble to restart a generator. The switching speed, the inverter's surge capacity for motor start-up loads, and how it prioritises circuits during a battery-only period all matter more than the brand of panel on the roof.",
      "None of this is exotic. It's the difference between a solar quote and a solar design. When we scope a commercial or industrial site, the proposal includes the load profile we sized against, the expected output month by month, and the payback period based on that specific site's diesel offset — not an average across a brochure of similar-sounding buildings.",
    ],
  },
  {
    slug: "ai-that-does-the-task-not-just-answers-the-question",
    title: "The difference between an AI that answers and an AI that finishes the task",
    excerpt:
      "Most workplace AI tools are very good at describing what you could do. Very few are trusted to actually go and do it. Here's why that gap exists, and what closing it requires.",
    category: "AI & Automation",
    author: "GenieApps Editorial",
    authorRole: "Product & Insights",
    date: "2026-04-22",
    readingMinutes: 5,
    content: [
      "Ask most workplace AI assistants to \u201cchase the overdue invoices and summarise the replies,\u201d and you'll get a helpful explanation of how you might do that — which system to check, what a good follow-up email looks like, maybe a draft. What you won't get, in most cases, is the actual invoices chased and a summary waiting in your inbox. The assistant answered the question. It didn't finish the task.",
      "That gap exists for a good reason: acting inside real business systems is a much bigger commitment than describing an action. Answering requires reading. Acting requires permission, an audit trail, and a way to undo a mistake before it compounds. Most AI tools stop at the safer, easier half of that problem.",
      "Closing the gap responsibly means treating every action the same way you'd want a new, capable employee to treat it on their first week: nothing sensitive happens without a clear approval step, everything that does happen is logged in plain language, and anything reversible has a visible undo. That's not a limitation on usefulness — it's what makes delegating a real task to an AI assistant something a operations lead can actually stand behind in a review meeting.",
      "The other half of the problem is scope. An assistant that only lives inside one tool can only automate tasks that fit inside that tool, which describes very few real tasks. The invoice-chasing example alone touches an accounting system, an inbox, and a summary document. Genuine task completion requires an assistant that can move across systems the way a person would — read from one, write to another, and know when a step needs a human to look at it first.",
      "We built Genie around that principle: it doesn't just tell you what to do next, and it doesn't act unsupervised on anything sensitive. It plans a task across the systems your team already uses, executes the parts it's been given permission to run, and shows its work at every step — which is the only version of workplace AI worth actually delegating to.",
    ],
  },
  {
    slug: "the-fixed-asset-register-that-never-matches-the-warehouse",
    title: "Why your fixed asset register never quite matches what's in the warehouse",
    excerpt:
      "Finance has a spreadsheet. Operations has a different one. Neither matches what's physically on site, and the gap only becomes visible once a year, during an audit that always runs late.",
    category: "Operations",
    author: "GenieApps Editorial",
    authorRole: "Product & Insights",
    date: "2026-03-09",
    readingMinutes: 5,
    content: [
      "Every finance team maintains a fixed asset register. Every operations team maintains a working knowledge of what equipment is actually where. The two are supposed to describe the same reality, and in most organisations, they quietly don't — not through negligence, but because they're maintained by different people, for different purposes, updated at different times, and reconciled only once a year under audit pressure.",
      "The drift happens in small, unremarkable moments. A generator is moved from one site to another to cover a breakdown, and the move is logged in a maintenance WhatsApp thread but never reaches finance. A laptop is written off as broken and quietly disposed of, but the depreciation schedule keeps running against an asset that no longer exists. A piece of machinery is upgraded, and the capital addition is recorded, but nobody flags that the old unit it replaced should have been retired from the register at the same time.",
      "None of these are dramatic failures. Each one, alone, looks trivial. Multiplied across a few hundred assets over a few years, they add up to an audit that takes three weeks instead of three days, because a large share of that time is spent reconciling a spreadsheet against a warehouse rather than confirming figures that were already correct.",
      "The fix isn't a stricter year-end process — by the time year-end arrives, the drift has already happened. The fix is making every lifecycle event — a transfer, a disposal, a revaluation, a maintenance job — update the same record that finance reports from, at the moment it happens rather than the moment someone remembers to mention it. That's a workflow problem before it's a software problem, but it does need software that both finance and operations are actually willing to use day to day, not just at year-end.",
      "That's the gap AssetPro is built to close: one asset record that operations updates because it's also their maintenance history, and finance trusts because every change carries a timestamp and an owner.",
    ],
  },
];
