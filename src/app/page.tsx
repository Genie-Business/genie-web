import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { InfoSection } from "@/components/home/InfoSection";
import { IndustriesMarquee } from "@/components/home/IndustriesMarquee";
import { UseCaseSpotlight } from "@/components/home/UseCaseSpotlight";
import { ContactCTA } from "@/components/home/ContactCTA";

export const metadata: Metadata = {
  title: "Enterprise SaaS, Consulting & Solar in Africa",
  description:
    "GenieApps builds enterprise SaaS (Facilit8, AssetPro, Genie, Smeter), runs technology consulting, and delivers solar power projects across Africa.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <InfoSection />
      <IndustriesMarquee />
      <UseCaseSpotlight />
      <ContactCTA />
    </>
  );
}
