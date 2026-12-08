"use client";
import { useRef } from "react";
import { business as b, DEMO_MODE } from "@/config/business";
import { useRise } from "@/lib/gsap";
import { Star } from "./icons";

export function Reviews() {
  const root = useRef<HTMLElement>(null);
  useRise(root);
  return (
    <section id="reviews" ref={root} className="relative overflow-hidden bg-kraft px-4 py-16 md:px-8 md:py-24 pegboard-bg" aria-labelledby="rev-title">
      <div className="relative z-10 mx-auto max-w-6xl">
        <p className="rise font-mono text-[11px] font-bold uppercase tracking-[0.2em] md:text-xs">06 / Work tickets</p>
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 id="rev-title" className="rise text-[clamp(2.2rem,7vw,5rem)] font-black leading-[0.9]">What customers say</h2>
          {DEMO_MODE && <p className="rise rounded bg-ink px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-paper">Sample reviews</p>}
        </div>

        <ul className="-mx-4 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-6 pt-3 md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0 lg:grid-cols-4">
          {b.reviews.map((r, i) => (
            <li key={r.name} className={`rise relative w-[78vw] max-w-[320px] shrink-0 snap-center md:w-auto md:max-w-none ${i % 2 ? "md:rotate-[1.4deg]" : "md:-rotate-[1.2deg]"}`}>
              <span aria-hidden="true" className="absolute -top-2 left-1/2 z-10 h-4 w-4 -translate-x-1/2 rounded-full border-[3px] border-ink bg-paper" />
              <figure className="flex h-full flex-col rounded-md border-2 border-ink bg-paper-hi p-5 pt-6 shadow-[0_6px_0_var(--c-ink)]">
                <div className="flex gap-0.5" role="img" aria-label={`${r.stars} out of 5 stars`}>
                  {[1, 2, 3, 4, 5].map((n) => <Star key={n} filled={n <= r.stars} />)}
                </div>
                <blockquote className="mt-3 flex-1 text-[15px] leading-snug">&ldquo;{r.text}&rdquo;</blockquote>
                <figcaption className="mt-4 border-t-2 border-dashed border-ink/30 pt-3 font-mono text-[11px] font-bold uppercase tracking-wide">
                  {r.name}
                  <span className="block text-muted">{r.job} &middot; {r.area}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
