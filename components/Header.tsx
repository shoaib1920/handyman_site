"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { business as b } from "@/config/business";
import { Screw, PhoneIcon } from "./icons";

export const NAV = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Our work", href: "/work" },
  { label: "Pricing", href: "/pricing" },
  { label: "Areas", href: "/areas" },
  { label: "Contact", href: "/contact" },
];

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const on = () => setSolid(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    // close the menu after navigation
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setOpen(false);
  }, [path]);
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header className="on-dark fixed inset-x-0 top-0 z-[60] text-paper">
      {/* blur lives on its own layer: backdrop-filter on the header would trap the fixed mobile menu inside it */}
      <div aria-hidden="true" className={`absolute inset-x-0 top-0 h-14 backdrop-blur-md transition-colors duration-300 md:h-16 ${solid || open ? "bg-ink/95 shadow-[0_1px_0_rgba(255,255,255,.08)]" : "bg-ink/80"}`} />
      <div className="relative mx-auto flex h-14 max-w-7xl items-center justify-between gap-4 px-4 md:h-16 md:px-8">
        <Link href="/" className="flex items-center gap-2.5">
          <Screw className="h-7 w-7" />
          <span className="font-display text-xl font-black leading-none tracking-wide">
            {b.logoText}
            <span className="block font-mono text-[9px] font-bold tracking-[0.28em] text-paper/70">{b.logoSub}</span>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {NAV.map((n) => {
            const on = n.href === "/" ? path === "/" : path.startsWith(n.href);
            return (
              <Link key={n.href} href={n.href} aria-current={on ? "page" : undefined} className={`relative px-3 py-4 font-mono text-xs font-bold uppercase tracking-wider transition-colors hover:text-accent ${on ? "text-accent" : "text-paper/85"}`}>
                {n.label}
                {on && <span aria-hidden="true" className="absolute inset-x-3 bottom-2 h-0.5 bg-accent" />}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a href={`tel:${b.phoneHref}`} className="hidden items-center gap-2 px-3 py-2 font-mono text-xs font-bold xl:flex">
            <PhoneIcon className="h-4 w-4" /> {b.phone}
          </a>
          <Link href="/contact#quote" className="rounded-full data-magnetic bg-accent px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-ink shadow-[0_3px_0_rgba(0,0,0,.45)] transition active:translate-y-[2px] active:shadow-none">
            Free quote
          </Link>
          <button type="button" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen((o) => !o)} className="grid h-11 w-11 place-items-center rounded-full border border-paper/30 lg:hidden">
            <span aria-hidden="true" className="relative block h-3 w-5">
              <span className={`absolute left-0 h-0.5 w-5 bg-paper transition-all duration-300 ${open ? "top-1/2 rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 top-1/2 h-0.5 w-5 bg-paper transition-opacity ${open ? "opacity-0" : ""}`} />
              <span className={`absolute left-0 h-0.5 w-5 bg-paper transition-all duration-300 ${open ? "top-1/2 -rotate-45" : "bottom-0"}`} />
            </span>
          </button>
        </div>
      </div>

      {/* mobile menu */}
      <div id="mobile-menu" className={`fixed inset-x-0 bottom-0 top-14 bg-ink transition-[clip-path] duration-500 [transition-timing-function:var(--ease-out)] lg:hidden ${open ? "visible [clip-path:inset(0_0_0_0)]" : "invisible [clip-path:inset(0_0_100%_0)]"}`}>
        <nav aria-label="Mobile" className="flex h-full flex-col justify-between px-6 pb-8 pt-6">
          <ul>
            {NAV.map((n, i) => (
              <li key={n.href} className="border-b border-paper/15">
                <Link href={n.href} tabIndex={open ? 0 : -1} className="flex items-baseline gap-4 py-3.5 font-display text-5xl font-black uppercase leading-none transition-colors hover:text-accent">
                  <span className="font-mono text-xs text-accent">0{i + 1}</span>
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="font-mono text-sm">
            <a href={`tel:${b.phoneHref}`} tabIndex={open ? 0 : -1} className="font-display text-4xl font-black text-accent">{b.phone}</a>
            <p className="mt-1 text-paper/70">{b.hours[0].days} {b.hours[0].time}</p>
          </div>
        </nav>
      </div>
    </header>
  );
}
