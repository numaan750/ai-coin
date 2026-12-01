import sanitizeHtml from "sanitize-html";

function slugifyHeading(value, index, usedIds) {
  const base =
    value
      .toLowerCase()
      .normalize("NFKD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "") || `section-${index + 1}`;
  let id = base;
  let suffix = 2;

  while (usedIds.has(id)) {
    id = `${base}-${suffix}`;
    suffix += 1;
  }

  usedIds.add(id);
  return id;
}

function cleanText(value) {
  return sanitizeHtml(String(value ?? ""), {
    allowedTags: [],
    allowedAttributes: {},
  }).trim();
}

function getArticleHeadings(article, body) {
  const suppliedHeadings = Array.isArray(article.headings)
    ? article.headings
    : [...body.matchAll(/<h([1-6])\b[^>]*>([\s\S]*?)<\/h\1>/gi)].map(
        (match) => ({
          level: Number(match[1]),
          text: cleanText(match[2]),
        }),
      );
  const usedIds = new Set();

  return suppliedHeadings
    .map((heading, index) => {
      const text =
        typeof heading === "string"
          ? heading
          : heading?.text ?? heading?.title ?? heading?.heading;

      if (typeof text !== "string" || !text.trim()) return null;

      const level = Number(heading?.level);
      return {
        id: slugifyHeading(text, index, usedIds),
        heading: cleanText(text),
        level: level >= 2 && level <= 6 ? level : 2,
      };
    })
    .filter(Boolean);
}

function sanitizeArticleBody(body, sections) {
  let headingIndex = 0;
  const transformHeading = (tagName, attributes) => {
    const section = sections[headingIndex];
    headingIndex += 1;
    return {
      tagName: tagName === "h1" ? "h2" : tagName,
      attribs: section ? { id: section.id } : attributes,
    };
  };
  const headingTransforms = Object.fromEntries(
    ["h1", "h2", "h3", "h4", "h5", "h6"].map((tagName) => [
      tagName,
      transformHeading,
    ]),
  );

  return sanitizeHtml(body, {
    allowedTags: [
      ...sanitizeHtml.defaults.allowedTags,
      "figure",
      "figcaption",
      "img",
      "h1",
      "h2",
      "h3",
      "h4",
      "h5",
      "h6",
      "table",
      "thead",
      "tbody",
      "tr",
      "th",
      "td",
      "hr",
      "span",
    ],
    allowedAttributes: {
      a: ["href", "name", "target", "rel"],
      img: ["src", "alt", "width", "height", "loading"],
      h1: ["id"],
      h2: ["id"],
      h3: ["id"],
      h4: ["id"],
      h5: ["id"],
      h6: ["id"],
      th: ["colspan", "rowspan"],
      td: ["colspan", "rowspan"],
    },
    allowedSchemes: ["https", "http", "mailto"],
    allowProtocolRelative: false,
    transformTags: {
      ...headingTransforms,
      a: (tagName, attributes) => ({
        tagName,
        attribs: {
          ...attributes,
          ...(attributes.target === "_blank"
            ? { rel: "noopener noreferrer" }
            : {}),
        },
      }),
    },
  });
}

function firstString(...values) {
  return values.find((value) => typeof value === "string" && value.trim())?.trim() ?? "";
}

function positiveDimension(...values) {
  const dimension = values.map(Number).find((value) => Number.isFinite(value) && value > 0);
  return dimension ?? null;
}

function imageUrl(image) {
  const value =
    typeof image === "string"
      ? image
      : image?.url ?? image?.src ?? image?.secure_url;
  if (typeof value !== "string" || !value.trim()) return "";

  try {
    return new URL(value, process.env.RANKONPILOT_API_URL).toString();
  } catch {
    return "";
  }
}

function formatPublishedDate(value) {
  if (typeof value !== "string" && typeof value !== "number") {
    return { date: "Recently published", dateTime: "" };
  }

  const parsedDate = new Date(value);
  if (Number.isNaN(parsedDate.getTime())) {
    return { date: "Recently published", dateTime: "" };
  }

  return {
    date: new Intl.DateTimeFormat("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      timeZone: "UTC",
    }).format(parsedDate),
    dateTime: parsedDate.toISOString(),
  };
}

function normalizePost(record) {
  const article = record?.article ?? record?.post ?? record;
  if (!article || typeof article !== "object") return null;

  const title = firstString(article.title);
  const slug = firstString(article.slug);
  const body = firstString(
    article.body,
    article.contentHtml,
    article.content_html,
    article.content,
    article.html,
  );
  if (!title || !slug || !body) return null;

  const sections = getArticleHeadings(article, body);
  const plainBody = cleanText(body);
  const excerpt =
    firstString(
      article.metaDescription,
      article.meta_description,
      article.excerpt,
      article.description,
    ) || plainBody.slice(0, 180);
  const image =
    article.featuredImage ??
    article.featured_image ??
    article.coverImage ??
    article.cover_image ??
    article.image;
  const rawReadTime = article.readingTime ?? article.reading_time;
  const parsedReadTime = Number(rawReadTime);
  const wordCount = Number(article.wordCount ?? article.word_count);
  const readMinutes =
    Number.isFinite(parsedReadTime) && parsedReadTime > 0
      ? Math.ceil(parsedReadTime)
      : Math.max(1, Math.ceil((wordCount || plainBody.split(/\s+/).length) / 200));
  const published = formatPublishedDate(
    article.publishedAt ??
      article.published_at ??
      article.publishedDate ??
      article.createdAt ??
      article.date,
  );
  const dimensions = typeof image === "object" ? image : {};

  return {
    id: firstString(article.id),
    slug,
    category: firstString(article.category?.name, article.category) || "COINORA BLOG",
    title,
    excerpt,
    date: published.date,
    dateTime: published.dateTime,
    readTime:
      typeof rawReadTime === "string" && /min/i.test(rawReadTime)
        ? rawReadTime
        : `${readMinutes} min read`,
    image: imageUrl(image),
    imageAlt: firstString(
      article.featuredImageAlt,
      article.featured_image_alt,
      dimensions.alt,
      title,
    ),
    imageWidth: positiveDimension(
      article.featuredImageWidth,
      article.imageWidth,
      dimensions.width,
    ),
    imageHeight: positiveDimension(
      article.featuredImageHeight,
      article.imageHeight,
      dimensions.height,
    ),
    sections,
    bodyHtml: sanitizeArticleBody(body, sections),
  };
}

