import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServicePageTemplate } from "@/components/services/ServicePageTemplate";
import { getProduct } from "@/lib/server/store";

export async function generateMetadata(): Promise<Metadata> {
  const content = await getProduct("facilit8");
  if (!content) return {};
  return {
    title: `${content.name} — ${content.eyebrow}`,
    description: content.valueProposition,
    alternates: { canonical: "/products/facilit8" },
  };
}

export default async function Facilit8Page() {
  const content = await getProduct("facilit8");
  if (!content) notFound();
  return <ServicePageTemplate content={content} />;
}
