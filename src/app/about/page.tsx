import type { Metadata } from "next";
import Image from "next/image";
import { Target, Eye, HeartHandshake } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { HOME_STATS } from "@/lib/data/testimonials";

export const metadata: Metadata = {
  title: "About",
  description:
    "GenieApps builds enterprise software, runs technology consulting and delivers solar power projects for African companies.",
  alternates: { canonical: "/about" },
};

const VALUES = [
  {
    icon: Target,
    title: "Ship things that get used",
    body: "A feature that looks good on a roadmap slide and a feature a technician actually opens on-site are different achievements. We measure the second one.",
  },
  {
    icon: Eye,
    title: "Say the honest thing",
    body: "In consulting, in sales, in support tickets — if our product isn't the right fit, we say so. It's why clients come back for the next problem.",
  },
  {
    icon: HeartHandshake,
    title: "Built here, proud everywhere",
    body: "African-made enterprise software and infrastructure, built to a standard we expect to compete globally, not just regionally.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-ink-radial pt-[calc(var(--header-height)+64px)] pb-24">
        <div className="bg-circuit-grid mask-radial-fade pointer-events-none absolute inset-0" />
        <Container className="relative grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <Reveal>
              <div className="flex items-center gap-2.5 text-[13px] font-bold uppercase tracking-[0.16em] text-teal-600">
                <span className="h-px w-7 bg-teal-500" />
                About GenieApps
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <h1 className="mt-6 text-balance font-display text-[clamp(2.1rem,4.6vw,3.4rem)] font-bold leading-[1.08] text-slate-heading">
                Software, consulting and power — built by people who&apos;ve run all three.
              </h1>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-6 text-[17px] leading-relaxed text-slate">
                GenieApps started from a simple observation: the same African enterprises buying facilities software
                were also fighting diesel costs, and the same operations teams asking for a system of record were
                also asking who could actually build it for them. Instead of picking one problem, we built the team
                to handle all three — software, the consulting to scope it properly, and the solar power to keep it
                running.
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.15} direction="right" className="relative h-[320px] overflow-hidden rounded-xl3 shadow-card sm:h-[420px]">
            <Image
              src="/images/photos/testimonial-colleagues.jpg"
              alt="Members of the GenieApps team"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          </Reveal>
        </Container>
      </section>

      <section className="border-y border-slate-heading/8 bg-paper-raised py-16">
        <Container>
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
            {HOME_STATS.map((stat) => (
              <div key={stat.label}>
                <AnimatedCounter value={stat.value} className="font-display text-3xl font-bold text-teal-600 md:text-4xl" />
                <p className="mt-2 max-w-[20ch] text-[13.5px] leading-snug text-slate">{stat.label}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-paper py-24 md:py-28">
        <Container>
          <SectionHeading eyebrow="How we work" title="Three principles that show up in the actual product." />
          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {VALUES.map((value, i) => (
              <Reveal key={value.title} delay={i * 0.1}>
                <value.icon className="size-7 text-teal-500" strokeWidth={1.6} />
                <h3 className="mt-5 font-display text-[17px] font-bold text-slate-heading">{value.title}</h3>
                <p className="mt-2.5 text-[14.5px] leading-relaxed text-slate">{value.body}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-t border-slate-heading/8 bg-paper-raised py-24 md:py-28">
        <Container className="grid gap-14 lg:grid-cols-2">
          <Reveal>
            <SectionHeading eyebrow="Origin" title="From a facilities spreadsheet to four products." />
            <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-slate">
              <p>
                The first version of what became Facilit8 was a shared spreadsheet built to track maintenance
                requests across a handful of retail sites, because the client&apos;s WhatsApp group had stopped
                being workable at scale. It worked well enough that the next client asked for the same thing.
              </p>
              <p>
                AssetPro followed the same path from the finance side — a fixed asset register that needed to
                survive contact with an actual annual audit. Genie came later, once it was clear that the real
                bottleneck for most operations teams wasn&apos;t missing software, it was the manual work of moving
                information between the software they already had.
              </p>
              <p>
                The solar division exists because enough clients asked the same question during a systems
                conversation: &ldquo;can you also do something about our diesel bill?&rdquo; Eventually, the answer
                became yes.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <SectionHeading eyebrow="Leadership" title="A team that stayed technical." />
            <div className="relative mt-6 mb-6 h-[220px] overflow-hidden rounded-xl2 shadow-card">
              <Image
                src="/images/photos/testimonial-cto.jpg"
                alt="A GenieApps engineering lead"
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="space-y-4 text-[15px] leading-relaxed text-slate">
              <p>
                GenieApps is led by engineers and operators who still review architecture decisions and sit in on
                client discovery calls — not a leadership team that graduated out of the technical work. That&apos;s
                a deliberate choice: the fastest way to lose an enterprise client&apos;s trust is to let the
                strategy and the delivery drift apart.
              </p>
              <p>
                It shows up in small ways — a consulting engagement that&apos;s still staffed by the same architect
                six months in, a product roadmap that gets vetoed by an actual support ticket volume, a solar
                proposal that gets rejected internally because the load data didn&apos;t justify the system size
                being pitched.
              </p>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
