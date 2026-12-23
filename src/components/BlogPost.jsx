"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FaArrowUpRightFromSquare } from "react-icons/fa6";
import BlogCard from "@/components/BlogCard";

export default function BlogPost({ post, posts = [] }) {
  const [activeHeading, setActiveHeading] = useState(post.sections[0]?.id ?? "");
  const [openFaqIndex, setOpenFaqIndex] = useState(0);
  const relatedPosts = posts
    .filter((item) => item.slug !== post.slug)
    .slice(0, 5);

  useEffect(() => {
    const headings = post.sections
      .map((section) => document.getElementById(section.id))
      .filter(Boolean);

    if (!headings.length) return undefined;

    let scheduledFrame = null;
    const updateActiveHeading = () => {
      scheduledFrame = null;
      const currentHeading = headings
        .filter((heading) => heading.getBoundingClientRect().top <= 180)
        .at(-1);
      setActiveHeading(currentHeading?.id ?? headings[0].id);
    };
    const handleScroll = () => {
      if (scheduledFrame !== null) return;
      scheduledFrame = window.requestAnimationFrame(updateActiveHeading);
    };

    updateActiveHeading();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      if (scheduledFrame !== null) {
        window.cancelAnimationFrame(scheduledFrame);
      }
    };
  }, [post.sections]);

  function scrollToHeading(event, sectionId) {
    event.preventDefault();
    document.getElementById(sectionId)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  return (
    <main className="flex-1 bg-[#222222] pb-16 pt-8 md:pt-12">
      <div className="mycontainer">
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-white/55">
          <Link href="/" className="hover:text-[#F4C430]">
            Home
          </Link>
          <span className="px-2" aria-hidden="true">/</span>
          <Link href="/blog" className="hover:text-[#F4C430]">
            Blog
          </Link>
          <span className="px-2" aria-hidden="true">/</span>
          <span className="text-white/80">{post.title}</span>
        </nav>

        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_320px] xl:gap-12">
          <article className="min-w-0">
            <header>
              <p className="text-xs font-bold tracking-[0.16em] text-[#F4C430]">
                {post.category}
              </p>
              <p className="mt-3 text-xs uppercase tracking-wider text-white/55">
                Published{" "}
                <time dateTime={post.dateTime}>{post.date}</time>
                <span className="px-2" aria-hidden="true">·</span>
                {post.readTime}
              </p>
              <h1 className="mt-3 text-3xl font-bold leading-tight text-white md:text-4xl">
                {post.title}
              </h1>
              <p className="mt-4 text-base leading-relaxed text-white/75 md:text-lg">
                {post.excerpt}
              </p>
              {post.image && (
                <div className="relative mt-6 aspect-[16/9] overflow-hidden rounded-2xl border border-white/10">
                  <Image
                    src={post.image}
                    alt={post.imageAlt}
                    fill
                    priority
                    unoptimized
                    sizes="(max-width: 1024px) 90vw, 65vw"
                    className="object-cover"
                  />
                </div>
              )}
              <section className="mt-6 rounded-2xl border border-white/10 bg-[#1a1a1a] p-5 md:p-6">
                <p className="text-sm font-bold tracking-[0.16em] text-[#F4C430]">
                  RECOMMENDED NEXT
                </p>
                <p className="mt-3 leading-relaxed text-white/75">
                  Ready to explore a coin of your own? Get Coinora and start
                  discovering the details behind your collection.
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <a
                    href="https://apps.apple.com/pk/app/coin-identifier-coinora/id6755302284"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center rounded-xl bg-[#E5B22E] px-5 py-3 font-semibold text-black transition hover:brightness-110"
                  >
                    Get The App
                  </a>
                  <Link
                    href="/blog"
                    className="inline-flex items-center justify-center rounded-xl border border-white/20 px-5 py-3 font-semibold text-white transition hover:border-[#F4C430] hover:text-[#F4C430]"
                  >
                    All Guides
                  </Link>
                </div>
              </section>
            </header>

            <div
              className="blog-content mt-4"
              dangerouslySetInnerHTML={{ __html: post.bodyHtml }}
            />
            {post.faqs.length > 0 && (
              <section
                aria-labelledby="blog-faq-heading"
                className="mt-12 min-w-0 border-t border-white/10 pt-8"
              >
                <h2
                  id="blog-faq-heading"
                  className="text-2xl font-bold text-white md:text-3xl"
                >
                  Frequently asked questions
                </h2>
                <div className="mt-6 space-y-3">
                  {post.faqs.map((faq, index) => {
                    const isOpen = openFaqIndex === index;

                    return (
                      <div
                        key={`${faq.question}-${index}`}
                        className="group min-w-0 overflow-hidden rounded-xl border border-white/10 bg-[#171717]"
                      >
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          aria-controls={`blog-faq-answer-${index}`}
                          onClick={() =>
                            setOpenFaqIndex(isOpen ? null : index)
                          }
                          className="flex w-full cursor-pointer items-start justify-between gap-4 px-4 py-4 text-left font-semibold text-white sm:px-5"
                        >
                          <span className="min-w-0 flex-1 break-words">
                            {faq.question}
                          </span>
                          <span
                            aria-hidden="true"
                            className={`shrink-0 text-2xl leading-none text-[#F4C430] transition-transform duration-300 ${
                              isOpen ? "rotate-45" : ""
                            }`}
                          >
                            +
                          </span>
                        </button>
                        <div
                          id={`blog-faq-answer-${index}`}
                          aria-hidden={!isOpen}
                          inert={!isOpen}
                          className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${
                            isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                          }`}
                        >
                          <div className="min-h-0 overflow-hidden">
                            <p className="border-t border-white/10 px-4 py-4 text-sm leading-relaxed text-white/75 sm:px-5 sm:text-base">
                              {faq.answer}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            )}
          </article>

          <aside className="space-y-5 lg:sticky lg:top-28">
            <nav
              aria-label="On this post"
              className="rounded-2xl border border-white/10 bg-[#171717] p-5"
            >
              <h2 className="text-base font-bold text-white">On this post</h2>
              {post.sections.length ? (
                <ol className="mt-4 space-y-1.5">
                  {post.sections.map((section) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        onClick={(event) => scrollToHeading(event, section.id)}
                        aria-current={
                          activeHeading === section.id ? "location" : undefined
                        }
                        className={`block rounded-lg px-3 py-2 text-sm leading-snug transition-colors ${
                          activeHeading === section.id
                            ? "bg-[#F4C430]/10 font-semibold text-[#F4C430]"
                            : "text-white/65 hover:bg-white/5 hover:text-white"
                        }`}
                      >
                        {section.heading}
                      </a>
                    </li>
                  ))}
                </ol>
              ) : (
                <p className="mt-3 text-sm text-white/60">
                  This article has no section headings.
                </p>
              )}
            </nav>

            {relatedPosts.length > 0 && (
              <section className="rounded-2xl border border-white/10 bg-[#171717] p-5">
                <h2 className="text-base font-bold text-white">
                  Related articles
                </h2>
                <ul className="mt-3 divide-y divide-white/10">
                  {relatedPosts.map((relatedPost) => (
                    <li
                      key={relatedPost.slug}
                      className="py-3 first:pt-0 last:pb-0"
                    >
                      <Link
                        href={`/blog/${relatedPost.slug}`}
                        className="text-sm font-medium leading-snug text-white/75 hover:text-[#F4C430]"
                      >
                        {relatedPost.title}
                      </Link>
                      <p className="mt-1 text-xs text-white/45">
                        {relatedPost.readTime}
                      </p>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </aside>
        </div>

        {relatedPosts.length > 0 && (
          <section className="mt-12 border-t border-white/10 pt-8">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="text-xs font-bold tracking-[0.16em] text-[#F4C430]">
                  KEEP EXPLORING
                </p>
                <h2 className="mt-2 text-2xl font-bold text-white">
                  More coin guides
                </h2>
              </div>
              <Link
                href="/blog"
                className="inline-flex items-center gap-1 text-sm font-semibold text-[#F4C430] hover:text-white"
              >
                All articles
                <FaArrowUpRightFromSquare aria-hidden="true" />
              </Link>
            </div>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {relatedPosts.slice(0, 3).map((item) => (
                <BlogCard key={item.slug} post={item} />
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
