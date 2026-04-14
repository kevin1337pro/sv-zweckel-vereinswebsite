import Link from "next/link";
import { quickLinks } from "@/data/site-content";

export function SiteFooter() {
  return (
    <footer id="footer" className="border-t border-white/10 bg-black/20">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-12 lg:grid-cols-[1fr_auto_auto] lg:px-8">
        <div>
          <p className="eyebrow">SV Zweckel</p>
          <h2 className="mt-4 text-3xl text-white">Startpunkt für die weitere Website-Entwicklung.</h2>
          <p className="mt-4 max-w-xl text-white/68">
            Das Projekt folgt jetzt der MVP-Reihenfolge aus dem Briefing: Bühne, Navigation,
            News, Teamseite und belastbare Conversion-Strecken.
          </p>
        </div>

        <div className="space-y-3 text-sm text-white/70">
          {quickLinks.map((link) => (
            <Link key={link.label} className="block hover:text-white" href={link.href}>
              {link.label}
            </Link>
          ))}
        </div>

        <div className="space-y-3 text-sm text-white/70">
          <Link className="block hover:text-white" href="/aktuell">
            News
          </Link>
          <Link className="block hover:text-white" href="/profis">
            Profis
          </Link>
          <Link className="block hover:text-white" href="/business">
            Business
          </Link>
          <Link className="block hover:text-white" href="/matchcenter">
            Matchcenter
          </Link>
          <Link className="block hover:text-white" href="/fanportal">
            Fanportal
          </Link>
          <Link className="block hover:text-white" href="/tickets">
            Tickets
          </Link>
        </div>
      </div>
    </footer>
  );
}
