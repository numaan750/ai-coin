"use client";

import Image from "next/image";
import { useState } from "react";

export default function Faq({ content }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="relative overflow-hidden bg-[#222222] py-12 md:py-16">
      <Image
        src="/home-images/FAQ-Backround.png"
        alt=""
        fill
        sizes="100vw"
        aria-hidden="true"
        className="pointer-events-none object-cover object-center"
      />
      <div className="mycontainer relative z-10">
        <h2 className="text-center text-[28px] font-bold text-white md:text-[32px]">
          {content.title}
        </h2>
        <p className="mx-auto mt-3 max-w-[650px] text-center text-base leading-relaxed text-white/80 md:text-[18px]">
          {content.description}
        </p>

        <div className="mt-10 grid items-center gap-8 md:grid-cols-[1fr_1.4fr] md:gap-12">
          <Image
            src="/home-images/FAQ.png"
            alt={content.imageAlt}
            width={500}
            height={500}
            sizes="(max-width: 768px) 92vw, 36vw"
            className="mx-auto h-auto w-full max-w-[500px]"
          />

          <div className="flex flex-col gap-3">
            {content.items.map((faq, index) => {
              const isOpen = openIndex === index;

              return (
                <div
                  key={faq.question}
                  className="group rounded-xl border-b-2 border-[#F4C430] bg-[#111] px-5 py-5"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${index}`}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 text-left text-[16px] font-semibold text-white md:text-[18px]"
                  >
                    {faq.question}
                    <span
                      aria-hidden="true"
                      className={`text-2xl leading-none text-[#F4C430] transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}
                    >
                      +
                    </span>
                  </button>
                  <div
                    id={`faq-answer-${index}`}
                    aria-hidden={!isOpen}
                    inert={!isOpen}
                    className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                  >
                    <div className="min-h-0 overflow-hidden">
                      <p className="mt-3 text-base leading-relaxed text-gray-300">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
