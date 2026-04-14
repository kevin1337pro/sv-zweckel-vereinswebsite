import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/page-hero";
import { getPlayerBySlug, playerProfiles } from "@/data/players";

type PlayerPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateStaticParams() {
  return playerProfiles.map((player) => ({ slug: player.slug }));
}

export async function generateMetadata({ params }: PlayerPageProps): Promise<Metadata> {
  const { slug } = await params;
  const player = getPlayerBySlug(slug);

  if (!player) {
    return { title: "Spielerprofil nicht gefunden | SV Zweckel" };
  }

  return {
    title: `${player.name} | SV Zweckel`,
    description: `${player.team} | ${player.position}`,
  };
}

export default async function PlayerPage({ params }: PlayerPageProps) {
  const { slug } = await params;
  const player = getPlayerBySlug(slug);

  if (!player) {
    notFound();
  }

  const backHref =
    player.team === "Profis" ? "/profis" : player.team === "Frauen" ? "/frauen" : "/nachwuchs";

  return (
    <main className="min-h-screen bg-[var(--color-night)] text-white">
      <PageHero
        eyebrow={`${player.team} | #${player.number}`}
        title={player.name}
        copy={player.summary}
        primaryHref={backHref}
        primaryLabel={`Zurück zu ${player.team}`}
        secondaryHref="/suche"
        secondaryLabel="Suche öffnen"
      />

      <section className="content-section pt-0 pb-14">
        <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
          <aside className="surface-card">
            <p className="eyebrow">Steckbrief</p>
            <div className="mt-6 space-y-4 text-sm text-white/76">
              <div className="rounded-[1.5rem] border border-white/10 bg-black/12 px-5 py-4">
                Position
                <strong className="mt-2 block text-lg text-white">{player.position}</strong>
              </div>
              <div className="rounded-[1.5rem] border border-white/10 bg-black/12 px-5 py-4">
                Alter
                <strong className="mt-2 block text-lg text-white">{player.age}</strong>
              </div>
              <div className="rounded-[1.5rem] border border-white/10 bg-black/12 px-5 py-4">
                Heimat
                <strong className="mt-2 block text-lg text-white">{player.hometown}</strong>
              </div>
              <div className="rounded-[1.5rem] border border-white/10 bg-black/12 px-5 py-4">
                Fuß
                <strong className="mt-2 block text-lg text-white">{player.foot}</strong>
              </div>
            </div>
          </aside>

          <article className="surface-card">
            <p className="eyebrow">Stärkenprofil</p>
            <h2 className="mt-4 text-4xl text-white">Spielerprofil als eigener Content-Typ.</h2>
            <p className="mt-5 text-base leading-8 text-white/76">
              Dieser Seitentyp ist die Grundlage für spätere Kaderseiten, Staff-Profile und
              suchbare Teamdaten. So folgt die Website der geplanten Stufe mit Spielerprofilen
              statt bloßer Namenslisten.
            </p>

            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {player.strengths.map((strength) => (
                <div
                  key={strength}
                  className="rounded-[1.5rem] border border-white/10 bg-black/12 px-5 py-4 text-sm leading-7 text-white/76"
                >
                  {strength}
                </div>
              ))}
            </div>

            <div className="mt-8">
              <Link className="inline-flex text-sm font-medium text-[var(--color-bright)]" href={backHref}>
                Zur Teamseite
              </Link>
            </div>
          </article>
        </div>
      </section>
    </main>
  );
}
