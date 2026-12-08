import type { Metadata } from "next";
import { business as b } from "@/config/business";
import { PageHero } from "@/components/PageHero";
import { ServiceArea } from "@/components/ServiceArea";
import { FinalCta } from "@/components/FinalCta";

export const metadata: Metadata = { title: "Areas we cover", description: `${b.name} covers ${b.areas.map((a) => a.name).join(", ")}. Check your postcode.` };

export default function Areas() {
  return (
    <>
      <PageHero eyebrow="Areas" title={<>Close to you. <span className="text-accent">Probably.</span></>} intro={`Based in ${b.city} and covering ${b.region}. Check your postcode to see if you are on the map.`} image="/photos/living.jpg" />
      <ServiceArea />
      <section className="on-dark bg-ink px-4 py-14 text-paper md:px-8" aria-labelledby="hrs">
        <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-3">
          <h2 id="hrs" className="text-4xl font-black md:text-5xl">Opening <span className="text-accent">hours</span></h2>
          <dl className="md:col-span-2 grid gap-2">
            {b.hours.map((h) => (
              <div key={h.days} className="flex justify-between border-b border-paper/20 py-2"><dt>{h.days}</dt><dd className="font-mono text-paper/85">{h.time}</dd></div>
            ))}
          </dl>
        </div>
      </section>
      <FinalCta />
    </>
  );
}
