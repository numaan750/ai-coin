import Image from "next/image";
import Link from "next/link";
import { FaArrowUpRightFromSquare } from "react-icons/fa6";

export default function BlogCard({ post }) {
  return (
    <article className="rounded-2xl border border-white/10 bg-[#171717] p-4 transition-colors hover:border-[#F4C430]/50">
      <Link
        href={`/blog/${post.slug}`}
        className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F4C430]"
      >
        {post.image && (
          <Image
            src={post.image}
            alt={post.imageAlt}
            width={post.imageWidth || 1200}
            height={post.imageHeight || 800}
            unoptimized
            sizes="(max-width: 768px) 90vw, (max-width: 1280px) 45vw, 30vw"
            className="block h-auto w-full rounded-xl"
          />
        )}
        <div className="px-1 pb-1 pt-5">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-white/55">
            <time dateTime={post.dateTime}>{post.date}</time>
            <span aria-hidden="true">·</span>
            <span>{post.readTime}</span>
          </div>
          <p className="mt-3 text-xs font-bold tracking-[0.14em] text-[#F4C430]">
            {post.category}
          </p>
          <h2 className="mt-2 text-xl font-bold leading-snug text-white transition-colors group-hover:text-[#F4C430]">
            {post.title}
          </h2>
          <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-white/70">
            {post.excerpt}
          </p>
          <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-white">
            Read article
            <FaArrowUpRightFromSquare
              aria-hidden="true"
              className="text-[#F4C430]"
            />
          </span>
        </div>
      </Link>
    </article>
  );
}
