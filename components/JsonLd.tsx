import { business as b } from "@/config/business";

export function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LocalBusiness",
        "@id": `${b.siteUrl}/#business`,
        name: b.name,
        description: b.description,
        url: b.siteUrl,
        telephone: `+${b.phoneHref.replace(/^\+/, "")}`,
        email: b.email,
        areaServed: b.areas.map((a) => ({ "@type": "Place", name: a.name })),
        address: { "@type": "PostalAddress", addressLocality: b.city, addressRegion: b.region, addressCountry: b.country },
        openingHoursSpecification: b.openingHoursSpec.map((h) => ({
          "@type": "OpeningHoursSpecification",
          dayOfWeek: h.days,
          opens: h.opens,
          closes: h.closes,
        })),
        priceRange: `From ${b.currency}${Math.min(...b.services.map((s) => s.from))}`,
        makesOffer: b.services.map((s) => ({ "@id": `${b.siteUrl}/#service-${s.id}` })),
      },
      ...b.services.map((s) => ({
        "@type": "Service",
        "@id": `${b.siteUrl}/#service-${s.id}`,
        name: s.title,
        description: s.description,
        provider: { "@id": `${b.siteUrl}/#business` },
        areaServed: b.city,
        offers: { "@type": "Offer", priceSpecification: { "@type": "PriceSpecification", minPrice: s.from, priceCurrency: "USD" } },
      })),
      {
        "@type": "FAQPage",
        mainEntity: b.faqs.filter((f) => !f.a.startsWith("[")).map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
