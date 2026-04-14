import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { membershipSteps, membershipTiers } from "@/data/conversion";
import { membershipBenefits } from "@/data/site-content";

export const metadata: Metadata = {
  title: "Mitgliedschaft | SV Zweckel",
  description: "Mitgliedschafts-Landingpage mit Vorteilen, Stufen und Abschlusslogik.",
};

export default function MembershipPage() {
  return (
    <main className="min-h-screen bg-[var(--color-night)] text-white">
      <PageHero
        eyebrow="Mitgliedschaft"
        title="Mitglied werden ist hier kein Nebenthema, sondern eine eigene Abschlussstrecke."
        copy="Diese Landingpage setzt den Membership-Funnel aus dem Briefing um: Vorteile, Preislogik und digitaler Abschluss werden als klare Conversion-Seite geführt."
        primaryHref="#stufen"
        primaryLabel="Zu den Mitgliedschaften"
        secondaryHref="/aktuell"
        secondaryLabel="Vereinsleben ansehen"
      />

      <section className="content-section pt-0">
        <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
          <div className="surface-card">
            <p className="eyebrow">Vorteile</p>
            <div className="mt-5 space-y-3">
              {membershipBenefits.map((benefit) => (
                <div
                  key={benefit}
                  className="rounded-[1.5rem] border border-white/10 bg-black/12 px-5 py-4 text-sm leading-7 text-white/76"
                >
                  {benefit}
                </div>
              ))}
            </div>
          </div>

          <div className="surface-card">
            <p className="eyebrow">So funktioniert es</p>
            <div className="mt-5 space-y-3">
              {membershipSteps.map((step) => (
                <div
                  key={step.title}
                  className="rounded-[1.5rem] border border-white/10 bg-black/12 px-5 py-4"
                >
                  <h3 className="text-2xl text-white">{step.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-white/72">{step.copy}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="stufen" className="content-section pb-14">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Mitgliedschaftsmodelle</p>
            <h2 className="section-title">Drei klare Einstiege in die Vereinsbindung.</h2>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {membershipTiers.map((tier) => (
            <article key={tier.title} className="surface-card">
              <p className="eyebrow">Tarif</p>
              <h3 className="mt-4 text-3xl text-white">{tier.title}</h3>
              <strong className="mt-4 block text-4xl text-white">{tier.price}</strong>
              <p className="mt-4 text-sm leading-7 text-white/72">{tier.note}</p>
            </article>
          ))}
        </div>

        <div className="mt-6 surface-card">
          <p className="eyebrow">Abschluss</p>
          <h2 className="mt-4 text-4xl text-white">Nächster Schritt: echtes digitales Antragsformular.</h2>
          <p className="mt-5 text-base leading-8 text-white/76">
            Aktuell ist die Abschlusslogik inhaltlich aufgebaut. Im nächsten Schritt wird daraus ein
            Formular mit Zahlungs- und CRM-Anbindung.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link className="cta-button" href="/suche?q=Mitgliedschaft">
              Mehr entdecken
            </Link>
            <Link className="secondary-button" href="/tickets">
              Tickets ansehen
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
