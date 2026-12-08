"use client";
import { useRef } from "react";
import { business as b, DEMO_MODE } from "@/config/business";
import { gsap, useLazyInit, prefersReduced } from "@/lib/gsap";

export function TrustStrip() {
  const ref = useRef<HTMLElement>(null);
  useLazyInit(ref, (el) => {
    if (prefersReduced()) return;
    const nums = el.querySelectorAll<HTMLElement>("[data-count]");
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        nums.forEach((n) => {
          const end = Number(n.dataset.count);
          const dec = Number(n.dataset.dec);
          const o = { v: 0 };
          gsap.to(o, {
            v: end,
            duration: 1.6,
            ease: "power2.out",
            onUpdate: () => (n.textContent = o.v.toLocaleString("en-GB", { minimumFractionDigits: dec, maximumFractionDigits: dec })),
          });
        });
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  });
  return (
    <section ref={ref} aria-label="At a glance" className="on-dark relative bg-ink text-paper">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-y-8 px-4 py-10 md:grid-cols-4 md:px-8 md:py-14">
        {b.stats.map((s) => (
          <div key={s.label} className="border-l-2 border-accent pl-4">
            <p className="font-display text-5xl font-black leading-none md:text-7xl">
              <span data-count={s.value} data-dec={s.decimals}>
                {s.value.toLocaleString("en-GB", { minimumFractionDigits: s.decimals, maximumFractionDigits: s.decimals })}
              </span>
              <span className="text-accent">{s.suffix}</span>
            </p>
            <p className="mt-2 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-paper/70 md:text-xs">{s.label}</p>
          </div>
        ))}
      </div>
      {DEMO_MODE && (
        <p className="mx-auto max-w-6xl px-4 pb-4 font-mono text-[11px] uppercase tracking-wider text-paper/60 md:px-8">
          Sample figures for demo. Replaced with real numbers on launch.
        </p>
      )}
      <div aria-hidden="true" className="tape-ticks h-4 w-full bg-[#f4d35e]" />
    </section>
  );
}
