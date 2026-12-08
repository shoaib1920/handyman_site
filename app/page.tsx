import dynamic from "next/dynamic";
import Link from "next/link";
import { Hero } from "@/components/Hero";
import { TrustStrip } from "@/components/TrustStrip";
import { JobTicker } from "@/components/JobTicker";
import { FinalCta } from "@/components/FinalCta";
import { Wipe } from "@/components/Wipe";

const Pegboard = dynamic(() => import("@/components/Pegboard").then((m) => m.Pegboard));
const PhotoExpand = dynamic(() => import("@/components/PhotoExpand").then((m) => m.PhotoExpand));
const JobLayers = dynamic(() => import("@/components/JobLayers").then((m) => m.JobLayers));
const BeforeAfter = dynamic(() => import("@/components/BeforeAfter").then((m) => m.BeforeAfter));
const Reviews = dynamic(() => import("@/components/Reviews").then((m) => m.Reviews));

const INK = "var(--c-ink)";
const KRAFT = "var(--kraft)";
const BOARD = "#1f2125";
const BLUE = "color-mix(in srgb, var(--c-primary) 82%, var(--c-ink))";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <JobTicker />
      <Wipe from={INK} to={BOARD} />
      <Pegboard />
      <PhotoExpand />
      <Wipe from={INK} to={BLUE} />
      <JobLayers />
      <Wipe from={BLUE} to={INK} />
      <section className="on-dark relative bg-ink px-4 py-16 text-paper md:px-8 md:py-24" aria-labelledby="ba-title">
        <div className="mx-auto max-w-6xl">
          <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-accent md:text-xs">Before &amp; after</p>
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <h2 id="ba-title" className="text-[clamp(2.2rem,7vw,5rem)] font-black leading-[0.9]">Drag it. <span className="text-accent">See the difference.</span></h2>
            <Link href="/work" className="font-mono text-xs font-bold uppercase tracking-wider text-accent underline underline-offset-4">See all our work →</Link>
          </div>
          <BeforeAfter compact />
        </div>
      </section>
      <Wipe from={INK} to={KRAFT} kind="wood" />
      <Reviews />
      <Wipe from={KRAFT} to={INK} />
      <FinalCta />
    </>
  );
}
