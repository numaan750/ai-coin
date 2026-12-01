import { createHmac, timingSafeEqual } from "node:crypto";
import { revalidatePath } from "next/cache";

function constantTimeMatch(receivedValue, expectedValue) {
  const received = Buffer.from(receivedValue);
  const expected = Buffer.from(expectedValue);
  return (
    received.length === expected.length &&
    timingSafeEqual(received, expected)
  );
}

function hasValidBearerToken(request, expectedToken) {
  const authorization = request.headers.get("authorization") ?? "";
  const match = authorization.match(/^Bearer\s+(.+)$/i);
  return match ? constantTimeMatch(match[1], expectedToken) : false;
}

function hasValidSignature(rawBody, signature, secret) {
  if (!/^[a-f0-9]{64}$/i.test(signature)) return false;

  const received = Buffer.from(signature, "hex");
  const expected = createHmac("sha256", secret).update(rawBody).digest();
  return (
    received.length === expected.length &&
    timingSafeEqual(received, expected)
  );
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

export async function POST(request) {
  const secret = process.env.RANKONPILOT_WEBHOOK_SECRET;
  const bearerToken = process.env.RANKONPILOT_WEBHOOK_BEARER_TOKEN;
  const websiteUrl = process.env.RANKONPILOT_WEBSITE_URL;

  if (!secret || !bearerToken || !websiteUrl) {
    console.error("RankOnPilot webhook authentication is not configured.");
    return Response.json({ error: "Webhook is not configured." }, { status: 500 });
  }

  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > 2_000_000) {
    return Response.json({ error: "Payload is too large." }, { status: 413 });
  }

  const rawBody = await request.text();
  if (Buffer.byteLength(rawBody, "utf8") > 2_000_000) {
    return Response.json({ error: "Payload is too large." }, { status: 413 });
  }

  if (!hasValidBearerToken(request, bearerToken)) {
    return Response.json({ error: "Unauthorized." }, { status: 401 });
  }

  const signature = request.headers.get("x-rankonpilot-signature") ?? "";
  if (!hasValidSignature(rawBody, signature, secret)) {
    return Response.json({ error: "Invalid signature." }, { status: 401 });
  }

  let payload;
  try {
    payload = JSON.parse(rawBody);
  } catch {
    return Response.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const article = payload?.article;
  const slug = article?.slug;
  if (
    payload?.event !== "article.publish" ||
    !["published", "draft"].includes(payload?.status) ||
    typeof slug !== "string" ||
    !/^[a-z0-9][a-z0-9_-]{0,199}$/i.test(slug)
  ) {
    return Response.json({ error: "Invalid article event." }, { status: 400 });
  }

  if (
    !normalizedOrigin(payload?.website?.url) ||
    normalizedOrigin(payload.website.url) !== normalizedOrigin(websiteUrl)
  ) {
    return Response.json({ error: "Website does not match." }, { status: 403 });
  }

  revalidatePath("/blog");
  revalidatePath(`/blog/${slug}`);

  const externalUrl = new URL(
    `/blog/${encodeURIComponent(slug)}`,
    websiteUrl,
  ).toString();

  return Response.json({ ok: true, externalUrl });
}
