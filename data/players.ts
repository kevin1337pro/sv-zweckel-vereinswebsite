export type PlayerProfile = {
  slug: string;
  name: string;
  number: string;
  position: string;
  age: number;
  team: "Profis" | "Frauen" | "Nachwuchs";
  hometown: string;
  foot: string;
  summary: string;
  strengths: string[];
};

export const playerProfiles: PlayerProfile[] = [
  {
    slug: "marvin-kessler",
    name: "Marvin Kessler",
    number: "4",
    position: "Innenverteidigung",
    age: 28,
    team: "Profis",
    hometown: "Gladbeck",
    foot: "Rechts",
    summary:
      "Kapitän und Taktgeber der letzten Linie. Kessler strukturiert Pressinghöhe, Standards und die emotionale Ordnung in engen Spielphasen.",
    strengths: [
      "Lautstarke Organisation gegen den Ball",
      "Timing im Herausrücken",
      "Kopfballpräsenz bei Standards",
    ],
  },
  {
    slug: "deniz-yilmaz",
    name: "Deniz Yilmaz",
    number: "8",
    position: "Zentrales Mittelfeld",
    age: 24,
    team: "Profis",
    hometown: "Gelsenkirchen",
    foot: "Beidfüßig",
    summary:
      "Verbindet Aufbau und letzte Drittel. Yilmaz bringt Rhythmus, Richtungswechsel und enge Lösungen unter Gegnerdruck.",
    strengths: [
      "Pressingresistenz im Halbraum",
      "Vertikale Passfenster",
      "Saubere Spielverlagerungen",
    ],
  },
  {
    slug: "tobias-merten",
    name: "Tobias Merten",
    number: "11",
    position: "Flügel",
    age: 22,
    team: "Profis",
    hometown: "Buer",
    foot: "Links",
    summary:
      "Explosiver Flügelspieler für Tiefenläufe, direkte Duelle und aggressives Gegenpressing nach Ballverlust.",
    strengths: [
      "Tempo im offenen Feld",
      "1-gegen-1 auf engem Raum",
      "Schneller Zugriff nach Ballverlust",
    ],
  },
  {
    slug: "jule-haverkamp",
    name: "Jule Haverkamp",
    number: "7",
    position: "Offensives Mittelfeld",
    age: 21,
    team: "Frauen",
    hometown: "Gladbeck",
    foot: "Rechts",
    summary:
      "Kreative Verbindungsspielerin mit klarer Präsenz zwischen den Linien und sauberem letzten Pass.",
    strengths: [
      "Zwischenlinienräume bespielen",
      "Letzter Pass",
      "Spielkontrolle in Umschaltsituationen",
    ],
  },
  {
    slug: "lea-bernhardt",
    name: "Lea Bernhardt",
    number: "3",
    position: "Innenverteidigung",
    age: 25,
    team: "Frauen",
    hometown: "Dorsten",
    foot: "Links",
    summary:
      "Defensiv stabile Führungsspielerin mit sauberem linken Aufbauspiel und guter Kommunikation.",
    strengths: [
      "Erster Pass unter Druck",
      "Zweikampfführung",
      "Spieleröffnung mit links",
    ],
  },
  {
    slug: "emir-sahin",
    name: "Emir Sahin",
    number: "10",
    position: "U17 Spielmacher",
    age: 16,
    team: "Nachwuchs",
    hometown: "Gladbeck",
    foot: "Rechts",
    summary:
      "Technisch klarer Verbindungsspieler im Talentwerk mit engem Ballgefühl und starkem Timing im Passspiel.",
    strengths: [
      "Enge Ballführung",
      "Spielverlagerung",
      "Entscheidungsverhalten unter Druck",
    ],
  },
];

export function getPlayerBySlug(slug: string) {
  return playerProfiles.find((player) => player.slug === slug);
}
