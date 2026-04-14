# Professionelle Vereinswebsite VFL Bochum Style  
  
Ja — auf Basis der Screenshots kann ich die Struktur gut erkennen.  
  
Du willst im Kern **zwei Dinge gleichzeitig**:  
	1.	eine **emotionale, moderne Vereinswebsite** mit starkem Markenauftritt,  
	2.	und ein **vollflächiges Premium-Menü**, das wie eine eigene Bühne wirkt und sofort Wertigkeit ausstrahlt.  
  
Die Seite soll nicht nur informativ sein, sondern **verkaufen**:  
Tickets, Fanartikel, Mitgliedschaften, Sponsorenflächen, Hospitality, Events, App-Downloads, Newsletter und Vereinsbindung.  
  
Hier ist ein sauberer Bauplan für so ein Projekt.  
  
⸻  
  
**1. Zielbild der Website**  
  
Die Website darf nicht wie ein normales Vereinsportal wirken, sondern wie die digitale Zentrale des Vereins.  
  
Sie muss gleichzeitig:  
	•	**Emotion erzeugen**  
durch große Bilder, Videos, Matchday-Stimmung, Storytelling, Heldenmomente  
	•	**Orientierung geben**  
durch klare Navigation, logische Unterseiten, starke Suche, Matchcenter, Teamseiten  
	•	**Umsatz machen**  
durch sichtbare Conversion-Pfade zu Tickets, Shop, Hospitality, Sponsoring, Mitgliedschaft  
	•	**Vertrauen aufbauen**  
durch professionelles Design, Performance, klare Markenführung, aktuelle Inhalte  
	•	**skalierbar sein**  
für Profis, Frauen, Nachwuchs, Fans, Sponsoren, Verein, Stadion, Presse, Business  
  
⸻  
  
**2. Grundidee der UX**  
  
**Startseite**  
  
Die Startseite ist die emotionale Bühne.  
  
So wie im Screenshot:  
	•	großes Hero-Bild oder Hero-Video  
	•	starke Vereinsstimmung  
	•	prominente News oder Kampagne  
	•	Matchday-/Spielcenter direkt sichtbar  
	•	oben reduzierte Navigation  
	•	Hamburger-Menü rechts  
	•	bei Klick fährt das **Full-Screen-Menü von rechts nach links ein**  
  
Die Startseite muss drei Ebenen vereinen:  
  
**Ebene 1: Emotion**  
	•	Vereinsmotiv  
	•	große Headlines  
	•	Jubiläum, Derby, Legenden, Kampagnen, Sondertrikots  
  
**Ebene 2: Aktualität**  
	•	News  
	•	nächstes Spiel  
	•	Tabelle  
	•	Ergebnisse  
	•	Highlights  
  
**Ebene 3: Conversion**  
	•	Tickets kaufen  
	•	Fanshop  
	•	Mitglied werden  
	•	Business/Sponsoring  
	•	Hospitality  
	•	Newsletter/App  
  
⸻  
  
**3. Menü-Konzept wie im Screenshot**  
  
**Verhalten**  
  
Das Menü ist kein kleines Dropdown, sondern ein **vollflächiges Overlay-Menü**.  
  
Beim Klick auf das Burger-/Menü-Icon:  
	•	das Menü slidet **von rechts nach links** über den ganzen Screen  
	•	der Hintergrund bleibt markenkonform in Vereinsfarbe  
	•	Logo bleibt sichtbar  
	•	Close-Icon oben rechts  
	•	Hauptnavigation links groß und dominant  
	•	Unterpunkte erscheinen mittig  
	•	Zusatzlinks und Socials unten  
	•	Werbeflächen / Sponsorenmodule rechts  
	•	alles wirkt wie eine kuratierte Landingpage  
  
**Animationslogik**  
  
Du hast es schon sehr gut beschrieben. So würde ich es bauen:  
  
**Stage 1**  
  
Overlay fährt ein:  
	•	Dauer ca. 500–700 ms  
	•	easing weich, hochwertig  
	•	leicht verzögert, damit es nicht billig wirkt  
  
**Stage 2**  
  
Hauptpunkte erscheinen nacheinander:  
	•	von oben nach unten  
	•	leicht von links nach rechts versetzt  
	•	opacity von 0 auf 1  
	•	translateY von -20 oder -30 px zu 0  
	•	staggered animation, z. B. 60–100 ms pro Punkt  
  
**Stage 3**  
  
Untermenü erscheint abhängig vom aktiven Hauptpunkt:  
	•	leicht verzögert nach den Hauptpunkten  
	•	sanftes Einblenden  
	•	kleinerer Versatz als Hauptpunkte  
	•	Hover-Wechsel animiert ohne harten Sprung  
  
**Stage 4**  
  
Footer-Links, Social-Icons und Werbeflächen kommen zuletzt:  
	•	sehr leichte Fade-up-Animation  
	•	Sponsor-Module dürfen minimal verzögert erscheinen  
  
**Menüaufbau**  
  
**Linke Spalte – Hauptbereiche**  
	•	Aktuell  
	•	Profis  
	•	Frauen  
	•	Nachwuchs / Talentwerk  
	•	Fans  
	•	Verein  
	•	Business / Netzwerk  
	•	Stadion / Matchday  
  
**Mittlere Spalte – Unterseiten**  
  
Beispiel bei „Profis“:  
	•	Mannschaft  
	•	Spielplan  
	•	Tabelle  
	•	Kader  
	•	Trainerteam  
	•	Statistiken  
	•	Transfers  
	•	Matchcenter  
	•	Termine  
  
**Rechte Spalte – Kommerzielle Module**  
	•	Ticket-Kampagne  
	•	nächstes Heimspiel  
	•	Fanshop-Promotion  
	•	Business Club / Hospitality  
	•	Hauptsponsoren  
	•	Sonderaktionen  
  
**Unterer Bereich**  
	•	App  
	•	Shop  
	•	Tickets  
	•	Mitgliedschaft  
	•	Newsletter  
	•	Social Media  
	•	Datenschutz / Impressum / Kontakt  
  
⸻  
  
**4. Informationsarchitektur der Vereinswebsite**  
  
