import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { HOME_STATS } from "@/lib/data/testimonials";

export function StatsSection() {
  return (
    <section className="border-y border-slate-heading/8 bg-paper-raised py-20">
      <Container>
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4">
          {HOME_STATS.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.08}>
              <AnimatedCounter
                value={stat.value}
                className="font-display text-4xl font-bold text-teal-600 md:text-5xl"
              />
              <p className="mt-2 max-w-[20ch] text-[14px] leading-snug text-slate">{stat.label}</p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
