import { business as b, DEMO_MODE } from "@/config/business";

/** Scrolling job feed. In demo mode it is always labelled "Sample activity". */
export function JobTicker() {
  const items = b.recentJobs;
  return (
    <section aria-label={DEMO_MODE ? "Sample activity" : "Recent jobs"} className="on-dark relative overflow-hidden border-y-2 border-ink bg-accent text-ink">
      <div className="flex items-stretch">
        <p className="z-10 flex shrink-0 items-center gap-2 bg-ink px-3 py-3 font-mono text-[11px] font-bold uppercase tracking-wider text-paper md:px-5 md:text-xs">
          <span className="h-2 w-2 animate-pulse rounded-full bg-accent" aria-hidden="true" />
          {DEMO_MODE ? "Sample activity" : "Recent jobs"}
        </p>
        <div className="min-w-0 flex-1 overflow-hidden motion-reduce:overflow-x-auto">
          <ul className="marquee py-3">
            {[0, 1].map((dup) =>
              items.map((j) => (
                <li key={`${dup}-${j.job}`} {...(dup ? { "data-dup": "", "aria-hidden": true } : {})} className="flex shrink-0 items-center gap-3 whitespace-nowrap px-5 font-mono text-xs font-bold md:text-sm">
                  <span>{j.job}</span>
                  <span>&middot; {j.place}</span>
                  <span className="rounded bg-ink/10 px-1.5 py-0.5 text-[11px]">{j.ago}</span>
                  <span aria-hidden="true" className="text-ink/40">/</span>
                </li>
              )),
            )}
          </ul>
        </div>
      </div>
    </section>
  );
}
