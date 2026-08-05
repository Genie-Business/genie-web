"use client";

import dynamic from "next/dynamic";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

const GenieScene = dynamic(() => import("@/components/three/GenieScene").then((m) => m.GenieScene), {
  ssr: false,
  loading: () => null,
});

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-ink-radial pt-[calc(var(--header-height)+56px)] pb-24 md:pb-32">
      <div className="bg-circuit-grid mask-radial-fade pointer-events-none absolute inset-0" />

      <Container className="relative grid items-center gap-16 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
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
              GenieApps builds the platforms, runs the consulting, and powers the buildings behind Africa&apos;s most
              ambitious companies — Facilit8, AssetPro and Genie for the software, a full solar division for the
              power, and a consulting bench that stays through delivery.
            </p>
          </Reveal>

          <Reveal delay={0.24}>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Button href="/contact" size="lg">
                Book a consultation
              </Button>
              <Button href="/services" variant="ghost-light" size="lg">
                Explore services
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.34}>
            <div className="mt-14 flex flex-wrap items-center gap-x-10 gap-y-4">
              <span className="text-[13px] font-semibold uppercase tracking-[0.12em] text-slate-heading/40">
                Trusted across
              </span>
              <span className="text-[14px] font-medium text-slate-heading/70">Retail</span>
              <span className="text-[14px] font-medium text-slate-heading/70">Manufacturing</span>
              <span className="text-[14px] font-medium text-slate-heading/70">Financial services</span>
              <span className="text-[14px] font-medium text-slate-heading/70">Energy</span>
            </div>
          </Reveal>
        </div>

        <div className="relative h-[420px] sm:h-[520px] lg:h-[620px]">
          <Reveal
            delay={0.15}
            className="glass absolute right-2 top-2 z-10 w-[230px] rounded-xl2 p-5 sm:right-6 sm:top-6"
          >
            <div className="text-[11px] font-bold uppercase tracking-[0.1em] text-gold-deep">Uptime SLA</div>
            <div className="mt-1 font-display text-3xl font-bold text-slate-heading">99.98%</div>
          </Reveal>
          <GenieScene className="absolute inset-0" />
        </div>
      </Container>
    </section>
  );
}
