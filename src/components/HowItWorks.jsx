import Image from "next/image";

const steps = [
  {
    number: 1,
    title: "Photograph",
    text: "Take or upload a clear photo of the front of your coin.",
    mobile: "self-start ml-4 sm:ml-16",
    position: "lg:left-[33%] lg:top-[40%]",
  },
  {
    number: 2,
    title: "Analyze",
    text: "The AI reviews visible designs, text, shape, and color.",
    mobile: "self-end mr-4 sm:mr-16",
    position: "lg:left-[58%] lg:top-[55%]",
  },
  {
    number: 3,
    title: "Explore",
    text: "Review possible matches, coin details, and estimated information.",
    mobile: "self-start ml-4 sm:ml-16",
    position: "lg:left-[81%] lg:top-[25%]",
  },
];

export default function HowItWorks() {
  return (
    <section className="relative overflow-hidden bg-[#111] py-12 md:py-16">
      <div className="mycontainer relative">
        <h2 className="text-center text-[28px] font-bold text-white md:text-[32px]">
          How the AI Coin Identifier Works
        </h2>
        <p className="mx-auto mt-3 max-w-[650px] text-center text-base leading-relaxed text-white/80 md:text-[18px]">
          Wondering how to identify a coin from a photo? Coinora guides you
          through three clear steps.
        </p>

        <div className="relative isolate mt-10 flex flex-col items-center gap-10 lg:block lg:h-[420px]">
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="absolute inset-0 h-full w-full lg:hidden"
          >
            <path
              d="M25 16 C25 30, 75 22, 75 50 C75 75, 25 70, 25 84"
              fill="none"
              stroke="#F4C430"
              strokeWidth="3"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
          </svg>

          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="absolute inset-0 hidden h-full w-full lg:block"
          >
            <path
              d="M33 40 C45 40, 46 55, 58 55 C70 55, 69 25, 81 25 C90 25, 94 30, 100 30"
              fill="none"
              stroke="#F4C430"
              strokeWidth="3"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
          </svg>

          {steps.map((step) => (
            <article
              key={step.number}
              className={`relative z-10 flex h-[190px] w-[190px] flex-col items-center justify-center rounded-full border-8 border-[#443D2A] bg-[#FFE89E] px-4 text-center lg:absolute lg:m-0 lg:-translate-x-1/2 lg:-translate-y-1/2 ${step.mobile} ${step.position}`}
            >
              <span className="rounded-full bg-[#F4C430] px-3 py-1 text-sm font-semibold text-black">
                Step {step.number}
              </span>
              <h3 className="mt-2 text-[18px] font-extrabold text-[#1c1c1c]">
                {step.title}
              </h3>
              <p className="mt-1 max-w-[155px] text-[14px] leading-snug text-[#222222]">
                {step.text}
              </p>
            </article>
          ))}

          <Image
            src="/home-images/Coin-Identification-Made-Effortless.png"
            alt=""
            width={400}
            height={500}
            sizes="440px"
            aria-hidden="true"
            className="pointer-events-none absolute hidden h-auto max-w-none lg:left-[33%] lg:top-[42%] lg:block lg:w-[440px] lg:translate-x-[-100%] lg:translate-y-[-45%]"
          />
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-0 left-0 h-32 w-full bg-[radial-gradient(ellipse_at_bottom,#F4C43040,transparent_70%)]" />
    </section>
  );
}
