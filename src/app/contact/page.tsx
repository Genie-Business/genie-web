import type { Metadata } from "next";
import { Mail, MapPin, Phone, Clock } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { ContactForm } from "@/components/services/ContactForm";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with GenieApps about Facilit8, AssetPro, Genie, solar, or a consulting engagement.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <section className="relative overflow-hidden bg-ink-radial pt-[calc(var(--header-height)+64px)] pb-28">
      <div className="bg-circuit-grid mask-radial-fade pointer-events-none absolute inset-0" />
      <Container className="relative grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
        <div>
          <Reveal>
            <div className="flex items-center gap-2.5 text-[13px] font-bold uppercase tracking-[0.16em] text-teal-600">
              <span className="h-px w-7 bg-teal-500" />
              Contact
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="mt-6 text-balance font-display text-[clamp(2rem,4.2vw,3rem)] font-bold leading-[1.1] text-slate-heading">
              Let&apos;s talk about what you&apos;re trying to fix.
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-5 max-w-md text-[16px] leading-relaxed text-slate">
              Whether it&apos;s a product demo, a consulting scope, or a solar site assessment — this reaches the
              right team directly, not a queue.
            </p>
          </Reveal>

          <Reveal delay={0.24}>
            <ul className="mt-10 space-y-5">
              <li className="flex items-start gap-3.5">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-teal-50 text-teal-600">
                  <MapPin className="size-4" />
                </span>
                <div>
                  <p className="text-[14px] font-semibold text-slate-heading">Office</p>
                  <p className="text-[14px] text-slate">{SITE.address}</p>
                </div>
              </li>
              <li className="flex items-start gap-3.5">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-teal-50 text-teal-600">
                  <Phone className="size-4" />
                </span>
                <div>
                  <p className="text-[14px] font-semibold text-slate-heading">Phone</p>
                  <a href={`tel:${SITE.phone.replace(/\s+/g, "")}`} className="text-[14px] text-slate hover:text-slate-heading">
                    {SITE.phone}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3.5">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-teal-50 text-teal-600">
                  <Mail className="size-4" />
                </span>
                <div>
                  <p className="text-[14px] font-semibold text-slate-heading">Email</p>
                  <a href={`mailto:${SITE.email}`} className="text-[14px] text-slate hover:text-slate-heading">
                    {SITE.email}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3.5">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-teal-50 text-teal-600">
                  <Clock className="size-4" />
                </span>
                <div>
                  <p className="text-[14px] font-semibold text-slate-heading">Hours</p>
                  <p className="text-[14px] text-slate">Monday – Friday, 8am – 6pm WAT</p>
                </div>
              </li>
            </ul>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <ContactForm />
        </Reveal>
      </Container>
    </section>
  );
}
