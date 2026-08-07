import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServicePageTemplate } from "@/components/services/ServicePageTemplate";
import { getProduct } from "@/lib/server/store";

export async function generateMetadata(): Promise<Metadata> {
  const content = await getProduct("consulting");
  if (!content) return {};
  return {
    title: `${content.name} — Strategy, Architecture & Delivery`,
    description: content.valueProposition,
    alternates: { canonical: "/services/consulting" },
  };
}

export default async function ConsultingPage() {
  const content = await getProduct("consulting");
  if (!content) notFound();
  return <ServicePageTemplate content={content} />;
}
