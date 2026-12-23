import "server-only";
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

function getArticleFaqs(record, article) {
  const faqSource = [
    article.faqs,
    article.faqItems,
    article.faq_items,
    article.frequentlyAskedQuestions,
    article.frequently_asked_questions,
    article.faq,
    article.FAQs,
    article.seo?.faqs,
    article.seo?.faq,
    record?.faqs,
    record?.faqItems,
    record?.faq_items,
    record?.faq,
  ].find((value) => value && typeof value === "object");

  const items = Array.isArray(faqSource)
    ? faqSource
    : Array.isArray(faqSource.items)
      ? faqSource.items
      : Array.isArray(faqSource.questions)
        ? faqSource.questions
        : [faqSource];

  return items
    .map((item) => {
      const question = cleanText(
        firstString(
          item?.question,
          item?.questionText,
          item?.question_text,
          item?.q,
          item?.title,
        ),
      );
      const answer = cleanText(
        firstString(
          item?.answer,
          item?.answerText,
          item?.answer_text,
          item?.a,
          item?.response,
          item?.content,
          item?.acceptedAnswer?.text,
        ),
      );

      return question && answer ? { question, answer } : null;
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

  const sanitizedBody = sanitizeHtml(body, {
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
      "iframe",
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
      iframe: [
        "src",
        "title",
        "class",
        "width",
        "height",
        "allow",
        "allowfullscreen",
        "frameborder",
        "loading",
        "referrerpolicy",
      ],
    },
    allowedSchemes: ["https", "http", "mailto"],
    allowProtocolRelative: false,
    allowedIframeHostnames: [
      "youtube.com",
      "www.youtube.com",
      "youtube-nocookie.com",
      "www.youtube-nocookie.com",
    ],
    transformTags: {
      ...headingTransforms,
      iframe: (tagName, attributes) => {
        if (!/^https:\/\//i.test(attributes.src ?? "")) {
          return { tagName, attribs: {} };
        }

        return {
          tagName,
          attribs: {
            ...attributes,
            class: "block w-full max-w-full h-auto aspect-video rounded-xl",
          },
        };
      },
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

  return sanitizedBody
    .replaceAll("<table>", '<div class="blog-table-scroll"><table>')
    .replaceAll("</table>", "</table></div>");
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
      : image?.url ??
        image?.src ??
        image?.secure_url ??
        image?.data?.url ??
        image?.data?.attributes?.url ??
        image?.attributes?.url ??
        image?.formats?.large?.url ??
        image?.formats?.medium?.url ??
        image?.formats?.thumbnail?.url;
  if (typeof value !== "string" || !value.trim()) return "";

  try {
    const url = new URL(value, process.env.RANKONPILOT_API_URL);
    return url.protocol === "http:" || url.protocol === "https:"
      ? url.toString()
      : "";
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
    article.featuredImageUrl ??
    article.featured_image_url ??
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
  const dimensions =
    typeof image === "object"
      ? image?.data?.attributes ?? image?.attributes ?? image
      : {};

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
    faqs: getArticleFaqs(record, article),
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

function getBlogApiConfig() {
  const apiUrl = process.env.RANKONPILOT_API_URL?.trim();
  const endpoint = process.env.RANKONPILOT_BLOG_ENDPOINT?.trim();
  const apiKey = process.env.RANKONPILOT_API_KEY?.trim();
  const websiteUrl = process.env.RANKONPILOT_WEBSITE_URL?.trim();

  if (!apiUrl || !endpoint || !apiKey || !websiteUrl) {
    throw new Error("RankOnPilot environment variables are missing.");
  }

  const expectedOrigin = normalizedOrigin(websiteUrl);

  if (!expectedOrigin) {
    throw new Error("RankOnPilot website URL is invalid.");
  }

  return { apiUrl, endpoint, apiKey, websiteUrl, expectedOrigin };
}

function findPostRecord(payload, slug) {
  const candidates = [
    ...(extractRecords(payload) ?? []),
    payload,
    payload?.blog,
    payload?.post,
    payload?.article,
    payload?.data,
    payload?.data?.blog,
    payload?.data?.post,
    payload?.data?.article,
  ];

  return candidates.find((record) => {
    const article = record?.article ?? record?.post ?? record;
    return firstString(article?.slug) === slug;
  });
}

export async function getBlogPosts() {
  const { apiUrl, endpoint, apiKey, websiteUrl, expectedOrigin } =
    getBlogApiConfig();

  const allPosts = [];
  const seenSlugs = new Set();

  const limit = 100;
  let page = 1;

  while (true) {
    const requestUrl = new URL(endpoint, apiUrl);

    requestUrl.searchParams.set("websiteUrl", websiteUrl);
    requestUrl.searchParams.set("page", String(page));
    requestUrl.searchParams.set("limit", String(limit));

    const response = await fetch(requestUrl.toString(), {
      method: "GET",
      cache: "no-store",
      headers: {
        Accept: "application/json",
        "x-api-key": apiKey,
      },
      redirect: "error",
      signal: AbortSignal.timeout(15000),
    });

    if (!response.ok) {
      const errorBody = await response.text();

      if (process.env.NODE_ENV === "development") {
        console.error("RankOnPilot API error:", {
          status: response.status,
          page,
          message: errorBody
            .replaceAll(apiKey, "[REDACTED]")
            .slice(0, 1000),
        });
      }

      throw new Error(
        `RankOnPilot API failed with HTTP ${response.status} on page ${page}.`
      );
    }

    const payload = await response.json();
    const records = extractRecords(payload);

    if (!records) {
      throw new Error(
        "RankOnPilot returned an unexpected blog response."
      );
    }

    console.log(`RankOnPilot page ${page}:`, {
      received: records.length,
      pagination: payload?.pagination,
      meta: payload?.meta,
    });

    if (records.length === 0) {
      break;
    }

    const responseWebsiteUrl = firstString(
      payload?.website?.url,
      payload?.data?.website?.url
    );

    let newRecords = 0;

    for (const record of records) {
      const article = record?.article ?? record?.post ?? record;

      if (!article || typeof article !== "object") {
        continue;
      }

      const slug = firstString(article.slug);

      if (!slug || seenSlugs.has(slug)) {
        continue;
      }

      seenSlugs.add(slug);
      newRecords++;

      // Validate website when metadata is available
      const recordWebsiteUrl =
        getRecordWebsiteUrl(record) || responseWebsiteUrl;

      if (
        recordWebsiteUrl &&
        normalizedOrigin(recordWebsiteUrl) !== expectedOrigin
      ) {
        continue;
      }

      // Only include published articles
      const status = String(
        record?.status ?? article?.status ?? ""
      )
        .trim()
        .toLowerCase();

      if (status && status !== "published") {
        continue;
      }

      if (
        article.published === false ||
        article.isPublished === false ||
        record.published === false ||
        record.isPublished === false
      ) {
        continue;
      }

      const post = normalizePost(record);

      if (post) {
        allPosts.push(post);
      }
    }

    // Prevent endless requests if the API repeats pages
    if (newRecords === 0) {
      console.warn(
        "RankOnPilot returned duplicate articles. Pagination stopped."
      );

      break;
    }

    const pagination =
      payload?.pagination ??
      payload?.data?.pagination ??
      payload?.meta ??
      payload?.data?.meta ??
      {};

    const totalPages = Number(
      pagination.totalPages ?? payload?.totalPages
    );

    const hasMore =
      pagination.hasMore ?? payload?.hasMore;

    if (
      Number.isFinite(totalPages) &&
      totalPages > 0 &&
      page >= totalPages
    ) {
      break;
    }

    if (hasMore === false) {
      break;
    }

    page++;
  }

  const posts = allPosts.sort(
    (a, b) =>
      (Date.parse(b.dateTime) || 0) -
      (Date.parse(a.dateTime) || 0)
  );

  console.log("Total fetched articles:", posts.length);

  return posts;
}

export async function getBlogPostBySlug(slug) {
  const { apiUrl, endpoint, apiKey, websiteUrl, expectedOrigin } =
    getBlogApiConfig();
  const requestUrl = new URL(endpoint, apiUrl);
  requestUrl.searchParams.set("websiteUrl", websiteUrl);
  requestUrl.searchParams.set("slug", slug);
  requestUrl.searchParams.set("limit", "1");

  const response = await fetch(requestUrl.toString(), {
    method: "GET",
    cache: "no-store",
    headers: {
      Accept: "application/json",
      "x-api-key": apiKey,
    },
    redirect: "error",
    signal: AbortSignal.timeout(15000),
  });

  if (!response.ok) {
    const errorBody = await response.text();

    if (process.env.NODE_ENV === "development") {
      console.error("RankOnPilot API error:", {
        status: response.status,
        slug,
        message: errorBody.replaceAll(apiKey, "[REDACTED]").slice(0, 1000),
      });
    }

    throw new Error(
      `RankOnPilot API failed with HTTP ${response.status} for article ${slug}.`,
    );
  }

  const payload = await response.json();
  const record = findPostRecord(payload, slug);
  if (!record) return null;

  const article = record?.article ?? record?.post ?? record;
  const responseWebsiteUrl = firstString(
    payload?.website?.url,
    payload?.data?.website?.url,
  );
  const recordWebsiteUrl = getRecordWebsiteUrl(record) || responseWebsiteUrl;
  const status = String(record?.status ?? article?.status ?? "")
    .trim()
    .toLowerCase();

  if (
    (recordWebsiteUrl &&
      normalizedOrigin(recordWebsiteUrl) !== expectedOrigin) ||
    (status && status !== "published") ||
    article.published === false ||
    article.isPublished === false ||
    record.published === false ||
    record.isPublished === false
  ) {
    return null;
  }

  return normalizePost(record);
}
