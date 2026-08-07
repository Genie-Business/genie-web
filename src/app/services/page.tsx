import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Building2, Boxes, Sparkles, Sun, Gauge, Users } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { SERVICES_SUMMARY } from "@/lib/data/products";

export const metadata: Metadata = {
  title: "Services — Products, Consulting, Solar & IoT",
  description:
    "Everything GenieApps offers in one place: Facilit8, AssetPro, Genie and Smeter software, technology consulting, and the solar division.",
  alternates: { canonical: "/services" },
};

const ICONS = { facilit8: Building2, assetpro: Boxes, genie: Sparkles, solar: Sun, smeter: Gauge, consulting: Users };

export default function ServicesPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-ink-radial pt-[calc(var(--header-height)+64px)] pb-20">
        <div className="bg-circuit-grid mask-radial-fade pointer-events-none absolute inset-0" />
        <Container className="relative">
          <Reveal>
            <div className="flex items-center gap-2.5 text-[13px] font-bold uppercase tracking-[0.16em] text-teal-600">
              <span className="h-px w-7 bg-teal-500" />
              Services
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="mt-6 max-w-2xl text-balance font-display text-[clamp(2.1rem,4.6vw,3.4rem)] font-bold leading-[1.08] text-slate-heading">
              Software, IoT, consulting and solar — under one accountable team.
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-slate">
              Six services, six dedicated teams, one company that stands behind all of them. Pick one, or let us
              show you where they overlap.
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="bg-paper py-24 md:py-28">
        <Container>
          <div className="grid gap-6 md:grid-cols-2">
            {SERVICES_SUMMARY.map((service, i) => {
              const Icon = ICONS[service.slug as keyof typeof ICONS];
              const accentBg = service.accent === "gold" ? "from-gold to-gold-deep" : "from-teal-400 to-teal-600";
              return (
                <Reveal key={service.slug} delay={i * 0.07}>
                  <Link
                    href={service.href}
                    className="group flex h-full flex-col justify-between rounded-xl3 border border-slate-heading/8 bg-white p-9 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover"
                  >
                    <div>
                      <div className={`flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br ${accentBg} text-white`}>
                        <Icon className="size-7" strokeWidth={1.7} />
                      </div>
                      <h2 className="mt-7 font-display text-2xl font-bold text-slate-heading">{service.name}</h2>
                      <p className="mt-1.5 text-[13px] font-semibold uppercase tracking-wide text-teal-600">
                        {service.tagline}
                      </p>
                      <p className="mt-4 text-[15px] leading-relaxed text-slate">{service.description}</p>
                    </div>
                    <div className="mt-8 flex items-center gap-1.5 text-[14.5px] font-semibold text-slate-heading transition-colors group-hover:text-teal-600">
                      Learn more
                      <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </Link>
                </Reveal>
              );
            })}

            <Reveal delay={0.35}>
              <div className="flex h-full flex-col justify-center rounded-xl3 bg-gradient-to-br from-teal-500 to-teal-700 p-9 text-white">
                <h2 className="font-display text-2xl font-bold">Not sure which one fits?</h2>
                <p className="mt-3 text-[15px] leading-relaxed text-white/80">
                  Tell us the problem, not the product. We&apos;ll tell you honestly which service — or combination
                  — actually solves it.
                </p>
                <Link
                  href="/contact"
                  className="mt-6 inline-flex w-fit items-center gap-1.5 rounded-full bg-white px-6 py-3 text-[14.5px] font-semibold text-teal-700 transition-transform hover:scale-[1.02]"
                >
                  Start a conversation <ArrowUpRight className="size-4" />
                </Link>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="border-t border-slate-heading/8 bg-paper-raised py-24 md:py-28">
        <Container>
          <SectionHeading eyebrow="How they connect" title="Products, consulting and solar aren't three separate companies." />
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {[
              {
                title: "Consulting scopes it",
                body: "Architecture and strategy engagements often recommend Facilit8, AssetPro or Genie where they're genuinely the right fit — and say so when they're not.",
              },
              {
                title: "Software runs it",
                body: "Facilit8 and AssetPro can raise and track the maintenance and asset work solar installations generate, in the same system your team already uses.",
              },
              {
                title: "Genie connects it",
                body: "Ask Genie to pull a solar site's maintenance history from Facilit8 or an asset's depreciation schedule from AssetPro — without switching screens.",
              },
            ].map((item, i) => (
              <Reveal key={item.title} delay={i * 0.08}>
                <h3 className="font-display text-[17px] font-bold text-slate-heading">{item.title}</h3>
                <p className="mt-2.5 text-[14.5px] leading-relaxed text-slate">{item.body}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
