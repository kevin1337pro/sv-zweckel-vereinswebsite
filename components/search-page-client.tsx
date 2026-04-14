"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { searchContent } from "@/data/search";

export function SearchPageClient() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const query = searchParams.get("q") ?? "";
  const [value, setValue] = useState(query);

  const results = useMemo(() => searchContent(query), [query]);

  return (
    <main className="min-h-screen bg-[var(--color-night)] text-white">
      <section className="mx-auto max-w-7xl px-5 pb-6 pt-10 lg:px-8 lg:pt-14">
        <div className="surface-card">
          <p className="eyebrow">Suche</p>
          <h1 className="mt-4 text-5xl text-white sm:text-6xl">Inhalte schnell auffinden.</h1>
          <p className="mt-5 max-w-2xl text-base leading-8 text-white/76">
            Die erste Suchstufe durchsucht Seiten, News und Spielerprofile. Damit bleibt die Suche
            auch im statischen Export für GitHub Pages nutzbar.
          </p>

          <form
            className="mt-8 flex flex-col gap-4 md:flex-row"
            onSubmit={(event) => {
              event.preventDefault();
              const trimmed = value.trim();
              router.push(trimmed ? `${pathname}?q=${encodeURIComponent(trimmed)}` : pathname);
            }}
          >
            <input
              className="min-h-14 flex-1 rounded-full border border-white/10 bg-black/20 px-6 text-base text-white outline-none ring-0 placeholder:text-white/35"
              name="q"
              onChange={(event) => setValue(event.target.value)}
              placeholder="Suche nach News, Profis, Frauen, Nachwuchs oder Spielern"
              type="search"
              value={value}
            />
            <button className="cta-button border-0" type="submit">
              Suchen
            </button>
          </form>
        </div>
      </section>

      <section className="content-section pt-0 pb-14">
        {query ? (
          <div className="section-heading">
            <div>
              <p className="eyebrow">Ergebnisse</p>
              <h2 className="section-title">
                {results.length} Treffer für „{query}“.
              </h2>
            </div>
          </div>
        ) : (
          <div className="surface-card">
            <p className="text-white/72">
              Starte mit einem Suchbegriff wie `Profis`, `Frauen`, `Derby`, `Nachwuchs` oder einem
              Spielernamen.
            </p>
          </div>
        )}

        {query ? (
          results.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {results.map((result) => (
                <Link
                  key={`${result.type}-${result.href}`}
                  className="surface-card transition hover:border-white/20 hover:bg-white/[0.08]"
                  href={result.href}
                >
                  <p className="eyebrow">{result.type}</p>
                  <h3 className="mt-4 text-3xl text-white">{result.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-white/72">{result.excerpt}</p>
                </Link>
              ))}
            </div>
          ) : (
            <div className="surface-card">
              <p className="text-white/72">
                Keine Treffer. Versuche einen breiteren Begriff oder suche nach einem Team, einer
                Rubrik oder einem Spielernamen.
              </p>
            </div>
          )
        ) : null}
      </section>
    </main>
  );
}