Damit so eine Seite wirklich umfassend und wertvoll wird, brauchst du eine klare Struktur.  
  
**A. Startseite**  
  
Inhalte:  
	•	Hero-Kampagne / Top-News  
	•	nächstes Spiel  
	•	News-Slider  
	•	Highlights / Videos  
	•	Tabelle / Ergebnisse  
	•	Shop-Produkte  
	•	Ticket-CTA  
	•	Vereinswerte / Story-Sektion  
	•	Sponsorenband  
	•	Newsletter / App-CTA  
  
**B. Aktuell**  
	•	News  
	•	Spielberichte  
	•	Pressemitteilungen  
	•	Interviews  
	•	Videos  
	•	Vereinsmeldungen  
	•	Termine  
  
**C. Profis**  
	•	Mannschaft  
	•	Kader  
	•	Spielplan  
	•	Tabelle  
	•	Matchcenter  
	•	Statistiken  
	•	Trainerteam  
	•	medizinisches Team  
	•	Saisonübersicht  
  
**D. Frauen**  
	•	Team  
	•	Spielplan  
	•	Tabelle  
	•	Nachwuchs Frauen  
	•	Spielberichte  
	•	Partner  
	•	Entwicklung / Vision  
  
**E. Nachwuchs / Talentwerk**  
	•	Teams U-Mannschaften  
	•	Akademie  
	•	Trainer  
	•	Spieltage  
	•	Förderung  
	•	Talente im Fokus  
	•	Nachwuchsphilosophie  
  
**F. Fans**  
	•	Fanclubs  
	•	Auswärtsinfos  
	•	Choreos / Aktionen  
	•	Fankultur  
	•	Mitgliedschaft  
	•	FAQ  
	•	Service  
	•	Community-Aktionen  
  
**G. Verein**  
	•	Geschichte  
	•	Leitbild  
	•	Präsidium  
	•	Geschäftsführung  
	•	Satzung  
	•	Jobs  
	•	Nachhaltigkeit  
	•	Soziales Engagement  
	•	Kontakt  
  
**H. Business / Netzwerk**  
  
Ganz wichtig für hohen Verkaufswert.  
	•	Sponsoring  
	•	Hospitality  
	•	VIP / Logen  
	•	Business Club  
	•	Werbeflächen  
	•	Kooperationsmodelle  
	•	Cases / Reichweite  
	•	Ansprechpartner  
	•	Mediadaten  
	•	Leadformular  
  
**I. Stadion**  
	•	Anfahrt  
	•	Sitzplan  
	•	Blöcke  
	•	Kiosk / Services  
	•	Barrierefreiheit  
	•	Matchday-Ablauf  
	•	Sicherheitsinfos  
	•	Stadionordnung  
  
**J. Tickets**  
  
Ein eigener Conversion-Bereich:  
	•	Heimspiele  
	•	Auswärtsspiele  
	•	Dauerkarten  
	•	VIP-Tickets  
	•	Sitzplan  
	•	Ticket-FAQ  
	•	digitale Tickets  
  
**K. Shop**  
	•	Trikots  
	•	Fanwear  
	•	Accessoires  
	•	Sale  
	•	Kollektionen  
	•	Sondereditionen  
  
**L. Media**  
	•	Video  
	•	1848TV / Vereins-TV  
	•	Fotos  
	•	Downloads  
	•	Pressebereich  
  
⸻  
  
**5. Verkaufswert erhöhen: Was diese Website kaufstark macht**  
  
Wenn du willst, dass die Seite einen **hohen wirtschaftlichen Wert** hat, dann darf sie nicht nur hübsch sein. Sie braucht gezielte Umsatzarchitektur.  
  
**Die wichtigsten Conversion-Ziele**  
  
Die Website soll permanent auf diese Ziele hin optimieren:  
	•	Tickets verkaufen  
	•	Fanshop-Umsätze steigern  
	•	Mitglieder gewinnen  
	•	Sponsor-Leads generieren  
	•	Hospitality-Anfragen erzeugen  
	•	App-Installationen steigern  
	•	Newsletter aufbauen  
	•	Reichweite für Partner monetarisieren  
  
**Dafür brauchst du**  
  
**1. Permanente CTA-Zonen**  
  
Nicht nur im Header.  
Sondern verteilt über die ganze Seite:  
	•	Ticket kaufen  
	•	Mitglied werden  
	•	Fanartikel entdecken  
	•	Business Partner werden  
  
**2. Matchday-Commerce**  
  
Zum nächsten Spiel:  
	•	Tickets  
	•	Gegnerinfos  
	•	Stadioninfos  
	•	passende Fanartikel  
	•	Hospitality-Upgrades  
  
**3. Sponsoren nicht wie Werbung behandeln**  
  
Sondern als elegant integrierte Business-Flächen:  
	•	Premium Sponsor Slots  
	•	Kampagnenmodule  
	•	Matchday Presenting  
	•	Content-Sponsoring  
  
**4. Business-Bereich wie eine B2B-Landingpage**  
  
Viele Vereinsseiten verschenken hier Geld.  
Du brauchst:  
	•	Reichweitenargumente  
	•	Stadionfrequenz  
	•	Zielgruppen  
	•	Werbeinventar  
	•	Hospitality-Pakete  
	•	konkrete Anfrageformulare  
  
**5. Membership-Funnel**  
  
Mitgliedschaft nicht irgendwo verstecken.  
Eigene Landingpage mit:  
	•	Vorteile  
	•	emotionale Argumente  
	•	Preis  
	•	digitaler Abschluss  
	•	Community-Aspekt  
  
⸻  
  
**6. Technischer Bauplan**  
  
Für so ein Projekt würde ich es professionell und skalierbar aufsetzen.  
  
**Empfohlener Stack**  
  
**Frontend**  
	•	**Next.js**  
	•	**TypeScript**  
	•	**Tailwind CSS**  
	•	**Framer Motion** für Animationen  
	•	optional **GSAP** für sehr aufwendige Menü- und Hero-Animationen  
  
**CMS / Backend**  
  
Am besten **Headless CMS**, damit Redakteure Inhalte pflegen können, ohne das Design kaputtzumachen.  
  
