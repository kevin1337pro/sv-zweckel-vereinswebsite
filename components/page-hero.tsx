import Link from "next/link";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  copy: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel?: string;
  secondaryHref?: string;
};

export function PageHero({
  eyebrow,
  title,
  copy,
  primaryLabel,
  primaryHref,
  secondaryLabel,
  secondaryHref,
}: PageHeroProps) {
  return (
    <section className="mx-auto max-w-7xl px-5 pb-6 pt-10 lg:px-8 lg:pt-14">
      <div className="surface-card overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(30,113,255,0.28),transparent_45%)]" />
        <div className="relative max-w-4xl">
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="mt-4 max-w-4xl text-5xl text-white sm:text-6xl lg:text-7xl">{title}</h1>
          <p className="mt-5 max-w-2xl text-base leading-8 text-white/76 sm:text-lg">{copy}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link className="cta-button" href={primaryHref}>
              {primaryLabel}
            </Link>
            {secondaryLabel && secondaryHref ? (
              <Link className="secondary-button" href={secondaryHref}>
                {secondaryLabel}
              </Link>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
