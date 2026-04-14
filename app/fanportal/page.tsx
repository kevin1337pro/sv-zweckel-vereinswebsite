import type { Metadata } from "next";
import Link from "next/link";
import { FanportalLoginForm } from "@/components/fanportal-login-form";
import { PageHero } from "@/components/page-hero";
import { fanportalAreas, fanportalBenefits, fanportalTiers } from "@/data/fanportal";

export const metadata: Metadata = {
  title: "Fanportal | SV Zweckel",
  description: "Fanportal- und Login-Teaser für personalisierte Vereinsflächen.",
};

export default function FanportalPage() {
  return (
    <main className="min-h-screen bg-[var(--color-night)] text-white">
      <PageHero
        eyebrow="Fanportal"
        title="Login, Premium-Inhalte und Community werden als nächste Produktfläche vorbereitet."
        copy="Die Seite setzt die nächste Briefing-Stufe sichtbar um: Personalisierung, Premium Content und Fanportal als baubare Oberfläche."
        primaryHref="#zugang"
        primaryLabel="Zum Zugang"
        secondaryHref="/mitgliedschaft"
        secondaryLabel="Mitgliedschaft ansehen"
      />

      <section className="content-section pt-0">
        <div className="grid gap-6 md:grid-cols-3">
          {fanportalAreas.map((area) => (
            <article key={area.title} className="surface-card">
              <p className="eyebrow">Bereich</p>
              <h2 className="mt-4 text-3xl text-white">{area.title}</h2>
              <p className="mt-4 text-sm leading-7 text-white/72">{area.copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="zugang" className="content-section">
        <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="surface-card">
            <p className="eyebrow">Vorteile</p>
            <div className="mt-5 space-y-3">
              {fanportalBenefits.map((benefit) => (
                <div
                  key={benefit}
                  className="rounded-[1.5rem] border border-white/10 bg-black/12 px-5 py-4 text-sm leading-7 text-white/76"
                >
                  {benefit}
                </div>
              ))}
            </div>

            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {fanportalTiers.map((tier) => (
                <div
                  key={tier.title}
                  className="rounded-[1.5rem] border border-white/10 bg-black/12 px-5 py-4"
                >
                  <p className="eyebrow">Zugang</p>
                  <h3 className="mt-4 text-2xl text-white">{tier.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-white/72">{tier.note}</p>
                </div>
              ))}
            </div>
          </div>

          <FanportalLoginForm />
        </div>
      </section>

      <section className="content-section pb-14">
        <div className="surface-card">
          <p className="eyebrow">Nächster Ausbau</p>
          <h2 className="mt-4 text-4xl text-white">Nach dem Frontend folgt echte Authentifizierung.</h2>
          <p className="mt-5 text-base leading-8 text-white/76">
            Im nächsten Schritt würden Session-Handling, geschützte Inhalte, Nutzerprofile und eine
            App- oder Mitgliederanbindung folgen.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link className="cta-button" href="/matchcenter">
              Matchcenter öffnen
            </Link>
            <Link className="secondary-button" href="/business">
              Business ansehen
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
