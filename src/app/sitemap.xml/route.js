import { getBlogPosts } from "@/lib/blogs";
import { supportedLocales } from "@/lib/homeContent";

function getSiteOrigin(request) {
  if (process.env.NODE_ENV !== "production") {
    return new URL(request.url).origin;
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

function escapeXml(value) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export async function GET(request) {
  const siteOrigin = getSiteOrigin(request);
  const lastModified = new Date().toISOString();
  const pages = [
    { path: "/", priority: 1 },
    ...supportedLocales
      .filter((locale) => locale !== "us")
      .map((locale) => ({
        path: `/${locale}`,
        priority: 0.9,
      })),
    ...["/about", "/privacy", "/terms", "/blog"].map((path) => ({
      path,
      priority: path === "/blog" ? 0.8 : 0.5,
    })),
  ];
  const posts = await getBlogPosts();
  pages.push(
    ...posts.map((post) => ({
      path: `/blog/${encodeURIComponent(post.slug)}`,
      priority: 0.7,
    })),
  );

  const urls = pages
    .map(({ path, priority }) => {
      const location = escapeXml(new URL(path, siteOrigin).toString());

      return [
        "  <url>",
        `    <loc>${location}</loc>`,
        `    <lastmod>${lastModified}</lastmod>`,
        `    <priority>${priority}</priority>`,
        "  </url>",
      ].join("\n");
    })
    .join("\n");
  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    urls,
    "</urlset>",
  ].join("\n");

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
