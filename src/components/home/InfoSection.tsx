import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { PillCTA } from "@/components/home/PillCTA";

export function InfoSection() {
  return (
    <section className="bg-paper px-4 py-24 sm:px-6">
      <Container>
        <div className="mb-16 grid grid-cols-1 items-start gap-12 md:grid-cols-2">
          <Reveal>
            <h2 className="mb-8 text-[clamp(2rem,4.5vw,3rem)] font-bold leading-tight text-ink" style={{ letterSpacing: "-0.03em" }}>
              Meet GenieApps.
            </h2>
            <PillCTA href="/services">Explore our products</PillCTA>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-xl leading-relaxed text-ink/70 md:text-2xl">
              Five products across software and IoT hardware, an in-house solar EPC division, and a
              consulting bench — built for how African enterprises, teams and professionals actually
              get things done.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Reveal delay={0.05} className="lg:col-span-2">
            <div className="relative flex min-h-80 flex-col justify-between overflow-hidden rounded-2xl p-7">
              <video
                autoPlay
                muted
                loop
                playsInline
                className="absolute inset-0 h-full w-full object-cover"
                src="/videos/assetpro.mp4"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A1E22]/90 via-[#0A1E22]/40 to-[#0A1E22]/20" />
              <p className="relative max-w-xs text-2xl font-medium leading-snug text-white" style={{ letterSpacing: "-0.02em" }}>
                Every asset, accounted for.
              </p>
              <p className="relative max-w-sm text-base text-white/70">
                AssetPro tracks the physical asset lifecycle — acquisition to disposal — deployed as a
                full asset management solution at NASENI Nigeria, audit-ready end to end.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="relative flex min-h-80 flex-col justify-between overflow-hidden rounded-2xl p-7">
              <video
                autoPlay
                muted
                loop
                playsInline
                className="absolute inset-0 h-full w-full object-cover"
                src="/videos/facilit8.mp4"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2B2644]/92 via-[#2B2644]/50 to-[#2B2644]/25" />
              <p className="relative text-2xl font-medium leading-snug text-white" style={{ letterSpacing: "-0.02em" }}>
                Grow, on purpose.
              </p>
              <p className="relative text-base text-white/70">
                Facilit8 is a marketplace connecting professionals with trainers for personal and team
                growth, guided by a career-path AI assistant.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="relative flex min-h-80 flex-col justify-between overflow-hidden rounded-2xl p-7">
              <video
                autoPlay
                muted
                loop
                playsInline
                className="absolute inset-0 h-full w-full object-cover"
                src="/videos/genie-gift.mp4"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2B2644]/92 via-[#2B2644]/50 to-[#2B2644]/25" />
              <p className="relative text-2xl font-medium leading-snug text-white" style={{ letterSpacing: "-0.02em" }}>
                Wishes,
                <br />
                delivered.
              </p>
              <p className="relative text-base text-white/70">
                Genie is the wishlist marketplace that turns wanting something into actually getting it.
              </p>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
