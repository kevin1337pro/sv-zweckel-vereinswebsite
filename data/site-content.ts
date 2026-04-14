export type NavSubItem = {
  label: string;
  href: string;
};

export type NavItem = {
  label: string;
  href: string;
  description: string;
  links: NavSubItem[];
  promo: {
    eyebrow: string;
    title: string;
    copy: string;
    cta: string;
    href: string;
  };
};

export type QuickLink = {
  label: string;
  href: string;
};

export const navItems: NavItem[] = [
  {
    label: "Start",
    href: "/",
    description: "Der emotionale Einstieg in Spieltag, News und Vereinsmarke.",
    links: [
      { label: "Hero", href: "/#hero" },
      { label: "Matchday", href: "/matchcenter" },
      { label: "News-Highlights", href: "/#news" },
      { label: "Fanshop", href: "/shop" },
      { label: "Business", href: "/business" },
    ],
    promo: {
      eyebrow: "Startpunkt",
      title: "Bühne für Marke, Stimmung und Conversion",
      copy: "Die Startseite bündelt Matchday, Fanartikel, Vereinskultur und Sponsoring auf einer sichtbaren Hauptachse.",
      cta: "Zur Startseite",
      href: "/",
    },
  },
  {
    label: "Aktuell",
    href: "/aktuell",
    description: "Storys, Spieltage und alles, was den Verein bewegt.",
    links: [
      { label: "Alle News", href: "/aktuell" },
      {
        label: "Derby-Woche",
        href: "/aktuell/derby-woche-mit-offenem-training-und-fansprechstunde",
      },
      {
        label: "Business-Offensive",
        href: "/aktuell/neue-business-offensive-fuer-regionale-partner",
      },
      {
        label: "Talentwerk Fokus",
        href: "/aktuell/u17-startet-in-die-fruehjahrsrunde-mit-klarem-entwicklungsplan",
      },
      { label: "Matchcenter", href: "/matchcenter" },
    ],
    promo: {
      eyebrow: "Top-Thema",
      title: "Heimspieltag gegen Horst 08",
      copy: "Stadionöffnung 90 Minuten vorher, Fanshop-Aktion und Familienblock im Fokus.",
      cta: "Zu den News",
      href: "/aktuell",
    },
  },
  {
    label: "Profis",
    href: "/profis",
    description: "Alles rund um Kader, Saisonziele und Leistung.",
    links: [
      { label: "Mannschaft", href: "/profis#kader" },
      { label: "Spielplan", href: "/profis#spielplan" },
      { label: "Tabelle", href: "/profis#tabelle" },
      { label: "Trainerteam", href: "/profis#staff" },
      { label: "Statistiken", href: "/profis#kennzahlen" },
      { label: "Matchcenter", href: "/matchcenter" },
    ],
    promo: {
      eyebrow: "Saison 2026",
      title: "Kader mit klarer Achse",
      copy: "Erfahrung im Zentrum, Tempo außen und eine neue Intensität gegen den Ball.",
      cta: "Zum Profi-Team",
      href: "/profis",
    },
  },
  {
    label: "Frauen",
    href: "/frauen",
    description: "Eigenständiger Bereich für Team, Entwicklung und Sichtbarkeit.",
    links: [
      { label: "Teamfokus", href: "/frauen#team" },
      { label: "Spielplan", href: "/frauen#spielplan" },
      { label: "Kennzahlen", href: "/frauen#kennzahlen" },
      { label: "Spielerinnen", href: "/frauen#spielerinnen" },
      { label: "Partner", href: "/frauen#partner" },
    ],
    promo: {
      eyebrow: "Frauenfußball",
      title: "Mehr Sichtbarkeit mit eigenem Auftritt",
      copy: "Der Bereich zeigt Team, Perspektive und sportliche Entwicklung als eigenständige Vereinsachse.",
      cta: "Zum Frauen-Team",
      href: "/frauen",
    },
  },
  {
    label: "Nachwuchs",
    href: "/nachwuchs",
    description: "Talentwerk, Förderung und Perspektive für die Region.",
    links: [
      { label: "Teams", href: "/nachwuchs#teams" },
      { label: "Akademie", href: "/nachwuchs#akademie" },
      { label: "Trainer", href: "/nachwuchs#akademie" },
      { label: "Spieltage", href: "/nachwuchs#spieltage" },
      { label: "Talente im Fokus", href: "/spieler/emir-sahin" },
    ],
    promo: {
      eyebrow: "Talentwerk",
      title: "Aus der Region für die Erste",
      copy: "Der Nachwuchsbereich wird als sichtbare Pipeline und Identitätskern inszeniert.",
      cta: "Zum Nachwuchs",
      href: "/nachwuchs",
    },
  },
  {
    label: "Fans",
    href: "/mitgliedschaft",
    description: "Mitgliedschaft, Kultur, Reisen und Aktionen.",
    links: [
      { label: "Mitglied werden", href: "/mitgliedschaft" },
      { label: "Mitgliedschaftsmodelle", href: "/mitgliedschaft#stufen" },
      { label: "Shop", href: "/shop" },
      { label: "Fanportal", href: "/fanportal" },
      { label: "Auswärtsinfos", href: "/aktuell" },
      { label: "Community", href: "/fanportal" },
      { label: "FAQ", href: "/#footer" },
    ],
    promo: {
      eyebrow: "Community",
      title: "Mitgliedschaft mit echter Nähe",
      copy: "Vorkaufsrecht, Events, exklusive Inhalte und direkter Kontakt zum Verein, später ergänzt um Login und Premium-Zugänge.",
      cta: "Zum Fanportal",
      href: "/fanportal",
    },
  },
  {
    label: "Business",
    href: "/business",
    description: "Sponsoring, Hospitality und regionale Partnerschaften.",
    links: [
      { label: "Sponsoring", href: "/business#pakete" },
      { label: "Hospitality", href: "/tickets" },
      { label: "Business Club", href: "/business#pakete" },
      { label: "Reichweite", href: "/business" },
      { label: "Kontakt", href: "/business#lead" },
    ],
    promo: {
      eyebrow: "B2B",
      title: "Reichweite mit echter Stadionnähe",
      copy: "Professionelle Sponsorflächen, Hospitality-Pakete und planbare Aktivierungsformate.",
      cta: "Partner werden",
      href: "/business",
    },
  },
];

