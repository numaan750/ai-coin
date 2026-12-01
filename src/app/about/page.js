import Image from "next/image";
import { FaApple } from "react-icons/fa";

export const metadata = {
  title: "About Coinora | AI Coin Identifier",
  description:
    "Learn how Coinora helps coin collectors identify, explore, and organize their discoveries.",
};

export default function AboutPage() {
  return (
    <main className="flex-1">
      <section className="bg-[#222222] pt-14 md:pt-20">
        <div className="mycontainer text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#F4C430]">
            About Coinora
          </p>
          <h1 className="mx-auto mt-4 max-w-4xl text-3xl font-bold text-white md:text-5xl">
            Discover the stories behind the coins you collect
          </h1>
          <p className="mx-auto mt-5 max-w-3xl text-base leading-relaxed text-white/75 md:text-lg">
            Coinora brings AI-assisted coin discovery into one simple
            experience: scan a coin, explore useful details, and keep track of
            the pieces that make your collection yours.
          </p>
        </div>
      </section>

      <section className="bg-[#222222] py-12 md:py-16">
        <div className="mycontainer grid items-center gap-8 md:grid-cols-2 md:gap-12">
          <Image
            src="/home-images/About-Us.png"
            alt="Coins representing the stories collectors discover"
            width={600}
            height={520}
            sizes="(max-width: 768px) 92vw, 45vw"
            className="h-auto w-full rounded-[30px]"
          />
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-[#F4C430]">
              Our purpose
            </p>
            <h2 className="mt-3 text-2xl font-bold leading-snug text-white md:text-3xl">
              Make coin discovery easier for everyone
            </h2>
            <p className="mt-4 leading-relaxed text-white/75">
              A coin can carry clues about its design, country, era, and
              history. Coinora is made for collectors, learners, and curious
              people who want a helpful place to begin exploring those clues.
            </p>
            <p className="mt-4 leading-relaxed text-white/75">
              Our goal is to make the first step simple while giving you room
              to keep learning as your interest and collection grow.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#111111] py-12 md:py-16">
        <div className="mycontainer">
          <h2 className="text-center text-2xl font-bold text-white md:text-3xl">
            What you can do with Coinora
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-center leading-relaxed text-white/70">
            Tools to help you move from a coin photo to a more organized
            discovery.
          </p>
          <div className="mt-9 grid gap-5 md:grid-cols-3">
            <article className="rounded-2xl border border-white/10 bg-[#222222] p-6">
              <h3 className="text-lg font-semibold text-[#F4C430]">
                Identify from a photo
              </h3>
              <p className="mt-3 leading-relaxed text-white/75">
                Scan or upload a clear coin image and review AI-generated
                identification suggestions based on visible details.
              </p>
            </article>
            <article className="rounded-2xl border border-white/10 bg-[#222222] p-6">
              <h3 className="text-lg font-semibold text-[#F4C430]">
                Explore coin details
              </h3>
              <p className="mt-3 leading-relaxed text-white/75">
                Learn more about a coin&apos;s appearance, classification,
                possible origin, and background in one place.
              </p>
            </article>
            <article className="rounded-2xl border border-white/10 bg-[#222222] p-6">
              <h3 className="text-lg font-semibold text-[#F4C430]">
                Keep discoveries together
              </h3>
              <p className="mt-3 leading-relaxed text-white/75">
                Use collection and scan-history features to revisit coins and
                organize the discoveries you want to remember.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="bg-[#222222] py-12 md:py-16">
        <div className="mycontainer">
          <h2 className="text-center text-2xl font-bold text-white md:text-3xl">
            From scan to discovery
          </h2>
          <div className="mt-9 grid gap-5 md:grid-cols-3">
            {[
              {
                number: "01",
                title: "Capture",
                description: "Take or choose a clear photo of the coin.",
              },
              {
                number: "02",
                title: "Review",
                description:
                  "Let Coinora analyze visible features and suggest possible matches.",
              },
              {
                number: "03",
                title: "Explore",
                description:
                  "Read the available details and save discoveries you want to revisit.",
              },
            ].map((step) => (
              <article
                key={step.number}
                className="rounded-2xl border border-white/10 bg-[#1a1a1a] p-6"
              >
                <span className="text-sm font-bold tracking-wider text-[#F4C430]">
                  {step.number}
                </span>
                <h3 className="mt-2 text-xl font-semibold text-white">
                  {step.title}
                </h3>
                <p className="mt-3 leading-relaxed text-white/75">
                  {step.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* <section className="bg-[#111111] py-12 md:py-16">
        <div className="mycontainer mx-auto max-w-3xl text-center">
          <h2 className="text-2xl font-bold text-white md:text-3xl">
            AI is a guide, not a final appraisal
          </h2>
          <p className="mt-4 leading-relaxed text-white/75">
            Image quality and the details visible in a photo can affect
            identification results. Coinora&apos;s suggestions and estimated
            information are for general learning and discovery; they are not
            professional authentication, grading, or financial advice. For
            decisions about a valuable coin, consult a qualified numismatic
            professional.
          </p>
          <a
            href="https://apps.apple.com/pk/app/coin-identifier-coinora/id6755302284"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#E5B22E] px-4 py-2 text-base font-semibold text-black"
          >
            <FaApple aria-hidden="true" />
            Get The App
          </a>
        </div>
      </section> */}
    </main>
  );
}
