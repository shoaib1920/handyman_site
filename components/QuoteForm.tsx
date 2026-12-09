"use client";
import { useEffect, useRef, useState } from "react";
import { business as b, DEMO_MODE } from "@/config/business";
import { useRise } from "@/lib/gsap";
import { takePrefill } from "@/lib/prefill";

type Data = { job: string; description: string; size: string; urgency: string; name: string; phone: string; postcode: string; email: string; estimate: string };
/** Formats digits as (555) 555-0142 while typing. */
const fmtPhone = (v: string) => {
  const n = v.replace(/\D/g, "").replace(/^1(?=\d{10})/, "").slice(0, 10);
  if (n.length < 4) return n;
  if (n.length < 7) return `(${n.slice(0, 3)}) ${n.slice(3)}`;
  return `(${n.slice(0, 3)}) ${n.slice(3, 6)}-${n.slice(6)}`;
};
const EMPTY: Data = { job: "", description: "", size: "", urgency: "", name: "", phone: "", postcode: "", email: "", estimate: "" };
const STEPS = ["The job", "The details", "Your contact"];

const inputCls = "w-full rounded-lg border-2 border-ink bg-paper-hi px-4 py-3 text-base outline-offset-2";
const chip = "block cursor-pointer rounded-lg border-2 border-ink bg-paper-hi px-3.5 py-2 text-sm font-bold transition peer-checked:bg-ink peer-checked:text-paper peer-focus-visible:outline peer-focus-visible:outline-[3px] peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent";

function Radios({ name, items, value, onChange }: { name: string; items: readonly { id: string; label: string }[]; value: string; onChange: (v: string) => void }) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((i) => (
        <label key={i.id}>
          <input type="radio" name={name} className="peer sr-only" checked={value === i.id} onChange={() => onChange(i.id)} />
          <span className={chip}>{i.label}</span>
        </label>
      ))}
    </div>
  );
}

function Err({ id, msg }: { id: string; msg?: string }) {
  return msg ? <p id={id} role="alert" className="mt-1 text-sm font-bold text-accent-deep">{msg}</p> : null;
}

function Toolbox({ closed }: { closed: boolean }) {
  const s = { stroke: "var(--c-ink)", strokeWidth: 4, strokeLinejoin: "round", strokeLinecap: "round" } as const;
  return (
    <svg viewBox="0 0 200 150" className="mx-auto h-40 w-auto" aria-hidden="true" focusable="false">
      <g {...s}>
        <g style={{ opacity: closed ? 0 : 1, transition: "opacity .3s .1s" }}>
          <path d="M70 70 V28" strokeWidth="9" stroke="var(--kraft-dark)" /><rect x="52" y="12" width="40" height="18" rx="3" fill="#cfd4d8" />
          <path d="M130 70 V24" strokeWidth="9" stroke="#cfd4d8" /><circle cx="130" cy="20" r="12" fill="#cfd4d8" />
        </g>
        <rect x="20" y="70" width="160" height="70" rx="8" fill="var(--c-accent)" />
        <path d="M20 96 H180" />
        <g style={{ transformOrigin: "20px 70px", transform: closed ? "rotate(0deg)" : "rotate(-105deg)", transition: "transform .7s cubic-bezier(.3,1.5,.5,1)" }}>
          <rect x="20" y="38" width="160" height="32" rx="8" fill="var(--c-accent)" />
          <path d="M80 38 V28 Q80 20 90 20 H110 Q120 20 120 28 V38" fill="none" />
        </g>
        <rect x="88" y="90" width="24" height="16" rx="3" fill="var(--c-paper)" style={{ transform: closed ? "none" : "translateY(0)" }} />
      </g>
    </svg>
  );
}

