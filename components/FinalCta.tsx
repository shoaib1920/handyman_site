import Link from "next/link";
import { business as b } from "@/config/business";
import { PhoneIcon, WhatsAppIcon, Screw } from "./icons";

export function FinalCta() {
  const wa = `https://wa.me/${b.whatsapp}?text=${encodeURIComponent(`Hi ${b.name}, I have a job for you.`)}`;
  return (
    <section id="contact" className="on-dark relative overflow-hidden bg-ink px-4 py-20 text-paper md:px-8 md:py-32" aria-labelledby="cta-title">
      <Screw className="absolute left-4 top-4 h-6 w-6 opacity-70" />
      <Screw className="absolute right-4 top-4 h-6 w-6 opacity-70" />
      <div className="relative mx-auto max-w-6xl text-center">
        <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-paper/70 md:text-xs">Got a list?</p>
        <h2 id="cta-title" className="text-[clamp(2.4rem,8vw,6rem)] font-black leading-[0.9]">Ring it in. <span className="text-accent">We&apos;ll sort it.</span></h2>
        <a href={`tel:${b.phoneHref}`} data-magnetic className="mt-6 block font-display text-[clamp(3rem,14.5vw,12rem)] font-black leading-none tracking-wide text-paper transition hover:text-accent focus-visible:text-accent">
          {b.phone}
        </a>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a href={`tel:${b.phoneHref}`} className="inline-flex items-center gap-2 rounded-full bg-accent px-7 py-4 font-mono text-sm font-bold uppercase tracking-wider text-ink shadow-[0_4px_0_var(--c-paper)] active:translate-y-[3px] active:shadow-none"><PhoneIcon className="h-5 w-5" /> Call now</a>
          <a href={wa} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border-2 border-paper px-7 py-3.5 font-mono text-sm font-bold uppercase tracking-wider"><WhatsAppIcon className="h-5 w-5" /> WhatsApp</a>
          <Link href="/contact#quote" data-magnetic className="inline-flex items-center gap-2 rounded-full border-2 border-paper px-7 py-3.5 font-mono text-sm font-bold uppercase tracking-wider">Free quote</Link>
        </div>
      </div>
    </section>
  );
}
