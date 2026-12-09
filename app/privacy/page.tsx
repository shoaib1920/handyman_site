import type { Metadata } from "next";
import { business as b, DEMO_MODE } from "@/config/business";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = { title: "Privacy", description: `How ${b.name} handles the details you send through this site.` };

export default function Privacy() {
  return (
    <>
      <PageHero eyebrow="Privacy" title={<>Your details, <span className="text-accent">handled simply.</span></>} intro="Plain-English summary of what this site collects and why." image="/photos/tools-table.jpg" />
      <section className="paper-grid bg-paper px-4 py-14 md:px-8 md:py-20">
        <div className="mx-auto max-w-3xl space-y-6 text-lg leading-relaxed">
          {DEMO_MODE && (
            <p className="rounded-lg border-2 border-ink bg-paper-hi p-4 font-mono text-sm">
              Demo placeholder. Replace this page with {b.name}&apos;s real privacy policy before launch.
            </p>
          )}
          <h2 className="text-3xl font-black">What we collect</h2>
          <p>Only what you type into the quote form or send us directly: your name, phone number, ZIP code, email, a description of the job and any photos you choose to share.</p>
          <h2 className="text-3xl font-black">Why</h2>
          <p>To reply to your request and give you a price. We do not sell your details or use them for anything unrelated to your job.</p>
          <h2 className="text-3xl font-black">Contact</h2>
          <p>Questions or want your details removed? Email <a className="underline" href={`mailto:${b.email}`}>{b.email}</a> or call {b.phone}.</p>
        </div>
      </section>
    </>
  );
}
