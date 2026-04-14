import type { Metadata } from "next";
import Link from "next/link";
import { MatchdayBar } from "@/components/matchday-bar";
import { PageHero } from "@/components/page-hero";
import { ticketFeatures, ticketOffers } from "@/data/conversion";

export const metadata: Metadata = {
  title: "Tickets | SV Zweckel",
  description: "Ticket-Landingpage mit Matchday-Informationen und Angebotsstruktur.",
};

export default function TicketsPage() {
  return (
    <main className="min-h-screen bg-[var(--color-night)] text-white">
      <PageHero
        eyebrow="Tickets"
        title="Ticketkauf, Matchday-Info und Upgrade-Pfade auf einer Strecke."
        copy="Die Ticketseite folgt der Briefing-Idee eines eigenständigen Conversion-Bereichs mit Heimspiel-Fokus, Hospitality-Optionen und klarer Matchday-Logik."
        primaryHref="#angebote"
        primaryLabel="Zu den Angeboten"
        secondaryHref="/business"
        secondaryLabel="Hospitality ansehen"
      />

      <section className="content-section pt-0">
        <MatchdayBar />
      </section>

      <section id="angebote" className="content-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Ticketmodelle</p>
            <h2 className="section-title">Heimspiel, Familie oder Hospitality.</h2>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {ticketOffers.map((offer) => (
            <article key={offer.title} className="surface-card">
              <p className="eyebrow">Angebot</p>
              <h3 className="mt-4 text-3xl text-white">{offer.title}</h3>
              <strong className="mt-4 block text-4xl text-white">{offer.price}</strong>
              <p className="mt-4 text-sm leading-7 text-white/72">{offer.copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="content-section pb-14">
        <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
          <div className="surface-card">
            <p className="eyebrow">Ticket-UX</p>
            <h2 className="mt-4 text-4xl text-white">Alles, was vor dem Kauf Orientierung schafft.</h2>
            <div className="mt-6 space-y-3">
              {ticketFeatures.map((feature) => (
                <div
                  key={feature}
                  className="rounded-[1.5rem] border border-white/10 bg-black/12 px-5 py-4 text-sm leading-7 text-white/76"
                >
                  {feature}
                </div>
              ))}
            </div>
          </div>

          <div className="surface-card">
            <p className="eyebrow">Nächster Schritt</p>
            <h2 className="mt-4 text-4xl text-white">Im nächsten Ausbau wird daraus eine echte Checkout-Strecke.</h2>
            <p className="mt-5 text-base leading-8 text-white/76">
              Aktuell ist die Seite als hochwertige Landingpage gebaut. Als nächster technischer
              Schritt kommen API-Anbindung, Sitzplan und digitale Ticketzustellung.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link className="cta-button" href="/aktuell">
                Matchday-News
              </Link>
              <Link className="secondary-button" href="/mitgliedschaft">
                Mitgliedschaft
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
