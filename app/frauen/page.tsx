import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { playerProfiles } from "@/data/players";
import { womenFixtures, womenHighlights, womenStats } from "@/data/women-team";

export const metadata: Metadata = {
  title: "Frauen | SV Zweckel",
  description: "Eigenständiger Teamauftritt für den Frauenbereich des SV Zweckel.",
};

const womenPlayers = playerProfiles.filter((player) => player.team === "Frauen");

export default function WomenPage() {
  return (
    <main className="min-h-screen bg-[var(--color-night)] text-white">
      <PageHero
        eyebrow="Frauen"
        title="Der Frauenbereich bekommt Sichtbarkeit, Struktur und einen eigenen Ton."
        copy="Diese Stufe folgt dem Briefing und baut einen eigenständigen Bereich für Team, Entwicklung, Spieltage und Spielerinnenprofile auf."
        primaryHref="#team"
        primaryLabel="Zum Teamfokus"
        secondaryHref="/spieler/jule-haverkamp"
        secondaryLabel="Spielerinnenprofil"
      />

      <section id="kennzahlen" className="content-section pt-0">
        <div className="grid gap-6 md:grid-cols-3">
          {womenStats.map((stat) => (
            <article key={stat.label} className="surface-card">
              <p className="eyebrow">Kennzahl</p>
              <strong className="mt-4 block text-5xl text-white">{stat.value}</strong>
              <p className="mt-4 text-sm leading-7 text-white/72">{stat.label}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="team" className="content-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Teamfokus</p>
            <h2 className="section-title">Mehr als ein Unterpunkt: ein eigener Leistungsbereich.</h2>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {womenHighlights.map((item) => (
            <article key={item.title} className="surface-card">
              <h3 className="text-3xl text-white">{item.title}</h3>
              <p className="mt-4 text-sm leading-7 text-white/72">{item.copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="content-section">
        <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
          <div id="spielplan" className="surface-card">
            <p className="eyebrow">Spielplan</p>
            <h2 className="mt-4 text-4xl text-white">Die nächsten Spiele im Überblick.</h2>
            <div className="mt-6 space-y-3">
              {womenFixtures.map((fixture) => (
                <div
                  key={`${fixture.opponent}-${fixture.date}`}
                  className="grid grid-cols-[1fr_auto] items-center gap-4 rounded-[1.5rem] border border-white/10 bg-black/12 px-5 py-4 text-sm text-white/78"
                >
                  <span className="font-medium text-white">
                    {fixture.opponent} <span className="text-white/45">| {fixture.venue}</span>
                  </span>
                  <span>{fixture.date}</span>
                </div>
              ))}
            </div>
          </div>

          <div id="partner" className="surface-card">
            <p className="eyebrow">Entwicklung & Partner</p>
            <h2 className="mt-4 text-4xl text-white">Sportliche Sichtbarkeit soll auch wirtschaftlich anschlussfähig sein.</h2>
            <p className="mt-5 text-base leading-8 text-white/76">
              Der Bereich ist bewusst so aufgebaut, dass sich daraus später Spielberichte,
              Partnerstories, Nachwuchsübergänge und Sponsorflächen für den Frauenfußball
              entwickeln lassen.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link className="cta-button" href="/business">
                Partner werden
              </Link>
              <Link className="secondary-button" href="/aktuell">
                Zu den News
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section id="spielerinnen" className="content-section pb-14">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Spielerinnen</p>
            <h2 className="section-title">Profile als Baustein für Sichtbarkeit und Identifikation.</h2>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {womenPlayers.map((player) => (
            <Link
              key={player.slug}
              className="surface-card transition hover:border-white/20 hover:bg-white/[0.08]"
              href={`/spieler/${player.slug}`}
            >
              <p className="eyebrow">
                #{player.number} | {player.position}
              </p>
              <h3 className="mt-4 text-3xl text-white">{player.name}</h3>
              <p className="mt-4 text-sm leading-7 text-white/72">{player.summary}</p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