function extractRecords(payload) {
  const candidates = [
    payload,
    payload?.blogs,
    payload?.posts,
    payload?.articles,
    payload?.items,
    payload?.data,
    payload?.data?.blogs,
    payload?.data?.posts,
    payload?.data?.articles,
    payload?.data?.items,
  ];

  return candidates.find(Array.isArray);
}

function normalizedOrigin(value) {
  try {
    const url = new URL(value);
    if (url.protocol !== "https:" && url.protocol !== "http:") return null;
    return url.origin;
  } catch {
    return null;
  }
}

function getRecordWebsiteUrl(record) {
  const article = record?.article ?? record?.post ?? record;
  const website = record?.website ?? article?.website;
  const site = record?.site ?? article?.site;
  return firstString(
    typeof website === "object" ? website?.url : website,
    record?.websiteUrl,
    record?.website_url,
    article?.websiteUrl,
    article?.website_url,
    typeof site === "object" ? site?.url : site,
    record?.siteUrl,
    record?.site_url,
    article?.siteUrl,
    article?.site_url,
  );
}

export async function getBlogPosts() {
  const apiUrl = process.env.RANKONPILOT_API_URL;
  const endpoint = process.env.RANKONPILOT_BLOG_ENDPOINT;
  const apiKey = process.env.RANKONPILOT_API_KEY;
  const websiteUrl = process.env.RANKONPILOT_WEBSITE_URL;

  if (!apiUrl || !endpoint || !apiKey || !websiteUrl) {
    return [];
  }

  const expectedOrigin = normalizedOrigin(websiteUrl);
  if (!expectedOrigin) {
    console.error("RANKONPILOT_WEBSITE_URL is not a valid website URL.");
    throw new Error("RankOnPilot website URL is invalid.");
  }

  const requestUrl = new URL(endpoint, apiUrl);
  requestUrl.searchParams.set("websiteUrl", websiteUrl);
  requestUrl.searchParams.set("limit", "50");

  let response;
  try {
    response = await fetch(requestUrl, {
  headers: {
    Accept: "application/json",
    Authorization: `Bearer ${apiKey}`,
  },
  next: {
    revalidate: 3600,
  },
  redirect: "error",
  signal: AbortSignal.timeout(10000),
});
  } catch (error) {
    console.error("Could not reach the RankOnPilot blog API:", error);
    throw new Error("Could not load articles from RankOnPilot.");
  }

  if (!response.ok) {
  const errorBody = await response.text();

  console.log("========== RANKONPILOT API ERROR ==========");
  console.log("Status Code:", response.status);
  console.log("Status Text:", response.statusText);
  console.log("Retry After:", response.headers.get("retry-after"));
  console.log("Rate Limit:", response.headers.get("x-ratelimit-limit"));
  console.log("Remaining:", response.headers.get("x-ratelimit-remaining"));
  console.log("Response Body:", errorBody);
  console.log("==========================================");

  throw new Error(
    `RankOnPilot API failed with HTTP ${response.status}`
  );
}

  let payload;
  try {
    payload = await response.json();
  } catch (error) {
    console.error("RankOnPilot blog API returned invalid JSON:", error);
    throw new Error("RankOnPilot returned an invalid blog response.");
  }

  const records = extractRecords(payload);
  if (!records) {
    console.error("RankOnPilot blog API response did not contain a blog list.");
    throw new Error("RankOnPilot returned an unexpected blog response.");
  }

  const responseWebsiteUrl = firstString(
    payload?.website?.url,
    payload?.data?.website?.url,
  );
  const scopedRecords = records.filter((record) => {
    const recordWebsiteUrl = getRecordWebsiteUrl(record) || responseWebsiteUrl;
    return (
      recordWebsiteUrl &&
      normalizedOrigin(recordWebsiteUrl) === expectedOrigin
    );
  });

  if (records.length && !scopedRecords.length) {
    const hasWebsiteMetadata = records.some(
      (record) => getRecordWebsiteUrl(record),
    );
    if (!hasWebsiteMetadata && !responseWebsiteUrl) {
      console.error(
        "RankOnPilot blog response did not identify which website its articles belong to.",
      );
      throw new Error("RankOnPilot response could not be scoped to this website.");
    }
  }

  return scopedRecords
    .filter((record) => {
      const status = String(
        record?.status ?? record?.article?.status ?? record?.post?.status ?? "",
      )
        .trim()
        .toLowerCase();
      return !status || status === "published";
    })
    .map(normalizePost)
    .filter(Boolean);
}

export function getBlogPost(posts, slug) {
  return posts.find((post) => post.slug === slug);
}
