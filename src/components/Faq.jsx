"use client";

import Image from "next/image";
import { useState } from "react";

const faqs = [
  {
    question: "What is an AI coin identifier?",
    answer:
      "An AI coin identifier is a tool that analyzes a coin photo and uses visible features to suggest possible matches. It can help you begin researching the coin's origin, type, era, design, and other available details.",
  },
  {
    question: "How do I identify a coin from a photo?",
    answer:
      "Place the coin on a plain surface in good light, keep the camera steady, and capture the design clearly. Upload the image to Coinora so the AI coin scanner can analyze the visible details and suggest possible matches.",
  },
  {
    question: "Can Coinora identify old, rare, or foreign coins?",
    answer:
      "Coinora can analyze photos of old, rare, modern, and world coins. Results depend on image quality and visible details, so unusual or valuable coins should also be reviewed by a qualified numismatic professional.",
  },
  {
    question: "Does the AI coin identifier show a coin's value?",
    answer:
      "Coinora may provide estimated information when it is available, but this is not a professional appraisal. A coin's actual value can depend on authenticity, condition, rarity, demand, and current market activity.",
  },
  {
    question: "What makes a good photo for coin identification?",
    answer:
      "Use even lighting, avoid glare and shadows, keep the entire coin in focus, and photograph both sides when possible. A sharp, close image gives the coin identification app more visible information to review.",
  },
];

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0);

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <section className="relative overflow-hidden bg-[#222222] py-12 md:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c"),
        }}
      />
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
          AI Coin Identifier FAQs
        </h2>
        <p className="mx-auto mt-3 max-w-[650px] text-center text-base leading-relaxed text-white/80 md:text-[18px]">
          Find practical answers about using an AI coin identification app,
          taking better coin photos, and understanding results.
        </p>

        <div className="mt-10 grid items-center gap-8 md:grid-cols-[1fr_1.4fr] md:gap-12">
          <Image
            src="/home-images/FAQ.png"
            alt="Coins beside question and answer bubbles"
            width={500}
            height={500}
            sizes="(max-width: 768px) 92vw, 36vw"
            className="mx-auto h-auto w-full max-w-[500px]"
          />

          <div className="flex flex-col gap-3">
            {faqs.map((faq, index) => {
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
