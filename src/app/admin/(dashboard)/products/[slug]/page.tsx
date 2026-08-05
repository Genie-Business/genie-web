import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getProduct } from "@/lib/server/store";
import { ProductEditForm } from "@/components/admin/ProductEditForm";

const LIVE_PATHS: Record<string, string> = {
  facilit8: "/products/facilit8",
  assetpro: "/products/assetpro",
  genie: "/products/genie",
  solar: "/solar",
  consulting: "/services/consulting",
};

interface Props {
  params: Promise<{ slug: string }>;
}

export default async function AdminProductEditPage({ params }: Props) {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) notFound();
  const livePath = LIVE_PATHS[slug] ?? `/products/${slug}`;

  return (
    <div>
      <Link href="/admin/products" className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-teal-600">
        <ArrowLeft className="size-3.5" /> All products
      </Link>
      <h1 className="mt-3 font-display text-2xl font-bold text-slate-heading">Edit {product.name}</h1>
      <p className="mt-1 text-[14.5px] text-slate">Changes go live on {livePath} immediately after saving.</p>

      <div className="mt-8">
        <ProductEditForm initial={product} />
      </div>
    </div>
  );
}
