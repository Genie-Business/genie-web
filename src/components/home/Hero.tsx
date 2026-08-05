"use client";

import { Reveal } from "@/components/ui/Reveal";
import { PillCTA } from "@/components/home/PillCTA";
import { MarqueeRow, type MarqueeItem } from "@/components/home/MarqueeRow";

// Placeholder motion background — swap HERO_VIDEO_URL for GenieApps/solar
// footage whenever real b-roll is available. Everything else on this page
// (copy, product cards, stats) is genuine GenieApps content.
const HERO_VIDEO_URL =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260423_161253_c72b1869-400f-45ed-ac0c-52f68c2ed5bd.mp4";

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
    <section className="relative h-screen min-h-[640px] w-full overflow-hidden bg-paper">
      <div className="flex h-full flex-col px-4 pb-6 pt-[calc(var(--header-height)+16px)] sm:px-6">
        <div className="relative w-full flex-1 overflow-hidden rounded-3xl">
          <video
            autoPlay
            muted
            loop
            playsInline
            className="absolute inset-0 h-full w-full object-cover"
            src={HERO_VIDEO_URL}
          />
          {/* Legibility scrim: content sits at the bottom, so lighten toward
              the bottom rather than darken — the copy above is dark text. */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-white/85 via-white/10 to-transparent" />

          <div className="relative z-10 flex h-full flex-col items-start justify-end p-7 sm:p-10 md:p-12">
            <Reveal delay={0.05}>
              <h1
                className="mb-4 max-w-2xl text-[clamp(2.2rem,6.5vw,4.25rem)] font-bold leading-[1.04] text-ink"
                style={{ letterSpacing: "-0.03em" }}
              >
                Your business,
                <br />
                granted.
              </h1>
            </Reveal>

            <Reveal delay={0.15}>
              <p className="mb-8 max-w-md text-base leading-relaxed text-ink/70 md:text-lg">
                GenieApps builds the software, runs the consulting, and powers the buildings behind
                Africa&apos;s most ambitious companies — Facilit8, AssetPro and Genie, a full solar
                division, and a consulting bench that stays through delivery.
              </p>
            </Reveal>

            <Reveal delay={0.25}>
              <PillCTA href="/contact" size="lg">
                Get started
              </PillCTA>
            </Reveal>

            <Reveal delay={0.4} className="mt-16 w-full max-w-md sm:mt-20">
              <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.16em] text-ink/40">
                Trusted across industries
              </p>
              <MarqueeRow items={TRUSTED_BY} speed="marquee-fast" itemClassName="text-ink/55" />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
