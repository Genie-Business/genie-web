import { Sun, Battery, Wrench } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { SOLAR_CASE_STUDIES } from "@/lib/data/solar";

export function SolarSection() {
  return (
    <section className="relative overflow-hidden bg-paper py-24 md:py-32">
      <div className="pointer-events-none absolute -right-32 top-0 size-[560px] rounded-full bg-gold/10 blur-3xl" />
      <Container className="relative">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Solar division"
            title="Power that keeps running when the grid doesn't."
            description="Commercial, industrial and residential solar and battery systems — designed against real load data, installed by our own EPC teams, and maintained after the ribbon is cut."
          />
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-[1fr_1fr]">
          <Reveal className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
            {[
              { icon: Sun, label: "Design & sizing", body: "Sized against 12 months of real load data, not a standard package." },
              { icon: Wrench, label: "In-house EPC", body: "Engineering, procurement and construction under one accountable team." },
              { icon: Battery, label: "Batteries & monitoring", body: "Hybrid inverters and live monitoring so output never quietly degrades." },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-xl2 border border-slate-heading/8 bg-white p-6 shadow-card"
              >
                <item.icon className="size-6 text-gold-deep" strokeWidth={1.8} />
                <h3 className="mt-4 font-display text-[15px] font-bold text-slate-heading">{item.label}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-slate">{item.body}</p>
              </div>
            ))}
          </Reveal>

          <Reveal delay={0.15} className="rounded-xl3 bg-gradient-to-br from-gold-deep to-gold p-8 text-white md:p-10">
            <h3 className="font-display text-lg font-bold text-white">Recent deployments</h3>
            <ul className="mt-6 space-y-6">
              {SOLAR_CASE_STUDIES.map((cs) => (
                <li key={cs.title} className="border-l-2 border-white/50 pl-5">
                  <p className="text-[15px] font-semibold text-white">{cs.title}</p>
                  <p className="mt-1 text-[14px] text-white/80">{cs.result}</p>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <Button href="/solar" className="bg-white text-gold-deep hover:bg-white/90 shadow-none">
                See the solar division
              </Button>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
