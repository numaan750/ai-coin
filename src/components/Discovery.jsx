import Image from "next/image";

const smallImages = [
  "/home-images/AI-Powered Coin Discovery-1.png",
  "/home-images/AI-Powered Coin Discovery-2.png",
  "/home-images/AI-Powered Coin Discovery-3.png",
  "/home-images/AI-Powered Coin Discovery-4.png",
];

export default function Discovery() {
  return (
    <section className="bg-[#222222] py-12 md:py-16">
      <div className="mycontainer">
        <h2 className="text-center text-[28px] font-bold text-white md:text-[32px]">
          AI-Powered Coin Discovery
        </h2>
        <p className="mx-auto mt-3 max-w-[650px] text-center text-base text-white md:text-[18px]">
          Discover rare, historical, and modern coins with smart AI
          categorization. Search, scan, and learn—AI makes coin discovery
          effortless.
        </p>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 xl:gap-5 md:grid-cols-[1.8fr_1fr_1fr]">
          <Image
            src="/home-images/AI-Powered-Coin-Discovery.png"
            alt="Hands holding gold coins"
            width={600}
            height={700}
            sizes="(max-width: 767px) 92vw, 50vw"
            className="col-span-2 h-auto w-full rounded-[28px] border border-[#FFFFFF80] md:col-span-1 md:row-span-2"
          />

          {smallImages.map((src) => (
            <Image
              key={src}
              src={src}
              alt="Coin"
              width={400}
              height={400}
              sizes="(max-width: 767px) 45vw, 24vw"
              className="h-auto w-full rounded-[28px] border border-[#FFFFFF80]"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
