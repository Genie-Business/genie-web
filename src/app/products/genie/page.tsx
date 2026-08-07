import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServicePageTemplate } from "@/components/services/ServicePageTemplate";
import { getProduct } from "@/lib/server/store";

export async function generateMetadata(): Promise<Metadata> {
  const content = await getProduct("genie");
  if (!content) return {};
  return {
    title: `${content.name} — ${content.eyebrow}`,
    description: content.valueProposition,
    alternates: { canonical: "/products/genie" },
  };
}

export default async function GeniePage() {
  const content = await getProduct("genie");
  if (!content) notFound();
  return <ServicePageTemplate content={content} />;
}
