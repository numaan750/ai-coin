import Image from "next/image";

export default function AboutUs() {
  return (
    <section className="bg-[#222] py-12 md:py-16">
      <div className="mycontainer">
        <h2 className="text-center text-[28px] font-bold text-white md:text-[32px]">
          About Us
        </h2>
        <p className="mt-3 text-center text-base text-white md:text-[18px]">
          Helping curious minds discover the story behind every coin.
        </p>

        <div className="mt-10 grid items-center gap-8 md:grid-cols-2 md:gap-12 lg:grid-cols-[1fr_1.1fr]">
          <Image
            src="/home-images/About-Us.png"
            alt="Old gold coins on a wooden box"
            width={600}
            height={520}
            sizes="(max-width: 768px) 92vw, 45vw"
            className="h-auto w-full rounded-[30px]"
          />

          <div>
            <p className="text-[12px] md:text-[14px] font-semibold uppercase text-[#F4C430]">
              Our Mission
            </p>

            <h3 className="mt-3 text-2xl font-bold leading-snug text-white md:text-[32px]">
              Every coin has a story.
              <br />
              We help you uncover it.
            </h3>

            <p className="md:max-w-[650px] mt-4 text-base leading-relaxed text-[#D1D1D1] md:text-[18px]">
              AI Coin Identifier brings coin discovery closer to everyone. From
              your first find to a growing collection, explore the history and
              details behind the coins in your hands.
            </p>

            <h4 className="md:max-w-[650px] mt-6 text-base font-semibold text-[#F4C430] md:text-[18px]">
              Built for curiosity. Designed for collectors.
            </h4>

            <p className="mt-3 text-base leading-relaxed text-[#D1D1D1] md:text-[18px]">
              Identify with a photo, learn about your discoveries, and keep
              exploring — one coin at a time.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