Geeignete Optionen:  
	•	Strapi  
	•	Storyblok  
	•	Sanity  
	•	Contentful  
  
Für ein Vereinsprojekt mit vielen Redakteuren ist **Storyblok oder Strapi** sehr stark.  
  
**Commerce**  
	•	Shopify Headless  
oder  
	•	WooCommerce Headless  
oder  
	•	externer Ticket-Partner per API / Deep Links  
  
**Datenquellen**  
	•	Spielplan / Tabelle / Statistiken per API  
	•	News aus CMS  
	•	Videos aus YouTube/Vimeo oder eigener Mediathek  
	•	Ticketsystem angebunden  
	•	CRM / Newsletter angebunden  
  
**Hosting**  
	•	Vercel für Frontend  
	•	CMS separat  
	•	CDN für Bilder/Videos  
	•	Bildoptimierung unbedingt aktiv  
  
⸻  
  
**7. Komponentenliste für den Bau**  
  
Die Seite sollte komponentenbasiert gebaut werden.  
  
**Globale Komponenten**  
	•	Header  
	•	Sticky Utility Bar  
	•	Fullscreen Mega Menu  
	•	Footer  
	•	CTA Banner  
	•	Sponsor Bar  
	•	Social Bar  
	•	Cookie / Consent Layer  
	•	Global Search Overlay  
  
**Hero-Komponenten**  
	•	Hero Video  
	•	Hero Image  
	•	Headline Layer  
	•	CTA Button Gruppe  
	•	Matchday Hero  
	•	Campaign Hero  
  
**Content-Komponenten**  
	•	News Cards  
	•	Article Grid  
	•	Featured Article  
	•	Category Tabs  
	•	Matchcenter Box  
	•	Result Widget  
	•	Table Widget  
	•	Squad Cards  
	•	Staff Cards  
	•	Stats Blocks  
	•	Timeline Module  
	•	Gallery Module  
	•	Video Slider  
  
**Commerce-Komponenten**  
	•	Ticket CTA Block  
	•	Shop Product Slider  
	•	Membership CTA  
	•	Hospitality Lead Block  
	•	Sponsor Showcase  
	•	Contact Lead Form  
  
**Vereins-Komponenten**  
	•	History Section  
	•	Values Section  
	•	Stadium Info Module  
	•	FAQ Accordion  
	•	Downloads  
	•	Press Contact Box  
  
⸻  
  
**8. Detaillierter Plan für das Fullscreen-Menü**  
  
**Layout**  
  
**Desktop**  
	•	links 30–35%: Hauptnavigation  
	•	mitte 25–30%: Unterpunkte  
	•	rechts 30–35%: Promotion / Sponsoren / Teaser  
  
**Mobile**  
	•	erst Hauptpunkte  
	•	Unterpunkte per Accordion oder Step-View  
	•	CTA-Links unten sticky  
	•	Socials im Footer-Bereich  
  
**Zustände**  
	•	geschlossen  
	•	öffnend  
	•	offen  
	•	Hauptpunkt gewechselt  
	•	Unterpunkt aktiv  
	•	schließend  
  
**UX-Details**  
	•	Hover auf Hauptpunkt blendet passende Unterpunkte ein  
	•	aktiver Punkt ist weiß, inaktive leicht transparent  
	•	kleiner Marker links vom aktiven Punkt  
	•	Hintergrundgrafik reagiert subtil  
	•	Fokuszustände für Tastaturbedienung  
	•	ESC schließt Menü  
	•	body scroll lock aktiv  
	•	aria attributes für Barrierefreiheit  
  
**Motion-Prinzip**  
  
Nicht zu hektisch.  
Lieber:  
	•	ruhig  
	•	souverän  
	•	hochwertig  
	•	cineastisch  
  
⸻  
  
**9. Seitenaufbau der Startseite**  
  
So würde ich deine Startseite strukturieren:  
  
**1. Hero**  
	•	großes Bild/Video  
	•	emotionale Vereinsgeschichte oder aktuelles Thema  
	•	Primär-CTA  
	•	Sekundär-CTA  
	•	reduzierte Topnav  
	•	Quick-Icons rechts  
  
**2. Matchday-Bar**  
	•	Gegner  
	•	Uhrzeit  
	•	Wettbewerb  
	•	Saison  
	•	Spieltag  
	•	Links zu Info / Spielplan / Tabelle / Tickets  
  
**3. News-Sektion**  
	•	große Hauptstory  
	•	3–6 News Cards  
	•	„Alle News“  
  
**4. Ergebnisse + Tabelle**  
	•	letztes Spiel  
	•	nächstes Spiel  
	•	Live-/Matchcenter-Teaser  
	•	aktuelle Tabelle  
  
**5. Teams im Verein**  
	•	Profis  
	•	Frauen  
	•	Nachwuchs  
	•	kurze visuelle Einstiegsmodule  
  
**6. Fan- und Community-Bereich**  
	•	Mitgliedschaft  
	•	Fanclub  
	•	Aktionen  
	•	Soziale Projekte  
  
**7. Shop-Bereich**  
	•	Top-Produkte  
	•	Trikot der Saison  
	•	Sondereditionen  
  
**8. Business / Hospitality**  
	•	Sponsoring  
	•	VIP  
	•	Netzwerk  
	•	Werbeflächen  
	•	Ansprechpartner  
  
**9. Medienbereich**  
	•	Videos  
	•	Interviews  
	•	Galerie  
	•	Behind the scenes  
  
**10. Footer**  
	•	Linkstruktur  
	•	Kontakte  
	•	Rechtliches  
	•	Socials  
	•	App Download  
  
⸻  
  
**10. Redaktionssystem und Rollen**  
  
Für eine große Vereinsseite brauchst du Rollen.  
  
**Rollen**  
	•	Admin  
	•	Chefredaktion  
	•	News-Redaktion  
	•	Team-Redaktion  
	•	Business-Redaktion  
	•	Shop/Ticket-Marketing  
	•	Medienredaktion  
  
