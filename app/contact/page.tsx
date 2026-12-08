import type { Metadata } from "next";
import { business as b } from "@/config/business";
import { PageHero } from "@/components/PageHero";
import { QuoteForm } from "@/components/QuoteForm";
import { PhoneIcon, WhatsAppIcon } from "@/components/icons";

export const metadata: Metadata = { title: "Get a free quote", description: `Request a free fixed-price quote from ${b.name}. Call, WhatsApp or send the form.` };

export default function Contact() {
  const wa = `https://wa.me/${b.whatsapp}?text=${encodeURIComponent(`Hi ${b.name}, I'd like a quote.`)}`;
  return (
    <>
      <PageHero eyebrow="Contact" title={<>Tell us what <span className="text-accent">needs fixing.</span></>} intro="Fastest: call or WhatsApp a photo. Prefer to type it out? The form takes about a minute." image="/photos/pipe-cabinet.jpg" />
      <section className="on-dark bg-ink px-4 py-10 text-paper md:px-8" aria-label="Contact options">
        <ul className="mx-auto grid max-w-6xl gap-3 md:grid-cols-3">
          <li><a href={`tel:${b.phoneHref}`} className="flex h-full items-center gap-4 rounded-xl border border-paper/20 p-5 transition hover:border-accent"><PhoneIcon className="h-7 w-7 text-accent" /><span><span className="block font-mono text-[11px] uppercase tracking-wider text-paper/70">Call</span><span className="font-display text-3xl font-black">{b.phone}</span></span></a></li>
          <li><a href={wa} target="_blank" rel="noopener noreferrer" className="flex h-full items-center gap-4 rounded-xl border border-paper/20 p-5 transition hover:border-accent"><WhatsAppIcon className="h-7 w-7 text-accent" /><span><span className="block font-mono text-[11px] uppercase tracking-wider text-paper/70">WhatsApp</span><span className="font-display text-3xl font-black">Send a photo</span></span></a></li>
          <li className="rounded-xl border border-paper/20 p-5"><span className="block font-mono text-[11px] uppercase tracking-wider text-paper/70">Hours</span><span className="mt-1 block text-sm">{b.hours.map((h) => <span key={h.days} className="flex justify-between gap-3"><span>{h.days}</span><span className="font-mono">{h.time}</span></span>)}</span></li>
        </ul>
      </section>
      <QuoteForm />
    </>
  );
}
