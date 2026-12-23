import { Suspense } from "react";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { cache } from "react";
import BlogPost from "@/components/BlogPost";
import { getBlogPostBySlug } from "@/lib/blogs";

export const instant = false;

const getCachedBlogPostBySlug = cache(getBlogPostBySlug);

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = await getCachedBlogPostBySlug(slug);

  if (!post) {
    return { title: "Article not found | Coinora Blog" };
  }

  return {
    title: `${post.title} | Coinora Blog`,
    description: post.excerpt,
  };
}

function BlogPostLoading() {
  return (
    <main
      aria-label="Loading article"
      aria-busy="true"
      className="flex-1 bg-[#222222] pb-16 pt-8 md:pt-12"
    >
      <div className="mycontainer">
        <div className="mb-6 flex animate-pulse gap-2">
          <div className="h-4 w-10 rounded bg-white/10" />
          <div className="h-4 w-2 rounded bg-white/10" />
          <div className="h-4 w-12 rounded bg-white/10" />
          <div className="h-4 w-2 rounded bg-white/10" />
          <div className="h-4 w-40 rounded bg-white/10" />
        </div>

        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_320px] xl:gap-12">
          <article className="min-w-0 animate-pulse">
            <div className="h-3 w-24 rounded bg-white/10" />
            <div className="mt-3 h-3 w-48 rounded bg-white/10" />
            <div className="mt-4 h-9 w-4/5 rounded bg-white/10 md:h-10" />
            <div className="mt-4 h-4 w-full rounded bg-white/10" />
            <div className="mt-2 h-4 w-3/4 rounded bg-white/10" />
            <div className="mt-6 aspect-[16/9] rounded-2xl border border-white/10 bg-white/10" />
            <section className="mt-6 rounded-2xl border border-white/10 bg-[#1a1a1a] p-5 md:p-6">
              <div className="h-4 w-40 rounded bg-white/10" />
              <div className="mt-4 h-4 w-full rounded bg-white/10" />
              <div className="mt-2 h-4 w-4/5 rounded bg-white/10" />
              <div className="mt-5 flex gap-3">
                <div className="h-12 w-32 rounded-xl bg-white/10" />
                <div className="h-12 w-28 rounded-xl bg-white/10" />
              </div>
            </section>
            <div className="mt-8 space-y-4">
              <div className="h-6 w-2/3 rounded bg-white/10" />
              <div className="h-4 w-full rounded bg-white/10" />
              <div className="h-4 w-full rounded bg-white/10" />
              <div className="h-4 w-5/6 rounded bg-white/10" />
              <div className="h-6 w-1/2 rounded bg-white/10" />
              <div className="h-4 w-full rounded bg-white/10" />
              <div className="h-4 w-4/5 rounded bg-white/10" />
            </div>
          </article>

          <aside className="space-y-5 lg:sticky lg:top-28">
            <section className="animate-pulse rounded-2xl border border-white/10 bg-[#171717] p-5">
              <div className="h-5 w-28 rounded bg-white/10" />
              <div className="mt-4 space-y-3">
                <div className="h-4 w-full rounded bg-white/10" />
                <div className="h-4 w-4/5 rounded bg-white/10" />
                <div className="h-4 w-11/12 rounded bg-white/10" />
                <div className="h-4 w-2/3 rounded bg-white/10" />
              </div>
            </section>
            <section className="animate-pulse rounded-2xl border border-white/10 bg-[#171717] p-5">
              <div className="h-5 w-32 rounded bg-white/10" />
              <div className="mt-4 space-y-4">
                <div className="h-4 w-full rounded bg-white/10" />
                <div className="h-4 w-4/5 rounded bg-white/10" />
                <div className="h-4 w-11/12 rounded bg-white/10" />
                <div className="h-4 w-3/4 rounded bg-white/10" />
              </div>
            </section>
          </aside>
        </div>

        <section className="mt-12 border-t border-white/10 pt-8">
          <div className="animate-pulse">
            <div className="h-3 w-32 rounded bg-white/10" />
            <div className="mt-3 h-7 w-48 rounded bg-white/10" />
          </div>
          <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {Array.from({ length: 3 }, (_, index) => (
              <div
                key={index}
                className="aspect-[3/2] animate-pulse rounded-2xl border border-white/10 bg-[#171717]"
              />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}

async function BlogPostContent({ params }) {
  await connection();
  const { slug } = await params;
  const post = await getCachedBlogPostBySlug(slug);

  if (!post) notFound();

  return <BlogPost post={post} />;
}

export default function BlogPostPage({ params }) {
  return (
    <Suspense fallback={<BlogPostLoading />}>
      <BlogPostContent params={params} />
    </Suspense>
  );
}