**Inhalte im CMS**  
	•	Newsartikel  
	•	Teamseiten  
	•	Spielerprofile  
	•	Tabellenmodule  
	•	Spieltagsdaten  
	•	Sponsor-Banner  
	•	Landingpages  
	•	Hero-Kampagnen  
	•	CTA-Blöcke  
	•	Medieninhalte  
  
**Wichtig**  
  
Das CMS muss so gebaut werden, dass Redakteure:  
	•	einfach Inhalte pflegen  
	•	Reihenfolgen ändern  
	•	Startseitenmodule austauschen  
	•	Kampagnen ein- und ausschalten  
	•	Sponsorflächen buchen oder tauschen können  
  
⸻  
  
**11. Performance und Qualität**  
  
Damit die Seite wirklich hochwertig wirkt, brauchst du technische Disziplin.  
  
**Pflichtpunkte**  
	•	sehr schnelle Ladezeiten  
	•	WebP/AVIF Bilder  
	•	Lazy Loading  
	•	optimierte Videos  
	•	SSR/SSG wo sinnvoll  
	•	Core Web Vitals im grünen Bereich  
	•	Accessibility  
	•	sauberes Responsive Design  
	•	Tracking für Conversions  
  
**Tracking**  
  
Einbauen:  
	•	Ticket-Clicks  
	•	Shop-Clicks  
	•	Mitgliedsanträge  
	•	Newsletter-Anmeldungen  
	•	Sponsor-Anfragen  
	•	Scrolltiefe  
	•	Nutzung des Menüs  
	•	Klicks auf Spieltagsmodule  
  
So kannst du später den Verkaufswert messbar steigern.  
  
⸻  
  
**12. Projektphasen für den Bau**  
  
**Phase 1 – Strategie**  
	•	Zielgruppen definieren  
	•	Hauptziele definieren  
	•	Seitenstruktur festlegen  
	•	Conversion-Ziele festlegen  
	•	Content-Arten definieren  
  
**Phase 2 – UX-Konzept**  
	•	Wireframes  
	•	Menülogik  
	•	Startseite  
	•	Teamseiten  
	•	Matchcenter  
	•	Business-Landingpages  
	•	Mobile UX  
  
**Phase 3 – UI-Design**  
	•	Farben  
	•	Typografie  
	•	Spacing  
	•	Animation-Prinzipien  
	•	Karten, Buttons, Overlays  
	•	Motion Design fürs Menü  
  
**Phase 4 – Technische Architektur**  
	•	Frontend Setup  
	•	CMS Setup  
	•	API-Struktur  
	•	Rollen/Rechte  
	•	Hosting / Deployment  
  
**Phase 5 – Entwicklung**  
	•	Grundlayout  
	•	Menü  
	•	Startseite  
	•	Content-Komponenten  
	•	Teamseiten  
	•	Ticket- und Shop-Integration  
	•	Business-Bereich  
	•	Performance-Optimierung  
  
**Phase 6 – Content & QA**  
	•	Inhalte einpflegen  
	•	Bildsprache prüfen  
	•	SEO  
	•	Accessibility  
	•	Responsiveness  
	•	Tracking testen  
  
**Phase 7 – Launch**  
	•	Soft Launch  
	•	Fehlerbehebung  
	•	Monitoring  
	•	Optimierung nach Nutzerdaten  
  
⸻  
  
**13. Prioritätenliste: Was zuerst gebaut werden sollte**  
  
Wenn du das effizient bauen willst, dann nicht alles gleichzeitig.  
  
**MVP-Reihenfolge**  
  
**Stufe 1**  
	•	Designsystem  
	•	Header  
	•	Fullscreen-Menü  
	•	Startseite  
	•	News-Listing  
	•	News-Detailseite  
	•	Profi-Teamseite  
	•	Matchday-Bar  
	•	Footer  
  
**Stufe 2**  
	•	Frauenbereich  
	•	Nachwuchsbereich  
	•	Tabellen/Spielpläne  
	•	Spielerprofile  
	•	Suche  
	•	Video-/Galeriemodule  
  
**Stufe 3**  
	•	Tickets  
	•	Shop-Integration  
	•	Mitgliedschaftslandingpage  
	•	Business/Hospitality  
	•	Sponsor-Module  
	•	Leadformulare  
  
**Stufe 4**  
	•	Personalisierung  
	•	App-Integration  
	•	Live-Matchcenter  
	•	Premium Content  
	•	Fanportal / Login  
  
⸻  
  
**14. Warum diese Art Website hohen Marktwert hat**  
  
Weil sie nicht nur eine Vereinsseite ist, sondern gleichzeitig:  
	•	Medienplattform  
	•	Markenbühne  
	•	Ticketmaschine  
	•	Shop-Verkaufsfläche  
	•	Sponsoring-Showcase  
	•	Community-Hub  
	•	Business-Landingpage  
  
Der hohe Verkaufswert entsteht, wenn Design, Technik und Kommerz sauber ineinandergreifen.  
  
Eine starke Vereinswebsite verkauft nicht aggressiv.  
Sie verkauft durch:  
	•	Stolz  
	•	Nähe  
	•	Professionalität  
	•	Aktualität  
	•	Begehrlichkeit  
	•	einfache Nutzerwege  
  
⸻  
  
**15. Meine klare Empfehlung für deinen Bau**  
  
Ich würde das so umsetzen:  
  
**Frontend:** Next.js + TypeScript + Tailwind + Framer Motion  
**CMS:** Storyblok oder Strapi  
**Animationen:** Framer Motion, bei Hero/Menü optional GSAP  
**Shop/Tickets:** per API oder externer Anbindung  
**Fokus zuerst:** Fullscreen-Menü, Startseite, News, Profis, Matchday, Business-Bereich  
  
Und gestalterisch:  
	•	viel Fläche  
	•	starke Typografie  
	•	reduzierte Navigation  
	•	emotionale Hero-Bereiche  
	•	klare kommerzielle Einstiegspunkte  
	•	ruhige, hochwertige Animationen  
  
⸻  
  
**16. Konkretes Seitenmodell für dein Projekt**  
  
**Hauptmenü**  
	•	Aktuell  
	•	Profis  
	•	Frauen  
	•	Nachwuchs  
	•	Fans  
	•	Verein  
	•	Business  
	•	Stadion  
  
