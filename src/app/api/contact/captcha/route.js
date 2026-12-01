import { createCaptchaChallenge } from "../../../../lib/contactCaptcha";

export async function GET() {
  const secret = process.env.CAPTCHA_SECRET;
  if (!secret) {
    console.error("Contact form CAPTCHA is not configured.");
    return Response.json(
      { error: "The security check is temporarily unavailable." },
      { status: 500 },
    );
  }

  return Response.json(createCaptchaChallenge(secret), {
    headers: { "Cache-Control": "no-store" },
  });
}
