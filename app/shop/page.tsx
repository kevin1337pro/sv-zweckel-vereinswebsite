import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/page-hero";
import { shopCollections } from "@/data/conversion";
import { productCards } from "@/data/site-content";
import hoodieImage from "@/assets/JAKO_Kapuzenjacke_Iconic.jpg";
import trikotGloryImage from "@/assets/JAKO_Trikot_Glory_kurzarm_front.jpg";
import trikotVintageImage from "@/assets/JAKO_Trikot_Vintage_kurzarm_front.jpg";

export const metadata: Metadata = {
  title: "Shop | SV Zweckel",
  description: "Fanshop-Landingpage mit Kollektionen und Produktinszenierung.",
};

const shopImages = [trikotGloryImage, trikotVintageImage, hoodieImage];

export default function ShopPage() {
  return (
    <main className="min-h-screen bg-[var(--color-night)] text-white">
      <PageHero
        eyebrow="Shop"
        title="Merchandising wird als eigenständige Verkaufsfläche aufgebaut."
        copy="Der Shop-Bereich folgt dem Briefing: Produkte, Kollektionen und Matchday-Relevanz werden sichtbar inszeniert statt nur verlinkt."
        primaryHref="#produkte"
        primaryLabel="Zu den Produkten"
        secondaryHref="/tickets"
        secondaryLabel="Zum Spieltag"
      />

      <section className="content-section pt-0">
        <div className="grid gap-6 md:grid-cols-3">
          {shopCollections.map((collection) => (
            <article key={collection.title} className="surface-card">
              <p className="eyebrow">Kollektion</p>
              <h2 className="mt-4 text-3xl text-white">{collection.title}</h2>
              <p className="mt-4 text-sm leading-7 text-white/72">{collection.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="produkte" className="content-section pb-14">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Top-Produkte</p>
            <h2 className="section-title">Drei sichtbare Einstiegspunkte in den Fanshop.</h2>
          </div>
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
                <strong className="mt-6 block text-lg text-white">{product.price}</strong>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