**Utility Links**  
	•	Tickets  
	•	Shop  
	•	Mitglied werden  
	•	App  
	•	Suche  
	•	Login  
  
**Startseiten-CTAs**  
	•	Nächstes Spiel  
	•	Tickets sichern  
	•	Aktuelle News  
	•	Fanshop  
	•	Business Partner werden  
  
⸻  
  
Perfekt. Dann bekommst du jetzt den **konkreten Umsetzungsplan** in 3 Ebenen:  
	1.	**Sitemap**  
	2.	**Komponentenbaum**  
	3.	**Entwicklungsreihenfolge mit Phasen**  
  
So kannst du das Projekt entweder selbst strukturieren oder 1:1 an Entwickler, Agentur oder dein Team geben.  
  
⸻  
  
**1. Sitemap der Vereinswebsite**  
  
**Hauptnavigation**  
	•	Startseite  
	•	Aktuell  
	•	Profis  
	•	Frauen  
	•	Talentwerk  
	•	Fans  
	•	Verein  
	•	Business  
	•	Stadion  
	•	Tickets  
	•	Shop  
	•	Media  
	•	Kontakt  
  
⸻  
  
**1.1 Startseite**  
  
**Ziel:** Emotion, Orientierung, Conversion  
  
Unterbereiche:  
	•	Hero  
	•	Matchday-Bar  
	•	Top-News  
	•	Ergebnisse / nächstes Spiel  
	•	Tabelle / Spieltag  
	•	Profis / Frauen / Talentwerk Einstieg  
	•	Fanwelt  
	•	Shop-Highlights  
	•	Business / Hospitality  
	•	Video / Media  
	•	Sponsoren  
	•	Footer  
  
⸻  
  
**1.2 Aktuell**  
	•	News Übersicht  
	•	Einzelartikel  
	•	Spielberichte  
	•	Interviews  
	•	Pressemitteilungen  
	•	Termine  
	•	Video-Beiträge  
	•	Vereinsmeldungen  
  
⸻  
  
**1.3 Profis**  
	•	Übersicht  
	•	Mannschaft  
	•	Kader  
	•	Spielerprofil  
	•	Trainerteam  
	•	Spielplan  
	•	Ergebnisse  
	•	Tabelle  
	•	Statistiken  
	•	Matchcenter  
	•	Saisonarchiv  
	•	Termine  
  
⸻  
  
**1.4 Frauen**  
	•	Übersicht  
	•	Frauen I  
	•	Frauen II / weitere Teams  
	•	Kader  
	•	Spielerprofile  
	•	Spielplan  
	•	Ergebnisse  
	•	Tabelle  
	•	Partner  
	•	News  
	•	Termine / Spiele  
  
⸻  
  
**1.5 Talentwerk**  
	•	Übersicht  
	•	U-Mannschaften  
	•	Teams  
	•	Trainer  
	•	Spielpläne  
	•	Ergebnisse  
	•	Philosophie  
	•	Talente im Fokus  
	•	Nachwuchs-News  
	•	Anmeldung / Sichtung  
  
⸻  
  
**1.6 Fans**  
	•	Fanwelt  
	•	Mitglied werden  
	•	Fanclubs  
	•	Auswärtsinfos  
	•	Choreos / Aktionen  
	•	FAQ  
	•	Service  
	•	Community  
	•	Gewinnspiele  
	•	Downloads  
  
⸻  
  
**1.7 Verein**  
	•	Über uns  
	•	Geschichte  
	•	Leitbild  
	•	Präsidium  
	•	Geschäftsführung  
	•	Mitarbeitende  
	•	Satzung  
	•	Jobs  
	•	Nachhaltigkeit  
	•	Soziales Engagement  
	•	Kontakt  
  
⸻  
  
**1.8 Business**  
  
Das ist eine der wichtigsten Umsatzsektionen.  
	•	Business Startseite  
	•	Sponsoring  
	•	Hospitality  
	•	VIP / Logen  
	•	Business Club  
	•	Werbeflächen  
	•	Reichweite / Mediadaten  
	•	Cases / Partner  
	•	Ansprechpartner  
	•	Anfrageformular  
  
⸻  
  
**1.9 Stadion**  
	•	Übersicht  
	•	Anfahrt  
	•	Stadionplan  
	•	Blöcke / Sitzplan  
	•	Services  
	•	Gastronomie  
	•	Barrierefreiheit  
	•	Sicherheit  
	•	Stadionordnung  
	•	Matchday-Infos  
  
⸻  
  
**1.10 Tickets**  
	•	Ticketübersicht  
	•	Heimspiele  
	•	Auswärtsspiele  
	•	Dauerkarten  
	•	VIP-Tickets  
	•	Gruppenangebote  
	•	Ticket-FAQ  
	•	Digital Ticket / Wallet  
  
⸻  
  
**1.11 Shop**  
	•	Shop Landingpage  
	•	Trikots  
	•	Fanwear  
	•	Accessoires  
	•	Kinder  
	•	Sale  
	•	Sondereditionen  
	•	Produktdetailseiten  
  
⸻  
  
**1.12 Media**  
	•	Videos  
	•	Galerie  
	•	Vereins-TV  
	•	Downloads  
	•	Pressebereich  
	•	Akkreditierung  
  
⸻  
  
**1.13 Utility Pages**  
	•	Suche  
	•	Login / Konto  
	•	Newsletter  
	•	App Download  
	•	Impressum  
	•	Datenschutz  
	•	Cookie-Einstellungen  
	•	Barrierefreiheit  
	•	404-Seite  
  
⸻  
  
**2. Menü-Sitemap für das Fullscreen-Overlay**  
  
Das Menü ist eine eigene Experience.  
  
**Linke Hauptspalte**  
	•	Aktuell  
	•	Profis  
	•	Frauen  
	•	Talentwerk  
	•	Fans  
	•	Verein  
	•	Business  
	•	Stadion  
  
**Mittlere Unterspalte je nach aktivem Punkt**  
  
**Aktuell**  
	•	News  
	•	Termine  
	•	Spielberichte  
	•	Interviews  
	•	Presse  
	•	Videos  
  
