import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { business as b } from "@/config/business";
import { PageHero } from "@/components/PageHero";
import { TiltCard } from "@/components/TiltCard";
import { FinalCta } from "@/components/FinalCta";
import { RealTool, ToolDefs } from "@/components/RealTool";

export const metadata: Metadata = { title: "Services", description: `Handyman services in ${b.city}: repairs, painting, assembly, plumbing fixes, light electrical swaps and carpentry.` };

export default function Services() {
  return (
    <>
      <PageHero eyebrow="Services" title={<>Every job on <span className="text-accent">your list.</span></>} intro="Six trades, one reliable local handyman. Prices shown are starting points; you always get a fixed quote before we begin." image="/photos/tools-table.jpg" />
      <ToolDefs />
      <section className="paper-grid relative bg-paper px-4 py-16 md:px-8 md:py-24" aria-label="All services">
        <ul className="mx-auto grid max-w-6xl grid-cols-1 gap-6 md:grid-cols-2 md:gap-8 lg:grid-cols-3">
          {b.services.map((s, i) => (
            <li key={s.id} id={s.id} className="scroll-mt-24">
              <TiltCard className="group h-full overflow-hidden rounded-2xl bg-ink text-paper shadow-[0_30px_60px_-25px_rgba(0,0,0,.6)]">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image src={s.photo} alt={s.photoAlt} fill sizes="(min-width:1024px) 380px, (min-width:768px) 45vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-transparent" />
                  <span className="absolute left-3 top-3 rounded-full bg-ink/80 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider backdrop-blur">0{i + 1} · Sample photo</span>
                  <div aria-hidden="true" className="absolute -bottom-3 right-3 h-28 w-14 rotate-[8deg] drop-shadow-[4px_8px_8px_rgba(0,0,0,.6)] transition-transform duration-500 group-hover:-translate-y-2 group-hover:rotate-[2deg]">
                    <RealTool name={s.tool} className="h-full w-full" />
                  </div>
                </div>
                <div className="p-5 md:p-6">
                  <h2 className="text-3xl font-black leading-none md:text-4xl">{s.title}</h2>
                  <p className="mt-3 text-sm text-paper/80">{s.description}</p>
                  <ul className="mt-4 space-y-1.5 text-sm">
                    {s.includes.map((x) => (
                      <li key={x} className="flex gap-2"><span aria-hidden="true" className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />{x}</li>
                    ))}
                  </ul>
                  <div className="mt-5 flex items-center justify-between border-t border-paper/15 pt-4">
                    <p className="font-mono text-xs font-bold">from <span className="font-display text-4xl font-black text-accent">{b.currency}{s.from}</span></p>
                    <Link href="/contact#quote" className="rounded-full bg-accent px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-ink">Quote it</Link>
                  </div>
                </div>
              </TiltCard>
            </li>
          ))}
        </ul>
        <p className="mx-auto mt-8 max-w-6xl font-mono text-[11px] uppercase tracking-wider text-muted">{b.photoCredit}</p>
      </section>
      <FinalCta />
    </>
  );
}
