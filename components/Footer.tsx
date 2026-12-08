import { business as b, DEMO_MODE } from "@/config/business";

export function Footer() {
  return (
    <footer className="on-dark border-t-2 border-paper/20 bg-ink px-4 pb-28 pt-12 text-paper md:px-8 md:pb-12">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-4">
        <div>
          <p className="font-display text-3xl font-black leading-none">{b.logoText}</p>
          <p className="font-mono text-[10px] font-bold tracking-[0.28em] text-paper/70">{b.logoSub}</p>
          <p className="mt-3 max-w-xs text-sm text-paper/80">{b.tagline}</p>
        </div>
        <div>
          <h2 className="font-mono !text-xs font-bold tracking-[0.18em] text-accent">Opening hours</h2>
          <dl className="mt-3 space-y-1.5 text-sm">
            {b.hours.map((h) => (
              <div key={h.days} className="flex justify-between gap-4 border-b border-paper/15 pb-1.5">
                <dt>{h.days}</dt><dd className="font-mono text-paper/80">{h.time}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div>
          <h2 className="font-mono !text-xs font-bold tracking-[0.18em] text-accent">Areas covered</h2>
          <ul className="mt-3 space-y-1.5 text-sm">{b.areas.map((a) => <li key={a.name}>{a.name}</li>)}</ul>
        </div>
        <div>
          <h2 className="font-mono !text-xs font-bold tracking-[0.18em] text-accent">Contact</h2>
          <ul className="mt-3 space-y-1.5 text-sm">
            <li><a className="underline-offset-4 hover:underline" href={`tel:${b.phoneHref}`}>{b.phone}</a></li>
            <li><a className="underline-offset-4 hover:underline" href={`mailto:${b.email}`}>{b.email}</a></li>
            <li className="text-paper/80">{b.city}, {b.region}</li>
          </ul>
        </div>
      </div>
      <div className="mx-auto mt-10 flex max-w-6xl flex-col gap-2 border-t border-paper/15 pt-5 font-mono text-[11px] text-paper/70 md:flex-row md:justify-between">
        <p>&copy; {new Date().getFullYear()} {b.name}</p>
        {DEMO_MODE && <p>Demo preview. Reviews, jobs, figures and photos on this page are samples.</p>}
      </div>
    </footer>
  );
}
