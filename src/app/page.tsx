import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { TrustBar } from "@/components/home/TrustBar";
import { ProductsGrid } from "@/components/home/ProductsGrid";
import { ConsultingSection } from "@/components/home/ConsultingSection";
import { SolarSection } from "@/components/home/SolarSection";
import { StatsSection } from "@/components/home/StatsSection";
import { Testimonials } from "@/components/home/Testimonials";
import { BlogPreview } from "@/components/home/BlogPreview";
import { ContactCTA } from "@/components/home/ContactCTA";
import { getTestimonials } from "@/lib/server/store";

export const metadata: Metadata = {
  title: "Enterprise SaaS, Consulting & Solar in Africa",
  description:
    "GenieApps builds enterprise SaaS (Facilit8, AssetPro, Genie), runs technology consulting, and delivers solar power projects across Africa.",
};

export default async function HomePage() {
  const testimonials = await getTestimonials();
  const featured = testimonials.filter((t) => t.isFeatured);

  return (
    <>
      <Hero />
      <TrustBar />
      <ProductsGrid />
      <ConsultingSection />
      <SolarSection />
      <StatsSection />
      <Testimonials testimonials={featured.length > 0 ? featured : testimonials} />
      <BlogPreview />
      <ContactCTA />
    </>
  );
}
