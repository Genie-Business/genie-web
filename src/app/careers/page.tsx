import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { CULTURE_PRINCIPLES } from "@/lib/data/careers";
import { getJobs } from "@/lib/server/store";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Careers",
  description: "Careers at GenieApps — current openings across engineering, solar, design, consulting and commercial.",
  alternates: { canonical: "/careers" },
};

export default async function CareersPage() {
  const allJobs = await getJobs();
  const CAREER_LISTINGS = allJobs.filter((job) => job.status === "OPEN");
  return (
    <>
      <section className="relative overflow-hidden bg-ink-radial pt-[calc(var(--header-height)+64px)] pb-20">
        <div className="bg-circuit-grid mask-radial-fade pointer-events-none absolute inset-0" />
        <Container className="relative grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="max-w-2xl">
            <Reveal>
              <div className="flex items-center gap-2.5 text-[13px] font-bold uppercase tracking-[0.16em] text-teal-600">
                <span className="h-px w-7 bg-teal-500" />
                Careers
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <h1 className="mt-6 text-balance font-display text-[clamp(2.1rem,4.6vw,3.4rem)] font-bold leading-[1.08] text-slate-heading">
                Build the systems African enterprise actually runs on.
              </h1>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-6 text-[17px] leading-relaxed text-slate">
                Small teams, real production ownership, and products used by facilities and finance teams across the
                continent every day.
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.15} direction="right" className="relative h-[300px] overflow-hidden rounded-xl3 shadow-card sm:h-[380px]">
            <Image
              src="/images/photos/hero-portrait.jpg"
              alt="A member of the GenieApps team"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          </Reveal>
        </Container>
      </section>

      <section className="bg-paper py-20">
        <Container>
          <div className="grid gap-8 md:grid-cols-3">
            {CULTURE_PRINCIPLES.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.08}>
                <h3 className="font-display text-[16px] font-bold text-slate-heading">{item.title}</h3>
                <p className="mt-2.5 text-[14.5px] leading-relaxed text-slate">{item.description}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-t border-slate-heading/8 bg-paper-raised py-24 md:py-28">
        <Container>
          <SectionHeading eyebrow="Open roles" title="Current openings." />
          {CAREER_LISTINGS.length > 0 ? (
            <div className="mt-12 divide-y divide-slate-heading/8 border-y border-slate-heading/8">
              {CAREER_LISTINGS.map((role, i) => (
                <Reveal key={role.id} delay={i * 0.05}>
                  <a
                    href={`mailto:${SITE.email}?subject=${encodeURIComponent(`Application: ${role.title}`)}`}
                    className="group flex flex-col items-start justify-between gap-3 py-6 sm:flex-row sm:items-center"
                  >
                    <div>
                      <h3 className="font-display text-[16.5px] font-bold text-slate-heading group-hover:text-teal-700">
                        {role.title}
                      </h3>
                      <p className="mt-1 text-[14px] text-slate">
                        {role.department} &middot; {role.location} &middot; {role.type}
                      </p>
                      <p className="mt-1.5 max-w-xl text-[13.5px] text-slate-heading/60">{role.summary}</p>
                    </div>
                    <span className="flex shrink-0 items-center gap-1.5 rounded-full border border-slate-heading/15 px-4 py-2 text-[13.5px] font-semibold text-slate-heading transition-colors group-hover:border-teal-400 group-hover:text-teal-600">
                      Apply <ArrowUpRight className="size-3.5" />
                    </span>
                  </a>
                </Reveal>
              ))}
            </div>
          ) : (
            <Reveal className="mt-12 border-y border-slate-heading/8 py-14 text-center">
              <p className="text-[15px] text-slate">
                No open roles right now — check back soon, or send a general application below.
              </p>
            </Reveal>
          )}

          <Reveal delay={0.2}>
            <div className="mt-14 flex flex-col items-start gap-4 rounded-xl2 border border-teal-200 bg-teal-50 p-8 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-display text-lg font-bold text-slate-heading">Don&apos;t see the right role?</p>
                <p className="mt-1 text-[14.5px] text-slate">We still want to hear from strong candidates.</p>
              </div>
              <Button href={`mailto:${SITE.email}`} external variant="outline">
                Send a general application
              </Button>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
