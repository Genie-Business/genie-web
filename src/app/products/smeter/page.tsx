import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServicePageTemplate } from "@/components/services/ServicePageTemplate";
import { getProduct } from "@/lib/server/store";

export async function generateMetadata(): Promise<Metadata> {
  const content = await getProduct("smeter");
  if (!content) return {};
  return {
    title: `${content.name} — ${content.eyebrow}`,
    description: content.valueProposition,
    alternates: { canonical: "/products/smeter" },
  };
}

export default async function SmeterPage() {
  const content = await getProduct("smeter");
  if (!content) notFound();
  return <ServicePageTemplate content={content} />;
}
