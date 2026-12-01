import Image from "next/image";

export default function AboutUs({ content }) {
  return (
    <section className="bg-[#222] py-12 md:py-16">
      <div className="mycontainer">
        <h2 className="text-center text-[28px] font-bold text-white md:text-[32px]">
          {content.title}
        </h2>
        <p className="mt-3 text-center text-base text-white md:text-[18px]">
          {content.intro}
        </p>

        <div className="mt-10 grid items-center gap-8 md:grid-cols-2 md:gap-12 lg:grid-cols-[1fr_1.1fr]">
          <Image
            src="/home-images/About-Us.png"
            alt={content.imageAlt}
            width={600}
            height={520}
            sizes="(max-width: 768px) 92vw, 45vw"
            className="h-auto w-full rounded-[30px]"
          />

          <div>
            <p className="text-[12px] md:text-[14px] font-semibold uppercase text-[#F4C430]">
              {content.eyebrow}
            </p>

            <h3 className="mt-3 text-2xl font-bold leading-snug text-white md:text-[32px]">
              {content.heading}
              <br />
              {content.headingSecondLine}
            </h3>

            <p className="md:max-w-[650px] mt-4 text-base leading-relaxed text-[#D1D1D1] md:text-[18px]">
              {content.paragraph}
            </p>

            <h4 className="md:max-w-[650px] mt-6 text-base font-semibold text-[#F4C430] md:text-[18px]">
              {content.highlight}
            </h4>

            <p className="mt-3 text-base leading-relaxed text-[#D1D1D1] md:text-[18px]">
              {content.closing}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
