import Link from "next/link";

export const metadata = {
  title: "Terms & Conditions | Coinora",
  description:
    "Read the terms that apply when you visit the Coinora website or use the AI Coin Identifier app.",
};

const sectionClass = "mt-8";
const headingClass = "text-xl font-semibold text-white md:text-2xl";
const paragraphClass = "mt-3 leading-7 text-white/75";
const listClass = "mt-3 list-disc space-y-2 pl-6 leading-7 text-white/75";

export default function TermsPage() {
  return (
    <main className="flex-1 py-12 md:py-16">
      <article className="mycontainer">
        <div className="mx-auto max-w-full">
          <header className="border-b border-white/15 pb-6">
            <h1 className="text-3xl font-bold text-white md:text-4xl">
              Coinora Terms &amp; Conditions
            </h1>
            <p className="mt-3 text-sm text-white/60">
              Last updated: November 30, 2026
            </p>
            <p className={paragraphClass}>
              These terms apply when you visit the Coinora website or use the
              AI Coin Identifier app. By using either service, you agree to
              these terms. If you do not agree, do not use the relevant service.
            </p>
          </header>

          <section className={sectionClass}>
            <h2 className={headingClass}>Using Coinora</h2>
            <p className={paragraphClass}>
              Coinora provides tools for scanning coins, viewing identification
              suggestions and related information, and organizing coin
              discoveries. Features may differ between app versions and may
              change as the service is updated. You are responsible for using
              Coinora lawfully and for keeping your device and app up to date.
            </p>
            <ul className={listClass}>
              <li>Do not use the service to break any applicable law.</li>
              <li>
                Do not interfere with the service, attempt unauthorized access,
                or upload harmful code.
              </li>
              <li>
                Only submit coin images and other material that you have the
                right to use.
              </li>
            </ul>
          </section>

          <section className={sectionClass}>
            <h2 className={headingClass}>Coin images and your content</h2>
            <p className={paragraphClass}>
              You keep your rights to photos and other material you submit.
              When you submit a coin photo, you give Coinora permission to
              receive, host through Cloudinary, and process that image only as
              needed to provide coin scanning, identification, and related app
              features. Do not submit images containing unrelated private or
              sensitive information.
            </p>
            <p className={paragraphClass}>
              Your use of images and other personal information is also covered
              by our{" "}
              <Link
                href="/privacy"
                className="text-[#F4C430] underline underline-offset-4"
              >
                Privacy Policy
              </Link>
              .
            </p>
          </section>

          <section className={sectionClass}>
            <h2 className={headingClass}>Identification results</h2>
            <p className={paragraphClass}>
              Coinora uses image recognition and automated systems to suggest
              possible coin matches and provide general coin information.
              Results can be incomplete or incorrect, and an estimated value
              may not reflect a coin&apos;s actual market price. Results are
              informational only; they are not authentication, grading,
              appraisal, investment, tax, or financial advice. For a valuable
              or disputed coin, consult a qualified numismatic professional
              before making a decision.
            </p>
          </section>

          <section className={sectionClass}>
            <h2 className={headingClass}>Subscriptions and payments</h2>
            <p className={paragraphClass}>
              Some app features may require a paid subscription. The available
              plans, price, billing period, and any trial terms are shown by
              the App Store before purchase and may vary by region. Purchases
              are billed and managed by Apple under its terms. If a
              subscription renews automatically, you can manage or cancel it
              through your Apple Account settings in accordance with the
              App Store&apos;s rules. Refund requests must be made through the
              store that processed the purchase, subject to applicable law.
            </p>
          </section>

          <section className={sectionClass}>
            <h2 className={headingClass}>Third-party services</h2>
            <p className={paragraphClass}>
              Coinora relies on third-party services for certain functions,
              including Cloudinary for cloud image handling and the App Store
              for app distribution and purchases. Those services are governed
              by their own terms and privacy notices. Coinora is not
              responsible for services or websites that it does not operate.
            </p>
          </section>

          <section className={sectionClass}>
            <h2 className={headingClass}>Coinora&apos;s content and software</h2>
            <p className={paragraphClass}>
              Coinora and its licensors retain rights to the app, website,
              branding, design, and materials they provide. We give you a
              personal, limited, non-transferable permission to use Coinora
              for its intended purpose, subject to these terms. Except where
              applicable law allows, you may not copy, sell, redistribute,
              modify, or attempt to reverse engineer the service or its
              software.
            </p>
          </section>

          <section className={sectionClass}>
            <h2 className={headingClass}>Availability and disclaimers</h2>
            <p className={paragraphClass}>
              We work to keep Coinora useful and available, but we cannot
              promise that every feature will always be uninterrupted,
              error-free, or available on every device. To the extent allowed
              by law, the service is provided on an &quot;as available&quot;
              basis. Nothing in these terms removes consumer rights that
              cannot legally be excluded.
            </p>
          </section>

          <section className={sectionClass}>
            <h2 className={headingClass}>Suspension or ending use</h2>
            <p className={paragraphClass}>
              We may restrict access if it is reasonably necessary to protect
              Coinora, its users, or its providers, or to address a serious
              breach of these terms. You can stop using the website or app at
              any time. Uninstalling the app does not automatically cancel an
              App Store subscription; manage that separately through Apple.
            </p>
          </section>

          <section className={sectionClass}>
            <h2 className={headingClass}>Changes to these terms</h2>
            <p className={paragraphClass}>
              We may update these terms when Coinora or applicable requirements
              change. The latest version and its update date will be posted on
              this page. Continued use after an update means you accept the
              revised terms, to the extent allowed by law.
            </p>
          </section>

          <section className={sectionClass}>
            <h2 className={headingClass}>Applicable law</h2>
            <p className={paragraphClass}>
              These terms are governed by the laws of Pakistan, subject to any
              mandatory consumer protections that apply where you live.
            </p>
          </section>

          <section className={sectionClass}>
            <h2 className={headingClass}>Contact Coinora</h2>
            <p className={paragraphClass}>
              Questions about these terms? Email{" "}
              <a
                href="mailto:support@coinora.com"
                className="text-[#F4C430] underline underline-offset-4"
              >
                support@coinora.com
              </a>{" "}
              or call +92 (300) 1234 968.
            </p>
          </section>
        </div>
      </article>
    </main>
  );
}
