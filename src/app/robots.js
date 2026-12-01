import { headers } from "next/headers";

function getSiteOrigin() {
  if (process.env.NODE_ENV !== "production") {
    return headers().then((requestHeaders) => {
      const host =
        requestHeaders.get("x-forwarded-host") || requestHeaders.get("host");
      const forwardedProtocol = requestHeaders
        .get("x-forwarded-proto")
        ?.split(",")[0]
        .trim();

      if (host) {
        try {
          return new URL(`${forwardedProtocol || "http"}://${host}`).origin;
        } catch {
          return "http://localhost:3000";
        }
      }

      return "http://localhost:3000";
    });
  }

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

export default async function robots() {
  const siteOrigin = await getSiteOrigin();

  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: new URL("/sitemap.xml", siteOrigin).toString(),
  };
}
