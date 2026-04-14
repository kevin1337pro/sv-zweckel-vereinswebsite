import type { Metadata } from "next";
import { BusinessLeadForm } from "@/components/business-lead-form";
import { PageHero } from "@/components/page-hero";
import { businessBenefits, businessPackages } from "@/data/conversion";
import { businessStats } from "@/data/site-content";

export const metadata: Metadata = {
  title: "Business | SV Zweckel",
  description: "Business-, Sponsoring- und Hospitality-Landingpage mit Leadformular.",
};

export default function BusinessPage() {
  return (
    <main className="min-h-screen bg-[var(--color-night)] text-white">
      <PageHero
        eyebrow="Business & Hospitality"
        title="Der Business-Bereich wird als echte B2B-Landingpage geführt."
        copy="Genau wie im Briefing vorgesehen: Reichweitenargumente, Paketlogik, Hospitality und ein klarer Lead-Einstieg statt einer passiven Sponsorenseite."
        primaryHref="#pakete"
        primaryLabel="Zu den Paketen"
        secondaryHref="#lead"
        secondaryLabel="Anfrage stellen"
      />

      <section className="content-section pt-0">
        <div className="grid gap-6 md:grid-cols-3">
          {businessStats.map((stat) => (
            <article key={stat.label} className="surface-card">
              <p className="eyebrow">Reichweite</p>
              <strong className="mt-4 block text-5xl text-white">{stat.value}</strong>
              <p className="mt-4 text-sm leading-7 text-white/72">{stat.label}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="pakete" className="content-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Pakete</p>
            <h2 className="section-title">Drei klar lesbare Einstiege für Partner und Hospitality.</h2>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {businessPackages.map((item) => (
            <article key={item.title} className="surface-card">
              <p className="eyebrow">Paket</p>
              <h3 className="mt-4 text-3xl text-white">{item.title}</h3>
              <strong className="mt-4 block text-4xl text-white">{item.price}</strong>
              <p className="mt-4 text-sm leading-7 text-white/72">{item.copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="content-section">
        <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="surface-card">
            <p className="eyebrow">Warum es funktioniert</p>
            <div className="mt-5 space-y-3">
              {businessBenefits.map((benefit) => (
                <div
                  key={benefit}
                  className="rounded-[1.5rem] border border-white/10 bg-black/12 px-5 py-4 text-sm leading-7 text-white/76"
                >
                  {benefit}
                </div>
              ))}
            </div>
          </div>

          <div id="lead">
            <BusinessLeadForm />
          </div>
        </div>
      </section>
    </main>
  );
}
