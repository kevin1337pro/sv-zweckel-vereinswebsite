import Image from "next/image";
import Link from "next/link";
import { MatchdayBar } from "@/components/matchday-bar";
import { NewsCard } from "@/components/news-card";
import {
  businessStats,
  membershipBenefits,
  productCards,
  teamCards,
} from "@/data/site-content";
import { newsPosts } from "@/data/news";
import bannerImage from "@/assets/sv_zweckel_banner.jpg";
import blogImage from "@/assets/blog_bild_1.webp";
import heroImage from "@/assets/header_bild_1.webp";
import hoodieImage from "@/assets/JAKO_Kapuzenjacke_Iconic.jpg";
import logoImage from "@/assets/svzweckel_logo.jpg";
import teamImage from "@/assets/team_sitzkreis_1_.webp";
import trikotGloryImage from "@/assets/JAKO_Trikot_Glory_kurzarm_front.jpg";
import trikotVintageImage from "@/assets/JAKO_Trikot_Vintage_kurzarm_front.jpg";

const shopImages = [trikotGloryImage, trikotVintageImage, hoodieImage];
const [featuredPost, ...newsItems] = newsPosts;

export default function Home() {
  return (
    <main className="min-h-screen bg-[var(--color-night)] text-white">
      <section id="hero" className="hero-shell">
        <div className="hero-grid">
          <div className="relative overflow-hidden rounded-[2rem] border border-white/10">
            <Image
              alt="Emotionale Vereinsaufnahme"
              className="h-full w-full object-cover"
              placeholder="blur"
              priority
              src={heroImage}
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,11,28,0.18),rgba(5,11,28,0.88))]" />
            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 lg:p-10">
              <p className="eyebrow">Matchday trifft Markenauftritt</p>
              <h1 className="max-w-4xl text-5xl leading-[0.92] text-white sm:text-6xl lg:text-8xl">
                Die digitale Heimat für Spieltag, Fans und Vereinswachstum.
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-7 text-white/78 sm:text-lg">
                Eine moderne Vereinswebsite im VFL-Bochum-Stil: emotional im Auftritt, klar in
                der Navigation und gebaut, um Tickets, Fanartikel und Partnerschaften sichtbar zu
                konvertieren.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link className="cta-button" href="/tickets">
                  Tickets kaufen
                </Link>
                <Link className="secondary-button" href="/mitgliedschaft">
                  Mitglied werden
                </Link>
              </div>
            </div>
          </div>

          <div className="grid gap-5">
            <div className="surface-card relative overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(30,113,255,0.32),transparent_55%)]" />
              <div className="relative">
                <p className="eyebrow">Nächstes Heimspiel</p>
                <h2 className="mt-3 text-3xl text-white">SV Zweckel vs. Horst 08</h2>
                <p className="mt-4 text-white/76">
                  Samstag, 19:30 Uhr. Frühzeitige Stadionöffnung, Flutlicht-Atmosphäre und
                  Merch-Promotion rund um das neue Matchtrikot.
                </p>
                <div className="mt-6 grid gap-3 text-sm text-white/76 sm:grid-cols-3">
                  <div className="rounded-2xl border border-white/8 bg-black/10 p-4">
                    Wettbewerb
                    <strong className="mt-2 block text-base text-white">Liga</strong>
                  </div>
                  <div className="rounded-2xl border border-white/8 bg-black/10 p-4">
                    Stadion
                    <strong className="mt-2 block text-base text-white">Lohmühle</strong>
                  </div>
                  <div className="rounded-2xl border border-white/8 bg-black/10 p-4">
                    Erwartung
                    <strong className="mt-2 block text-base text-white">Volle Kurve</strong>
                  </div>
                </div>
              </div>
            </div>

            <div className="surface-card overflow-hidden p-0">
              <div className="grid h-full gap-0 md:grid-cols-[1.2fr_0.9fr]">
                <div className="p-6">
                  <p className="eyebrow">Vereinsmarke</p>
                  <h2 className="mt-3 text-2xl text-white">
                    Premium-Menü, Storytelling und Commerce auf einer Bühne.
                  </h2>
                  <p className="mt-4 text-white/74">
                    Die erste Version priorisiert genau die Bereiche, die im Briefing als MVP
                    genannt sind: Startseite, Header, Fullscreen-Menü, News, Profi-Teamseite und
                    starke Conversion-Flächen.
                  </p>
                </div>
                <div className="relative min-h-52">
                  <Image
                    alt="SV Zweckel Banner"
                    className="h-full w-full object-cover"
                    placeholder="blur"
                    src={bannerImage}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <MatchdayBar />
      </section>

      <section id="news" className="content-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Aktuell</p>
            <h2 className="section-title">News, Storys und klare Aufmacher.</h2>
          </div>
          <Link className="section-link" href="/aktuell">
            Alle News
          </Link>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.25fr_0.95fr]">
          <article className="surface-card overflow-hidden p-0">
            <div className="grid md:grid-cols-[1.15fr_0.95fr]">
              <div className="relative min-h-80">
                <Image
                  alt="Blogmotiv"
                  className="h-full w-full object-cover"
                  placeholder="blur"
                  src={blogImage}
                />
              </div>
              <div className="p-6 sm:p-8">
                <p className="eyebrow">{featuredPost.category}</p>
                <h3 className="mt-4 text-3xl text-white">{featuredPost.title}</h3>
                <p className="mt-5 text-white/76">{featuredPost.excerpt}</p>
                <Link
                  className="mt-8 inline-flex text-sm font-medium text-[var(--color-bright)]"
                  href={`/aktuell/${featuredPost.slug}`}
                >
                  Story lesen
                </Link>
              </div>
            </div>
          </article>

          <div className="grid gap-4">
            {newsItems.map((item) => (
              <NewsCard key={item.slug} post={item} />
            ))}
          </div>
        </div>
      </section>

      <section id="teams" className="content-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Teams im Verein</p>
            <h2 className="section-title">Sportliche Identität wird klar gegliedert sichtbar.</h2>
          </div>
          <Link className="section-link" href="/profis">
            Zum Profi-Team
          </Link>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1fr_1.15fr]">
          <div className="grid gap-4">
            {teamCards.map((card) => (
              <Link key={card.title} className="surface-card transition hover:border-white/20 hover:bg-white/[0.08]" href={card.href}>
                <p className="eyebrow">{card.tag}</p>
                <h3 className="mt-3 text-3xl text-white">{card.title}</h3>
                <p className="mt-4 text-white/72">{card.copy}</p>
              </Link>
            ))}
          </div>

          <div className="surface-card overflow-hidden p-0">
            <div className="relative min-h-[28rem]">
              <Image
                alt="Team im Kreis"
                className="h-full w-full object-cover"
                placeholder="blur"
                src={teamImage}
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,11,28,0.05),rgba(5,11,28,0.82))]" />
              <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                <p className="eyebrow">Vereinskultur</p>
                <h3 className="mt-3 max-w-2xl text-4xl text-white">
                  Lokale Verwurzelung wird nicht behauptet, sondern visuell und inhaltlich geführt.
                </h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="shop" className="content-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Fanshop</p>
            <h2 className="section-title">Merchandise nicht verstecken, sondern inszenieren.</h2>
          </div>
          <Link className="section-link" href="/shop">
            Zum Fanshop
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {productCards.map((product, index) => (
            <article key={product.title} className="surface-card overflow-hidden p-0">
              <div className="relative min-h-72 border-b border-white/10 bg-[linear-gradient(180deg,rgba(30,113,255,0.2),rgba(5,11,28,0.15))]">
                <Image
                  alt={product.title}
                  className="h-full w-full object-cover"
                  placeholder="blur"
                  src={shopImages[index]}
                />
              </div>
              <div className="p-6">
                <p className="eyebrow">Shop Highlight</p>
                <h3 className="mt-3 text-2xl text-white">{product.title}</h3>
                <p className="mt-4 text-sm leading-7 text-white/72">{product.note}</p>
                <div className="mt-6 flex items-center justify-between gap-4">
                  <strong className="text-lg text-white">{product.price}</strong>
                  <Link className="secondary-button !px-4 !py-2 !text-sm" href="/shop">
                    Produkt ansehen
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="business" className="content-section">
        <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr]">
          <div className="surface-card">
            <p className="eyebrow">Business & Hospitality</p>
            <h2 className="mt-4 text-4xl text-white">
              Sponsorenflächen müssen wie ein Angebot wirken, nicht wie Restwerbung.
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-8 text-white/76">
              Der Business-Bereich ist jetzt als echte Landingpage angelegt: klare
              Nutzenargumente, sichtbare KPIs, Paketlogik und ein Einstieg in Hospitality,
              Netzwerk und Partnerschaftsanfragen.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {businessStats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-[1.75rem] border border-white/10 bg-black/12 p-5"
                >
                  <strong className="text-4xl text-white">{stat.value}</strong>
                  <p className="mt-3 text-sm leading-6 text-white/70">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="surface-card overflow-hidden p-0">
            <div className="grid h-full md:grid-rows-[1fr_auto]">
              <div className="relative min-h-72">
                <Image
                  alt="Vereinslogo"
                  className="h-full w-full object-cover"
                  placeholder="blur"
                  src={logoImage}
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,11,28,0.08),rgba(5,11,28,0.84))]" />
              </div>
              <div className="p-6">
                <p className="eyebrow">Lead-Zone</p>
                <h3 className="mt-3 text-3xl text-white">Partner werden beim SV Zweckel</h3>
                <p className="mt-4 text-white/72">
                  Sichtbarkeit im Stadion, Präsenz auf Matchday-Flächen und regionale Aktivierung
                  in einem sauberen Paket.
                </p>
                <Link className="mt-6 inline-flex text-sm font-medium text-[var(--color-bright)]" href="/business">
                  Business anfragen
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="membership" className="content-section">
        <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="surface-card">
            <p className="eyebrow">Mitgliedschaft</p>
            <h2 className="mt-4 text-4xl text-white">Community-Bindung braucht eine klare Abschlussstrecke.</h2>
            <p className="mt-5 max-w-2xl text-base leading-8 text-white/76">
              Die Mitgliedschaft wird nicht im Footer versteckt, sondern als eigener Funnel sichtbar
              geführt. Dafür gibt es jetzt auch eine eigenständige Landingpage mit Preislogik und
              Abschlussführung.
            </p>
            <div className="mt-8">
              <Link className="cta-button" href="/mitgliedschaft">
                Zur Mitgliedschaft
              </Link>
            </div>
          </div>

          <div className="surface-card">
            <p className="eyebrow">Mitglieder-Vorteile</p>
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
        </div>
      </section>

      <section id="newsletter" className="content-section pb-14">
        <div className="surface-card">
          <p className="eyebrow">Newsletter & App</p>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <h2 className="mt-4 text-4xl text-white">Nächster Ausbaupfad: CRM, Newsletter und App-Touchpoints.</h2>
              <p className="mt-5 text-base leading-8 text-white/76">
                Die Website hat jetzt eine belastbare Startseite, echte Inhaltsseiten und
                Conversion-Landingpages. Als nächstes kann daraus die vollwertige Plattform mit
                CMS, Detailrouting und Datenanbindungen entstehen.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <Link className="cta-button" href="/aktuell">
                News ansehen
              </Link>
              <Link className="secondary-button" href="/business">
                Business öffnen
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
