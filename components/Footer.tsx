import Link from "next/link";
import { business as b, DEMO_MODE } from "@/config/business";

const NAV = [
  ["Home", "/"],
  ["Services", "/services"],
  ["Our work", "/work"],
  ["Pricing", "/pricing"],
  ["Areas", "/areas"],
  ["Get a quote", "/contact#quote"],
];

export function Footer() {
  return (
    <footer className="on-dark border-t-2 border-paper/20 bg-ink px-4 pb-28 pt-14 text-paper md:px-8 md:pb-12">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 sm:grid-cols-2 md:grid-cols-5">
        <div className="md:col-span-2">
          <p className="font-display text-4xl font-black leading-none">{b.logoText}</p>
          <p className="font-mono text-[10px] font-bold tracking-[0.28em] text-paper/70">{b.logoSub}</p>
          <p className="mt-4 max-w-xs text-sm text-paper/80">{b.tagline}</p>
          <a href={`tel:${b.phoneHref}`} className="mt-4 inline-block font-display text-3xl font-black text-accent">{b.phone}</a>
        </div>
        <div>
          <h2 className="font-mono !text-xs font-bold tracking-[0.18em] text-accent">Explore</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {NAV.map(([l, h]) => <li key={h}><Link className="underline-offset-4 hover:underline" href={h}>{l}</Link></li>)}
          </ul>
        </div>
        <div>
          <h2 className="font-mono !text-xs font-bold tracking-[0.18em] text-accent">Opening hours</h2>
          <dl className="mt-3 space-y-1.5 text-sm">
            {b.hours.map((h) => (
              <div key={h.days} className="flex justify-between gap-3 border-b border-paper/15 pb-1.5">
                <dt>{h.days}</dt><dd className="text-right font-mono text-xs text-paper/80">{h.time}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div>
          <h2 className="font-mono !text-xs font-bold tracking-[0.18em] text-accent">Areas covered</h2>
          <ul className="mt-3 space-y-1.5 text-sm">{b.areas.map((a) => <li key={a.name}>{a.name}</li>)}</ul>
          <p className="mt-4 text-sm"><a className="break-all underline-offset-4 hover:underline" href={`mailto:${b.email}`}>{b.email}</a></p>
        </div>
      </div>
      <div className="mx-auto mt-10 flex max-w-6xl flex-col gap-1.5 border-t border-paper/15 pt-5 font-mono text-[11px] text-paper/70 md:flex-row md:justify-between">
        <p>&copy; {new Date().getFullYear()} {b.name} &middot; <Link className="underline-offset-4 hover:underline" href="/privacy">Privacy</Link></p>
        {DEMO_MODE && <p>Demo preview. {b.photoCredit} Reviews, jobs and figures are samples.</p>}
      </div>
    </footer>
  );
}
