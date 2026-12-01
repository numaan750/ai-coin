function getSiteOrigin() {
  const configuredUrl =
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.RANKONPILOT_WEBSITE_URL ||
    "https://coinora.com";

  try {
    return new URL(configuredUrl).origin;
  } catch {
    return "https://coinora.com";
  }
}

export default function StructuredData({ content, pathname = "/" }) {
  const siteOrigin = getSiteOrigin();
  const pageUrl = `${siteOrigin}${pathname === "/" ? "/" : pathname}`;
  const country = content.country || {
    code: "US",
    name: "United States",
    language: content.language,
  };
  const areaServed = {
    "@type": "Country",
    "@id": `${siteOrigin}/countries/${country.code.toLowerCase()}`,
    name: country.name,
  };
  const inLanguage = content.language || country.language;

  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": pageUrl,
        url: pageUrl,
        name: content.metadata.title,
        description: content.metadata.description,
        inLanguage,
        isPartOf: {
          "@type": "WebSite",
          "@id": `${siteOrigin}/#website`,
          name: "Coinora",
          url: siteOrigin,
          inLanguage,
        },
        about: {
          "@type": "SoftwareApplication",
          name: "AI Coin Identifier",
        },
        audience: {
          "@type": "Audience",
          audienceType: "Coin collectors and enthusiasts",
        },
        contentLocation: areaServed,
        areaServed,
      },
      {
        "@type": "Product",
        "@id": `${pageUrl}#product`,
        name: content.hero.title,
        description: content.hero.description,
        category: content.definition.eyebrow,
        url: pageUrl,
        image: `${siteOrigin}/home-images/About-AI-Coin-Identifier.png`,
        inLanguage,
        countryOfOrigin: areaServed,
        brand: {
          "@type": "Brand",
          name: "Coinora",
        },
        audience: {
          "@type": "Audience",
          audienceType: "Coin collectors and enthusiasts",
        },
        offers: {
          "@type": "Offer",
          url: content.appStoreUrl,
          price: 0,
          priceCurrency: content.currency,
          availability: "https://schema.org/OnlineOnly",
          eligibleRegion: areaServed,
          areaServed,
          inLanguage,
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        url: pageUrl,
        inLanguage,
        isPartOf: {
          "@id": pageUrl,
        },
        about: areaServed,
        mainEntity: content.faq.items.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          inLanguage,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
            inLanguage,
          },
        })),
      },
      {
        "@type": "HowTo",
        "@id": `${pageUrl}#how-it-works`,
        name: content.howTo.title,
        description: content.howTo.description,
        inLanguage,
        isPartOf: {
          "@id": pageUrl,
        },
        about: areaServed,
        step: content.howTo.steps.map((step, index) => ({
          "@type": "HowToStep",
          position: index + 1,
          name: step.title,
          text: step.text,
          inLanguage,
        })),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(graph).replace(/</g, "\\u003c"),
      }}
    />
  );
}
