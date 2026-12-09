"use client";
import Image from "next/image";
import { useRef } from "react";
import { business as b, DEMO_MODE } from "@/config/business";
import { usePinProgress } from "@/lib/gsap";

const clamp = (v: number) => Math.min(1, Math.max(0, v));

/** A rounded photo card that grows to full-bleed as you scroll, with lines revealing over it. */
export function PhotoExpand() {
  const wrap = useRef<HTMLElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const img = useRef<HTMLDivElement>(null);
  const lines = useRef<HTMLDivElement>(null);

  usePinProgress(wrap, (p) => {
    const e = clamp(p / 0.55);
    const k = 1 - (1 - e) * (1 - e) * (1 - e);
    if (frame.current) {
      frame.current.style.clipPath = `inset(${(1 - k) * 16}% ${(1 - k) * 10}% ${(1 - k) * 16}% ${(1 - k) * 10}% round ${(1 - k) * 32}px)`;
    }
    if (img.current) img.current.style.transform = `scale(${1.25 - 0.25 * k})`;
    lines.current?.querySelectorAll<HTMLElement>("[data-l]").forEach((el, i) => {
      const l = clamp((p - 0.35 - i * 0.12) / 0.15);
      el.style.opacity = String(l);
      el.style.transform = `translateY(${(1 - l) * 28}px)`;
    });
  });

  return (
    <section ref={wrap} className="pin-wrap relative h-[240svh] bg-ink" aria-labelledby="px-title">
      <div className="pin-stick on-dark text-paper">
        <div ref={frame} className="absolute inset-0 [clip-path:inset(16%_10%_16%_10%_round_32px)] motion-reduce:[clip-path:none]">
          <div ref={img} className="absolute inset-0 origin-center scale-[1.25] motion-reduce:scale-100">
            <Image src="/photos/toolbelt.jpg" alt="A tradesperson's tool belt loaded with hand tools" fill sizes="100vw" className="object-cover" />
          </div>
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-ink/30" />
        </div>
        <div ref={lines} className="relative z-10 mx-auto flex h-full max-w-6xl flex-col justify-end px-4 pb-24 md:px-8 md:pb-20">
          <p data-l className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-accent md:text-xs motion-reduce:!opacity-100 motion-reduce:!transform-none">The right tool for the job</p>
          <h2 id="px-title" data-l className="mt-2 max-w-4xl text-[clamp(2.6rem,9vw,7.5rem)] font-black leading-[0.88] motion-reduce:!opacity-100 motion-reduce:!transform-none">
            Real hands. <span className="text-accent">Real fixes.</span>
          </h2>
          <p data-l className="mt-4 max-w-md text-base text-paper/85 md:text-lg motion-reduce:!opacity-100 motion-reduce:!transform-none">
            No call centers, no cowboy quotes. One local {b.city} handyman, a van full of tools, and your list.
          </p>
          {DEMO_MODE && <p className="mt-4 font-mono text-[10px] uppercase tracking-wider text-paper/60">Sample photo</p>}
        </div>
      </div>
    </section>
  );
}
