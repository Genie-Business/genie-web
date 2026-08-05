"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Quote } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";
import type { Testimonial } from "@/types";

export function Testimonials({ testimonials }: { testimonials: Testimonial[] }) {
  const [index, setIndex] = useState(0);
  if (testimonials.length === 0) return null;
  const testimonial = testimonials[Math.min(index, testimonials.length - 1)]!;

  return (
    <section className="bg-paper py-24 md:py-32">
      <Container>
        <SectionHeading eyebrow="Client results" title="What running on GenieApps actually looks like." />

        <div className="relative mt-14 min-h-[260px] max-w-3xl">
          <Quote className="size-12 text-teal-200" strokeWidth={1.5} fill="currentColor" />
          <AnimatePresence mode="wait">
            <motion.div
              key={testimonial.name + testimonial.company}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="mt-4 text-balance font-display text-2xl font-medium leading-snug text-slate-heading md:text-[28px]">
                &ldquo;{testimonial.quote}&rdquo;
              </p>
              <div className="mt-6">
                <p className="text-[15px] font-bold text-slate-heading">{testimonial.name}</p>
                <p className="text-[14px] text-slate">
                  {testimonial.role}, {testimonial.company}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-10 flex gap-2.5">
          {testimonials.map((t, i) => (
            <button
              key={t.name + t.company}
              type="button"
              aria-label={`Show testimonial from ${t.name}`}
              onClick={() => setIndex(i)}
              className={cn(
                "h-1.5 rounded-full transition-all duration-300",
                i === index ? "w-8 bg-teal-400" : "w-4 bg-slate-heading/15 hover:bg-slate-heading/30"
              )}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
