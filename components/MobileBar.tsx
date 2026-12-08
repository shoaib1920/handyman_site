"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { business as b } from "@/config/business";
import { PhoneIcon, WhatsAppIcon, QuoteIcon } from "./icons";

/** Sticky mobile action bar. The quote button pulses gently until the first
 *  interaction anywhere on the page, then stops for good. */
export function MobileBar() {
  const [touched, setTouched] = useState(false);
  useEffect(() => {
    const stop = () => setTouched(true);
    const opts = { once: true, passive: true } as const;
    window.addEventListener("pointerdown", stop, opts);
    window.addEventListener("keydown", stop, opts);
    window.addEventListener("scroll", stop, { once: true, passive: true });
    return () => {
      window.removeEventListener("pointerdown", stop);
      window.removeEventListener("keydown", stop);
      window.removeEventListener("scroll", stop);
    };
  }, []);
  const wa = `https://wa.me/${b.whatsapp}?text=${encodeURIComponent(`Hi ${b.name}, I'd like a quote for a job.`)}`;
  const base = "flex flex-col items-center justify-center gap-0.5 font-mono text-[11px] font-bold uppercase tracking-wider";
  return (
    <nav
      aria-label="Quick actions"
      className={`fixed inset-x-0 bottom-0 z-50 grid grid-cols-3 border-t-2 border-ink bg-paper pb-[env(safe-area-inset-bottom)] md:hidden ${touched ? "attn-off" : ""}`}
    >
      <a href={`tel:${b.phoneHref}`} className={`${base} h-14 bg-ink text-paper`}>
        <PhoneIcon className="h-5 w-5" /> Call
      </a>
      <a href={wa} target="_blank" rel="noopener noreferrer" className={`${base} h-14 border-x-2 border-ink`}>
        <WhatsAppIcon className="h-5 w-5" /> WhatsApp
      </a>
      <Link href="/contact#quote" className={`${base} attn h-14 bg-accent text-ink`}>
        <QuoteIcon className="h-5 w-5" /> Quote
      </Link>
    </nav>
  );
}
