import type { Metadata } from "next";
import Image from "next/image";
import { Building2, Factory, Home as HomeIcon } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { SolarEnquiryForm } from "@/components/services/SolarEnquiryForm";
import {
  SOLAR_SEGMENTS,
  SOLAR_SERVICES,
  SOLAR_PROCESS,
  SOLAR_CASE_STUDIES,
  SOLAR_FAQS,
  SOLAR_TESTIMONIAL,
} from "@/lib/data/solar";

export const metadata: Metadata = {
  title: "Solar — Commercial, Industrial & Residential Power",
  description:
    "Solar and battery systems designed against real load data, installed by our own EPC teams, and maintained after commissioning.",
  alternates: { canonical: "/solar" },
};

const SEGMENT_ICONS = { commercial: Building2, industrial: Factory, residential: HomeIcon };

function PanelPattern({ className }: { className?: string }) {
  return (
    <div className={`grid grid-cols-6 gap-1 ${className ?? ""}`} aria-hidden="true">
      {Array.from({ length: 24 }).map((_, i) => (
        <div
          key={i}
          className="aspect-square rounded-[3px] bg-gradient-to-br from-teal-700/40 to-ink"
          style={{ opacity: 0.35 + ((i * 7) % 10) / 16 }}
        />
      ))}
    </div>
  );
}

