import type { Metadata } from "next";
import Image from "next/image";
import { business as b, DEMO_MODE } from "@/config/business";
import { PageHero } from "@/components/PageHero";
import { BeforeAfter } from "@/components/BeforeAfter";
import { JobTicker } from "@/components/JobTicker";
import { FinalCta } from "@/components/FinalCta";

export const metadata: Metadata = { title: "Our work", description: `Before and after photos and recent jobs from ${b.name} in ${b.city}.` };

export default function Work() {
  return (
    <>
      <PageHero eyebrow="Our work" title={<>See it. <span className="text-accent">Then judge it.</span></>} intro="Drag the slider on each job to compare before and after, then browse the tools of the trade." image="/photos/kitchen.jpg" />
      <JobTicker />
      <section className="on-dark bg-ink px-4 py-16 text-paper md:px-8 md:py-24" aria-labelledby="ba">
        <div className="mx-auto max-w-6xl">
          <h2 id="ba" className="mb-6 text-[clamp(2.2rem,7vw,5rem)] font-black leading-[0.9]">Before <span className="text-accent">&amp; after</span></h2>
          <BeforeAfter />
        </div>
      </section>
      <section className="paper-grid bg-paper px-4 py-16 md:px-8 md:py-24" aria-labelledby="gal">
        <div className="mx-auto max-w-6xl">
          <h2 id="gal" className="text-[clamp(2.2rem,7vw,5rem)] font-black leading-[0.9]">On the <span className="text-accent-deep">tools</span></h2>
          <ul className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5">
            {b.gallery.map((g, i) => (
              <li key={g.src} className={`group relative overflow-hidden rounded-xl ${i === 0 || i === 4 ? "col-span-2 aspect-[16/9] md:col-span-2" : "aspect-square md:aspect-[4/5]"}`}>
                <Image src={g.src} alt={g.alt} fill sizes="(min-width:768px) 40vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                {DEMO_MODE && <span className="absolute bottom-2 left-2 rounded bg-ink/80 px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-paper">Sample photo</span>}
              </li>
            ))}
          </ul>
          <p className="mt-6 font-mono text-[11px] uppercase tracking-wider text-muted">{b.photoCredit}</p>
        </div>
      </section>
      <FinalCta />
    </>
  );
}
