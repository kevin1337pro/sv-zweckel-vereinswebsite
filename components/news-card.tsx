import Link from "next/link";
import type { NewsPost } from "@/data/news";

type NewsCardProps = {
  post: NewsPost;
  featured?: boolean;
};

export function NewsCard({ post, featured = false }: NewsCardProps) {
  return (
    <article className={`surface-card ${featured ? "overflow-hidden p-0" : ""}`}>
      <div className={featured ? "p-6 sm:p-8" : ""}>
        <p className="eyebrow">{post.category}</p>
        <h3 className={`${featured ? "mt-4 text-3xl" : "mt-4 text-2xl"} text-white`}>
          {post.title}
        </h3>
        <p className="mt-4 text-sm leading-7 text-white/72">{post.excerpt}</p>
        <div className="mt-6 flex items-center gap-4 text-xs uppercase tracking-[0.25em] text-[var(--color-fog)]">
          <span>{post.publishedAt}</span>
          <span>{post.readTime}</span>
        </div>
        <Link className="mt-8 inline-flex text-sm font-medium text-[var(--color-bright)]" href={`/aktuell/${post.slug}`}>
          Artikel öffnen
        </Link>
      </div>
    </article>
  );
}
