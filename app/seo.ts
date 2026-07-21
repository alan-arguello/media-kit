import type { Locale, PartnerPageContent } from "./content";

export function getSiteUrl() {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  }

  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }

  return "http://localhost:3000";
}

export function createStructuredData(locale: Locale, content: PartnerPageContent) {
  const siteUrl = getSiteUrl();

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://www.torrenegra.com/#organization",
        name: "Torrenegra & Co",
        url: "https://www.torrenegra.com",
        email: "hola@ai.torrenegra.com",
        founder: [
          {
            "@type": "Person",
            name: "Alex Torrenegra",
            url: "https://torre.ai/torrenegra",
          },
          {
            "@type": "Person",
            name: "Alan Arguello",
            url: "https://www.alanarguello.me/about",
          },
        ],
      },
      {
        "@type": "BusinessEvent",
        "@id": `${siteUrl}/${locale}#event`,
        name: "Back to the Future Summit 2026",
        description: content.meta.description,
        startDate: "2026-10-08",
        endDate: "2026-10-08",
        eventStatus: "https://schema.org/EventScheduled",
        eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
        maximumAttendeeCapacity: 70,
        inLanguage: locale,
        location: {
          "@type": "Place",
          name: "Torrenegra residence",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Napa",
            addressRegion: "CA",
            addressCountry: "US",
          },
        },
        organizer: { "@id": "https://www.torrenegra.com/#organization" },
      },
    ],
  };
}
