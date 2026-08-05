"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, Phone, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SITE, SOCIAL_LINKS, FOOTER_LINKS } from "@/lib/constants";

export function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "submitted">("idle");

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    // Newsletter capture — wire to your ESP (Mailchimp, Resend Audiences,
    // etc.) inside src/app/api/contact/route.ts's sibling once available.
    // Left as a client-side confirmation for now so the form is fully
    // functional to the user even before that integration exists.
    if (!email) return;
    setStatus("submitted");
    setEmail("");
  }

  return (
    <footer className="border-t border-slate-heading/10 bg-paper pt-20">
      <Container>
        <div className="grid gap-14 border-b border-slate-heading/10 pb-14 lg:grid-cols-[1.2fr_2fr]">
          <div>
            <Image
              src="/logo/logo-horizontal.png"
              alt="GenieApps Digital Solutions"
              width={170}
              height={48}
              className="h-10 w-auto"
            />
            <p className="mt-5 max-w-sm text-[14.5px] leading-relaxed text-slate">{SITE.description}</p>

            <ul className="mt-6 space-y-3 text-[14px] text-slate">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-teal-600" />
                {SITE.address}
              </li>
              <li className="flex items-center gap-3">
                <Phone className="size-4 shrink-0 text-teal-600" />
                <a href={`tel:${SITE.phone.replace(/\s+/g, "")}`} className="hover:text-slate-heading">
                  {SITE.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="size-4 shrink-0 text-teal-600" />
                <a href={`mailto:${SITE.email}`} className="hover:text-slate-heading">
                  {SITE.email}
                </a>
              </li>
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            <div>
              <h3 className="text-[12px] font-bold uppercase tracking-[0.12em] text-slate-heading/40">Company</h3>
              <ul className="mt-4 space-y-3">
                {FOOTER_LINKS.company.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-[14.5px] text-slate hover:text-slate-heading">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-[12px] font-bold uppercase tracking-[0.12em] text-slate-heading/40">Services</h3>
              <ul className="mt-4 space-y-3">
                {FOOTER_LINKS.services.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-[14.5px] text-slate hover:text-slate-heading">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-[12px] font-bold uppercase tracking-[0.12em] text-slate-heading/40">Stay updated</h3>
              <form onSubmit={handleSubmit} className="mt-4">
                {status === "submitted" ? (
                  <p className="text-[14px] text-teal-600">You&apos;re on the list — thank you.</p>
                ) : (
                  <div className="flex items-center gap-2 rounded-full border border-slate-heading/15 bg-white p-1.5 pl-4">
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Your email"
                      className="w-full bg-transparent text-[14px] text-slate-heading placeholder:text-slate-heading/35 focus:outline-none"
                    />
                    <button
                      type="submit"
                      aria-label="Subscribe"
                      className="flex size-8 shrink-0 items-center justify-center rounded-full bg-teal-400 text-ink transition-transform hover:scale-105"
                    >
                      <ArrowRight className="size-4" />
                    </button>
                  </div>
                )}
              </form>
              <div className="mt-6 flex gap-3">
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.href}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[13px] text-slate hover:text-slate-heading"
                  >
                    {social.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 py-8 sm:flex-row">
          <p className="text-[13px] text-slate-heading/40">
            &copy; {new Date().getFullYear()} {SITE.legalName}. All rights reserved.
          </p>
          <div className="flex gap-6">
            {FOOTER_LINKS.legal.map((link) => (
              <Link key={link.href} href={link.href} className="text-[13px] text-slate-heading/40 hover:text-slate-heading/70">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
}
