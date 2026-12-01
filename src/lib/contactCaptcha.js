import { createHmac, randomInt, timingSafeEqual } from "node:crypto";

const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789";
const challengeLifetime = 5 * 60 * 1000;

function createCaptchaImage(answer) {
  const characters = answer
    .split("")
    .map((character, index) => {
      const x = 30 + index * 50;
      const y = randomInt(43, 58);
      const rotation = randomInt(-15, 16);
      const color = index % 2 === 0 ? "#F4C430" : "#FFFFFF";
      return `<text x="${x}" y="${y}" fill="${color}" transform="rotate(${rotation} ${x} ${y})">${character}</text>`;
    })
    .join("");
  const noise = Array.from({ length: 6 }, () => {
    const x1 = randomInt(0, 300);
    const y1 = randomInt(0, 70);
    const x2 = randomInt(0, 300);
    const y2 = randomInt(0, 70);
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" />`;
  }).join("");
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="300" height="70" viewBox="0 0 300 70">
      <rect width="300" height="70" rx="12" fill="#3a3a3a" />
      <g stroke="#FFFFFF" stroke-opacity=".3" stroke-width="2">${noise}</g>
      <g font-family="Arial, sans-serif" font-size="35" font-weight="700">${characters}</g>
    </svg>
  `;

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

export function createCaptchaChallenge(secret) {
  const answer = Array.from(
    { length: 5 },
    () => alphabet[randomInt(alphabet.length)],
  ).join("");
  const payload = Buffer.from(
    JSON.stringify({ answer, expiresAt: Date.now() + challengeLifetime }),
  ).toString("base64url");
  const signature = createHmac("sha256", secret)
    .update(payload)
    .digest("base64url");

  return {
    token: `${payload}.${signature}`,
    image: createCaptchaImage(answer),
  };
}

export function verifyCaptchaAnswer(token, answer, secret) {
  if (typeof token !== "string" || typeof answer !== "string" || !secret) {
    return false;
  }

  const [payload, signature, ...extraParts] = token.split(".");
  if (!payload || !signature || extraParts.length > 0) {
    return false;
  }

  const expectedSignature = createHmac("sha256", secret)
    .update(payload)
    .digest();
  const providedSignature = Buffer.from(signature, "base64url");
  if (
    expectedSignature.length !== providedSignature.length ||
    !timingSafeEqual(expectedSignature, providedSignature)
  ) {
    return false;
  }

  try {
    const challenge = JSON.parse(
      Buffer.from(payload, "base64url").toString("utf8"),
    );
    const submittedAnswer = answer.trim();

    if (
      typeof challenge.answer !== "string" ||
      !/^[A-HJ-NP-Za-hj-np-z2-9]{5}$/.test(submittedAnswer) ||
      challenge.expiresAt < Date.now()
    ) {
      return false;
    }

    const expectedAnswer = Buffer.from(challenge.answer);
    const providedAnswer = Buffer.from(submittedAnswer);
    return (
      expectedAnswer.length === providedAnswer.length &&
      timingSafeEqual(expectedAnswer, providedAnswer)
    );
  } catch {
    return false;
  }
}
