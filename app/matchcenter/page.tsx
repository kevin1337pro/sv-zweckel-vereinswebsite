import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import {
  matchcenterModules,
  matchcenterStatus,
  matchStatsPreview,
  matchTimeline,
} from "@/data/matchcenter";

export const metadata: Metadata = {
  title: "Matchcenter | SV Zweckel",
  description: "Spieltagszentrum mit Timeline, Vorschau und Matchday-Modulen.",
};

export default function MatchcenterPage() {
  return (
    <main className="min-h-screen bg-[var(--color-night)] text-white">
      <PageHero
        eyebrow="Matchcenter"
        title="Der Spieltag bekommt seine eigene Produktfläche."
        copy="Diese Ausbaustufe setzt das Matchcenter als zentrale Schaltstelle für Live-Momente, Tickets, Stadioninfo und Commerce auf."
        primaryHref="#timeline"
        primaryLabel="Zur Timeline"
        secondaryHref="/tickets"
        secondaryLabel="Tickets öffnen"
      />

      <section className="content-section pt-0">
        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <article className="surface-card">
            <p className="eyebrow">{matchcenterStatus.phase}</p>
            <h2 className="mt-4 text-4xl text-white">{matchcenterStatus.headline}</h2>
            <div className="mt-6 space-y-3 text-sm text-white/76">
              <div className="rounded-[1.5rem] border border-white/10 bg-black/12 px-5 py-4">
                Wettbewerb
                <strong className="mt-2 block text-lg text-white">{matchcenterStatus.competition}</strong>
              </div>
              <div className="rounded-[1.5rem] border border-white/10 bg-black/12 px-5 py-4">
                Anpfiff
                <strong className="mt-2 block text-lg text-white">{matchcenterStatus.kickoff}</strong>
              </div>
              <div className="rounded-[1.5rem] border border-white/10 bg-black/12 px-5 py-4">
                Stadion
                <strong className="mt-2 block text-lg text-white">{matchcenterStatus.venue}</strong>
              </div>
            </div>
          </article>

          <div className="grid gap-6 md:grid-cols-3">
            {matchcenterModules.map((module) => (
              <article key={module.title} className="surface-card">
                <p className="eyebrow">Modul</p>
                <h3 className="mt-4 text-3xl text-white">{module.title}</h3>
                <p className="mt-4 text-sm leading-7 text-white/72">{module.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="timeline" className="content-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Spieltagstimeline</p>
            <h2 className="section-title">Von Einlass bis Anpfiff als klarer Ablauf.</h2>
          </div>
        </div>

        <div className="grid gap-4">
          {matchTimeline.map((event) => (
            <article
              key={`${event.time}-${event.title}`}
              className="surface-card grid gap-4 md:grid-cols-[auto_1fr]"
            >
              <div className="rounded-[1.5rem] border border-[var(--color-bright)]/20 bg-[var(--color-bright)]/10 px-5 py-4 text-sm font-semibold text-white">
                {event.time}
              </div>
              <div>
                <h3 className="text-3xl text-white">{event.title}</h3>
                <p className="mt-3 text-sm leading-7 text-white/72">{event.detail}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="content-section pb-14">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Vorschau</p>
            <h2 className="section-title">Vor dem Spiel bereits relevante Kennzahlen sichtbar machen.</h2>
          </div>
        </div>

        <div className="grid gap-4">
          {matchStatsPreview.map((item) => (
            <article
              key={item.label}
              className="surface-card grid items-center gap-4 md:grid-cols-[1fr_auto_auto]"
            >
              <strong className="text-2xl text-white">{item.label}</strong>
              <span className="rounded-full border border-white/10 bg-black/12 px-4 py-2 text-sm text-white/76">
                SV Zweckel: {item.home}
              </span>
              <span className="rounded-full border border-white/10 bg-black/12 px-4 py-2 text-sm text-white/76">
                Horst 08: {item.away}
              </span>
            </article>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap gap-4">
          <Link className="cta-button" href="/tickets">
            Tickets kaufen
          </Link>
          <Link className="secondary-button" href="/fanportal">
            Fanportal öffnen
          </Link>
        </div>
      </section>
    </main>
  );
}
