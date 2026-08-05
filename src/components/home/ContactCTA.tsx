import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export function ContactCTA() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-teal-600 via-teal-500 to-gold py-24 md:py-28">
      <div className="bg-circuit-grid mask-radial-fade pointer-events-none absolute inset-0 opacity-20 mix-blend-overlay" />
      <Container className="relative text-center">
        <Reveal className="mx-auto max-w-2xl">
          <h2 className="text-balance font-display text-[clamp(1.9rem,4vw,2.9rem)] font-bold leading-[1.1] text-white">
            Tell us what you&apos;re trying to fix. We&apos;ll tell you honestly if we&apos;re the right team for it.
          </h2>
          <p className="mt-5 text-[17px] text-white/85">
            No sales script — a conversation with someone who can actually scope the work.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Button href="/contact" size="lg" className="bg-white text-teal-700 hover:bg-white/90 shadow-none">
              Get in touch
            </Button>
            <Button href="/services" variant="ghost-dark" size="lg" className="border-white/50 text-white hover:bg-white/10">
              Browse services
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
