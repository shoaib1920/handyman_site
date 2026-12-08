import dynamic from "next/dynamic";
import { Loader } from "@/components/Loader";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { TrustStrip } from "@/components/TrustStrip";
import { JobTicker } from "@/components/JobTicker";
import { FinalCta } from "@/components/FinalCta";
import { Footer } from "@/components/Footer";
import { Wipe } from "@/components/Wipe";
import { MobileBar } from "@/components/MobileBar";
import { CursorToolbox } from "@/components/CursorToolbox";

const Pegboard = dynamic(() => import("@/components/Pegboard").then((m) => m.Pegboard));
const JobLayers = dynamic(() => import("@/components/JobLayers").then((m) => m.JobLayers));
const BeforeAfter = dynamic(() => import("@/components/BeforeAfter").then((m) => m.BeforeAfter));
const Estimator = dynamic(() => import("@/components/Estimator").then((m) => m.Estimator));
const ServiceArea = dynamic(() => import("@/components/ServiceArea").then((m) => m.ServiceArea));
const Reviews = dynamic(() => import("@/components/Reviews").then((m) => m.Reviews));
const Faq = dynamic(() => import("@/components/Faq").then((m) => m.Faq));
const QuoteForm = dynamic(() => import("@/components/QuoteForm").then((m) => m.QuoteForm));

const INK = "var(--c-ink)";
const PAPER = "var(--c-paper)";
const KRAFT = "var(--kraft)";
const BLUE = "color-mix(in srgb, var(--c-primary) 82%, var(--c-ink))";

export default function Home() {
  return (
    <>
      <Loader />
      <Header />
      <main id="main">
        <Hero />
        <TrustStrip />
        <JobTicker />
        <Wipe from={INK} to={KRAFT} kind="wood" />
        <Pegboard />
        <Wipe from={KRAFT} to={BLUE} />
        <JobLayers />
        <Wipe from={BLUE} to={PAPER} />
        <BeforeAfter />
        <Wipe from={PAPER} to={KRAFT} kind="wood" />
        <Estimator />
        <Wipe from={KRAFT} to={PAPER} />
        <ServiceArea />
        <Wipe from={PAPER} to={KRAFT} kind="wood" />
        <Reviews />
        <Wipe from={KRAFT} to={PAPER} />
        <Faq />
        <QuoteForm />
        <Wipe from={PAPER} to={INK} />
        <FinalCta />
      </main>
      <Footer />
      <MobileBar />
      <CursorToolbox />
    </>
  );
}
