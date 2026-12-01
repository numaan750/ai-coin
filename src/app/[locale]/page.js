import Main from "@/components/Main";
import {
  getHomeContent,
  isSupportedLocale,
  languageAlternates,
} from "@/lib/homeContent";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return [
    { locale: "us" },
    { locale: "uk" },
    { locale: "de" },
    { locale: "fr" },
    { locale: "ru" },
    { locale: "cn" },
    { locale: "br" },
    { locale: "jp" },
    { locale: "mx" },
    { locale: "vn" },
    { locale: "it" },
    { locale: "sa" },
  ];
}

export async function generateMetadata({ params }) {
  const { locale } = await params;

  if (!isSupportedLocale(locale)) {
    return {};
  }

  const content = getHomeContent(locale);
  const pathname = locale === "us" ? "/" : `/${locale}`;

  return {
    title: content.metadata.title,
    description: content.metadata.description,
    alternates: {
      canonical: pathname,
      languages: languageAlternates,
    },
    openGraph: {
      type: "website",
      url: pathname,
      siteName: "Coinora",
      locale: content.openGraphLocale,
      title: content.metadata.title,
      description: content.metadata.description,
      images: [
        {
          url: "/home-images/About-AI-Coin-Identifier.png",
          width: 2402,
          height: 1422,
          alt: content.metadata.socialImageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: content.metadata.title,
      description: content.metadata.description,
      images: ["/home-images/About-AI-Coin-Identifier.png"],
    },
  };
}

export default async function LocaleHomePage({ params }) {
  const { locale } = await params;

  if (!isSupportedLocale(locale)) {
    notFound();
  }

  return (
    <Main
      locale={locale}
      pathname={locale === "us" ? "/" : `/${locale}`}
    />
  );
}
