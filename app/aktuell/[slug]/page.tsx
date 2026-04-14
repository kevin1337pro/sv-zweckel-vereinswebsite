import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/page-hero";
import { getNewsPostBySlug, newsPosts } from "@/data/news";

type NewsDetailPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateStaticParams() {
  return newsPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: NewsDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getNewsPostBySlug(slug);

  if (!post) {
    return {
      title: "Artikel nicht gefunden | SV Zweckel",
    };
  }

  return {
    title: `${post.title} | SV Zweckel`,
    description: post.excerpt,
  };
}

export default async function NewsDetailPage({ params }: NewsDetailPageProps) {
  const { slug } = await params;
  const post = getNewsPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[var(--color-night)] text-white">
      <PageHero
        eyebrow={post.category}
        title={post.title}
        copy={post.kicker}
        primaryHref="/aktuell"
        primaryLabel="Zur News-Übersicht"
        secondaryHref="/profis"
        secondaryLabel="Zum Profi-Team"
      />

      <section className="content-section pt-0">
        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <article className="surface-card">
            <div className="flex items-center gap-4 text-xs uppercase tracking-[0.25em] text-[var(--color-fog)]">
              <span>{post.publishedAt}</span>
              <span>{post.readTime}</span>
            </div>

            <div className="mt-8 space-y-6 text-base leading-8 text-white/78">
              {post.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </article>

          <aside className="surface-card">
            <p className="eyebrow">Kernaussagen</p>
            <div className="mt-5 space-y-3">
              {post.bullets.map((bullet) => (
                <div
                  key={bullet}
                  className="rounded-[1.5rem] border border-white/10 bg-black/12 px-5 py-4 text-sm leading-7 text-white/76"
                >
                  {bullet}
                </div>
              ))}
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
