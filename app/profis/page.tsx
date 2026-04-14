import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { playerProfiles } from "@/data/players";
import { fixtures, squadLeads, staffMembers, tableRows, teamStats } from "@/data/pro-team";

export const metadata: Metadata = {
  title: "Profis | SV Zweckel",
  description: "Kader, Kennzahlen, Spielplan und Staff der ersten Mannschaft.",
};

export default function ProsPage() {
  const proPlayers = playerProfiles.filter((player) => player.team === "Profis");

  return (
    <main className="min-h-screen bg-[var(--color-night)] text-white">
      <PageHero
        eyebrow="Profis"
        title="Die erste Mannschaft bekommt ihren eigenen, klar gegliederten Auftritt."
        copy="Diese Seite deckt den nächsten MVP-Baustein aus dem Briefing ab: Profi-Teamseite mit Kaderachse, Staff, Spielplan und Tabellenausschnitt."
        primaryHref="/tickets"
        primaryLabel="Zu den Tickets"
        secondaryHref="/aktuell"
        secondaryLabel="Zu den News"
      />

      <section id="kennzahlen" className="content-section pt-0">
        <div className="grid gap-6 md:grid-cols-3">
          {teamStats.map((stat) => (
            <article key={stat.label} className="surface-card">
              <p className="eyebrow">Kennzahl</p>
              <strong className="mt-4 block text-5xl text-white">{stat.value}</strong>
              <p className="mt-4 text-sm leading-7 text-white/72">{stat.label}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="kader" className="content-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Kaderachse</p>
            <h2 className="section-title">Drei Rollen, die Spielidee und Haltung tragen.</h2>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {squadLeads.map((player) => (
            <Link
              key={player.name}
              className="surface-card transition hover:border-white/20 hover:bg-white/[0.08]"
              href={`/spieler/${player.slug}`}
            >
              <p className="eyebrow">{player.role}</p>
              <h3 className="mt-4 text-3xl text-white">{player.name}</h3>
              <p className="mt-4 text-sm leading-7 text-white/72">{player.detail}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="content-section">
        <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
          <div id="spielplan" className="surface-card">
            <p className="eyebrow">Spielplan</p>
            <h2 className="mt-4 text-4xl text-white">Die nächsten drei Aufgaben.</h2>
            <div className="mt-6 space-y-3">
              {fixtures.map((fixture) => (
                <div
                  key={`${fixture.matchday}-${fixture.opponent}`}
                  className="grid grid-cols-[auto_1fr_auto] items-center gap-4 rounded-[1.5rem] border border-white/10 bg-black/12 px-5 py-4 text-sm text-white/78"
                >
                  <span className="text-[var(--color-fog)]">ST {fixture.matchday}</span>
                  <span className="font-medium text-white">
                    {fixture.opponent} <span className="text-white/45">| {fixture.type}</span>
                  </span>
                  <span>{fixture.date}</span>
                </div>
              ))}
            </div>
          </div>

          <div id="tabelle" className="surface-card">
            <p className="eyebrow">Tabelle</p>
            <h2 className="mt-4 text-4xl text-white">Spitzengruppe mit engem Druckfeld.</h2>
            <div className="mt-6 space-y-3">
              {tableRows.map((row) => (
                <div
                  key={row.position + row.club}
                  className={`grid grid-cols-[auto_1fr_auto_auto] items-center gap-4 rounded-[1.5rem] border px-5 py-4 text-sm ${
                    row.club === "SV Zweckel"
                      ? "border-[var(--color-bright)]/30 bg-[var(--color-bright)]/10 text-white"
                      : "border-white/10 bg-black/12 text-white/76"
                  }`}
                >
                  <span>{row.position}</span>
                  <span className="font-medium">{row.club}</span>
                  <span>{row.points} Pkt</span>
                  <span>{row.diff}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="content-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Spielerprofile</p>
            <h2 className="section-title">Die Kaderseite wird durch echte Profilrouten belastbar.</h2>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {proPlayers.map((player) => (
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

      <section id="staff" className="content-section pb-14">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Staff</p>
            <h2 className="section-title">Klare Rollen rund um Training, Leistung und Organisation.</h2>
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {staffMembers.map((member) => (
            <article key={member.name} className="surface-card">
              <p className="eyebrow">{member.role}</p>
              <h3 className="mt-4 text-3xl text-white">{member.name}</h3>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
