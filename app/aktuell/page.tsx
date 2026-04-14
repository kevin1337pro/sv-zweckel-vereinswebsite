import type { Metadata } from "next";
import Image from "next/image";
import { MatchdayBar } from "@/components/matchday-bar";
import { NewsCard } from "@/components/news-card";
import { PageHero } from "@/components/page-hero";
import { newsPosts } from "@/data/news";
import blogImage from "@/assets/blog_bild_1.webp";

export const metadata: Metadata = {
  title: "Aktuell | SV Zweckel",
  description: "News, Spieltage und aktuelle Vereinsstorys des SV Zweckel.",
};

const [featuredPost, ...otherPosts] = newsPosts;

export default function NewsPage() {
  return (
    <main className="min-h-screen bg-[var(--color-night)] text-white">
      <PageHero
        eyebrow="Aktuell"
        title="News, Spieltage und Vereinsgeschichten mit klarer Bühne."
        copy="Die News-Sektion folgt dem Briefing als eigenständiger Content-Bereich: aktuelle Themen, starke Featured-Story und klare Wege zu Matchday, Teams und Conversion."
        primaryHref={`/aktuell/${featuredPost.slug}`}
        primaryLabel="Featured Story lesen"
        secondaryHref="/profis"
        secondaryLabel="Zum Profi-Team"
      />

      <section className="content-section pt-0">
        <article className="surface-card overflow-hidden p-0">
          <div className="grid md:grid-cols-[1.15fr_0.95fr]">
            <div className="relative min-h-80">
              <Image
                alt={featuredPost.title}
                className="h-full w-full object-cover"
                placeholder="blur"
                src={blogImage}
              />
            </div>
            <div className="p-6 sm:p-8">
              <p className="eyebrow">{featuredPost.category}</p>
              <h2 className="mt-4 text-4xl text-white">{featuredPost.title}</h2>
              <p className="mt-5 text-white/76">{featuredPost.kicker}</p>
              <div className="mt-6 flex items-center gap-4 text-xs uppercase tracking-[0.25em] text-[var(--color-fog)]">
                <span>{featuredPost.publishedAt}</span>
                <span>{featuredPost.readTime}</span>
              </div>
            </div>
          </div>
        </article>

        <div className="pt-6">
          <MatchdayBar />
        </div>
      </section>

      <section className="content-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Alle News</p>
            <h2 className="section-title">Drei Kernstorys für den aktuellen MVP-Stand.</h2>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {newsPosts.map((post) => (
            <NewsCard key={post.slug} post={post} />
          ))}
        </div>

        <div className="news-grid pt-6">
          {otherPosts.map((post) => (
            <div key={post.slug} className="surface-card">
              <p className="eyebrow">{post.category}</p>
              <h3 className="mt-4 text-2xl text-white">{post.title}</h3>
              <p className="mt-4 text-sm leading-7 text-white/72">{post.excerpt}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
