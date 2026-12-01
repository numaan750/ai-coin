import Image from "next/image";
import { FaWandMagicSparkles } from "react-icons/fa6";

export default function Hero() {
  return (
    <div className="bg-[#111111]">
    <section className="mycontainer relative overflow-hidden ">
      <Image
        src="/home-images/hero-back-imag.png"
        alt=""
        fill
        priority
        sizes="100vw"
        aria-hidden="true"
        className="pointer-events-none object-cover object-center"
      />

      <div className="relative grid items-center gap-16 pt-[120px] md:grid-cols-2 md:pt-[144px]">
        <div className="md:-mt-10 lg:-mt-16">
          <h1 className="text-4xl font-bold leading-tight text-white sm:text-5xl xl:text-[65px]">
            AI Coin Identifier: Discover the Story Behind Every Coin
          </h1>

          <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/85 sm:text-xl xl:text-2xl">
            AI Coin Identifier helps you identify coins from a photo, explore
            useful details, and learn more about old, rare, and modern coins.
          </p>

          <a
            href="https://apps.apple.com/pk/app/coin-identifier-coinora/id6755302284"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#FFC93C] px-5 py-3 text-[16px] font-bold uppercase text-black"
          >
            Download AI Coin Identifier
            <FaWandMagicSparkles aria-hidden="true" />
          </a>
        </div>

        <div className="flex ">
          <Image
            src="/home-images/Discover-the-Hidden-Value-of-Coin.png"
            alt="Identify coins with AI Coin Identifier"
            width={600}
            height={600}
            priority
            sizes="(max-width: 768px) 92vw, 50vw"
            className="h-auto w-full max-w-full"
          />
        </div>
      </div>
    </section>
    </div>
  );
}
