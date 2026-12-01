import { Suspense } from "react";
import BlogCard from "@/components/BlogCard";
import { getBlogPosts } from "@/lib/blogs";
import { connection } from "next/server";

export const metadata = {
  title: "Coinora Blog | Coin Collecting Guides",
  description:
    "Explore beginner-friendly coin identification and collecting guides from Coinora.",
};

function BlogLoading() {
  return (
    <main
      aria-label="Loading blog articles"
      aria-busy="true"
      className="flex-1 bg-[#222222] pb-16 pt-10 md:pt-16"
    >
      <div className="mycontainer">
        <header className="max-w-3xl animate-pulse">
          <div className="h-4 w-32 rounded bg-white/10" />
          <div className="mt-4 h-10 w-3/4 rounded bg-white/10 md:h-14" />
          <div className="mt-5 h-4 max-w-2xl rounded bg-white/10" />
          <div className="mt-2 h-4 w-2/3 max-w-2xl rounded bg-white/10" />
        </header>

        <section aria-label="Loading article cards" className="mt-10 md:mt-14">
          <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-3">
            <div className="h-6 w-36 animate-pulse rounded bg-white/10" />
            <div className="h-4 w-16 animate-pulse rounded bg-white/10" />
          </div>
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {Array.from({ length: 6 }, (_, index) => (
              <article
                key={index}
                className="animate-pulse rounded-2xl border border-white/10 bg-[#171717] p-4"
              >
                <div className="aspect-[3/2] w-full rounded-xl bg-white/10" />
                <div className="px-1 pb-1 pt-5">
                  <div className="h-3 w-32 rounded bg-white/10" />
                  <div className="mt-4 h-3 w-24 rounded bg-white/10" />
                  <div className="mt-3 h-6 w-full rounded bg-white/10" />
                  <div className="mt-2 h-6 w-4/5 rounded bg-white/10" />
                  <div className="mt-4 h-4 w-full rounded bg-white/10" />
                  <div className="mt-2 h-4 w-11/12 rounded bg-white/10" />
                  <div className="mt-5 h-4 w-28 rounded bg-white/10" />
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}

async function BlogListing() {
  await connection();
  let blogPosts = [];
  let loadError = false;

  try {
    blogPosts = await getBlogPosts();
  } catch (error) {
    console.error("Could not load blog articles:", error);
    loadError = true;
  }

  return (
    <main className="flex-1 bg-[#222222] pb-16 pt-10 md:pt-16">
      <div className="mycontainer">
        <header className="max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#F4C430]">
            Coinora Blog
          </p>
          <h1 className="mt-4 text-4xl font-bold leading-tight text-white md:text-6xl">
            Coin collecting guides
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/70 md:text-lg">
            Helpful introductions to identifying coins, understanding their
            details, and exploring the stories behind your discoveries.
          </p>
        </header>

        <section aria-label="Latest articles" className="mt-10 md:mt-14">
          <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-3">
            <h2 className="text-lg font-semibold text-white">Latest articles</h2>
            {/* <span className="text-sm text-white/55">
              {blogPosts.length} guides
            </span> */}
          </div>
          {loadError ? (
            <p className="rounded-2xl text-center border border-white/10 bg-[#171717] p-6 text-white/70">
              Articles are temporarily unavailable. Please check back soon.
            </p>
          ) : blogPosts.length ? (
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {blogPosts.map((post) => (
                <BlogCard key={post.id || post.slug} post={post} />
              ))}
            </div>
          ) : (
            <p className="rounded-2xl border border-white/10 bg-[#171717] p-6 text-white/70 text-center">
              Blogs are coming soon. Please check back soon.
            </p>
          )}
        </section>
      </div>
    </main>
  );
}

export default function BlogPage() {
  return (
    <Suspense fallback={<BlogLoading />}>
      <BlogListing />
    </Suspense>
  );
}
