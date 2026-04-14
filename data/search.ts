import { newsPosts } from "@/data/news";
import { playerProfiles } from "@/data/players";

export type SearchEntry = {
  title: string;
  href: string;
  type: "News" | "Seite" | "Spielerprofil";
  excerpt: string;
};

const staticEntries: SearchEntry[] = [
  {
    title: "Profis",
    href: "/profis",
    type: "Seite",
    excerpt: "Kader, Kennzahlen, Spielplan und Staff der ersten Mannschaft.",
  },
  {
    title: "Frauen",
    href: "/frauen",
    type: "Seite",
    excerpt: "Eigenständiger Bereich für Team, Entwicklung und Sichtbarkeit im Verein.",
  },
  {
    title: "Nachwuchs",
    href: "/nachwuchs",
    type: "Seite",
    excerpt: "Talentwerk, Förderlogik und die Übergänge in den Herrenbereich.",
  },
  {
    title: "Aktuell",
    href: "/aktuell",
    type: "Seite",
    excerpt: "News, Spieltage und aktuelle Vereinsstorys.",
  },
  {
    title: "Tickets",
    href: "/tickets",
    type: "Seite",
    excerpt: "Ticket-Landingpage mit Matchday-Info, Angeboten und Hospitality-Upgrades.",
  },
  {
    title: "Shop",
    href: "/shop",
    type: "Seite",
    excerpt: "Fanshop mit Kollektionen, Matchday-Produkten und Fanwear.",
  },
  {
    title: "Mitgliedschaft",
    href: "/mitgliedschaft",
    type: "Seite",
    excerpt: "Mitglied werden mit Vorteilen, Modellen und klarer Abschlusslogik.",
  },
  {
    title: "Business",
    href: "/business",
    type: "Seite",
    excerpt: "B2B-Landingpage für Sponsoring, Hospitality und Business Club.",
  },
  {
    title: "Matchcenter",
    href: "/matchcenter",
    type: "Seite",
    excerpt: "Spieltagszentrum mit Timeline, Vorschau, Tickerlogik und Matchday-Modulen.",
  },
  {
    title: "Fanportal",
    href: "/fanportal",
    type: "Seite",
    excerpt: "Login- und Premium-Teaser für personalisierte Vereinsflächen.",
  },
];

export const searchEntries: SearchEntry[] = [
  ...staticEntries,
  ...newsPosts.map((post) => ({
    title: post.title,
    href: `/aktuell/${post.slug}`,
    type: "News" as const,
    excerpt: post.excerpt,
  })),
  ...playerProfiles.map((player) => ({
    title: player.name,
    href: `/spieler/${player.slug}`,
    type: "Spielerprofil" as const,
    excerpt: `${player.team} | ${player.position} | ${player.summary}`,
  })),
];

export function searchContent(query: string) {
  const normalized = query.trim().toLowerCase();

  if (!normalized) {
    return [];
  }

  return searchEntries.filter((entry) => {
    const haystack = `${entry.title} ${entry.excerpt} ${entry.type}`.toLowerCase();
    return haystack.includes(normalized);
  });
}
