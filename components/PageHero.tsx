import Image from "next/image";
import Link from "next/link";

/** Dark photographic banner used at the top of every inner page. */
export function PageHero({ eyebrow, title, intro, image, alt = "" }: { eyebrow: string; title: React.ReactNode; intro: string; image: string; alt?: string }) {
  return (
    <section className="on-dark grain relative isolate overflow-hidden bg-ink pb-14 pt-28 text-paper md:pb-24 md:pt-44">
      <Image src={image} alt={alt} fill priority sizes="100vw" className="-z-20 object-cover opacity-35 grayscale" />
      <div aria-hidden="true" className="hero-dark absolute inset-0 -z-30" />
      <div aria-hidden="true" className="blueprint-lines absolute inset-0 -z-10" />
      <div className="mx-auto max-w-6xl px-4 md:px-8">
        <nav aria-label="Breadcrumb" className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-paper/70">
          <Link href="/" className="hover:text-accent">Home</Link> <span aria-hidden="true">/</span> <span className="text-accent">{eyebrow}</span>
        </nav>
        <h1 className="mt-3 max-w-4xl text-[clamp(2.8rem,10vw,7.5rem)] font-black leading-[0.88]">{title}</h1>
        <p className="mt-5 max-w-xl text-lg text-paper/85 md:text-xl">{intro}</p>
      </div>
      <div aria-hidden="true" className="tape-ticks absolute inset-x-0 bottom-0 h-3 bg-[#f4d35e]/90" />
    </section>
  );
}