export default function SolarPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-ink-radial pt-[calc(var(--header-height)+64px)] pb-20">
        <div className="bg-circuit-grid mask-radial-fade pointer-events-none absolute inset-0" />
        <Container className="relative grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <Reveal>
              <div className="flex items-center gap-2.5 text-[13px] font-bold uppercase tracking-[0.16em] text-gold-deep">
                <span className="h-px w-7 bg-gold-deep" />
                Solar Division
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <h1 className="mt-6 text-balance font-display text-[clamp(2.1rem,4.6vw,3.4rem)] font-bold leading-[1.08] text-slate-heading">
                Power that keeps running when the grid doesn&apos;t.
              </h1>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-slate">
                Commercial, industrial and residential solar and battery systems — sized against your actual load,
                installed by our own EPC teams, and maintained long after the ribbon is cut.
              </p>
            </Reveal>
            <Reveal delay={0.24}>
              <div className="mt-8 flex flex-wrap gap-4">
                <Button href="#enquiry" size="lg" variant="gold">
                  Request a site assessment
                </Button>
                <Button href="#case-studies" variant="ghost-light" size="lg" icon={false}>
                  See recent projects
                </Button>
              </div>
            </Reveal>
          </div>
          <Reveal delay={0.15} direction="right" className="relative h-[320px] overflow-hidden rounded-xl3 shadow-card sm:h-[420px]">
            <Image
              src="/images/photos/solar-consultant.jpg"
              alt="A GenieApps solar consultant reviewing a panel"
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
          </Reveal>
        </Container>
      </section>

      {/* Segments */}
      <section className="bg-paper py-24 md:py-28">
        <Container>
          <SectionHeading eyebrow="Who it's for" title="One division, three very different load profiles." />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {SOLAR_SEGMENTS.map((segment, i) => {
              const Icon = SEGMENT_ICONS[segment.key as keyof typeof SEGMENT_ICONS];
              return (
                <Reveal key={segment.key} delay={i * 0.1}>
                  <div className="h-full rounded-xl2 border border-slate-heading/8 bg-white p-8 shadow-card">
                    <div className="flex size-12 items-center justify-center rounded-2xl bg-gradient-to-br from-gold to-gold-deep text-white">
                      <Icon className="size-6" strokeWidth={1.8} />
                    </div>
                    <h3 className="mt-6 font-display text-lg font-bold text-slate-heading">{segment.name}</h3>
                    <p className="mt-3 text-[14.5px] leading-relaxed text-slate">{segment.description}</p>
                    <ul className="mt-5 space-y-2">
                      {segment.bullets.map((b) => (
                        <li key={b} className="text-[13.5px] text-slate-heading/70">
                          &bull; {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Services — bold gold band, matching solar's accent colour */}
      <section className="relative overflow-hidden bg-gradient-to-br from-gold-deep via-gold-deep to-gold py-24 md:py-28">
        <div className="bg-circuit-grid mask-radial-fade pointer-events-none absolute inset-0 opacity-25 mix-blend-overlay" />
        <Container className="relative">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2.5 text-[13px] font-bold uppercase tracking-[0.16em] text-white/80">
              <span className="h-px w-7 bg-white/80" />
              What we deliver
            </div>
            <h2 className="mt-4 font-display text-[clamp(1.9rem,4vw,2.75rem)] font-bold leading-[1.08] text-white">
              Design, EPC, batteries, maintenance, financing.
            </h2>
          </div>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SOLAR_SERVICES.map((service, i) => (
              <Reveal key={service.title} delay={i * 0.07}>
                <div className="h-full rounded-xl2 border border-white/25 bg-white/10 p-7 backdrop-blur-sm">
                  <h3 className="font-display text-[15.5px] font-bold text-white">{service.title}</h3>
                  <p className="mt-2.5 text-[14px] leading-relaxed text-white/80">{service.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Process */}
      <section className="bg-paper py-24 md:py-28">
        <Container>
          <SectionHeading eyebrow="Process" title="From site visit to commissioned system." />
          <div className="mt-14 grid gap-8 lg:grid-cols-4">
            {SOLAR_PROCESS.map((step, i) => (
              <Reveal key={step.title} delay={i * 0.1}>
                <div className="flex size-10 items-center justify-center rounded-full border border-gold/60 text-[14px] font-bold text-gold-deep">
                  {i + 1}
                </div>
                <h3 className="mt-5 font-display text-[16px] font-bold text-slate-heading">{step.title}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-slate">{step.description}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Case studies / gallery */}
      <section id="case-studies" className="bg-paper-raised py-24 md:py-28">
        <Container>
          <SectionHeading eyebrow="Recent deployments" title="A sample of what's already running." />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {SOLAR_CASE_STUDIES.map((cs, i) => (
              <Reveal key={cs.title} delay={i * 0.1}>
                <div className="overflow-hidden rounded-xl2 border border-slate-heading/8 shadow-card">
                  <PanelPattern className="bg-ink p-4" />
                  <div className="bg-white p-6">
                    <h3 className="font-display text-[15.5px] font-bold text-slate-heading">{cs.title}</h3>
                    <p className="mt-2 text-[14px] leading-relaxed text-slate">{cs.result}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.2}>
            <div className="mt-10 rounded-xl2 border border-slate-heading/8 bg-white p-8 shadow-card">
              <p className="text-[15.5px] italic leading-relaxed text-slate-heading/85">
                &ldquo;{SOLAR_TESTIMONIAL.quote}&rdquo;
              </p>
              <div className="mt-5 flex items-center gap-3">
                <Image
                  src="/images/photos/testimonial-assetpro.jpg"
                  alt={SOLAR_TESTIMONIAL.name}
                  width={44}
                  height={44}
                  className="size-11 rounded-full object-cover"
                />
                <div>
                  <p className="text-[14px] font-bold text-slate-heading">{SOLAR_TESTIMONIAL.name}</p>
                  <p className="text-[13.5px] text-slate">
                    {SOLAR_TESTIMONIAL.role}, {SOLAR_TESTIMONIAL.company}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* FAQs */}
      <section className="bg-paper py-24 md:py-28">
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: SOLAR_FAQS.map((faq) => ({
                "@type": "Question",
                name: faq.question,
                acceptedAnswer: { "@type": "Answer", text: faq.answer },
              })),
            }),
          }}
        />
        <Container className="max-w-3xl">
          <SectionHeading eyebrow="FAQ" title="Common questions about going solar." />
          <div className="mt-12">
            <FAQAccordion items={SOLAR_FAQS} />
          </div>
        </Container>
      </section>

      {/* Enquiry form */}
      <section id="enquiry" className="relative overflow-hidden bg-ink-radial py-24 md:py-28">
        <div className="bg-circuit-grid mask-radial-fade pointer-events-none absolute inset-0" />
        <Container className="relative grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <SectionHeading
            eyebrow="Get started"
            title="Request a free site assessment."
            description="An engineer reviews your consumption data and site before we propose a system — not the other way around."
          />
          <SolarEnquiryForm />
        </Container>
      </section>
    </>
  );
}
