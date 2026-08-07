import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServicePageTemplate } from "@/components/services/ServicePageTemplate";
import { getProduct } from "@/lib/server/store";

export async function generateMetadata(): Promise<Metadata> {
  const content = await getProduct("assetpro");
  if (!content) return {};
  return {
    title: `${content.name} — ${content.eyebrow}`,
    description: content.valueProposition,
    alternates: { canonical: "/products/assetpro" },
  };
}

export default async function AssetProPage() {
  const content = await getProduct("assetpro");
  if (!content) notFound();
  return <ServicePageTemplate content={content} />;
}
