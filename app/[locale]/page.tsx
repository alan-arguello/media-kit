import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PartnerPage } from "../components/partner-page";
import { contentByLocale, locales, type Locale } from "../content";
import { getSiteUrl } from "../seo";

type PageProps = {
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale: localeParam } = await params;

  if (!locales.includes(localeParam as Locale)) {
    return {};
  }

  const locale = localeParam as Locale;
  const content = contentByLocale[locale];
  const siteUrl = getSiteUrl();

  return {
    title: content.meta.title,
    description: content.meta.description,
    alternates: {
      canonical: `/${locale}`,
      languages: {
        en: "/en",
        es: "/es",
        "x-default": "/en",
      },
    },
    openGraph: {
      title: content.meta.socialTitle,
      description: content.meta.socialDescription,
      type: "website",
      siteName: "Back to the Future Summit · Partner Brief",
      url: `${siteUrl}/${locale}`,
      locale: locale === "es" ? "es_LA" : "en_US",
      alternateLocale: locale === "es" ? ["en_US"] : ["es_LA"],
      images: [
        {
          url: "/images/og.webp",
          width: 1200,
          height: 630,
          alt: content.hero.imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: content.meta.socialTitle,
      description: content.meta.socialDescription,
      images: ["/images/og.webp"],
    },
  };
}

export default async function LocalePage({ params }: PageProps) {
  const { locale: localeParam } = await params;

  if (!locales.includes(localeParam as Locale)) {
    notFound();
  }

  return <PartnerPage content={contentByLocale[localeParam as Locale]} />;
}