**Profis**  
	•	Mannschaft  
	•	Kader  
	•	Spielplan  
	•	Tabelle  
	•	Statistiken  
	•	Matchcenter  
	•	Termine  
  
**Frauen**  
	•	Unsere Frauen & Mädchen  
	•	Frauen I  
	•	Teams  
	•	Partner  
	•	News  
	•	Termine / Spiele  
  
**Talentwerk**  
	•	Nachwuchs  
	•	Teams  
	•	Trainer  
	•	Spielpläne  
	•	Philosophie  
	•	Talente  
  
**Fans**  
	•	Mitgliedschaft  
	•	Fanclubs  
	•	Service  
	•	Aktionen  
	•	Auswärtsinfos  
	•	FAQ  
  
**Verein**  
	•	Geschichte  
	•	Leitbild  
	•	Führung  
	•	Jobs  
	•	Soziales  
	•	Kontakt  
  
**Business**  
	•	Sponsoring  
	•	Hospitality  
	•	VIP  
	•	Mediadaten  
	•	Partner werden  
	•	Ansprechpartner  
  
**Stadion**  
	•	Anfahrt  
	•	Sitzplan  
	•	Services  
	•	Matchday  
	•	Sicherheit  
	•	Barrierefreiheit  
  
**Unterer Bereich**  
	•	Tickets  
	•	Shop  
	•	App  
	•	Newsletter  
	•	Vereins-TV  
	•	Social Links  
  
**Rechte Spalte**  
	•	Ticket-Kampagne  
	•	Fanshop-Highlight  
	•	Sponsorenmodul  
	•	Business Club CTA  
	•	nächstes Heimspiel  
	•	Hospitality-Teaser  
  
⸻  
  
**3. Komponentenbaum**  
  
Jetzt die Bauteile, aus denen die Seite besteht.  
  
**3.1 Globale Layout-Komponenten**  
	•	SiteHeader  
	•	TopUtilityNav  
	•	FullscreenMenuOverlay  
	•	GlobalSearchOverlay  
	•	StickyMatchBar  
	•	SiteFooter  
	•	CookieConsent  
	•	FloatingQuickAction  
  
⸻  
  
**3.2 Menü-Komponenten**  
	•	MenuOverlayShell  
	•	MenuBackgroundLayer  
	•	MainMenuList  
	•	MainMenuItem  
	•	SubMenuPanel  
	•	SubMenuItem  
	•	MenuPromoPanel  
	•	MenuSponsorCards  
	•	MenuSocialBar  
	•	MenuBottomLinks  
	•	MenuCloseButton  
  
⸻  
  
**3.3 Startseiten-Komponenten**  
	•	HeroSection  
	•	HeroBackgroundMedia  
	•	HeroOverlay  
	•	HeroHeadline  
	•	HeroCTAGroup  
	•	HeroQuickIcons  
	•	MatchdayBar  
	•	MatchTeams  
	•	MatchMeta  
	•	MatchLinks  
	•	FeaturedNewsSection  
	•	NewsGrid  
	•	NewsCard  
	•	FeaturedArticleCard  
	•	ResultsSection  
	•	NextMatchCard  
	•	LastMatchCard  
	•	TableWidget  
	•	ClubWorldSection  
	•	TeamEntryCard  
	•	FansWorldCard  
	•	CommunityHighlight  
	•	ShopHighlightSection  
	•	ProductSlider  
	•	ProductCard  
	•	BusinessTeaserSection  
	•	HospitalityCard  
	•	SponsorCTA  
	•	LeadFormTeaser  
	•	MediaSection  
	•	VideoSlider  
	•	GalleryPreview  
	•	SponsorStrip  
  
⸻  
  
**3.4 News-Komponenten**  
	•	NewsListingPage  
	•	NewsFilterBar  
	•	NewsCardGrid  
	•	ArticlePage  
	•	ArticleHero  
	•	ArticleMeta  
	•	ArticleBody  
	•	ArticleSidebar  
	•	RelatedArticles  
  
⸻  
  
**3.5 Team-Komponenten**  
	•	TeamOverview  
	•	SquadGrid  
	•	PlayerCard  
	•	PlayerProfile  
	•	CoachCard  
	•	StaffGrid  
	•	StatsTable  
	•	FixtureList  
	•	ResultList  
  
⸻  
  
**3.6 Business-Komponenten**  
  
Ganz wichtig für den Verkaufswert.  
	•	BusinessHero  
	•	BusinessBenefitsGrid  
	•	ReachStatsSection  
	•	SponsorshipPackages  
	•	HospitalityOffers  
	•	BusinessClubSection  
	•	PartnerLogos  
	•	CaseStudySlider  
	•	LeadForm  
	•	ContactCards  
  
⸻  
  
**3.7 Ticket-/Commerce-Komponenten**  
	•	TicketHero  
	•	TicketCategoryGrid  
	•	SeatInfoModule  
	•	FAQAccordion  
	•	TicketCTA  
	•	ShopProductTeaser  
	•	MembershipCTA  
  
⸻  
  
**3.8 Stadion-Komponenten**  
	•	StadiumHero  
	•	ArrivalInfo  
	•	SeatMapPreview  
	•	ServiceCards  
	•	AccessibilityInfo  
	•	SafetyAccordion  
	•	MatchdayChecklist  
  
⸻  
  
**4. Seiten-Templates**  
  
Damit der Bau effizient wird, brauchst du wiederverwendbare Templates.  
  
**Pflicht-Templates**  
	•	Startseiten-Template  
	•	News-Listing-Template  
	•	Artikel-Template  
	•	Team-Übersicht-Template  
	•	Spielerprofil-Template  
	•	Business-Landingpage-Template  
	•	Standard-Content-Page  
	•	Kontaktseite  
	•	Ticket-Landingpage  
	•	Shop-Teaser-Landingpage  
	•	Fehlerseite / 404  
  
⸻  
  
**5. Technische Seitenstruktur im Frontend**  
  
Beispiel für ein sauberes Projekt mit Next.js:  
  
