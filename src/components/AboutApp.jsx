import Image from "next/image";
import { FaApple } from "react-icons/fa";

export default function AboutApp() {
  return (
    <section className="relative overflow-hidden bg-[#111111] pt-12 md:pt-16">
      <svg
        viewBox="0 0 1440 600"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-[78%] w-full"
      >
        <path
          d="M0 110
       C110 -45, 245 20, 340 130
       C450 250, 540 410, 680 340
       C810 280, 870 90, 1050 150
       C1230 210, 1320 190, 1440 0
       L1440 600
       L0 600
       Z"
          fill="#1E1B12"
        />
      </svg>
      <div className="mycontainer relative">
        <p className="text-center text-sm font-bold uppercase tracking-[0.18em] text-[#F4C430]">
          AI coin identification app
        </p>
        <h2 className="mt-3 text-center text-[28px] font-bold text-white md:text-[32px]">
          What Is an AI Coin Identifier?
        </h2>
        <p className="mx-auto mt-4 max-w-[850px] text-center text-base leading-relaxed text-white/80 md:text-[18px]">
          An AI coin identifier is a coin identification app that analyzes a
          photo and uses visible details—such as symbols, portraits, lettering,
          shape, and color—to suggest possible matches and helpful coin
          information.
        </p>
        <p className="mx-auto mt-3 max-w-[850px] text-center text-base leading-relaxed text-white/80 md:text-[18px]">
          Coinora turns your phone into an AI coin scanner, giving collectors,
          beginners, and curious finders a simple place to start researching a
          coin without manually searching through hundreds of references.
        </p>

        <h3 className="mt-6 text-center text-xl font-bold text-white md:text-2xl">
          Identify your next coin with Coinora
        </h3>

        <div className="mt-4 flex flex-wrap justify-center gap-4">
          <a
            href="https://apps.apple.com/pk/app/coin-identifier-coinora/id6755302284"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-xl bg-[#E5B22E] px-5 py-3 text-[16px] font-semibold text-black transition hover:brightness-110"
          >
            <FaApple aria-hidden="true" />
            Download for iPhone
          </a>
        </div>
        <div className="relative mt-10 md:mt-16">
          <Image
            src="/home-images/About-AI-Coin-Identifier.png"
            alt="AI Coin Identifier app screens showing coin identification features"
            width={1200}
            height={600}
            sizes="(max-width: 768px) 106vw, 90vw"
            className="block h-auto w-full max-md:relative max-md:left-1/2 max-md:w-[115%] max-md:max-w-none max-md:-translate-x-1/2"
          />
          <div className="relative -mt-[5%]" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
