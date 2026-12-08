"use client";
import { useRef, useState } from "react";
import { business as b } from "@/config/business";
import { useRise } from "@/lib/gsap";

export function Faq() {
  const root = useRef<HTMLElement>(null);
  const [open, setOpen] = useState<number | null>(0);
  useRise(root);
  return (
    <section id="faq" ref={root} className="relative bg-paper px-4 py-16 md:px-8 md:py-24" aria-labelledby="faq-title">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 md:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] md:gap-16">
        <div>
          <p className="rise font-mono text-[11px] font-bold uppercase tracking-[0.2em] md:text-xs">07 / Straight answers</p>
          <h2 id="faq-title" className="rise text-[clamp(2.2rem,7vw,5rem)] font-black leading-[0.9]">Good questions</h2>
        </div>
        <div className="rise divide-y-2 divide-ink border-y-2 border-ink">
          {b.faqs.map((f, i) => {
            const on = open === i;
            return (
              <div key={f.q}>
                <h3 className="!font-sans !normal-case">
                  <button type="button" id={`faq-b-${i}`} aria-expanded={on} aria-controls={`faq-p-${i}`} onClick={() => setOpen(on ? null : i)} className="flex w-full items-center justify-between gap-4 py-4 text-left text-lg font-extrabold md:text-xl">
                    {f.q}
                    <span aria-hidden="true" className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border-2 border-ink transition-transform duration-300 ${on ? "rotate-45 bg-accent" : ""}`}>
                      <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M8 2v12M2 8h12" /></svg>
                    </span>
                  </button>
                </h3>
                <div id={`faq-p-${i}`} role="region" aria-labelledby={`faq-b-${i}`} className={`grid transition-[grid-template-rows] duration-300 ease-out ${on ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                  <div className={`overflow-hidden ${on ? "" : "invisible"} transition-[visibility] duration-300`}>
                    <p className="pb-5 pr-10 text-[15px] leading-relaxed text-muted md:text-base">{f.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