```
/app
  /(site)
    /page.tsx                     -> Startseite
    /aktuell/page.tsx
    /aktuell/[slug]/page.tsx
    /profis/page.tsx
    /profis/kader/page.tsx
    /profis/kader/[slug]/page.tsx
    /profis/spielplan/page.tsx
    /profis/tabelle/page.tsx
    /frauen/page.tsx
    /talentwerk/page.tsx
    /fans/page.tsx
    /verein/page.tsx
    /business/page.tsx
    /stadion/page.tsx
    /tickets/page.tsx
    /shop/page.tsx
    /media/page.tsx
    /kontakt/page.tsx
    /suche/page.tsx
/components
  /layout
  /menu
  /hero
  /news
  /match
  /team
  /business
  /forms
  /shared
/lib
  /api
  /cms
  /utils
/styles
/types

```
  
  
⸻  
  
**6. Entwicklungsreihenfolge**  
  
Jetzt der entscheidende Teil:  
**In welcher Reihenfolge du das Ganze baust**, damit es nicht chaotisch wird.  
  
**Phase 1 – Strategie und Definition**  
  
Ziel: Fundament festziehen  
  
**Aufgaben**  
	•	Ziele definieren  
	•	Zielgruppen definieren  
	•	Markenwirkung definieren  
	•	Seitenstruktur festlegen  
	•	Conversion-Ziele priorisieren  
	•	Content-Arten definieren  
  
**Ergebnis**  
	•	Projektdokument  
	•	Sitemap  
	•	UX-Ziele  
	•	Prioritätenliste  
  
⸻  
  
**Phase 2 – UX-Wireframes**  
  
Ziel: Layoutlogik entwickeln  
  
**Aufgaben**  
	•	Wireframe Startseite  
	•	Wireframe Fullscreen-Menü  
	•	Wireframe News-Seite  
	•	Wireframe Team-Seite  
	•	Wireframe Business-Seite  
	•	Wireframe Ticket-Seite  
	•	Wireframe Mobile Menü  
  
**Ergebnis**  
	•	klickbare Struktur  
	•	definierte Sektionen  
	•	definierte Benutzerwege  
  
⸻  
  
**Phase 3 – Designsystem**  
  
Ziel: visuelle Konsistenz  
  
**Aufgaben**  
	•	Farben  
	•	Typografie  
	•	Buttons  
	•	Cards  
	•	Spacing-System  
	•	Grid-System  
	•	Hover-States  
	•	Motion-Regeln  
	•	Icon-System  
	•	Formulare  
  
**Ergebnis**  
	•	UI Kit  
	•	Design Tokens  
	•	Komponentenregeln  
  
⸻  
  
**Phase 4 – Frontend-Setup**  
  
Ziel: saubere technische Basis  
  
**Aufgaben**  
	•	Next.js Projekt anlegen  
	•	TypeScript konfigurieren  
	•	Tailwind einrichten  
	•	Framer Motion einbauen  
	•	Routing-Struktur aufbauen  
	•	globale Layouts  
	•	Fonts  
	•	SEO-Grundstruktur  
	•	Metadata-Handling  
  
**Ergebnis**  
	•	lauffähiges Grundgerüst  
  
⸻  
  
**Phase 5 – Menü und Navigation zuerst**  
  
Das Menü ist hier ein Kernfeature und sollte früh gebaut werden.  
  
**Aufgaben**  
	•	Header bauen  
	•	Burger-Trigger  
	•	Fullscreen Overlay  
	•	Slide-In von rechts  
	•	Hauptpunkte  
	•	dynamische Unterpunkte  
	•	Sponsor-/Promo-Spalte  
	•	Footerlinks im Menü  
	•	Keyboard Navigation  
	•	Mobile Variante  
  
**Ergebnis**  
	•	funktionsfähiges Premium-Menü  
  
⸻  
  
**Phase 6 – Startseite bauen**  
  
**Aufgaben**  
	•	Hero mit Bild/Video  
	•	Matchday-Bar  
	•	News-Module  
	•	Tabellen-/Spielmodul  
	•	Clubbereiche  
	•	Shop-/Ticket-CTAs  
	•	Business-Teaser  
	•	Sponsorband  
	•	Footer  
  
**Ergebnis**  
	•	markenstarke Startseite  
  
⸻  
  
**Phase 7 – CMS-Anbindung**  
  
**Aufgaben**  
	•	CMS-Modelle definieren  
	•	News  
	•	Teams  
	•	Spieler  
	•	Hero-Kampagnen  
	•	CTA-Module  
	•	Sponsorenmodule  
	•	Seiteninhalte  
	•	Redakteurslogik  
  
**Ergebnis**  
	•	Inhalte sind pflegbar  
  
⸻  
  
**Phase 8 – Kernunterseiten**  
  
**Priorität**  
	1.	News  
	2.	Profis  
	3.	Frauen  
	4.	Talentwerk  
	5.	Business  
	6.	Stadion  
	7.	Tickets  
  
⸻  
  
**Phase 9 – Conversion-Schicht**  
  
Jetzt wird die Seite wirtschaftlich stark.  
  
**Aufgaben**  
	•	Ticket-CTA-Logik  
	•	Shop-Integration  
	•	Mitgliedschafts-Landingpage  
	•	Business-Anfragen  
	•	Hospitality-Funnel  
	•	Newsletter-Anmeldung  
	•	App-Install-CTA  
	•	Eventtracking  
  
**Ergebnis**  
	•	Seite verkauft aktiv  
  
⸻  
  
**Phase 10 – Motion und Premium-Polish**  
  
**Aufgaben**  
	•	feinere Animationen  
	•	Scroll-Reveal  
	•	Übergänge  
	•	Hover-States  
	•	Seitenwechsel  
	•	Menü-Stagger  
	•	Video-Optimierung  
	•	Loading-States  
  
**Ergebnis**  
	•	hohe Wertigkeit im Gefühl  
  
⸻  
  
**Phase 11 – SEO, Performance, Accessibility**  
  
**Aufgaben**  
	•	Metadaten  
	•	strukturierte Daten  
	•	Alt-Texte  
	•	Ladezeiten  
	•	Bildoptimierung  
	•	Keyboard-Navigation  
	•	Contrast Checks  
	•	Aria-Labels  
	•	Core Web Vitals  
  
