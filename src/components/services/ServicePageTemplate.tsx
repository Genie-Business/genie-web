import { Check, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { cn } from "@/lib/utils";
import type { ProductPageContent } from "@/types";
import Link from "next/link";

const TESTIMONIAL_PHOTOS: Record<string, string> = {
  facilit8: "/images/photos/hero-portrait.jpg",
  assetpro: "/images/photos/testimonial-assetpro.jpg",
  genie: "/images/photos/hero-portrait.jpg",
  consulting: "/images/photos/testimonial-cto.jpg",
  smeter: "/images/photos/testimonial-colleagues.jpg",
};

export function ServicePageTemplate({ content }: { content: ProductPageContent }) {
  const accentText = content.accent === "gold" ? "text-gold-deep" : "text-teal-600";
  const accentBg = content.accent === "gold" ? "bg-gold-deep" : "bg-teal-500";
  const testimonialPhoto = TESTIMONIAL_PHOTOS[content.slug] ?? "/images/photos/hero-portrait.jpg";

  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="relative overflow-hidden bg-ink-radial pt-[calc(var(--header-height)+64px)] pb-20">
        {content.heroVideo ? (
          <>
            <video
              autoPlay
              muted
              loop
              playsInline
              className="absolute inset-0 h-full w-full object-cover"
              src={content.heroVideo}
            />
            <div className="pointer-events-none absolute inset-0 bg-white/80" />
          </>
        ) : (
          <div className="bg-circuit-grid mask-radial-fade pointer-events-none absolute inset-0" />
        )}
        <Container className="relative">
          {content.logoSrc && (
            <Reveal className="mb-6">
              <Image src={content.logoSrc} alt={`${content.name} logo`} width={40} height={40} className="h-10 w-auto" />
            </Reveal>
          )}
          <Reveal>
            <div className={cn("flex items-center gap-2.5 text-[13px] font-bold uppercase tracking-[0.16em]", accentText)}>
              <span className={cn("h-px w-7", accentBg)} />
              {content.eyebrow}
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="mt-6 max-w-3xl text-balance font-display text-[clamp(2.1rem,4.6vw,3.4rem)] font-bold leading-[1.08] text-slate-heading">
              {content.tagline}
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-6 max-w-2xl text-[17px] leading-relaxed text-slate">{content.valueProposition}</p>
          </Reveal>
          <Reveal delay={0.24}>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button href="/contact" size="lg">
                Book a consultation
              </Button>
              <Button href="#faqs" variant="ghost-light" size="lg" icon={false}>
                Read the FAQs
              </Button>
            </div>
          </Reveal>

          <div className="mt-16 grid grid-cols-1 gap-6 border-t border-slate-heading/10 pt-10 sm:grid-cols-3">
            {content.heroStats.map((stat, i) => (
              <Reveal key={stat.label} delay={0.1 + i * 0.08}>
                <AnimatedCounter
                  value={stat.value}
                  className="font-display text-3xl font-bold text-slate-heading md:text-4xl"
                />
                <p className="mt-1.5 text-[14px] text-slate">{stat.label}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* ---------- Features ---------- */}
      <section className="bg-paper py-24 md:py-28">
        <Container>
          <SectionHeading eyebrow="What's included" title={`Everything ${content.name} does out of the box.`} />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {content.features.map((feature, i) => (
              <Reveal key={feature.title} delay={i * 0.06}>
                <div className="h-full rounded-xl2 border border-slate-heading/8 bg-white p-7 shadow-card transition-shadow duration-300 hover:shadow-card-hover">
                  <h3 className="font-display text-[16px] font-bold text-slate-heading">{feature.title}</h3>
                  <p className="mt-2.5 text-[14.5px] leading-relaxed text-slate">{feature.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* ---------- Architecture / process ---------- */}
      <section className="relative overflow-hidden bg-gradient-to-br from-teal-500 via-teal-600 to-teal-700 py-24 md:py-28">
        <div className="bg-circuit-grid mask-radial-fade pointer-events-none absolute inset-0 opacity-20 mix-blend-overlay" />
        <Container className="relative">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2.5 text-[13px] font-bold uppercase tracking-[0.16em] text-white/80">
              <span className="h-px w-7 bg-white/80" />
              How it works
            </div>
            <h2 className="mt-4 font-display text-[clamp(1.9rem,4vw,2.75rem)] font-bold leading-[1.08] text-white">
              From request to result.
            </h2>
          </div>
          <div className="mt-14 grid gap-8 lg:grid-cols-4">
            {content.architecture.map((step, i) => (
              <Reveal key={step.title} delay={i * 0.1} className="relative">
                <div className="flex size-10 items-center justify-center rounded-full border border-white/40 text-[14px] font-bold text-white">
                  {i + 1}
                </div>
                <h3 className="mt-5 font-display text-[16px] font-bold text-white">{step.title}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-white/75">{step.description}</p>
                {i < content.architecture.length - 1 && (
                  <div className="absolute right-[-1.1rem] top-5 hidden h-px w-6 bg-white/25 lg:block" />
                )}
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* ---------- Benefits + Industries ---------- */}
      <section className="bg-paper py-24 md:py-28">
        <Container className="grid gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Why it matters" title="What changes once it's running." />
            <ul className="mt-8 space-y-4">
              {content.benefits.map((benefit, i) => (
                <Reveal key={benefit} delay={i * 0.06}>
                  <li className="flex items-start gap-3">
                    <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-teal-100 text-teal-600">
                      <Check className="size-3.5" strokeWidth={3} />
                    </span>
                    <span className="text-[15px] leading-relaxed text-slate-heading/85">{benefit}</span>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>

          <div>
            <SectionHeading eyebrow="Built for" title="Industries we serve." />
            <Reveal delay={0.1} className="mt-8 flex flex-wrap gap-3">
              {content.industries.map((industry) => (
                <span
                  key={industry}
                  className="rounded-full border border-slate-heading/12 bg-white px-4 py-2 text-[14px] font-medium text-slate-heading/80"
                >
                  {industry}
                </span>
              ))}
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-8 rounded-xl2 border border-slate-heading/8 bg-white p-7 shadow-card">
                <p className="text-[15.5px] italic leading-relaxed text-slate-heading/85">
                  &ldquo;{content.testimonial.quote}&rdquo;
                </p>
                <div className="mt-5 flex items-center gap-3">
                  <Image
                    src={testimonialPhoto}
                    alt={content.testimonial.name}
                    width={44}
                    height={44}
                    className="size-11 rounded-full object-cover"
                  />
                  <div>
                    <p className="text-[14px] font-bold text-slate-heading">{content.testimonial.name}</p>
                    <p className="text-[13.5px] text-slate">
                      {content.testimonial.role}, {content.testimonial.company}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* ---------- FAQs ---------- */}
      <section id="faqs" className="bg-paper-raised py-24 md:py-28">
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: content.faqs.map((faq) => ({
                "@type": "Question",
                name: faq.question,
                acceptedAnswer: { "@type": "Answer", text: faq.answer },
              })),
            }),
          }}
        />
        <Container className="max-w-3xl">
          <SectionHeading eyebrow="FAQ" title={`Common questions about ${content.name}.`} />
          <div className="mt-12">
            <FAQAccordion items={content.faqs} />
          </div>
        </Container>
      </section>

      {/* ---------- CTA ---------- */}
      <section className="relative overflow-hidden bg-ink-radial py-24">
        <div className="bg-circuit-grid mask-radial-fade pointer-events-none absolute inset-0" />
        <Container className="relative text-center">
          <Reveal className="mx-auto max-w-xl">
            <h2 className="text-balance font-display text-[clamp(1.8rem,3.6vw,2.6rem)] font-bold text-slate-heading">
              See {content.name} against your own numbers.
            </h2>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Button href="/contact" size="lg">
                Book a consultation
              </Button>
              <Link
                href="/services"
                className="inline-flex items-center gap-1.5 text-[14.5px] font-semibold text-slate hover:text-slate-heading"
              >
                Compare all services <ArrowUpRight className="size-4" />
              </Link>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
