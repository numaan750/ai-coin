"use client";

import { useState } from "react";
import BlogCard from "@/components/BlogCard";

const POSTS_PER_PAGE = 12;

export default function BlogCardList({ posts }) {
  const [visibleCount, setVisibleCount] = useState(POSTS_PER_PAGE);
  const visiblePosts = posts.slice(0, visibleCount);

  return (
    <>
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {visiblePosts.map((post) => (
          <BlogCard key={post.id || post.slug} post={post} />
        ))}
      </div>
      {visibleCount < posts.length && (
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={() =>
              setVisibleCount((count) =>
                Math.min(count + POSTS_PER_PAGE, posts.length),
              )
            }
            className="rounded-xl bg-[#E5B22E] px-6 py-3 font-semibold text-black transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F4C430]"
          >
            Load more
          </button>
        </div>
      )}
    </>
  );
}
