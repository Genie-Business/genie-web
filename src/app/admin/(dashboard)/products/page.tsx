import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getProducts } from "@/lib/server/store";

export const metadata = { title: "Products & Services — Admin" };

export default async function AdminProductsPage() {
  const products = await getProducts();

  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-slate-heading">Products &amp; services</h1>
      <p className="mt-1 text-[14.5px] text-slate">
        Edit the content that drives each service page — Facilit8, AssetPro, Genie, and Consulting.
      </p>
      <p className="mt-1 text-[13px] text-slate-heading/45">
        Solar isn&apos;t listed here — its page is built from a separate, more detailed content shape
        (segments, EPC services, case studies) that this admin phase doesn&apos;t cover yet. See README
        &ldquo;What&apos;s next&rdquo;.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {products.map((product) => (
          <Link
            key={product.slug}
            href={`/admin/products/${product.slug}`}
            className="group rounded-xl2 border border-slate-heading/8 bg-white p-6 shadow-card transition-shadow hover:shadow-card-hover"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-slate-heading">{product.name}</h2>
              <ArrowUpRight className="size-4 text-slate-heading/30 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-teal-600" />
            </div>
            <p className="mt-1 text-[13px] font-semibold uppercase tracking-wide text-teal-600">{product.eyebrow}</p>
            <p className="mt-3 line-clamp-2 text-[14px] leading-relaxed text-slate">{product.tagline}</p>
            <div className="mt-4 flex gap-4 text-[12.5px] text-slate-heading/50">
              <span>{product.features.length} features</span>
              <span>{product.faqs.length} FAQs</span>
              <span>{product.industries.length} industries</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
