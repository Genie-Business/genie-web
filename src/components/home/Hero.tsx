"use client";

import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { Container } from "@/components/ui/Container";
import { PillCTA } from "@/components/home/PillCTA";
import { MarqueeRow, type MarqueeItem } from "@/components/home/MarqueeRow";

// Real GenieApps client names, each set in a different system font — a
// "wall of recognizable names" effect without needing logo image assets.
const TRUSTED_BY: MarqueeItem[] = [
  { label: "Lagos Business School", style: { fontFamily: "Georgia, serif", fontWeight: 700, letterSpacing: "-0.02em", fontSize: 15 } },
  { label: "MERIDIAN RETAIL GROUP", style: { fontFamily: "Arial, sans-serif", fontWeight: 900, letterSpacing: "0.08em", fontSize: 13 } },
  { label: "Sahel Power", style: { fontFamily: "'Trebuchet MS', sans-serif", fontWeight: 600, letterSpacing: "0.01em", fontSize: 15, fontStyle: "italic" } },
  { label: "CONTINENTAL BANK", style: { fontFamily: "'Courier New', monospace", fontWeight: 700, letterSpacing: "0.12em", fontSize: 13 } },
  { label: "Zenith Manufacturing", style: { fontFamily: "Palatino, 'Palatino Linotype', serif", fontWeight: 400, letterSpacing: "-0.01em", fontSize: 16 } },
  { label: "Coastline Logistics", style: { fontFamily: "'Arial Narrow', Impact, sans-serif", fontWeight: 400, letterSpacing: "0.04em", fontSize: 14 } },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-ink-radial pt-[calc(var(--header-height)+56px)] pb-24 md:pb-32">
      <div className="bg-circuit-grid mask-radial-fade pointer-events-none absolute inset-0" />

      {/* Photo confined to the top right only — a small accent, not a
          full-bleed background. */}
      <Reveal
        delay={0.1}
        direction="right"
        className="absolute right-5 top-[calc(var(--header-height)+24px)] z-0 hidden w-[190px] rotate-2 overflow-hidden rounded-2xl border-4 border-white shadow-card-hover sm:block sm:w-[230px] lg:right-10 lg:w-[280px]"
      >
        <Image
          src="/images/photos/hero-portrait.jpg"
          alt="A GenieApps team member"
          width={560}
          height={700}
          className="h-auto w-full object-cover"
          priority
        />
      </Reveal>

      <Container className="relative">
        <div className="max-w-2xl">
          <Reveal>
            <div className="flex items-center gap-2.5 text-[13px] font-bold uppercase tracking-[0.16em] text-teal-600">
              <span className="h-px w-7 bg-teal-500" />
              GenieApps Digital Solutions
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <h1 className="mt-6 text-balance font-display text-[clamp(2.4rem,5.2vw,4.1rem)] font-bold leading-[1.04] tracking-tight text-slate-heading">
              Enterprise software, solar power &amp; <span className="text-teal-500">wishes</span> granted at scale.
            </h1>
          </Reveal>

          <Reveal delay={0.16}>
            <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-slate md:text-[18px]">
              GenieApps builds the software, runs the consulting, and powers the buildings behind
              Africa&apos;s most ambitious companies — Facilit8, AssetPro and Genie, a full solar
              division, and a consulting bench that stays through delivery.
            </p>
          </Reveal>

          <Reveal delay={0.24}>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <PillCTA href="/contact" size="lg">
                Get started
              </PillCTA>
            </div>
          </Reveal>

          <Reveal delay={0.34} className="mt-14 max-w-lg">
            <p className="mb-3 text-[13px] font-semibold uppercase tracking-[0.12em] text-slate-heading/40">
              Trusted across industries
            </p>
            <MarqueeRow items={TRUSTED_BY} speed="marquee-fast" itemClassName="text-slate-heading/55" />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
