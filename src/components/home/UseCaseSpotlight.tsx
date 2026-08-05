import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

// Placeholder motion background — swap for real installation footage of the
// NASENI deployment when available.
const USE_CASE_VIDEO_URL =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260423_183428_ab5e672a-f608-4dcb-b319-f3e040f02e2d.mp4";

const STATS = [
  { value: "2MW", label: "Solar panels installed" },
  { value: "1.8MW", label: "Inverter capacity" },
  { value: "3MWh", label: "Lithium battery storage" },
];

export function UseCaseSpotlight() {
  return (
    <section className="bg-paper px-4 py-24 sm:px-6">
      <Container className="grid grid-cols-1 items-start gap-8 md:grid-cols-2">
        <Reveal className="md:pr-12 md:pt-2">
          <p className="mb-2 text-sm text-ink/60">GenieApps in Practice</p>
          <h2 className="mb-6 text-[clamp(2.4rem,6vw,3.75rem)] font-bold leading-none text-ink" style={{ letterSpacing: "-0.04em" }}>
            Use modes
          </h2>
          <p className="max-w-sm text-base leading-relaxed text-ink/60">
            From facilities and asset tracking to solar EPC and consulting, GenieApps powers a wide
            range of real deployments across the continent — not pilots, production.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="relative min-h-[560px] overflow-hidden rounded-3xl md:min-h-[720px]">
            <video
              autoPlay
              muted
              loop
              playsInline
              className="absolute inset-0 h-full w-full object-cover"
              src={USE_CASE_VIDEO_URL}
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

            <div className="relative z-10 flex h-full flex-col justify-end p-8 md:p-12">
              <h3 className="mb-5 text-[clamp(1.8rem,4vw,3rem)] font-bold leading-tight text-white" style={{ letterSpacing: "-0.03em" }}>
                Solar &amp; Energy
              </h3>
              <p className="mb-8 max-w-md text-base text-white/80">
                Our EPC division deployed a 2MW solar array, 1.8MW of inverter capacity and 3MWh of
                lithium battery storage for NASENI Nigeria — designed, built and maintained in-house.
              </p>

              <div className="mb-8 grid grid-cols-3 gap-4 border-t border-white/20 pt-6">
                {STATS.map((stat) => (
                  <div key={stat.label}>
                    <p className="text-2xl font-bold text-white" style={{ letterSpacing: "-0.02em" }}>
                      {stat.value}
                    </p>
                    <p className="mt-1 text-xs leading-snug text-white/60">{stat.label}</p>
                  </div>
                ))}
              </div>

              <Link href="/solar" className="group inline-flex w-fit items-center gap-3 text-white">
                <span className="flex size-9 items-center justify-center rounded-full bg-white/80 backdrop-blur transition-colors group-hover:bg-white">
                  <ArrowRight className="size-4 text-black" />
                </span>
                <span className="text-[15px] font-medium">Know more</span>
              </Link>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
