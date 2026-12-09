import Link from "next/link";
import { business as b } from "@/config/business";

export default function NotFound() {
  return (
    <section className="on-dark grain relative flex min-h-[80svh] items-center bg-ink px-4 py-32 text-paper md:px-8">
      <div className="mx-auto w-full max-w-4xl">
        <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-accent">Error 404</p>
        <h1 className="mt-2 text-[clamp(3rem,11vw,8rem)] font-black leading-[0.9]">
          Measured twice. <span className="text-accent">Still can&apos;t find it.</span>
        </h1>
        <p className="mt-6 max-w-xl text-lg text-paper/85">
          That page has moved or never existed. Head back to the workshop, or call us and we will sort it out: {b.phone}.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/" className="rounded-full bg-accent px-7 py-4 font-mono text-sm font-bold uppercase tracking-wider text-ink shadow-[0_4px_0_rgba(255,255,255,.35)]">Back to home</Link>
          <Link href="/services" className="rounded-full border-2 border-paper px-7 py-3.5 font-mono text-sm font-bold uppercase tracking-wider">See services</Link>
          <Link href="/contact#quote" className="rounded-full border-2 border-paper px-7 py-3.5 font-mono text-sm font-bold uppercase tracking-wider">Free quote</Link>
        </div>
      </div>
    </section>
  );
}
