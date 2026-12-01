import Image from "next/image";

const featureIcons = [
  "/home-images/IdentifyCoin.png",
  "/home-images/GetInsight.png",
  "/home-images/ExploreCoin.png",
];

export default function Features({ content }) {
  return (
    <section className="relative overflow-hidden bg-[#1f1f1f] py-12 md:py-16">
      <div className="pointer-events-none absolute bottom-0 left-[6%] right-0 h-[60%]">
        <svg
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="h-full w-full"
        >
          <path
            d="M 0 320 C 120 130, 350 200, 650 130 S 1150 45, 1440 0 L 1440 320 Z"
            fill="#D4AF37"
            fillOpacity="0.12"
          />
        </svg>
      </div>
      <div className="mycontainer relative">
        <h2 className="text-center text-[28px] font-bold text-white md:text-[32px]">
          {content.title}
        </h2>
        <p className="mx-auto mt-3 max-w-[800px] text-center text-base leading-relaxed text-gray-300 md:text-[18px]">
          {content.description}
        </p>

        <div className="mx-auto mt-16 grid max-w-[1000px] gap-x-6 gap-y-14 md:grid-cols-3">
          {content.items.map(({ title, description }, index) => (
            <article
              key={title}
              className="relative px-6 pb-8 pt-14 text-center"
            >
              <div className="absolute inset-0 rounded-2xl border border-[#FFFFFF33] bg-[#0000004D] [mask-image:radial-gradient(circle_at_50%_0,transparent_40px,#000_41px)]" />
              <div className="absolute left-1/2 top-0 flex h-[68px] w-[68px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#E5B22E] bg-[#3a3120]">
                <Image
                  src={featureIcons[index]}
                  alt=""
                  width={60}
                  height={60}
                  sizes="60px"
                  aria-hidden="true"
                />
              </div>
              <h3 className="relative text-lg font-semibold leading-snug text-white md:text-xl">
                {title}
              </h3>
              <p className="relative mt-3 text-base leading-relaxed text-white/70">
                {description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
