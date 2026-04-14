export type NewsPost = {
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  publishedAt: string;
  readTime: string;
  kicker: string;
  paragraphs: string[];
  bullets: string[];
};

export const newsPosts: NewsPost[] = [
  {
    slug: "derby-woche-mit-offenem-training-und-fansprechstunde",
    category: "Spieltag",
    title: "Derby-Woche mit offenem Training und Fansprechstunde",
    excerpt:
      "Der Verein öffnet zwei öffentliche Formate vor dem Heimspiel und setzt auf maximale Nähe zur Kurve.",
    publishedAt: "15. April 2026",
    readTime: "4 Min.",
    kicker: "Verein, Mannschaft und Fans rücken vor dem Flutlichtspiel sichtbar enger zusammen.",
    paragraphs: [
      "Die Derby-Woche wird bewusst als gemeinsamer Vereinsmoment inszeniert. Das offene Training am Mittwoch und die Fansprechstunde am Donnerstag schaffen Nähe, ohne den professionellen Spieltagsfokus zu verlieren.",
      "Genau diese Verbindung aus Emotion, Zugänglichkeit und klarer Choreografie soll die neue Website transportieren. News werden nicht nur publiziert, sondern als sichtbare Aktivierung für Spieltag, Shop und Mitgliedschaft geführt.",
      "Zum Heimspiel gegen Horst 08 werden zusätzlich Merch-Flächen am Stadion, ein früherer Einlass und ein aktiviertes Familiensegment kommuniziert. Damit wird das Matchcenter später zur Schnittstelle für Information und Conversion.",
    ],
    bullets: [
      "Offenes Training mit klaren Zuschauerzonen und kurzer Signierstunde",
      "Fansprechstunde mit Trainerteam, Mannschaftsrat und Nachwuchsleitung",
      "Merch-Aktion rund um das neue Heimtrikot mit Matchday-Angebot",
    ],
  },
  {
    slug: "neue-business-offensive-fuer-regionale-partner",
    category: "Verein",
    title: "Neue Business-Offensive für regionale Partner",
    excerpt:
      "Hospitality, Sichtbarkeit und Storytelling werden auf einer gemeinsamen Plattform gebündelt.",
    publishedAt: "12. April 2026",
    readTime: "5 Min.",
    kicker: "Der Business-Bereich wird als echte B2B-Landingpage gedacht und nicht als Sponsorenseite im Abseits.",
    paragraphs: [
      "Mit der neuen Business-Offensive bündelt der Verein Sponsoring, Hospitality und Netzwerkformate auf einer gemeinsamen Argumentationslinie. Entscheidend ist dabei nicht nur Sichtbarkeit, sondern die saubere Übersetzung in konkrete Angebotsmodule.",
      "Die Website wird dafür Premium-Slots, Hospitality-Stufen, Reichweitenkennzahlen und Ansprechpartner klar strukturieren. So entsteht eine digitale Vertriebsoberfläche, die für regionale Partner verständlich und anschlussfähig ist.",
      "Die erste Ausbaustufe zeigt diesen Ansatz bereits im Menü und auf der Startseite. Als nächster Schritt wird daraus ein vollständiger Business-Bereich mit Cases, Mediadaten und Lead-Strecken.",
    ],
    bullets: [
      "Drei Hospitality-Stufen vom Matchday-Upgrade bis zum Partnerpaket",
      "Sichtbare Reichweitenargumente für Website, Stadion und Community",
      "Klarer Ansprechpartner statt verstreuter Kontaktpunkte",
    ],
  },
  {
    slug: "u17-startet-in-die-fruehjahrsrunde-mit-klarem-entwicklungsplan",
    category: "Talentwerk",
    title: "U17 startet in die Frühjahrsrunde mit klarem Entwicklungsplan",
    excerpt:
      "Athletik, Spielintelligenz und lokale Identität stehen im Zentrum des Förderansatzes.",
    publishedAt: "09. April 2026",
    readTime: "3 Min.",
    kicker: "Das Talentwerk soll auf der Website nicht beiläufig erscheinen, sondern sichtbar als Zukunftsachse geführt werden.",
    paragraphs: [
      "Die U17 startet mit einem klaren Profil in die Frühjahrsrunde. Im Mittelpunkt stehen Entscheidungsverhalten unter Druck, körperliche Robustheit und ein Spielverständnis, das früh an den Stil der Ersten Mannschaft anschließt.",
      "Für die Website bedeutet das: Nachwuchs ist kein Randthema. Teams, Trainer, Förderlogik und Übergänge in den Herrenbereich werden als zusammenhängende Geschichte erzählt.",
      "Diese Perspektive erhöht nicht nur die sportliche Glaubwürdigkeit, sondern stärkt auch die lokale Identität des Vereins gegenüber Fans, Eltern und Partnern.",
    ],
    bullets: [
      "Einheitliche Spielprinzipien zwischen U17 und Erster Mannschaft",
      "Klare Trainingssteuerung mit Athletik- und Entscheidungsmodulen",
      "Regionale Identität als sichtbarer Bestandteil der Talentkommunikation",
    ],
  },
];

export function getNewsPostBySlug(slug: string) {
  return newsPosts.find((post) => post.slug === slug);
}
