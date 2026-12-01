import nodemailer from "nodemailer";
import { verifyCaptchaAnswer } from "../../../lib/contactCaptcha";

const fieldLimits = {
  firstName: 80,
  lastName: 80,
  email: 254,
  phone: 40,
  subject: 200,
  message: 5000,
};

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (character) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[character];
  });
}

export async function POST(request) {
  let submittedFields;

  try {
    submittedFields = await request.json();
  } catch {
    return Response.json({ error: "Please submit a valid form." }, { status: 400 });
  }

  const fields = {};
  for (const [field, maxLength] of Object.entries(fieldLimits)) {
    const value = submittedFields?.[field];
    if (typeof value !== "string" || !value.trim() || value.length > maxLength) {
      return Response.json(
        { error: "Please complete all fields and check their length." },
        { status: 400 },
      );
    }
    fields[field] = value.trim();
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) {
    return Response.json({ error: "Please enter a valid email address." }, { status: 400 });
  }

  const email = process.env.SMTP_EMAIL;
  const appPassword = process.env.SMTP_APP_PASSWORD;
  const captchaSecret = process.env.CAPTCHA_SECRET;

  if (!email || !appPassword || !captchaSecret) {
    console.error("Contact form email or CAPTCHA is not configured.");
    return Response.json(
      {
        error:
          "The contact form is temporarily unavailable. Please try again later.",
      },
      { status: 500 },
    );
  }

  if (
    !verifyCaptchaAnswer(
      submittedFields?.captchaToken,
      submittedFields?.captchaAnswer,
      captchaSecret,
    )
  ) {
    return Response.json(
      { error: "The security code is incorrect or expired. Please try again." },
      { status: 400 },
    );
  }

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: { user: email, pass: appPassword },
    });

    const name = `${fields.firstName} ${fields.lastName}`;
    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(fields.email);
    const safePhone = escapeHtml(fields.phone);
    const safeSubject = escapeHtml(fields.subject);
    const safeMessage = escapeHtml(fields.message);

    await transporter.sendMail({
      from: { name: "Coinora Website", address: email },
      to: email,
      replyTo: fields.email,
      subject: `New Website Inquiry: ${fields.subject} | Coinora`,
      text: [
        "NEW WEBSITE CONTACT SUBMISSION",
        "Coinora",
        "",
        `Name: ${name}`,
        `Email: ${fields.email}`,
        `Phone: ${fields.phone}`,
        `Subject: ${fields.subject}`,
        "",
        fields.message,
        "",
        "Submitted via the Coinora website contact form.",
      ].join("\n"),
      html: `
        <div style="margin:0;padding:32px 16px;background-color:#f3f4f6;font-family:Arial,Helvetica,sans-serif;color:#222222;">
          <div style="max-width:640px;margin:0 auto;background-color:#ffffff;border:1px solid #e5e7eb;border-radius:12px;overflow:hidden;">
            <div style="padding:24px 32px;background-color:#171717;border-bottom:4px solid #f4c430;">
              <p style="margin:0;color:#f4c430;font-size:12px;font-weight:bold;letter-spacing:2px;text-transform:uppercase;">Coinora Website</p>
              <h1 style="margin:10px 0 0;color:#ffffff;font-size:22px;line-height:1.35;">New contact form submission</h1>
            </div>
            <div style="padding:28px 32px;">
              <p style="margin:0 0 20px;color:#555555;font-size:14px;line-height:1.6;">A visitor has sent a new inquiry through the Coinora website.</p>
              <table role="presentation" style="width:100%;border-collapse:collapse;font-size:14px;">
                <tr>
                  <td style="width:120px;padding:12px 0;border-bottom:1px solid #eeeeee;color:#777777;">Name</td>
                  <td style="padding:12px 0;border-bottom:1px solid #eeeeee;color:#222222;font-weight:600;">${safeName}</td>
                </tr>
                <tr>
                  <td style="padding:12px 0;border-bottom:1px solid #eeeeee;color:#777777;">Email</td>
                  <td style="padding:12px 0;border-bottom:1px solid #eeeeee;"><a href="mailto:${safeEmail}" style="color:#8a6b00;text-decoration:none;">${safeEmail}</a></td>
                </tr>
                <tr>
                  <td style="padding:12px 0;border-bottom:1px solid #eeeeee;color:#777777;">Phone</td>
                  <td style="padding:12px 0;border-bottom:1px solid #eeeeee;color:#222222;">${safePhone}</td>
                </tr>
                <tr>
                  <td style="padding:12px 0;color:#777777;">Subject</td>
                  <td style="padding:12px 0;color:#222222;font-weight:600;">${safeSubject}</td>
                </tr>
              </table>
              <div style="margin-top:24px;padding:18px 20px;background-color:#f8f8f6;border-left:3px solid #f4c430;border-radius:4px;">
                <p style="margin:0 0 8px;color:#777777;font-size:12px;font-weight:bold;letter-spacing:1px;text-transform:uppercase;">Message</p>
                <p style="margin:0;color:#333333;font-size:14px;line-height:1.7;white-space:pre-wrap;">${safeMessage}</p>
              </div>
            </div>
            <div style="padding:16px 32px;background-color:#fafafa;border-top:1px solid #eeeeee;color:#888888;font-size:12px;">
              Submitted via the Coinora website contact form.
            </div>
          </div>
        </div>
      `,
    });

    return Response.json({ message: "Your message has been sent." });
  } catch (error) {
    console.error("Failed to send contact form email:", error);
    return Response.json(
      { error: "We couldn't send your message. Please try again later." },
      { status: 500 },
    );
  }
}
