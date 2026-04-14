import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { youthPillars, youthSchedule, youthTeams } from "@/data/youth";

export const metadata: Metadata = {
  title: "Nachwuchs | SV Zweckel",
  description: "Talentwerk, Teams und Förderlogik des SV Zweckel.",
};

export default function YouthPage() {
  return (
    <main className="min-h-screen bg-[var(--color-night)] text-white">
      <PageHero
        eyebrow="Nachwuchs"
        title="Das Talentwerk wird als Pipeline, nicht als Randnotiz gebaut."
        copy="Die Website führt den Nachwuchs als eigenständigen Bereich mit Teams, Förderlogik und sichtbaren Übergängen in den Herrenbereich."
        primaryHref="#teams"
        primaryLabel="Zu den Teams"
        secondaryHref="/spieler/emir-sahin"
        secondaryLabel="Talentprofil öffnen"
      />

      <section id="akademie" className="content-section pt-0">
        <div className="grid gap-6 md:grid-cols-3">
          {youthPillars.map((pillar) => (
            <article key={pillar.title} className="surface-card">
              <p className="eyebrow">Pfeiler</p>
              <h3 className="mt-4 text-3xl text-white">{pillar.title}</h3>
              <p className="mt-4 text-sm leading-7 text-white/72">{pillar.copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="teams" className="content-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Teams</p>
            <h2 className="section-title">Jahrgänge mit klarem Entwicklungsauftrag.</h2>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {youthTeams.map((team) => (
            <article key={team.name} className="surface-card">
              <p className="eyebrow">{team.name}</p>
              <h3 className="mt-4 text-3xl text-white">{team.focus}</h3>
            </article>
          ))}
        </div>
      </section>

      <section id="spieltage" className="content-section pb-14">
        <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
          <div className="surface-card">
            <p className="eyebrow">Spieltage</p>
            <h2 className="mt-4 text-4xl text-white">Die nächsten Termine aus dem Talentwerk.</h2>
            <div className="mt-6 space-y-3">
              {youthSchedule.map((item) => (
                <div
                  key={`${item.team}-${item.opponent}`}
                  className="grid grid-cols-[auto_1fr_auto] items-center gap-4 rounded-[1.5rem] border border-white/10 bg-black/12 px-5 py-4 text-sm text-white/78"
                >
                  <span className="text-[var(--color-fog)]">{item.team}</span>
                  <span className="font-medium text-white">{item.opponent}</span>
                  <span>{item.date}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="surface-card">
            <p className="eyebrow">Übergang</p>
            <h2 className="mt-4 text-4xl text-white">Talente brauchen einen sichtbaren Weg nach oben.</h2>
            <p className="mt-5 text-base leading-8 text-white/76">
              Genau dafür ist dieser Bereich da: Trainer, Eltern, Partner und Fans sehen auf einen
              Blick, wie sich Prinzipien, Jahrgänge und Perspektiven miteinander verbinden.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link className="cta-button" href="/profis">
                Zur ersten Mannschaft
              </Link>
              <Link className="secondary-button" href="/aktuell">
                Talent-News
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
