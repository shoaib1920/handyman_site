import { business as b } from "@/config/business";
import { Screw, PhoneIcon } from "./icons";

const links = [
  ["Services", "#services"],
  ["How we work", "#process"],
  ["Pricing", "#pricing"],
  ["Areas", "#area"],
  ["FAQ", "#faq"],
];

export function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-ink/15 bg-paper/90 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-4 px-4 md:px-8">
        <a href="#top" className="flex items-center gap-2.5">
          <Screw className="h-7 w-7" />
          <span className="font-display text-xl font-black leading-none tracking-wide">
            {b.logoText}
            <span className="block font-mono text-[9px] font-bold tracking-[0.28em] text-muted">{b.logoSub}</span>
          </span>
        </a>
        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          {links.map(([l, h]) => (
            <a key={h} href={h} className="px-1 py-3.5 font-mono text-xs font-bold uppercase tracking-wider text-ink/80 hover:text-accent-deep">
              {l}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href={`tel:${b.phoneHref}`} className="hidden items-center gap-2 rounded-full px-3 py-2 font-mono text-xs font-bold sm:flex">
            <PhoneIcon className="h-4 w-4" /> {b.phone}
          </a>
          <a href="#quote" className="rounded-full bg-accent px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-ink shadow-[0_3px_0_var(--c-ink)] transition active:translate-y-[2px] active:shadow-[0_1px_0_var(--c-ink)]">
            Free quote
          </a>
        </div>
      </div>
    </header>
  );
}
