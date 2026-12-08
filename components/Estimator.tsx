"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { business as b } from "@/config/business";
import Link from "next/link";
import { gsap, prefersReduced, useRise } from "@/lib/gsap";
import { sendPrefill } from "@/lib/prefill";

const r5 = (n: number) => Math.round(n / 5) * 5;

function Group<T extends { id: string; label: string; hint?: string }>({ legend, name, items, value, onChange }: { legend: string; name: string; items: readonly T[]; value: string; onChange: (id: string) => void }) {
  return (
    <fieldset className="rise">
      <legend className="mb-2 font-mono text-[11px] font-bold uppercase tracking-[0.18em]">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {items.map((it) => (
          <label key={it.id} className="cursor-pointer">
            <input type="radio" name={name} value={it.id} checked={value === it.id} onChange={() => onChange(it.id)} className="peer sr-only" />
            <span className="block rounded-lg border-2 border-ink bg-paper-hi px-3.5 py-2 text-sm font-bold transition peer-checked:-translate-y-0.5 peer-checked:bg-ink peer-checked:text-paper peer-checked:shadow-[0_4px_0_var(--c-accent)] peer-focus-visible:outline peer-focus-visible:outline-[3px] peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent">
              {it.label}
              {it.hint && <span className="block font-mono text-[10px] font-medium opacity-70">{it.hint}</span>}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function Estimator() {
  const e = b.estimator;
  const root = useRef<HTMLElement>(null);
  const [job, setJob] = useState<string>(e.jobTypes[0].id);
  const [size, setSize] = useState<string>(e.sizes[0].id);
  const [urg, setUrg] = useState<string>(e.urgency[0].id);
  const [shown, setShown] = useState<[number, number]>([0, 0]);
  const [fill, setFill] = useState(0);
  const cur = useRef({ lo: 0, hi: 0, f: 0 });
  useRise(root);

  const range = useMemo(() => {
    const j = e.jobTypes.find((x) => x.id === job)!;
    const s = e.sizes.find((x) => x.id === size)!;
    const u = e.urgency.find((x) => x.id === urg)!;
    return { lo: r5(j.low * s.mult * u.mult), hi: r5(j.high * s.mult * u.mult), j, s, u };
  }, [e, job, size, urg]);

  const maxHi = useMemo(() => Math.max(...e.jobTypes.map((j) => j.high)) * Math.max(...e.sizes.map((s) => s.mult)) * Math.max(...e.urgency.map((u) => u.mult)), [e]);

  useEffect(() => {
    const target = { lo: range.lo, hi: range.hi, f: Math.min(1, range.hi / maxHi) };
    if (prefersReduced()) {
      cur.current = target;
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setShown([target.lo, target.hi]);
      setFill(target.f);
      return;
    }
    const tw = gsap.to(cur.current, {
      ...target,
      duration: 0.9,
      ease: "power3.out",
      onUpdate: () => {
        setShown([Math.round(cur.current.lo), Math.round(cur.current.hi)]);
        setFill(cur.current.f);
      },
    });
    return () => { tw.kill(); };
  }, [range, maxHi]);

  const send = () => sendPrefill({ job, size, urgency: urg, estimate: `${b.currency}${range.lo}–${b.currency}${range.hi}` });

  return (
    <section id="pricing" ref={root} data-cursor="tape" className="relative overflow-hidden bg-kraft px-4 py-16 md:px-8 md:py-24 paper-grid" aria-labelledby="est-title">
      <div className="mx-auto max-w-6xl">
        <p className="rise font-mono text-[11px] font-bold uppercase tracking-[0.2em] md:text-xs">Instant estimate</p>
        <h2 id="est-title" className="rise text-[clamp(2.2rem,7vw,5rem)] font-black leading-[0.9]">Measure your job <span className="text-accent-deep">in 10 seconds.</span></h2>

        <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] md:gap-12">
          <div className="space-y-6">
            <Group legend="1 · What needs doing?" name="job" items={e.jobTypes} value={job} onChange={setJob} />
            <Group legend="2 · How big is it?" name="size" items={e.sizes} value={size} onChange={setSize} />
            <Group legend="3 · How soon?" name="urg" items={e.urgency} value={urg} onChange={setUrg} />
          </div>

          <div className="rise relative self-start rounded-xl border-[3px] border-ink bg-paper-hi p-5 shadow-[0_8px_0_var(--c-ink)] md:p-7" aria-live="polite">
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-muted">Estimated range &middot; {range.j.label}</p>
            <p className="mt-2 font-display text-[clamp(3.2rem,12vw,6rem)] font-black leading-none">
              {b.currency}{shown[0]} <span className="text-muted">&ndash;</span> {b.currency}{shown[1]}
            </p>
            {/* tape-measure bar */}
            <div className="relative mt-4 h-9 overflow-hidden rounded border-2 border-ink bg-[#f4d35e]">
              <div className="tape-ticks absolute inset-0" />
              <div className="absolute inset-y-0 left-0 w-full origin-left bg-accent/85 mix-blend-multiply" style={{ transform: `scaleX(${fill})` }} />
              <div className="absolute inset-y-0 w-1 bg-ink" style={{ left: `calc(${fill * 100}% - 2px)` }} />
            </div>
            <p className="mt-3 text-sm text-muted">
              Estimate only. Based on a {range.s.label.toLowerCase()} job ({range.s.hint}), {range.u.label.toLowerCase()}. Your real quote is fixed before we start.
            </p>
            <Link href="/contact#quote" data-magnetic onClick={send} className="mt-5 inline-flex w-full items-center justify-center rounded-full bg-accent px-6 py-3.5 font-mono text-sm font-bold uppercase tracking-wider text-ink shadow-[0_4px_0_var(--c-ink)] transition active:translate-y-[3px] active:shadow-[0_1px_0_var(--c-ink)]">
              Send this to the quote form
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