export function QuoteForm() {
  const root = useRef<HTMLElement>(null);
  const [step, setStep] = useState(0);
  const [d, setD] = useState<Data>({ ...EMPTY, size: b.estimator.sizes[0].id, urgency: b.estimator.urgency[0].id });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [photos, setPhotos] = useState<{ name: string; url: string }[]>([]);
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [ref, setRef] = useState("");
  const [closed, setClosed] = useState(false);
  const [prefilled, setPrefilled] = useState(false);
  const urls = useRef<string[]>([]);
  useRise(root);

  const set = (k: keyof Data, v: string) => setD((p) => ({ ...p, [k]: v }));

  useEffect(() => {
    const on = (e: Event) => {
      const det = (e as CustomEvent).detail as Partial<Data>;
      setD((p) => ({ ...p, ...Object.fromEntries(Object.entries(det).filter(([, v]) => v)) }));
      setStep(0);
      setStatus("idle");
      setPrefilled(true);
    };
    const stored = takePrefill();
    if (stored) on(new CustomEvent("nh:prefill", { detail: stored }));
    window.addEventListener("nh:prefill", on);
    const u = urls.current;
    return () => { window.removeEventListener("nh:prefill", on); u.forEach(URL.revokeObjectURL); };
  }, []);

  useEffect(() => {
    if (status === "done") { const t = setTimeout(() => setClosed(true), 150); return () => clearTimeout(t); }
  }, [status]);

  const validate = (s: number) => {
    const e: Record<string, string> = {};
    if (s === 0 && !d.job) e.job = "Choose the closest job type.";
    if (s === 2) {
      if (d.name.trim().length < 2) e.name = "Please enter your name.";
      if (d.phone.replace(/\D/g, "").length < 10) e.phone = "Enter a 10-digit number we can reach you on.";
      if (d.email && !/^\S+@\S+\.\S+$/.test(d.email)) e.email = "That email looks wrong.";
    }
    setErrors(e);
    return !Object.keys(e).length;
  };

  const addPhotos = (files: FileList | null) => {
    if (!files) return;
    const next = [...photos];
    for (const f of Array.from(files)) {
      if (next.length >= 4 || !f.type.startsWith("image/")) continue;
      const url = URL.createObjectURL(f);
      urls.current.push(url);
      next.push({ name: f.name, url });
    }
    setPhotos(next);
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate(2)) return;
    setStatus("sending");
    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...d, photos: photos.map((p) => p.name) }),
      });
      const json = await res.json();
      if (!json.ok) {
        setErrors(json.errors ?? { form: "Something went wrong. Please call us instead." });
        setStatus("idle");
        return;
      }
      setRef(json.ref);
      setStatus("done");
    } catch {
      setErrors({ form: "Could not send. Please call or text us instead." });
      setStatus("idle");
    }
  };

  const progress = status === "done" ? 1 : step / 3 + 0.06;
  const jobLabel = b.estimator.jobTypes.find((j) => j.id === d.job)?.label;

  return (
    <section id="quote" ref={root} className="relative bg-paper px-4 py-16 md:px-8 md:py-24" aria-labelledby="quote-title">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 md:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] md:gap-14">
        <div>
          <p className="rise font-mono text-[11px] font-bold uppercase tracking-[0.2em] md:text-xs">Free quote</p>
          <h2 id="quote-title" className="rise text-[clamp(2.4rem,7vw,5rem)] font-black leading-[0.9]">Three steps. <span className="text-accent-deep">One fixed price.</span></h2>
          <p className="rise mt-4 max-w-sm text-lg">Three quick steps. Photos help. We reply with a fixed price, not a vague range.</p>
          {prefilled && d.estimate && (
            <p className="mt-4 inline-block rounded-md border-2 border-ink bg-accent px-3 py-1.5 font-mono text-xs font-bold">From your estimate: {d.estimate}</p>
          )}
        </div>

        <div className="rise rounded-2xl border-[3px] border-ink bg-kraft p-4 shadow-[0_8px_0_var(--c-ink)] md:p-7">
          {/* screw-driving progress bar */}
          <div className="mb-5" role="progressbar" aria-valuemin={0} aria-valuemax={3} aria-valuenow={status === "done" ? 3 : step + 1} aria-label="Quote form progress">
            <div className="wood-grain relative h-9 overflow-hidden rounded-full border-2 border-ink">
              <div className="flex h-full items-center transition-[width] duration-700 ease-out" style={{ width: `${progress * 100}%` }}>
                <div className="h-3 flex-1 border-y-2 border-ink bg-[#cfd4d8]" style={{ backgroundImage: "repeating-linear-gradient(115deg, transparent 0 6px, rgba(0,0,0,.45) 6px 8px)" }} />
                <svg viewBox="0 0 32 32" className="h-8 w-8 shrink-0 transition-transform duration-700" style={{ transform: `rotate(${progress * 1080}deg)` }} aria-hidden="true">
                  <circle cx="16" cy="16" r="14" fill="var(--c-accent)" stroke="var(--c-ink)" strokeWidth="2.5" />
                  <path d="M7 16 H25" stroke="var(--c-ink)" strokeWidth="3.5" strokeLinecap="round" />
                </svg>
              </div>
            </div>
            <ol className="mt-2 flex justify-between font-mono text-[11px] font-bold uppercase tracking-wider">
              {STEPS.map((s, i) => <li key={s} className={i <= step || status === "done" ? "" : "text-muted"} aria-current={i === step && status !== "done" ? "step" : undefined}>{i + 1}. {s}</li>)}
            </ol>
          </div>

          {status === "done" ? (
            <div className="py-4 text-center" role="status">
              <Toolbox closed={closed} />
              <h3 className="mt-2 text-4xl font-black">Toolbox closed. Quote sent.</h3>
              <p className="mx-auto mt-2 max-w-sm">Thanks {d.name.split(" ")[0]}. Your reference is <strong className="font-mono">{ref}</strong>.</p>
              {DEMO_MODE && <p className="mx-auto mt-3 max-w-sm rounded-md border-2 border-dashed border-ink px-3 py-2 font-mono text-xs">Demo mode: this request was validated and logged, not delivered.</p>}
              <button type="button" onClick={() => { setStatus("idle"); setClosed(false); setStep(0); setD({ ...EMPTY, size: b.estimator.sizes[0].id, urgency: b.estimator.urgency[0].id }); setPhotos([]); setPrefilled(false); }} className="mt-5 rounded-full border-2 border-ink bg-paper px-5 py-2.5 font-mono text-xs font-bold uppercase">Send another</button>
            </div>
          ) : (
            <form onSubmit={step === 2 ? submit : (e) => { e.preventDefault(); if (validate(step)) setStep(step + 1); }} noValidate>
              {step === 0 && (
                <div className="space-y-5">
                  <fieldset>
                    <legend className="mb-2 font-mono text-[11px] font-bold uppercase tracking-[0.18em]">What is the job?</legend>
                    <Radios name="q-job" items={b.estimator.jobTypes} value={d.job} onChange={(v) => set("job", v)} />
                    <Err id="e-job" msg={errors.job} />
                  </fieldset>
                  <div>
                    <label htmlFor="q-desc" className="mb-1.5 block font-mono text-[11px] font-bold uppercase tracking-[0.18em]">Anything we should know? <span className="font-medium normal-case">(optional)</span></label>
                    <textarea id="q-desc" rows={4} value={d.description} onChange={(e) => set("description", e.target.value)} className={inputCls} placeholder="e.g. Kitchen faucet drips overnight, two shelves to hang in the living room" />
                  </div>
                </div>
              )}

              {step === 1 && (
                <div className="space-y-5">
                  <fieldset>
                    <legend className="mb-2 font-mono text-[11px] font-bold uppercase tracking-[0.18em]">How big?</legend>
                    <Radios name="q-size" items={b.estimator.sizes} value={d.size} onChange={(v) => set("size", v)} />
                  </fieldset>
                  <fieldset>
                    <legend className="mb-2 font-mono text-[11px] font-bold uppercase tracking-[0.18em]">How soon?</legend>
                    <Radios name="q-urg" items={b.estimator.urgency} value={d.urgency} onChange={(v) => set("urgency", v)} />
                  </fieldset>
                  <div>
                    <label htmlFor="q-photo" className="mb-1.5 block font-mono text-[11px] font-bold uppercase tracking-[0.18em]">Photos <span className="font-medium normal-case">(optional, up to 4)</span></label>
                    <input id="q-photo" type="file" accept="image/*" multiple onChange={(e) => { addPhotos(e.target.files); e.target.value = ""; }} className="block w-full cursor-pointer rounded-lg border-2 border-dashed border-ink bg-paper-hi p-3 text-sm file:mr-3 file:rounded-full file:border-0 file:bg-ink file:px-4 file:py-2 file:font-mono file:text-xs file:font-bold file:uppercase file:text-paper" />
                    {photos.length > 0 && (
                      <ul className="mt-3 grid grid-cols-4 gap-2">
                        {photos.map((p) => (
                          <li key={p.url} className="relative aspect-square overflow-hidden rounded-md border-2 border-ink">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={p.url} alt={`Preview of ${p.name}`} className="h-full w-full object-cover" />
                            <button type="button" aria-label={`Remove ${p.name}`} onClick={() => setPhotos((x) => x.filter((y) => y.url !== p.url))} className="absolute right-0.5 top-0.5 grid h-6 w-6 place-items-center rounded-full bg-ink text-xs font-bold text-paper">&times;</button>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-4">
                  <p className="rounded-md bg-paper-hi px-3 py-2 text-sm"><strong>{jobLabel}</strong> &middot; {b.estimator.sizes.find((s) => s.id === d.size)?.label} &middot; {b.estimator.urgency.find((s) => s.id === d.urgency)?.label}{d.estimate ? ` · est. ${d.estimate}` : ""}</p>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="q-name" className="mb-1.5 block font-mono text-[11px] font-bold uppercase tracking-[0.18em]">Name</label>
                      <input id="q-name" autoComplete="name" value={d.name} onChange={(e) => set("name", e.target.value)} aria-invalid={!!errors.name} aria-describedby={errors.name ? "e-name" : undefined} className={inputCls} />
                      <Err id="e-name" msg={errors.name} />
                    </div>
                    <div>
                      <label htmlFor="q-phone" className="mb-1.5 block font-mono text-[11px] font-bold uppercase tracking-[0.18em]">Mobile phone</label>
                      <input id="q-phone" type="tel" autoComplete="tel" value={d.phone} inputMode="tel" placeholder="(555) 555-0142" maxLength={17} onChange={(e) => set("phone", fmtPhone(e.target.value))} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "e-phone" : undefined} className={inputCls} />
                      <Err id="e-phone" msg={errors.phone} />
                    </div>
                    <div>
                      <label htmlFor="q-pc" className="mb-1.5 block font-mono text-[11px] font-bold uppercase tracking-[0.18em]">ZIP code</label>
                      <input id="q-pc" autoComplete="postal-code" inputMode="numeric" placeholder="12345" maxLength={5} value={d.postcode} onChange={(e) => set("postcode", e.target.value.replace(/\D/g, "").slice(0, 5))} className={inputCls} />
                    </div>
                    <div>
                      <label htmlFor="q-email" className="mb-1.5 block font-mono text-[11px] font-bold uppercase tracking-[0.18em]">Email <span className="font-medium normal-case">(optional)</span></label>
                      <input id="q-email" type="email" autoComplete="email" value={d.email} onChange={(e) => set("email", e.target.value)} aria-invalid={!!errors.email} aria-describedby={errors.email ? "e-email" : undefined} className={inputCls} />
                      <Err id="e-email" msg={errors.email} />
                    </div>
                  </div>
                  <Err id="e-form" msg={errors.form} />
                </div>
              )}

              <div className="mt-6 flex items-center justify-between gap-3">
                {step > 0 ? (
                  <button type="button" onClick={() => { setErrors({}); setStep(step - 1); }} className="rounded-full border-2 border-ink bg-paper px-5 py-3 font-mono text-xs font-bold uppercase tracking-wider">Back</button>
                ) : <span />}
                <button type="submit" disabled={status === "sending"} className="rounded-full bg-accent px-7 py-3.5 font-mono text-sm font-bold uppercase tracking-wider text-ink shadow-[0_4px_0_var(--c-ink)] transition active:translate-y-[3px] active:shadow-[0_1px_0_var(--c-ink)] disabled:opacity-60">
                  {step === 2 ? (status === "sending" ? "Sending…" : "Send my quote request") : "Next"}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
