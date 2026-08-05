import { TRUST_LOGOS } from "@/lib/data/testimonials";

export function TrustBar() {
  const loopedLogos = [...TRUST_LOGOS, ...TRUST_LOGOS];

  return (
    <div className="border-b border-slate-heading/8 bg-paper-raised py-8">
      <div className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-paper-raised to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-paper-raised to-transparent" />
        <div className="flex w-max animate-marquee items-center gap-16">
          {loopedLogos.map((name, i) => (
            <span
              key={`${name}-${i}`}
              className="whitespace-nowrap font-display text-lg font-semibold text-slate-heading/25"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
