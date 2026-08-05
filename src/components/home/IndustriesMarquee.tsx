import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { MarqueeRow, type MarqueeItem } from "@/components/home/MarqueeRow";

const INDUSTRIES: MarqueeItem[] = [
  { label: "Retail", style: { fontFamily: "Georgia, serif", fontWeight: 600, letterSpacing: "-0.01em", fontSize: 17 } },
  { label: "MANUFACTURING", style: { fontFamily: "'Arial Black', Arial, sans-serif", fontWeight: 900, letterSpacing: "0.06em", fontSize: 15 } },
  { label: "Financial services", style: { fontFamily: "'Times New Roman', serif", fontWeight: 400, letterSpacing: "0.01em", fontSize: 16 } },
  { label: "ENERGY & UTILITIES", style: { fontFamily: "Verdana, sans-serif", fontWeight: 700, letterSpacing: "0.05em", fontSize: 14 } },
  { label: "Logistics", style: { fontFamily: "'Trebuchet MS', sans-serif", fontWeight: 600, letterSpacing: "-0.01em", fontSize: 16 } },
  { label: "Hospitality", style: { fontFamily: "Palatino, serif", fontWeight: 500, letterSpacing: "0.02em", fontSize: 16 } },
  { label: "PUBLIC SECTOR", style: { fontFamily: "'Courier New', monospace", fontWeight: 700, letterSpacing: "0.1em", fontSize: 14 } },
  { label: "Education", style: { fontFamily: "Helvetica, Arial, sans-serif", fontWeight: 700, letterSpacing: "-0.01em", fontSize: 16 } },
];

export function IndustriesMarquee() {
  return (
    <section className="bg-paper px-4 py-16 sm:px-6">
      <Container className="grid grid-cols-1 items-center gap-8 md:grid-cols-4">
        <Reveal className="md:col-span-1">
          <p className="text-base leading-relaxed text-ink/70">
            Built for the industries running Africa&apos;s economy.
          </p>
        </Reveal>
        <Reveal delay={0.1} className="md:col-span-3">
          <MarqueeRow items={INDUSTRIES} speed="marquee-slow" itemClassName="text-ink/50" />
        </Reveal>
      </Container>
    </section>
  );
}