**Ergebnis**  
	•	professionelle Produktionsqualität  
  
⸻  
  
**Phase 12 – Launch und Optimierung**  
  
**Aufgaben**  
	•	QA  
	•	Device-Tests  
	•	Tracking prüfen  
	•	Soft Launch  
	•	Fehler beheben  
	•	Heatmaps / Analytics  
	•	Conversion-Optimierung  
  
⸻  
  
**7. Priorisierte MVP-Version**  
  
Wenn du nicht alles sofort bauen willst, dann hier die sinnvolle erste Ausbaustufe.  
  
**MVP muss enthalten**  
	•	Startseite  
	•	Header + Fullscreen-Menü  
	•	Newsübersicht  
	•	Artikelansicht  
	•	Profis Übersichtsseite  
	•	Frauen Übersichtsseite  
	•	Matchday-Bar  
	•	Business Landingpage  
	•	Tickets Landingpage  
	•	Footer  
	•	CMS für News und Hero-Inhalte  
  
Das reicht schon, um **sehr hochwertig und verkaufsstark** zu wirken.  
  
⸻  
  
**8. Animationsplan für das Menü**  
  
Hier nochmal ganz konkret für Entwickler.  
  
**Öffnen**  
	•	Overlay von rechts: x: 100% -> 0%  
	•	Dauer: 0.55–0.75s  
	•	easing weich  
  
**Hauptmenü**  
	•	opacity: 0 -> 1  
	•	x: -20 -> 0  
	•	y: -18 -> 0  
	•	stagger pro Punkt: 0.07–0.1s  
  
**Untermenü**  
	•	leicht verzögert nach Hauptmenü  
	•	opacity: 0 -> 1  
	•	x: 15 -> 0  
	•	stagger pro Unterpunkt: 0.04–0.08s  
  
**Promo-Spalte**  
	•	opacity: 0 -> 1  
	•	y: 20 -> 0  
	•	Delay nach Untermenü  
  
**Footerlinks und Socials**  
	•	ganz zuletzt  
	•	sanftes Fade-In  
  
**Schließen**  
	•	reverse animation  
	•	schnell, aber nicht abrupt  
  
⸻  
  
**9. Datenmodelle im CMS**  
  
**News**  
	•	Titel  
	•	Slug  
	•	Teaser  
	•	Inhalt  
	•	Autor  
	•	Kategorie  
	•	Veröffentlichungsdatum  
	•	Hero-Bild  
	•	Galerie  
	•	CTA  
  
**Team**  
	•	Name  
	•	Bereich  
	•	Beschreibung  
	•	Trainer  
	•	Spielplan  
	•	Tabelle  
	•	Kader  
  
**Spieler**  
	•	Name  
	•	Position  
	•	Nummer  
	•	Bild  
	•	Statistiken  
	•	Vita  
	•	Social Links  
  
**Business-Seiten**  
	•	Hero  
	•	Textblöcke  
	•	Benefits  
	•	Partnerlogos  
	•	Kontaktperson  
	•	CTA  
	•	Formulare  
  
**Startseite**  
	•	Hero-Kampagne  
	•	News-Auswahl  
	•	Matchday-Infos  
	•	Shop-Teaser  
	•	Business-Teaser  
	•	Sponsorband  
  
⸻  
  
**10. Verkaufslogik der Website**  
  
Damit diese Seite wirklich einen hohen Wert hat, müssen Umsatzpfade bewusst verbaut werden.  
  
**Die 6 stärksten Umsatzachsen**  
	•	Tickets  
	•	Mitgliedschaft  
	•	Fanshop  
	•	Sponsoring  
	•	Hospitality  
	•	Newsletter/App als CRM-Aufbau  
  
**Überall integrieren**  
	•	im Hero  
	•	in der Matchday-Bar  
	•	im Menü  
	•	in Newsartikeln  
	•	auf Teamseiten  
	•	im Footer  
	•	auf Business-Seiten  
  
⸻  
  
**11. Teamstruktur für die Umsetzung**  
  
Wenn mehrere Leute daran arbeiten:  
  
**Rollen**  
	•	Projektleitung  
	•	UX/UI Designer  
	•	Frontend Developer  
	•	CMS/Backend Developer  
	•	Content Manager  
	•	Motion Designer  
	•	SEO/Tracking Person  
  
Wenn du klein startest:  
	•	1 Designer/Strategie  
	•	1 Frontend Dev  
	•	1 CMS/Backend Dev  
	•	1 Content-Verantwortlicher  
  
⸻  
  
**12. Realistische Bau-Reihenfolge in Wochen**  
  
**Woche 1**  
	•	Sitemap  
	•	Wireframes  
	•	UI-Konzept  
  
**Woche 2**  
	•	Designsystem  
	•	Header  
	•	Menü-Animation  
  
**Woche 3**  
	•	Startseite Frontend  
	•	Hero  
	•	Matchday-Bar  
	•	Footer  
  
**Woche 4**  
	•	News-System  
	•	Artikeltemplate  
	•	CMS-Anbindung  
  
**Woche 5**  
	•	Profis / Frauen / Talentwerk  
	•	Teammodule  
  
**Woche 6**  
	•	Business / Tickets / Stadion  
	•	Leadformulare  
  
**Woche 7**  
	•	Shop-Teaser  
	•	Feinschliff  
	•	Performance  
	•	Tracking  
  
**Woche 8**  
	•	QA  
	•	Launch-Vorbereitung  
  
⸻  
  
**13. Meine klare Empfehlung für dein Projekt**  
  
Wenn du so eine Seite bauen willst, würde ich sie **nicht direkt als normales WordPress-Theme denken**, sondern als:  
	•	**Next.js Frontend**  
	•	**Headless CMS**  
	•	hochqualitative Animationen  
	•	modulare Landingpage-Logik  
	•	klarer Sales-Fokus  
  
Warum?  
Weil du damit später viel leichter erweitern kannst:  
	•	Sponsoren-Module  
	•	Kampagnen  
	•	Matchcenter  
	•	App-Anbindungen  
	•	Business-Landingpages  
	•	Premium-Animationen  
  
⸻  
  
**r**.  
