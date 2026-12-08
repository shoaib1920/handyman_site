import type { Metadata } from "next";
import { business as b } from "@/config/business";
import { PageHero } from "@/components/PageHero";
import { Estimator } from "@/components/Estimator";
import { Faq } from "@/components/Faq";
import { FinalCta } from "@/components/FinalCta";

export const metadata: Metadata = { title: "Pricing & estimates", description: `Instant handyman price estimates for ${b.city}. Typical ranges, fixed quotes before we start.` };

export default function Pricing() {
  return (
    <>
      <PageHero eyebrow="Pricing" title={<>Know the cost <span className="text-accent">before you call.</span></>} intro="Pick your job, size and timing for a typical range. Then send it to us and we will give you a fixed price." image="/photos/drill.jpg" />
      <Estimator />
      <Faq />
      <FinalCta />
    </>
  );
}
