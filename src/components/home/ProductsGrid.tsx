import Link from "next/link";
import { ArrowUpRight, Building2, Boxes, Sparkles } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { SERVICES_SUMMARY } from "@/lib/data/products";

const ICONS = {
  facilit8: Building2,
  assetpro: Boxes,
  genie: Sparkles,
} as const;

export function ProductsGrid() {
  const products = SERVICES_SUMMARY.filter((s) => s.kind === "product");

  return (
    <section className="py-24 md:py-32">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Products"
            title="Built for how African enterprise actually runs."
            description="Three platforms, each replacing a specific mess of spreadsheets and group chats with a system of record."
          />
          <Reveal delay={0.1}>
            <Link
              href="/services"
              className="hidden shrink-0 items-center gap-1.5 text-[14.5px] font-semibold text-teal-600 hover:text-teal-700 md:flex"
            >
              View all services <ArrowUpRight className="size-4" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {products.map((product, i) => {
            const Icon = ICONS[product.slug as keyof typeof ICONS];
            return (
              <Reveal key={product.slug} delay={i * 0.1}>
                <Link
                  href={product.href}
                  className="group flex h-full flex-col rounded-xl2 border border-slate-heading/8 bg-white p-8 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover"
                >
                  <div className="flex size-12 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-400 to-teal-600 text-white">
                    <Icon className="size-6" strokeWidth={1.8} />
                  </div>
                  <h3 className="mt-6 font-display text-xl font-bold text-slate-heading">{product.name}</h3>
                  <p className="mt-1 text-[13px] font-semibold uppercase tracking-wide text-teal-600">
                    {product.tagline}
                  </p>
                  <p className="mt-4 flex-1 text-[15px] leading-relaxed text-slate">{product.description}</p>
                  <div className="mt-6 flex items-center gap-1.5 text-[14.5px] font-semibold text-slate-heading transition-colors group-hover:text-teal-600">
                    Explore {product.name}
                    <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
