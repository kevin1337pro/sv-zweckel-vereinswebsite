import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[var(--color-night)] text-white">
      <section className="mx-auto flex max-w-4xl px-5 py-24 lg:px-8">
        <div className="surface-card w-full">
          <p className="eyebrow">404</p>
          <h1 className="mt-4 text-5xl text-white sm:text-6xl">Diese Seite wurde nicht gefunden.</h1>
          <p className="mt-5 max-w-2xl text-base leading-8 text-white/76">
            Die Route existiert aktuell nicht oder der angeforderte Inhalt wurde noch nicht in die
            Website-Struktur übernommen.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link className="cta-button" href="/">
              Zur Startseite
            </Link>
            <Link className="secondary-button" href="/aktuell">
              Zu den News
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
