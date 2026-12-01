export const metadata = {
  title: "Privacy Policy | Coinora",
  description:
    "Learn how Coinora handles coin images, contact details, and technical information when you use our website and coin identification app.",
};

const sectionClass = "mt-8";
const headingClass = "text-xl font-semibold text-white md:text-2xl";
const paragraphClass = "mt-3 leading-7 text-white/75";

export default function PrivacyPage() {
  return (
    <main className="flex-1 py-12 md:py-16">
      <article className="mycontainer ">
        <div className="mx-auto max-w-full">
          <header className="border-b border-white/15 pb-6">
            <h1 className="text-3xl font-bold text-white md:text-4xl">
              Coinora Privacy Policy
            </h1>
            <p className="mt-3 text-sm text-white/60">
              Last updated: November 30, 2026
            </p>
            <p className={paragraphClass}>
              This notice explains how Coinora handles information when you
              visit our website or use the AI Coin Identifier app. It covers
              information you choose to submit, coin images used for
              identification, and technical information needed to operate and
              protect the service.
            </p>
          </header>

          <section className={sectionClass}>
            <h2 className={headingClass}>Information Coinora handles</h2>
            <h3 className="mt-5 text-lg font-semibold text-white">
              Coin photos and collection features
            </h3>
            <p className={paragraphClass}>
              When you submit a coin photo for identification, the image is
              uploaded to Cloudinary as part of Coinora&apos;s cloud image
              handling. The image is used to provide coin scanning and
              identification features. Images and related scan information may
              be handled according to the storage settings for Coinora&apos;s
              Cloudinary account. Do not upload images that contain unrelated
              personal or sensitive information.
            </p>
            <p className={paragraphClass}>
              Coinora currently does not require an account or sign-in. Some app
              features may let you keep a collection or view scan history; how
              that information is stored depends on the feature and app
              version.
            </p>

            <h3 className="mt-5 text-lg font-semibold text-white">
              Contact messages
            </h3>
            <p className={paragraphClass}>
              If you use the website contact form, we receive the name, email
              address, phone number, subject, and message you enter. The form
              sends this information to our support email through our email
              provider so we can respond and manage your request.
            </p>

            <h3 className="mt-5 text-lg font-semibold text-white">
              Technical and security information
            </h3>
            <p className={paragraphClass}>
              Website hosting and security systems may process basic technical
              details, such as your IP address, browser, requested page, and
              request time, to deliver the site, diagnose errors, and prevent
              abuse. The contact form also uses a short-lived security
              challenge to reduce automated spam submissions.
            </p>

            <h3 className="mt-5 text-lg font-semibold text-white">
              Analytics, advertising, and diagnostics
            </h3>
            <p className={paragraphClass}>
              The website source currently has no analytics or advertising
              integration configured. We have not verified which analytics,
              advertising, or crash-reporting tools may be present in each
              mobile app version. We will update this policy if those app
              integrations are confirmed or changed.
            </p>
          </section>

          <section className={sectionClass}>
            <h2 className={headingClass}>How we use information</h2>
            <p className={paragraphClass}>
              Coinora uses information to provide coin identification, operate
              collection and scan-history features, answer support requests,
              maintain service security, fix technical problems, and meet legal
              obligations. We do not use contact-form details to identify coins.
            </p>
          </section>

          <section className={sectionClass}>
            <h2 className={headingClass}>Service providers and sharing</h2>
            <p className={paragraphClass}>
              We use service providers when needed to run Coinora. This
              currently includes Cloudinary for cloud image handling, an email
              provider for contact messages, and website hosting and security
              providers. These providers handle information to deliver their
              services to Coinora and under their own privacy terms.
            </p>
            <p className={paragraphClass}>
              If you buy an app subscription, payment is handled through the
              relevant app store. Coinora does not receive your complete
              payment-card number from that purchase. We may also disclose
              information if required by law or when reasonably necessary to
              protect users, the service, or our legal rights.
            </p>
            <p className={paragraphClass}>
              Service providers may process information in countries other than
              your own. The protections and laws in those locations may differ
              from the rules where you live.
            </p>
          </section>

          <section className={sectionClass}>
            <h2 className={headingClass}>Retention and deletion</h2>
            <p className={paragraphClass}>
              We keep information only for as long as it is needed for the
              purposes described in this policy, to provide features you use,
              or to meet legal and security requirements. Cloud photo retention
              depends on the storage settings configured for Coinora&apos;s
              Cloudinary account. Support messages may remain in our email
              mailbox while we handle your request and any necessary follow-up.
              The contact-form security challenge expires after five minutes.
            </p>
            <p className={paragraphClass}>
              To ask us to access, correct, or delete information you submitted,
              contact us using the details below. We will review the request
              and delete information we control when we no longer need to keep
              it, subject to legal requirements and provider backup systems.
            </p>
          </section>

          <section className={sectionClass}>
            <h2 className={headingClass}>Security</h2>
            <p className={paragraphClass}>
              We use reasonable safeguards to protect information handled by
              Coinora. No online transmission or storage method can be
              guaranteed completely secure, so please avoid sending sensitive
              information through the contact form or in coin photos.
            </p>
          </section>

          <section className={sectionClass}>
            <h2 className={headingClass}>Children&apos;s privacy</h2>
            <p className={paragraphClass}>
              Coinora is for people interested in coins and collecting. A
              parent or guardian should supervise a child&apos;s use of the app
              and should not submit a child&apos;s personal information through
              the website contact form. If you believe a child has sent us
              personal information, contact us and we will review the request.
            </p>
          </section>

          <section className={sectionClass}>
            <h2 className={headingClass}>Third-party links</h2>
            <p className={paragraphClass}>
              Our website or app may link to services we do not operate, such as
              an app store. Their privacy practices are governed by their own
              policies, so please review those policies before using their
              services.
            </p>
          </section>

          <section className={sectionClass}>
            <h2 className={headingClass}>Changes to this policy</h2>
            <p className={paragraphClass}>
              We may revise this policy when Coinora&apos;s features, providers,
              or legal requirements change. The latest version and its update
              date will be posted on this page.
            </p>
          </section>

          <section className={sectionClass}>
            <h2 className={headingClass}>Contact Coinora</h2>
            <p className={paragraphClass}>
              For privacy questions or requests, email{" "}
              <a
                href="mailto:support@coinora.com"
                className="text-[#F4C430] underline underline-offset-4"
              >
                support@coinora.com
              </a>{" "}
              or write to Coinora, Faisalabad, Pakistan. You can also call +92
              (300) 1234 968.
            </p>
          </section>
        </div>
      </article>
    </main>
  );
}