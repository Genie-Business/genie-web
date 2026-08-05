import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { getProduct } from "@/lib/server/store";

export async function ConsultingSection() {
  const consulting = await getProduct("consulting");
  if (!consulting) return null;

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-teal-500 via-teal-600 to-teal-700 py-24 md:py-32">
      <div className="bg-circuit-grid mask-radial-fade pointer-events-none absolute inset-0 opacity-20 mix-blend-overlay" />
      <Container className="relative grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div>
          <Reveal>
            <div className="flex items-center gap-2.5 text-[13px] font-bold uppercase tracking-[0.16em] text-white/80">
              <span className="h-px w-7 bg-white/80" />
              {consulting.eyebrow}
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-5 text-balance font-display text-[clamp(1.9rem,4vw,2.75rem)] font-bold leading-[1.08] text-white">
              {consulting.tagline}
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-5 text-[16.5px] leading-relaxed text-white/80">{consulting.valueProposition}</p>
          </Reveal>
          <Reveal delay={0.24}>
            <div className="mt-9">
              <Button href="/services/consulting" variant="gold" size="lg">
                Talk to our consulting team
              </Button>
            </div>
          </Reveal>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {consulting.features.slice(0, 4).map((feature, i) => (
            <Reveal key={feature.title} delay={i * 0.08}>
              <div className="glass-on-teal h-full rounded-xl2 p-7">
                <h3 className="font-display text-[15px] font-bold text-white">{feature.title}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-white/75">{feature.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