export const quickLinks: QuickLink[] = [
  { label: "Matchcenter", href: "/matchcenter" },
  { label: "Tickets", href: "/tickets" },
  { label: "Shop", href: "/shop" },
  { label: "Suche", href: "/suche" },
  { label: "Mitgliedschaft", href: "/mitgliedschaft" },
  { label: "Fanportal", href: "/fanportal" },
];

export const results = [
  { label: "Letztes Spiel", value: "SVZ 3:1 ETuS", meta: "Kreisliga A | Heim" },
  { label: "Nächstes Spiel", value: "SVZ vs. Horst 08", meta: "Sa, 19:30 Uhr" },
  { label: "Tabellenplatz", value: "#2", meta: "54 Punkte | +27 Tore" },
];

export const teamCards = [
  {
    title: "Profis",
    copy: "Klares Leistungszentrum mit Matchday-Druck, Tabellenfokus und sichtbaren Lead-Spielern.",
    tag: "Erste Mannschaft",
    href: "/profis",
  },
  {
    title: "Frauen",
    copy: "Eigenständiger Auftritt mit Perspektive, Sichtbarkeit und wachsender sportlicher Relevanz.",
    tag: "Aufbau & Entwicklung",
    href: "/frauen",
  },
  {
    title: "Nachwuchs",
    copy: "Lokale Talente, klare Spielidee und strukturierte Übergänge in den Herrenbereich.",
    tag: "Talentwerk",
    href: "/nachwuchs",
  },
];

export const productCards = [
  {
    title: "Glory Matchtrikot",
    price: "69,00 EUR",
    note: "Spieltagsschnitt, starke Farbfläche, ideal für Heimspiele.",
  },
  {
    title: "Vintage Trikot",
    price: "64,00 EUR",
    note: "Retro-Silhouette für Vereinsnostalgie und Sonderaktionen.",
  },
  {
    title: "Iconic Kapuzenjacke",
    price: "79,00 EUR",
    note: "Fanwear mit Alltagstauglichkeit und sauberer Markenwirkung.",
  },
];

export const businessStats = [
  { value: "14k", label: "monatliche Reichweitenkontakte" },
  { value: "9", label: "sichtbare Sponsorpakete" },
  { value: "3", label: "Hospitality-Stufen für Partner" },
];

export const membershipBenefits = [
  "Vorkaufsrecht für Spitzenspiele und Sonderaktionen",
  "Mitgliederabende mit Spielern, Staff und Partnern",
  "Exklusive Inhalte, Merch-Angebote und Community-Formate",
];
