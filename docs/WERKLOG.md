# Werklog

Na elke sessie twee tot vier regels: de datum, wie er gewerkt heeft, wat er
veranderd is en wat er nog openstaat. Zo weten Dennis en Gerard van elkaar wat
er gebeurd is, ook als er een tijd tussen zit.

Nieuwste bovenaan.

---

## 2026-12-31 · Claude (met Gerard)

- De foto bovenaan de homepage zoomt na het scherp worden heel langzaam in
  naar het oog en weer terug (28 s heen, 28 s terug; alleen transform). Op een
  staand scherm minder ver. Bij "minder beweging" staat hij stil.
- Gevraagd: filmmateriaal van de Visioffice X+. Online niets bruikbaars voor
  klanten gevonden; advies: Essilor om materiaal vragen of zelf filmen.

## 2026-12-28 · Claude (met Gerard)

- Oud en nieuw: donderdag 31 december om 15:00 dicht, vrijdag 1 januari
  gesloten, zaterdag 2 januari gewone tijden.

## 2026-12-22 (later) · Claude (met Gerard)

- Openingstijden zonder scrollen: de status bovenaan de homepage is een knop
  die de tijden eronder openklapt (`TijdenUitklap`), en in de menubalk zit op
  elke pagina een klokje met een open/dicht-stipje en een uitklapvenster
  (`TijdenKnop`). Beide gebruiken hetzelfde lijstje als de voettekst.
- De menutest zoekt de menuknop nu op naam; het klokje heeft ook aria-controls.

## 2026-12-22 · Claude (met Gerard)

- Het lijstje met openingstijden (homepage, contact, voettekst) toont nu de
  komende zeven dagen met datum en echte tijden zodra daar een afwijkende dag
  in zit, met de reden eronder en "Let op: deze week andere tijden" erboven.
  Anders blijft het de vaste week. Wordt in de browser berekend
  (`src/components/Openingstijden.tsx`, `komendeWeek` in `src/lib/openingstijden.ts`).

## 2026-12-06 · Claude (met Gerard)

- Vakantiebalk bovenaan de site: gesloten van 12 t/m 21 december, dinsdag 22
  december eenmalig extra open; de balk linkt naar Afspraak maken. De gesloten
  dagen en de extra dinsdag staan ook in de uitzonderingen.
- De balk controleert de datum nu ook in de browser, zodat hij op 22 december
  vanzelf weg is zonder nieuwe build (`src/lib/mededeling.ts`).
- Gerepareerd: het menu op de telefoon was op elke pagina behalve de homepage
  afgekapt (de backdrop-blur van de kopbalk maakte het paneel zo hoog als de
  balk). De blur zit nu op een eigen laag; nieuwe e2e-test op /contact/.
- Dinsdag 22 december: eenmalig open van 10:00 tot 16:00 (bevestigd door Gerard).
- Kerst: donderdag 24 december om 16:00 dicht, vrijdag 25 en zaterdag 26
  december gesloten. Gerard past Google zelf aan.

## 2026-11-08 (later) · Claude (met Gerard)

- Homepage: de losse portretten van Gerard en Gerda zijn weg bij het verhaal;
  die staan alleen nog op Over ons. Het geschilderde portret staat er nu
  alleen, onbijgesneden.
- Gerepareerd: in `config/beeld.mjs` stond bij die tekening nog een oude regel
  `stijl: 'warm'` die `'neutraal'` overschreef; die is weg.

## 2026-11-08 · Claude (met Gerard)

- Homepage, stukje "Het verhaal van Gerard en Gerda": de grote foto boven de
  twee portretten is nu het geschilderde portret in waterverf
  (`assets-new/Ger en Geer aquarel.jpg`, witte rafelranden er al af). Uitsnede
  5:4 zodat hij in verhouding blijft met de portretten.
- Open: het bestand is 1010 px breed; een groter origineel geeft een scherpere
  versie op brede schermen.

## 2026-10-31 (woensdag 4 november tot 17:00) — Gerard (Claude Code, cloud)

- Eenmalig: woensdag 4 november 2026 open van 9:30 tot 17:00 in plaats van
  17:30. Toegevoegd aan de afwijkende dagen; de statusregel zegt die dag
  "Nu geopend · tot 17.00 uur".

---

## 2026-10-30 (nieuw portret Gerard) — Gerard (Claude Code, cloud)

- Het portret van Gerard (was: zwarte coltrui, armen over elkaar) vervangen
  door een nieuwe close-up in de winkel (`assets-new/20261030_122653454_iOS.jpg`).
  Plek `gerard-portret`, dus homepage én Over ons, met zwart-wit naar kleur.
- **Nog open:** upload-branches `gbugel-patch-1` t/m `-6` kunnen weg.

---

## 2026-10-29 (weer een nieuw portret Gerda) — Gerard (Claude Code, cloud)

- Het portret van Gerda opnieuw vervangen, nu door een foto in de okergele
  coltrui (`assets-new/20261029_134907114_iOS.jpg`). Dezelfde plek
  `gerda-portret`, dus hij staat meteen op de homepage én op Over ons, met het
  zwart-wit dat bij een klik of de muis in kleur overgaat.
- **Nog open:** upload-branches `gbugel-patch-1` t/m `-5` kunnen weg.

---

## 2026-10-28 (nieuw portret Gerda) — Gerard (Claude Code, cloud)

- Het portret van Gerda op `/over-ons/` is vervangen door een nieuwe foto in de
  meetruimte (grijze trui, witte kraag). Het zwart-wit dat met de muis in kleur
  overgaat, werkt zoals bij het oude portret. Bovenkant vast bij het bijsnijden.
- Gerards upload stond in de hoofdmap van de repo (branch `gbugel-patch-4`); het
  bestand staat nu als `assets-new/Gerda close up refr.ruimte nw.jpg`.
- **Nog open:** upload-branches `gbugel-patch-1` t/m `-4` kunnen weg.

---

## 2026-10-25 (de brugfoto achter de tekening) — Gerard (Claude Code, cloud)

- Achter de tekening op `/over-ons/` staat nu de foto waar hij van gemaakt is:
  "Ger en Geer op de brug" (nieuwe plek `gerard-en-gerda-brug`). De winkelfoto
  blijft op de homepage.
- **Nog open:** de upload-branches `gbugel-patch-1`, `-2` en `-3` kunnen weg;
  dat kan alleen Gerard (via GitHub → Branches → prullenbak).

---

## 2026-10-25 (tekening op Over ons) — Gerard (Claude Code, cloud)

- Gerard uploadde een getekende illustratie van hen samen (twee keer: als JPG
  en als PNG, PR #37). De PNG staat nu bovenaan `/over-ons/`; met de muis erop,
  een tik op de telefoon of de tabtoets verschijnt de foto die er stond.
- Nieuw onderdeel `src/components/WisselBeeld.tsx`, alleen `opacity`, en een
  nieuwe plek `gerard-en-gerda-tekening` in `config/beeld.mjs`. De foto op de
  homepage is ongewijzigd.
- **Nog open:** PR #37 en de branch met de JPG (`gbugel-patch-1`) kunnen dicht.

---

## 2026-09-16 — Dennis (Claude Code, cloud)

De hele site opnieuw opgebouwd, vanaf niets, als vervanging van WordPress.

- **Archief:** de complete oude site opgehaald en vastgelegd — 15 pagina's,
  5 nieuwsberichten en alle 256 originele foto's staan in de repo, zodat er
  niets verdwijnt als WordPress wordt opgezegd.
- **Basis:** Next.js 16 met TypeScript en Tailwind 4, een huisstijl waarvan het
  contrast automatisch op WCAG AA gecontroleerd wordt, het logo als SVG, en een
  beeldpipeline die van de originelen AVIF en WebP maakt.
- **Werking:** boekingsmodule op de pagina zelf, aanvraagformulier, e-mail via
  Resend en een beheerscherm (Keystatic) voor nieuws, vakantiemeldingen,
  afwijkende openingstijden en merken. Zonder API-sleutels draait alles in
  testmodus.
- **Teksten:** opnieuw geschreven op basis van het archief en daarna nagekeken
  op verzonnen feiten en op de aanspreekvorm. Dat leverde 37 correcties op,
  waaronder medische claims zonder grond, een verzonnen taakverdeling tussen
  Gerard en Gerda, en getallen uit 2021 die nu niet meer kloppen. Alles staat
  op een rij in `docs/teksten-review.md`.
- **Gemeten:** 107 browsertests op desktop en mobiel groen, 27 snelle tests
  groen, alle kleurcombinaties voldoen aan WCAG AA. Na compressie 158 tot
  197 kB JavaScript, LCP tussen 0,4 en 1,0 seconde, CLS 0,000.
- **Openstaand:** zie `docs/open-punten.md`. Het belangrijkste: de koppeling met
  Vercel, de API-sleutel van de online agenda, het KvK-nummer en de nieuwe
  winkelfoto's.

---

## 2026-09-16 (later) — Dennis (Claude Code, cloud)

- **Menubalk nagelopen.** Alle 17 links (6 in de balk, 5 in het uitklapmenu,
  op drie schermbreedtes plus mobiel) brengen je naar de juiste pagina. Wat er
  wél mis was: Escape sloot het uitklapmenu niet, en er zat een fout in de
  pagina die pas in de live-versie zichtbaar was (zie hieronder). Er staat nu
  een browsertest op de menubalk zelf: `tests/e2e/menu.spec.ts`.
- **Verborgen fout opgelost.** In de live-versie klapte React de hele pagina na
  het laden opnieuw op: een SVG-titel op de kaart en een verkeerd geschreven
  eigenschap op de foto's ('fetchpriority' in plaats van 'fetchPriority')
  zorgden ervoor dat de server en de browser niet precies hetzelfde maakten.
  Dat is niet altijd te zien, maar een klik die net op dat moment valt gaat
  verloren. Beide zijn gerepareerd; de browser meldt nu op geen enkele pagina
  nog iets.
- **Eerste scherm op mobiel rustiger.** De bovenregel herhaalde de kop
  ("Opticien in Groningen" boven "Je opticien in Groningen") en staat nu op het
  adres. De inleiding is van vier zinnen naar twee gegaan. "Afspraak maken" en
  "Bel of app ons" zijn op de telefoon weg uit de hero: die keuzes staan al in
  de balk onderin, die altijd in beeld blijft. Die balk heeft meer vorm
  gekregen: hij zweeft nu als een afgerond blok boven de pagina in plaats van
  een streep tegen de onderrand, en de voettekst verdwijnt er niet meer achter.
- **Nog open:** zie `docs/open-punten.md`. Ongewijzigd: de sleutel van de
  online agenda, Resend, Turnstile, het KvK-nummer en de nieuwe winkelfoto's.

---

## 2026-09-16 (avond) — Dennis (Claude Code, cloud)

- **Terugknop gerepareerd.** Het menu onthield op welke pagina het geopend was.
  Klikte je in het menu door en drukte je daarna op terug, dan kwam je op die
  pagina terug en stond het menu opeens weer open — met een scherm dat niet
  meer wilde scrollen. Het menu gaat nu bij elke paginawissel dicht. Twee
  browsertests erbij, voor mobiel en voor desktop.
- **Hero-foto meer in beeld op een staand scherm.** Een vullende foto sneed op
  een telefoon zo veel weg dat er alleen nog een oog overbleef. De foto staat
  daar nu in de bovenste 62% van het scherm en loopt onderaan zacht uit in de
  achtergrond. Je ziet er ongeveer anderhalf keer zo veel van. Het schakelt op
  de verhouding van het scherm, niet op de breedte, dus een tablet rechtop
  krijgt hetzelfde en diezelfde tablet gedraaid gewoon de vullende foto. Op
  desktop verandert er niets: daar was de foto al vrijwel helemaal te zien.
- **Nog open:** zie `docs/open-punten.md`. Het eerste punt is nu een
  `main`-branch, zodat er weer previews per wijziging komen.

---

## 2026-09-16 (laat) — Dennis (Claude Code, cloud)

- **Menu op mobiel was niet meer dicht te krijgen.** Het opengeklapte menu
  bedekt het hele scherm en lag daarmee ook over de sluitknop rechtsboven en
  over het logo heen. Je zag de knop wel, maar hij was niet aan te tikken; op
  een telefoon kwam je het menu dus alleen nog uit door ergens naartoe te gaan.
  De bovenste balk ligt nu boven het menu. Daarnaast gaat het menu ook dicht
  als je naast de onderdelen tikt.
- **De pagina scrolde achter het open menu door.** `overflow: hidden` was niet
  genoeg: het soepele scrollen (Lenis) verzet de pagina zelf. Dat wordt nu
  stilgezet zolang het menu open staat.
- **Staarten van letters in de kop werden afgesneden.** Elk woord van de kop
  zit in een vakje dat afsnijdt, zodat het woord van onderaf in beeld kan
  schuiven. Dat vakje was precies zo hoog als de regel, dus de g van
  "Groningen" en de p van "opticien" werden onderaan recht afgehakt. Het vakje
  is nu ruimer zonder extra plek in te nemen.
- Vier browsertests erbij; 120 groen.
- **Nog open:** zie `docs/open-punten.md`.

---

## 2026-09-17 — Dennis (Claude Code, cloud)

- **Zwevende pijl terug naar de homepage.** Linksonder, tegenover de
  WhatsApp-knop rechtsonder. Op een telefoon een rond knopje boven de vaste
  balk, vanaf tablet met het woord "Home" erbij. Niet te zien op de homepage
  zelf. Het logo linksboven deed dit al en blijft dat doen; allebei staan nu
  in een browsertest.
- **Tekstgroottes schalen nu overal mee.** Alleen de koppen deden dat al; de
  lopende tekst stond op een vaste 18px en viel op een telefoon daardoor fors
  uit. Alles staat nu in `clamp()`: lopende tekst 17 -> 18px, inleidingen
  18 -> 20px, lead 20 -> 28px, koppen 22/28/36 -> 32/48/80px. De regelafstand
  is op een telefoon iets krapper. Ondergrens blijft 16px, zoals afgesproken.
- **Nog open:** zie `docs/open-punten.md`.

---

## 2026-09-17 (later) — Dennis (Claude Code, cloud)

- **Logo op de homepage deed niets.** Stond je al op de homepage, dan viel er
  voor de browser niets te navigeren en bleef je staan waar je was — precies
  op het moment dat je het logo gebruikt, namelijk halverwege een lange
  pagina. Het logo brengt je daar nu rustig terug naar boven. Vanaf een andere
  pagina gaat het gewoon naar de homepage, bovenaan.
- **Het zwevende knopje linksonder doet nu mee.** Op de homepage wordt het een
  pijl omhoog ("Naar boven"), die pas verschijnt zodra je een schermhoogte ver
  bent. Elders blijft het de pijl naar links terug naar de homepage.
- Het soepele scrollen doet het scrollen als dat aanstaat; bij "minder
  beweging" spring je er meteen naartoe in plaats van dat het scherm
  langsvliegt. Vier browsertests erbij; 132 groen.
- **Nog open:** zie `docs/open-punten.md`.

---

## 2026-09-17 (avond) — Dennis (Claude Code, cloud)

- **Hero-tekst kleiner en rustiger.** De kop gaat van 36 naar 32px op een
  telefoon (68 in plaats van 80px op een breed scherm), de inleiding van 20
  naar 18px (24 in plaats van 28). Eigen tokens `--text-hero` en
  `--text-hero-lead`, want die tekst staat over een foto en mag rustiger zijn
  dan een kop op een egale achtergrond. De openingsstatus en het
  telefoonnummer blijven zoals ze waren (16px).
- **"Scherper" bleek niet aan de weergave te liggen.** Nagemeten: met en
  zonder de resterende transform van de animatie is het beeld pixel voor pixel
  identiek, en `-webkit-font-smoothing` maakt ook niets uit. De tekst stond
  gewoon half over het gezicht heen, en dat leest als onscherp.
- **Foto op een staand scherm van 62 naar 40svh.** Nu staat de foto bovenin en
  de tekst eronder op een egale achtergrond. Dat levert bovendien meer foto
  op: in een lager vak wordt hij minder ver opgeblazen, dus zie je ongeveer
  tweederde in plaats van veertig procent. Op een liggend scherm verandert er
  niets; daar is het contrast achter de tekst 14,5:1 voor de kop en 7,7:1 voor
  de inleiding, ruim boven de norm.
- **Nog open:** zie `docs/open-punten.md`.

---

## 2026-09-18 — Dennis (Claude Code, cloud)

Nagelopen op vijf toestelmaten (iPhone SE 375x667, Galaxy A 360x740, iPhone 13
mini 375x812, iPhone 15 393x852, iPhone 15 Pro Max 430x932). Op de grote
toestellen zag het er goed uit, op de kleine niet.

- **Hero paste zich niet aan het toestel aan.** De foto had een vaste hoogte
  (40% van het scherm), maar de tekst begint op een kleine telefoon veel hoger
  dan op een grote. Op een SE liep de foto daardoor 86px over de tekst heen.
  De foto krijgt nu precies de ruimte die boven de tekst overblijft: een strook
  van 181px op een SE, 505px op een Pro Max, en nergens nog overlap.
- **Koptekstbalk minder doorschijnend** (85 naar 95 procent). Elke lichte foto
  die eronderdoor schoof, schemerde erdoorheen en flikkerde achter het logo
  langs.
- **Zwevende knopje linksonder alleen nog vanaf tablet.** Op een telefoon lag
  het op bijna elke schermafdruk over een knop of een regel tekst heen, en op
  de lichte stukken was het een donkere vlek. Het logo bovenin doet precies
  hetzelfde en staat altijd in beeld.
- Nagemeten en niet aangepast: de foto's zijn hooguit 0,65 scherm hoog en de
  witruimte tussen de secties zit al op de ondergrens. Daar zat de onrust niet.
- **Nog open:** zie `docs/open-punten.md`.

---

## 2026-09-18 (later) — Dennis (Claude Code, cloud)

- **"Advies op maat" als kop op de homepage.** Dat was de titel van de oude
  WordPress-homepage, dus het is hun eigen claim en niets nieuws. Het staat nu
  op de grootste plek van de site. De bovenregel werd "Opticien in Groningen",
  zodat die zoekterm zichtbaar op de pagina blijft staan nu de kop hem niet
  meer bevat; hij staat ook nog in de paginatitel, de meta-omschrijving en de
  gegevens voor Google.
- Het adres is uit de hero gehaald. Gemeten: "Overwinningsplein 100,
  Groningen" loopt op een telefoon over twee regels, en dat maakt het eerste
  scherm juist weer onrustig. Het adres staat verderop bij "Bezoek de winkel",
  in de voettekst en op de contactpagina.
- De inleiding begint nu met "Rust, tijd en aandacht" in plaats van "Rust, tijd
  en eerlijk advies": anders stond "advies" twee keer vlak onder elkaar.
- **Nog open:** zie `docs/open-punten.md`.

---

## 2026-09-19 — Dennis (Claude Code, cloud)

- **Klaargezet voor een tweede persoon.** `docs/samen-werken.md` beschrijft in
  stappen hoe je iemand toegang geeft (GitHub, Claude, Vercel) en hoe je daarna
  samenwerkt zonder elkaar te overschrijven.
- Er staat nu een sjabloon voor pull requests in `.github/pull_request_template.md`,
  met een lijstje van wat er nagekeken moet zijn en een plek voor de preview-link.
- **Blijft het dringendst:** er is nog steeds maar één branch, en die is
  tegelijk de live site. Met twee mensen gaat dat mis. Stap 1 en 2 van
  `docs/samen-werken.md` zetten dat recht; dat kan alleen de eigenaar van de
  repository doen.
- **Nog open:** zie `docs/open-punten.md`.

---

## 2026-09-20 — Dennis (Claude Code, cloud)

- `main` is aangemaakt en is nu de standaardbranch; Vercel zet alleen `main`
  nog live en elke andere branch krijgt een preview.
- De ruleset "Beschermde main" staat klaar, maar **slaapt**: GitHub dwingt
  regels niet af op een privé-repository onder een persoonlijk account. Dat is
  bewust zo gelaten voor nu. De afspraak die het vangnet vervangt staat in
  `docs/samen-werken.md`: alles via een pull request, en nooit samenvoegen als
  de controle rood is.
- Eerste pull request geopend, zodat de controle op GitHub voor het eerst
  draait en er een preview-link komt.
- **Nog open:** zie `docs/open-punten.md`. De volgende stap is je vader
  toevoegen (stap 3 in `docs/samen-werken.md`).

---

## 2026-09-20 (later) — Dennis (Claude Code, cloud)

- Je vader (`gbugel`) is toegevoegd met schrijfrechten en heeft de uitnodiging
  aangenomen. Zijn eerste testsessie liep goed: `npm run check` groen,
  exitcode 0.
- Wat daarbij opviel: Node gaf bij elke testronde een waarschuwing
  (`MODULE_TYPELESS_PACKAGE_JSON`) die eruitzag alsof er iets mis was. Er stond
  geen `"type"` in package.json. Nu wel — dat is veilig, want het project heeft
  geen enkel los `.js`-bestand. Nagekeken: 27 snelle tests, bouwen en 130
  browsertests allemaal groen, en de waarschuwing is weg.
- **Nog open:** PR #1 samenvoegen, en stap 4 (preview-toegang voor gbugel).

---

## 2026-09-20 — Gerard (Claude Code, cloud)

- **"op maat" in de kop van de homepage valt nu op:** cursief en in het messing
  van de Afspraak-knop, net als de slogan in de voettekst.
- De nadruk staat in de tekst zelf (`"Advies *op maat*"` in
  `src/content/teksten/home.json`); de Hero leest die sterretjes. Schrijf je
  later een andere kop, dan verhuist de nadruk gewoon mee.
- Fraunces wordt nu ook cursief geladen, zodat de browser de letters niet zelf
  scheef hoeft te zetten.
- **Nog open:** zie `docs/open-punten.md`.

---

## 2026-09-20 (nog later) — Dennis (Claude Code, cloud)

- **Uitgezocht waarom de live site achterliep** na het samenvoegen van Gerards
  pull request. Niet de code: die bouwt hier, bouwt op Vercel en de controle op
  GitHub is groen, ook op `main` zelf. Vercel blokkeerde het live zetten omdat
  de **schrijver** van de samengevoegde commit (`gbugel`) geen toegang heeft
  tot het Vercel-project. Op een privé-repository bouwt Vercel alleen commits
  van iemand die daar wél bij kan, en op het gratis abonnement is dat één
  persoon. Bij "Squash and merge" zet GitHub de opener van de pull request als
  schrijver — vandaar dat de preview wél klaarkwam en het live zetten niet.
- De drie uitwegen staan uitgeschreven in `docs/samen-werken.md` en de keuze
  staat als eerste punt in `docs/open-punten.md`: zelf samenvoegen met "Create
  a merge commit", de repository openbaar maken, of Vercel Pro.
- **`main` binnengehaald** in deze branch, zodat Gerards cursieve "op maat"
  erbij zit. Enige botsing zat in dit werklog; beide stukken staan er nog.
  Nagekeken: 27 snelle tests, bouwen en 130 browsertests groen, en de
  Vercel-preview van deze branch kwam gewoon klaar.
- **Nog open:** PR #1 samenvoegen (dat zet meteen ook Gerards wijziging live),
  stap 4 (preview-toegang voor gbugel) en de keuze hierboven.

---

## 2026-09-20 (later) — Gerard (Claude Code, cloud)

- **Controlepagina voor de agenda:** `/agenda-controle/` loopt de koppeling met
  OO2 stap voor stap na en zegt in gewone taal waar het hangt — adres,
  inloggegevens, diensten, medewerker, vrije tijden. Geen sleutels in beeld,
  niet in het menu, niet in de sitemap, en op `noindex`.
- **`docs/agenda-koppelen.md`** is nieuw: drie manieren om de koppeling te
  leggen, met een mail aan OO2 die je kunt overnemen.
- **Rechtgezet:** in het beheerscherm van OO2 is géén knop om een API-sleutel
  aan te maken; bij Easy!Appointments staat die in een bestand op de server.
  `docs/open-punten.md` en `.env.example` zeggen nu het juiste.
- **Nog open:** de koppeling zelf. Die kan pas als OO2 de API aanzet of als
  inloggen met een beheerdersaccount blijkt te werken.

---

## 2026-09-20 (avond) — Gerard (Claude Code, cloud)

- **Afspraken buiten openingstijden zijn van de site af.** Die service bieden we
  niet meer aan. Weg uit dertien paginateksten, uit drie veelgestelde vragen,
  uit het blokje op /over-ons/, uit de boekingsmodule, uit llms.txt en uit de
  voettekst. De constante `BUITEN_OPENINGSTIJDEN` bestaat niet meer.
- **"(betaald)" is bij het parkeren weggehaald**, overal waar het stond: de
  paginateksten, llms.txt en de bevestigingsmail. De informatie zelf blijft
  staan: parkeren kan direct voor de deur, de bus stopt pal voor de winkel.
- `docs/teksten-review.md` opnieuw gegenereerd.
- **Nog open:** zie `docs/open-punten.md`; de agendakoppeling wacht nog op OO2.

---

## 2026-09-20 (eind van de dag) — Dennis (Claude Code, cloud)

- **Live zetten gaat nu via GitHub in plaats van via Vercel.** Gerard moest
  steeds wachten tot Dennis zijn werk live zette: Vercel bouwt een privé-
  repository alleen als de schrijver van de commit ook toegang heeft tot het
  Vercel-project, en op het gratis abonnement is dat één persoon. Twee
  samenvoegingen bleven daardoor hangen. De taak **"Live zetten"** in
  `.github/workflows/ci.yml` doet het nu met een sleutel in plaats van met een
  naam, dus het maakt niet meer uit wie de wijziging maakt of samenvoegt.
- Die taak draait alleen op `main` en alleen als de controle én de
  browsertests groen zijn. Een kapotte versie kan dus niet meer live — dat kon
  eerst wél, want Vercel keek nergens naar.
- `vercel.json` (nieuw) zet het automatische live zetten door Vercel zelf uit
  voor `main`, zodat het niet dubbel gebeurt. Previews blijven ongewijzigd:
  die maakt Vercel nog gewoon zelf, bij elke branch en pull request.
- **Nog te doen door Dennis, eenmalig:** één sleutel klaarzetten in de kluis
  van GitHub (`VERCEL_TOKEN`). De twee kenmerken van het project staan in
  `ci.yml` zelf — dat zijn geen wachtwoorden, ze staan ook in de berichtjes
  die Vercel bij elke pull request achterlaat. Twee minuten, in stappen in
  `docs/samen-werken.md`. Tot die tijd stopt de taak met een melding en blijft
  de live site staan.
- **Nog open:** PR #1 samenvoegen, en zie verder `docs/open-punten.md`.

---

## 2026-09-20 (avond) — Dennis (Claude Code, cloud)

- **PR #1 samengevoegd.** De controle en de 130 browsertests waren groen op
  `main`, maar de nieuwe taak **Live zetten** viel om op de eerste Vercel-stap:
  `Could not retrieve Project Settings`. De site bleef daardoor staan zoals hij
  stond — precies zoals het hoort: mislukt live zetten verandert niets.
- **Oorzaak:** de twee kenmerken van het project stonden als secret in GitHub.
  Een secret kun je niet nakijken, dus een typefout of twee verwisselde waarden
  merk je pas als het misgaat. Ze staan nu met de waarde erbij in `ci.yml` —
  het zijn geen wachtwoorden, ze staan ook in Vercels eigen berichten bij elke
  pull request. Alleen de sleutel blijft in de kluis.
- **Twee dingen erbij** om de volgende keer sneller te zijn: de stap "Kijken
  bij wie de sleutel hoort" (`vercel whoami`) zegt meteen of het aan de sleutel
  ligt of aan het project, en met **Run workflow** op de Actions-pagina kun je
  het live zetten opnieuw proberen zonder eerst iets aan de site te veranderen.
- **Nog open:** zie `docs/open-punten.md`.

---

## 2026-09-20 (laat) — Gerard (Claude Code, cloud)

- **Vastgelegd waarom preview-links niet te openen zijn:** het Vercel-project
  staat in het team `projects-c1cc`, Gerard logt in met `g-bugel-6898`, en
  preview-deploys zitten achter Deployment Protection. `docs/vercel-toegang.md`
  beschrijft de snelle oplossing (het slot eraf) en de echte (het project
  overzetten naar Gerard), met een bericht dat doorgestuurd kan worden.
- **Overzetten bleek niet te kunnen:** Vercel laat alleen overzetten naar een
  team waar je zelf in zit, dus bood het alleen "Create Team" aan. Het document
  beschrijft nu ook de weg die wel werkt: Gerard maakt er zelf een project van
  uit dezelfde repository, en daarna verhuist het domein.
- **Dringend:** zolang dit niet geregeld is, kan Gerard geen enkele preview
  bekijken en moet hij wachten tot iets live staat.
- **Nog open:** zie `docs/open-punten.md`.

---

## 2026-09-20 (nacht) — Gerard (Claude Code, cloud)

- **De foto bij "Ultiem nauwkeurig zicht" op de homepage is kleiner.** In de
  versie zonder vastgezette scène (tablet, en iedereen die minder beweging
  gevraagd heeft) stond hij op de volle kolombreedte: 1326 bij 1768 pixels op
  een scherm van 1440 breed, dus hoger dan het scherm zelf. Nu maximaal 480
  pixels breed, in dezelfde 4:5-verhouding als de vastgezette versie. Op een
  telefoon verandert er niets.
- **En de foto is vervangen.** `assets-new/Geer spleetlamp.jpg` (3213 x 5712)
  staat nu op die plek, in 4:5 - precies de verhouding waarin hij op de pagina
  komt, zodat hij daarna niet nog eens bijgesneden wordt. Nieuwe alt-tekst:
  Gerard achter de spleetlamp, met de Vision-R 800 boven hem.
- Gerard heeft in één keer een hele reeks nieuwe winkelfoto's geüpload naar
  `assets-new/`. Alleen deze is nu in gebruik; de rest staat klaar.

---

## 2026-09-20 (heel laat) — Gerard (Claude Code, cloud)

- **De twee zwart-witportretten bij "Het verhaal van Gerard en Gerda" zijn
  vervangen** door eigen foto's uit de winkel: `Geer close up aan tafel.jpg`
  voor Gerard en `Ger close up refr.ruimte.jpg` voor Gerda. Allebei 2268 x 4032,
  bijgesneden op 3:4 en nog steeds in zwart-wit, zodat ze naast elkaar één
  geheel blijven.
- Let op: diezelfde twee foto's staan ook op `/over-ons/`, bij de namen van
  Gerard en Gerda. Die veranderen dus mee.
- Nieuwe alt-teksten, beschreven naar wat er echt op staat.
- **Nog open:** zie `docs/open-punten.md`.

---

## 2026-09-20 (afsluitend) — Gerard (Claude Code, cloud)

- **Nieuwe foto bij de loepbrillen:** `loepbril-verlichting.webp` in plaats van
  het Admetec-model. Te zien op de aanbodtegel op de homepage en boven aan
  `/loepbrillen/`.
- Het origineel is liggend (1166 x 763), en in het staande vak van 3:4 komt er
  zonder opblazen maar 572 pixels breed uit. De breedtes staan daarom op
  [400, 572]; op een scherm met veel pixels is hij daardoor iets zachter dan de
  andere tegels. Een staande foto van dezelfde loepbril zou dat oplossen.
- **Nog open:** zie `docs/open-punten.md`.

---

## 2026-09-20 (avond, tijden) — Gerard (Claude Code, cloud)

- **Nieuwe tijden bij het afspraak maken**, op verzoek van Gerard en Gerda:
  oogmeting 60 minuten, oogmeting en montuuradvies 90, montuur bijstellen 15,
  contactlenzen aanmeten 60, contactlenzen opnieuw aanmeten 45. De rest blijft
  op een half uur. Overal staat "ongeveer" ervoor, zoals hiervoor ook.
- **Let op:** dit is de lijst van de site. Draait straks de koppeling met de
  agenda, dan wint de duur die in OO2 staat. Die moet daar dus ook aangepast
  worden, anders lopen ze uit elkaar.
- **Nog open:** zie `docs/open-punten.md`.

---

## 2026-09-20 (avond, koffie) — Gerard (Claude Code, cloud)

- **"De koffie staat klaar." weggehaald** uit het blok "Zullen we eens goed naar
  je ogen kijken?" onderaan de homepage. De zin stond daar achter het
  mailadres. Alleen in dat ene tekstvak; elders op de site blijft hij staan.
- **De uitleg bij Lenscontrole klopte niet** en is vervangen door de tekst van
  Gerard en Gerda zelf: de reguliere controle, of de lenzen nog comfortabel
  zitten, of de sterkte nog goed is, en de conditie van de ogen.
- `docs/teksten-review.md` opnieuw gegenereerd.
- **Nog open:** zie `docs/open-punten.md`; het live zetten wacht nog op een
  Vercel-token met toegang tot het team.

---

## 2026-09-20 (werkplaats) — Gerard (Claude Code, cloud)

- **De eigen werkplaats staat nu op de site.** Gerard en Gerda slijpen de glazen
  zelf; dat stond nergens. Er is een kaartje "Eigen werkplaats" bij "Hoe wij
  werken" op Over ons, en een alinea bij "Glazen" op de brillenpagina.
- Bewust geen uitspraak over hoe snel een bril daardoor klaar is - dat weet ik
  niet en dat mag ik niet verzinnen.
- **Nog te maken:** een foto van het slijpen, liggend, met Gerard aan de
  machine. Wat er op zo'n foto moet staan, staat in `docs/open-punten.md`.

---

## 2026-09-20 (winkel en monturen) — Gerard (Claude Code, cloud)

- **De gelige winkelfoto is vervangen.** De oude (`winkel-bewerkt-website-3.png`)
  had een sterke gele zweem van het winkellicht, en de warme kleurcorrectie
  maakte dat erger. Er staat nu `Winkel alles.jpg`, neutraal belicht en 5712
  pixels breed. Die foto staat op Over ons en is ook het beeld dat meegaat als
  iemand de site deelt.
- **Rechtgezet: de inkoop doen Gerard en Gerda samen.** Op vijf plekken stond
  dat Gerda dat alleen doet. Het etaleren blijft van Gerda.
- **Rechtgezet: de monturen liggen niet in een kast maar hangen aan de wand.**
  Zes plekken, inclusief de merkenpagina en de oproep onderaan de collectie.
- **Nieuw stukje bij "Wie is Gerda"** over hoe het echt gaat: Gerard meet je
  ogen, daarna loopt Gerda met je langs de wand en pakt het montuur dat bij je
  gezicht hoort.
- **Nog open:** zie `docs/open-punten.md`.

---

## 2026-09-20 (wie doet wat) — Gerard (Claude Code, cloud)

- **Rechtgezet: de oogmeting doet Gerard, niet allebei.** Stond zo in de eerste
  zin van de homepage en in de inleiding van de contactlenzenpagina.
- De homepage begint nu met: "Rust, tijd en aandacht. Gerard meet je ogen
  nauwkeurig, daarna zoekt Gerda samen met je het montuur dat echt bij je past."
  Daarmee staat de taakverdeling meteen in het eerste wat iemand leest.
- **Nieuw kaartje "Ieder zijn vak"** bij "Hoe wij werken" op Over ons, dat het
  wat uitgebreider vertelt.
- Zinnen als "wij, Gerard en Gerda, nemen de tijd voor je" zijn blijven staan:
  die gaan over de winkel, niet over wie meet.
- **Ook het aanmeten van contactlenzen doet Gerard**, bevestigd door hemzelf.
- **De dubbele winkelfoto op Over ons is weg.** Daar stonden twee
  overzichtsfoto's van dezelfde ruimte onder elkaar. De nieuwste blijft; de
  oude (`Winkel-helemaal-3`) is eruit, ook als slot in `config/beeld.mjs`.
  Eronder staat nu de foto van Gerard en Gerda in de deuropening, net als
  hiervoor.
- **Nog open:** zie `docs/open-punten.md`.

---

## 2026-09-20 (portret omgewisseld) — Gerard (Claude Code, cloud)

- **Ander portret van Gerard:** `Geer close-up 2.jpg` in plaats van
  `Geer close up aan tafel.jpg`. Rustiger beeld, en de achtergrond is bijna
  helemaal monturenwand, wat naast het portret van Gerda beter samengaat.
- De alt-tekst zegt niet meer "lachend", want op deze foto kijkt hij rustig.
- **Nog open:** zie `docs/open-punten.md`; het live zetten wacht nog op een
  Vercel-token met toegang tot het team.

---

## 2026-09-20 (waarom live zetten strandt) — Gerard (Claude Code, cloud)

- **De oorzaak van het mislukte live zetten staat nu vast** en is opgeschreven
  in `docs/vercel-toegang.md`: `VERCEL_TOKEN` bestaat wel, maar heeft geen
  toegang tot het team `projects-c1cc`. De stap "Instellingen van het project
  ophalen" faalt met "Could not retrieve Project Settings". De twee kenmerken
  in `ci.yml` kloppen wel; het is dus de sleutel.
- **Wat er moet gebeuren:** een nieuwe token met dat team als bereik, in GitHub
  zetten, en bij de laatste mislukte run op "Re-run failed jobs" drukken. Dan
  gaat alles wat op `main` klaarstaat in één keer live.
- Dezelfde oorzaak houdt ook de preview-links op slot.

---

## 2026-09-20 (keurmerken en loepbrillen) — Gerard (Claude Code, cloud)

- **ANVC en NUVO verwijzen nu naar hun eigen site**: anvc.nl en nuvo.nl. Op drie
  plekken: de voettekst, het blok "Vertrouwen" op de homepage en de pagina Over
  ons. De pillen in de voettekst zijn meteen 44 pixels hoog geworden, zoals de
  huisstijlregel voor knoppen vraagt.
- Bij NUVO stond "Brancheorganisatie voor optiekbedrijven"; dat is nu de eigen
  naam: Nederlandse Unie van Optiekbedrijven.
- **De knop op de loepbrillenpagina leidt naar een kortere lijst.** Hij gaat
  naar `/afspraak-maken/?voor=loepbrillen`, en dan staan in stap 1 alleen de
  twee loepbrilafspraken. Eronder staat "Laat alles zien" voor wie toch iets
  anders zoekt.
- **Nu op alle vijf de aanbodpagina's.** Welke afspraken bij welke pagina horen
  staat in `ONDERWERPEN` in `src/content/diensten.ts`:

  | Pagina | Wat je ziet |
  |---|---|
  | brillen, zonnebrillen, kinderbrillen | oogmeting, oogmeting en montuuradvies, glazen inmeten, bril afhalen, montuur bijstellen (5) |
  | contactlenzen | aanmeten, opnieuw aanmeten, lenscontrole (3) |
  | loepbrillen | informatie, aanmeten en oogmeting (2) |

- De agenda kent geen aparte afspraken voor zonnebrillen en kinderbrillen; dat
  begint allebei met een oogmeting en loopt verder als een gewone bril. Die
  pagina's krijgen daarom dezelfde lijst als de brillenpagina.

---

## 2026-09-20 (laat) — Dennis (Claude Code, cloud)

- **De repository is openbaar gemaakt, en dat loste alles op.** De hele dag
  bleef werk van Gerard hangen op `Blocked`: Vercel bouwt een privé-repository
  alleen als de schrijver van de commit ook toegang heeft tot het project, en
  op het gratis abonnement is dat één persoon. Negen samenvoegingen stonden
  daardoor niet online, terwijl de controle steeds groen was. Die regel geldt
  niet voor openbare repositories.
- **De omweg is eruit.** De taak "Live zetten" in `ci.yml` en `vercel.json`
  zijn verwijderd. Vercel zet `main` weer zelf live, zoals in het begin —
  alleen nu voor iedereen die samenvoegt. Eenvoudiger dan het was.
- Wat we onderweg wél hebben overgehouden: de controle en de browsertests
  draaien nog steeds bij elke pull request en bij elke wijziging op `main`.
- **Nieuw aandachtspunt:** de ruleset op `main` sliep omdat GitHub regels niet
  afdwingt op een privé-repository onder een persoonlijk account. Nu de
  repository openbaar is, wordt hij wél afgedwongen. Even nalopen of de regels
  staan zoals je ze wilt — zie `docs/open-punten.md`.
- **Nog open:** zie `docs/open-punten.md`.

---

## 2026-09-20 (merken) — Gerard (Claude Code, cloud)

- **Vier merken eruit** (Calvin Klein, Baruch, Colibris en Liu Jo) en **Serengeti
  erbij** als zonnebrilmerk. Aangepast in `src/content/merken.ts` en in de
  merkenrijtjes op de homepage, de brillenpagina en de zonnebrillenpagina.
- **Er stond een notitie van mij op de site.** In de zonnebrillentekst stond
  letterlijk "(Zet Randolph als open punt: ...)". Die is eruit, de vraag staat
  nu in `docs/open-punten.md`, en de test die zulke restjes vangt is
  aangescherpt zodat er niets meer tussen "zet" en "als open punt" mag staan.
- **Italië is van de site af.** Liu Jo was het enige Italiaanse merk, en Gerard
  bevestigde dat er geen Italiaanse merken meer gevoerd worden. Op zes plekken
  aangepast: homepage, Over ons, collectie (tekst, meta en een vraag), aanbod
  en llms.txt. De landen die de homepage toont zijn nu België, Frankrijk,
  Nederland, Oostenrijk, Spanje en Zwitserland.
- **Bloomdale komt uit Nederland**, bevestigd door Gerard. Daarmee is dat de
  eerste herkomst in de lijst die niet meer onder voorbehoud staat.
- **Randolph is een zonnebrilmerk**, ook bevestigd, en staat nu in het rijtje op
  de zonnebrillenpagina.

---

## 2026-09-20 (Visioffice) — Gerard (Claude Code, cloud)

- **Foto van de Visioffice erbij** op `/ultiem-nauwkeurig-zicht/`, onder de
  sectie "Van meting naar glas: inmeten met Visioffice". Bewust smal gehouden
  (maximaal 352 pixels breed): hij staat middenin lopende tekst, niet als
  banner.
- Het origineel is een staande telefoonfoto; hij wordt vanaf de bovenkant
  bijgesneden (`north`), want daar staat het scherm met de naam erop.
  `attention` koos de onderkant en sneed dat scherm af.
- `InhoudsPagina` kan nu een foto bij één sectie zetten (`beeldBijSectie`).
  Klopt de kop niet, dan komt er gewoon geen foto; er verdwijnt nooit tekst.
- Voorlopig alleen daar, op verzoek van Gerard.

---

## 2026-09-21 (lang weekend) — Gerard (Claude Code, cloud)

- **Rechtgezet: bij "Afwijkende openingstijden" stond dat bezoekers de reden
  zien.** Dat klopt niet — de reden wordt nergens op de site getoond, alleen in
  de lijst in het beheerscherm. De site zegt alleen "Gesloten · wij zijn weer
  open op woensdag vanaf 9.30 uur". Aangepast in `keystatic.config.ts` en in
  `docs/handleiding-beheer.md`.
- Dat is ook het antwoord op de vraag hoe je een lang weekend meldt zonder het
  breed uit te meten: de dagen invullen bij afwijkende openingstijden, en de
  mededelingenbalk bovenaan ongemoeid laten.
- **De afwijkende dagen gaan nu ook naar Google**, als
  `specialOpeningHoursSpecification`. Een gesloten dag gaat mee als 00:00 tot
  00:00, wat Google leest als dicht; een dag met andere tijden gaat mee met die
  tijden. De reden gaat nooit mee. Getest met een lang weekend erin: de
  structuurgegevens klopten en het woord "weekend" stond nergens op de pagina.

---

## 2026-09-21 (portretten in kleur) — Gerard (Claude Code, cloud)

- **De portretten van Gerard en Gerda staan nu in kleur**, en worden zwart-wit
  zodra je er met de muis op komt. Een knipoog: precies andersom dan je
  verwacht.
- Het effect zit in `.zwartwit-bij-muis` in `globals.css`, niet in de foto's
  zelf. Alleen op een apparaat met een muis (`hover: hover` en `pointer: fine`),
  want op een telefoon blijft zo'n effect na een tik hangen en lijkt het een
  fout. Nagemeten op een telefoonscherm: daar gebeurt er niets.
- Wie minder beweging wil, krijgt de omslag zonder overgang. Er verspringt
  niets: een filter verandert alleen de kleur, niet de plek.
- De alt-teksten zeggen niet meer "in zwart-wit", want dat is de foto niet meer.

---
## 2026-09-21 (statusregel) — Gerard (Claude Code, cloud)

- **De regel "Gesloten · wij zijn weer open op ..." onderaan de homepage is
  groter en dikker**: 17px op een telefoon en 18px op een breed scherm, halfvet,
  met een iets groter stipje. Elders blijft hij zoals hij was (16px, gewoon).
- Dat is precies de regel die moet opvallen als de winkel een lang weekend
  dicht is; hij stond in dezelfde maat als de bijschriften eronder.
- `OpeningsStatus` heeft daarvoor een stand `nadruk`. Het laadmoment is even
  groot als het eindresultaat, zodat er niets verspringt zodra de tijd bekend
  is.

---

## 2026-09-21 (portret omgedraaid) — Gerard (Claude Code, cloud)

- **Ander portret van Gerard:** de foto uit de fotosessie van februari 2024
  (`assets-original/2024-02/20240212-DSC06242-scaled.jpg`) in plaats van de
  telefoonfoto. Die stond al in het archief van de oude site en is scherper:
  1707 x 2560.
- **Het kleur-grapje is omgedraaid en werkt nu overal.** De portretten staan
  standaard in zwart-wit en springen in kleur bij aanwijzen, klikken of
  aantikken. Klik nog eens en ze gaan terug.
- De foto zit daarvoor in een knop (`src/components/KleurKnop.tsx`): zo werkt
  het ook met het toetsenbord, is er een focusring en weet een schermlezer dat
  er iets te doen valt. De vorige versie deed niets op een telefoon.
- **Nog niet gemerged:** Gerard kijkt er eerst naar.

---

## 2026-09-21 (meting rustiger) — Gerard (Claude Code, cloud)

- **Het blok "Ultiem nauwkeurig zicht" scrollt weer gewoon mee.** Op een breed
  scherm werd de pagina daar vastgezet terwijl je door de drie stappen heen
  scrolde. Dat voelde alsof de pagina vastliep; het vastzetten is eruit. De
  drie stappen staan nu onder elkaar, met de foto ernaast — op elk scherm
  dezelfde opbouw.
- **De foto bij dat blok is kleiner:** 286 px breed op een breed scherm in
  plaats van bijna de halve schermbreedte, en 340 px op een telefoon.
- `src/components/home/Meting.tsx` heeft daardoor geen GSAP en geen
  JavaScript-toestand meer nodig; het is weer een gewoon servercomponent.
  GSAP staat nu nergens meer in de code, maar wel nog in `package.json`.
- **Alt-tekst rechtgezet:** de zesde foto in de collectiegalerij
  (`assets-original/2021-07/IMG_0271-scaled.jpg`) is een portret van Gerard in
  een blauw overhemd, maar de alt-tekst zei "Brillen op een plank". Voor een
  schermlezer klopte dat dus niet.

---

## 2026-09-22 — Gerard (Claude Code, cloud)

- **De galerij onder "De collectie" toont nu monturen.** Er stonden zes foto's,
  en daarvan waren er vijf een portret van Gerard of Gerda en één een
  merkuitstalling van Einstoffen. De alt-teksten beloofden al monturen, maar dat
  stond er niet op. Nu vier foto's: de monturenwand, een close-up van twee
  planken, de verlichte planken met de plant, en de bril op de boeken.
- `collectie-5` en `collectie-6` bestaan niet meer; de galerij telt vier plekken.
- **Dioptrieën netter geschreven:** `.25, .50, .75 of .00` is overal
  `0,25, 0,50, 0,75 of 0,00` geworden — op de homepage en twee keer op de
  pagina Ultiem nauwkeurig zicht. Duidelijker te lezen, zeker hardop.
- Let op: in de close-up van de monturen staat op een plankje een zwart
  displaybordje met "Einstoffen". Dat is gewoon de winkel, geen merkfoto, maar
  het valt wel te lezen — zeg het als het toch weg moet.

---

## 2026-09-22 (appen via de knop) — Gerard (Claude Code, cloud)

- **Het 06-nummer staat nergens meer als tekst op de site.** Appen gaat overal
  via de knop "App ons": zwevend rechtsonder op een breed scherm, in de balk
  onderaan op een telefoon, en nu ook in de voettekst en als tegel op de
  contactpagina.
- In elf lopende teksten stond "app naar 06 18 89 85 99" of iets in die geest.
  Dat is nu "app ons via WhatsApp". Het vaste nummer 050 20 64 015 blijft
  gewoon staan, dat is het winkelnummer.
- Het WhatsApp-icoon staat nu in `src/components/IcoonWhatsApp.tsx`, zodat de
  knop er overal hetzelfde uitziet.
- Let op: het nummer zit nog wel in de link zelf (`wa.me/31618898599`). Dat kan
  niet anders, want daarmee weet WhatsApp met wie het gesprek moet openen.

---

## 2026-09-22 (openingsregel in de hero) — Gerard (Claude Code, cloud)

- **De regel "Gesloten · wij zijn weer open ..." bovenaan de homepage is
  groter en halfvet:** 18px op een telefoon en 20px op een breed scherm, was
  16px gewoon. Het stipje ernaast groeide mee.
- `OpeningsStatus` heeft daarvoor geen `nadruk` meer maar een `maat`:
  `klein` (overal), `nadruk` (onderaan de homepage) en `hero` (bovenaan).
  Zo staan de drie formaten op één plek in het bestand.
- Het telefoonnummer ernaast blijft op 16px staan: de openingsregel moet het
  eerst opvallen, het nummer is daar de tweede stap.

---

## 2026-09-22 (collectie uitgedund) — Gerard (Claude Code, cloud)

- **Twee foto's weg uit de galerij onder "De collectie".** De wazige planken
  met de scherpe plant ervoor vond Gerard niet mooi genoeg; die is helemaal
  vervallen. De bril op de boeken is mooi maar hoort er niet: die staat nu
  nergens meer, in afwachting van een betere plek.
- De galerij toont nu twee foto's: de monturenwand en de close-up van twee
  planken. `collectie-3` en `collectie-4` bestaan niet meer.
- **Openstaand:** waar komt `assets-new/boeken-met-bril.webp` te staan? Een
  goede kandidaat is de kopfoto van de pagina Collectie & merken; die gebruikt
  nu `collectie-1`, dezelfde monturenwand als op de homepage.

---

## 2026-09-22 (over ons en nieuws) — Gerard (Claude Code, cloud)

- **De boekenfoto staat nu op Over ons**, naast het stuk "Onze winkel aan het
  Overwinningsplein" — een warme tafel in de avondzon, precies bij "het
  verlengstuk van onze woonkamer". Vierkant, 318 pixels breed: de foto is
  vierkant, dus zo wordt er niets afgesneden.
- **De portretten op Over ons zijn kleiner.** De fotokolom groeide mee met het
  scherm en werd op een breed scherm ruim 500 pixels. Nu een vaste 288 pixels;
  op een telefoon maximaal 320.
- **De vijf oude nieuwsberichten zijn van de site af.** Ze gingen allemaal over
  2022 en spraken de bezoeker nog met "u" aan. De pagina Nieuws laat nu de
  tekst zien die daar al voor klaarstond: geen nieuws, kijk op Instagram.
- De vijf oude adressen (`/afwijkende-openingstijden/` en de andere vier) gaan
  nu naar `/nieuws/` in plaats van naar het bericht zelf, dus geen enkele oude
  link geeft een 404. De originelen staan nog in `content-archive/`.

---

## 2026-09-22 (deurfoto eruit) — Gerard (Claude Code, cloud)

- **De foto van Gerard en Gerda in de deuropening is van de site af.** Naast
  hen spiegelde de hele straat in de etalageruit - auto's, fietsen, de overkant.
  Onderaan Over ons blijft nu alleen de binnenfoto van de winkel staan.
- Diezelfde foto stond ook op de contactpagina, boven het kaartje. Daar staat nu
  de avondfoto van de etalage met het verlichte logo: die vindt Gerard juist wel
  mooi, en hij helpt bezoekers de winkel te herkennen als ze aankomen.
- De plek `winkel-deur` bestaat daarmee niet meer. De avondfoto van de gevel
  (`winkel-gevel`) en die op de homepage blijven allebei gewoon staan.

---

## 2026-09-22 (de agenda van OO2 erin) — Gerard (Claude Code, cloud)

- **OO2 geeft geen API uit**, niet in dit pakket en ook niet in een duurder.
  Daarmee vervalt de route waarin onze eigen boekingsmodule de vrije tijden
  ophaalt en de afspraak wegschrijft.
- **De agenda van OO2 staat nu ingesloten op `/afspraak-maken/`**, net als op
  de oude WordPress-site. Echte tijden, echte afspraken, geen dubbele
  boekingen. Eromheen staat onze eigen tekst, en eronder de weg naar de
  telefoon voor wie het niet lukt.
- **Op de homepage stond de module ook.** Daar staat nu een uitnodiging met de
  knop "Naar de agenda" en het telefoonnummer. Twee van die vlakken zou de
  homepage onnodig zwaar maken.
- Onze eigen module, `src/lib/agenda/`, de API-routes en `/agenda-controle/`
  blijven allemaal staan. Ze worden alleen nergens meer getoond. In
  `docs/agenda-koppelen.md` staan de drie stappen om terug te schakelen.
- De cookie- en privacyverklaring vertellen nu dat de agenda van OO2 in de
  pagina geladen wordt en dat wat je daar invult rechtstreeks naar OO2 gaat.
- **Belangrijk openstaand punt:** de duur en de namen van de afspraken komen nu
  uit OO2. Staan die daar nog op 30 minuten, dan spreken de site en de agenda
  elkaar tegen. Zie `docs/open-punten.md`.

---

## 2026-09-22 (agenda in het Nederlands) — Gerard (Claude Code, cloud)

- De agenda van OO2 kwam in het Engels binnen. We vragen hem nu op met
  `?language=dutch`; Easy!Appointments heeft een Nederlandse vertaling
  ingebouwd en luistert in de meeste versies naar die parameter. Werkt het
  niet, dan verandert er niets en moet de taal in OO2 zelf om.
- De teksten en de kleuren bínnen dat vlak zijn van OO2 en kunnen van onze kant
  niet aangepast worden. Wat je daarover aan OO2 kunt vragen - inclusief onze
  accentkleur #C9A96A - staat nu in `docs/agenda-koppelen.md`.

---

## 2026-09-22 (agenda leesbaarder) — Gerard (Claude Code, cloud)

- **Een kleurcorrectie over het agendavlak heen.** De datums en teksten van OO2
  zijn lichtgrijs op wit en slecht te lezen. Binnen dat vlak kunnen we niets
  aanpassen, maar er overheen wel: een gammacorrectie laat wit wit en maakt
  alles daaronder donkerder.
- Gemeten in de browser: grijze tekst gaat van #808080 naar #545454, wit blijft
  precies wit. Het contrast tegen wit gaat daarmee van 3,9:1 naar 7,6:1 - WCAG
  2.2 AA vraagt 4,5:1.
- Het is een noodgreep, geen oplossing: hij raakt alles binnen dat vlak. De
  echte oplossing ligt bij OO2; de mail daarvoor staat in
  `docs/agenda-koppelen.md`. Eén getal (`DONKERDER`) zet hem sterker of zwakker.

---

## 2026-09-22 (KvK en de checklist) — Gerard (Claude Code, cloud)

- **KvK-nummer 82055882** staat nu in de voettekst en in "Wie zijn wij" van de
  privacyverklaring. De plek in `bedrijf.ts` en de regel in de voettekst stonden
  er al; alleen het nummer ontbrak.
- **`docs/live-gaan.md` is nieuw:** één papiertje om af te vinken, met per punt
  wie het doet. Drie dingen blokkeren nog: de mailsleutel van Resend, de duur en
  de namen van de afspraken in OO2, en het verhuizen van het domein.
- `docs/open-punten.md` blijft de uitgebreide uitleg; de checklist verwijst
  ernaar in plaats van het over te schrijven.

---

## 2026-09-22 (scherpe kinderbril, steviger filter) — Gerard (Claude Code, cloud)

- **De foto bij kinderbrillen was onscherp.** Er staan twee versies van dezelfde
  foto in het archief, allebei 667 x 1000. We gebruikten de zachte uit 2023-03;
  de oude site gebruikte `2023-04/OogcontactbijGerard-Kinderbrillen2.jpg`, die
  zes keer zoveel detail heeft (gemeten met een randendetectie: 15 tegen 95).
  Nu staat die op de site.
- De andere vier categoriefoto's zijn nagemeten: daar is de versie die we al
  gebruiken de scherpste, of het verschil is er niet. Die blijven staan.
- **De kleurcorrectie over de agenda staat steviger:** van 1.6 naar 2.2. Bij 1.6
  zag Gerard geen verschil. Dat het filter werkt is apart bewezen met een
  testpagina met een ingesloten vlak: grijze tekst ging daar van #a0a0a0 naar
  #787878, wit bleef wit.
- **De waarschuwing in de ontwikkelmodus is weg.** De lijntjes van de iris in de
  hero worden nu op drie decimalen afgerond; server en browser rondden het
  laatste cijfer soms verschillend af. Je zag er niets van, maar het gaf wel elke
  keer een melding.

---

## 2026-09-22 (terugbelformulier uit) — Gerard (Claude Code, cloud)

- **Het terugbelformulier staat uit**, op `/afspraak-maken/` en op `/contact/`.
  De voorkeur gaat uit naar appen of zelf een moment kiezen in de agenda.
- Er is niets weggegooid. In `config/schakelaars.mjs` staat één regel
  (`TERUGBELFORMULIER_AAN`); op `true` staat het er weer, op allebei de pagina's
  tegelijk. De browsertests lezen diezelfde regel en doen dan vanzelf weer mee.
- Drie teksten op de afspraakpagina verwezen naar het formulier. Die wijzen nu
  naar bellen en appen, zodat ze in allebei de standen kloppen.
- **Gevolg voor live gaan:** de site verstuurt nu nergens meer e-mail, dus de
  sleutel van Resend is niet meer nodig om live te kunnen. Daarmee blijven er
  nog twee blokkerende punten over: de afspraakduren in OO2 en het domein.

---

## 2026-09-22 (agenda leeg op mobiel) — Gerard (Claude Code, cloud)

- **Het agendavlak bleef leeg op een telefoon**, terwijl het op de laptop gewoon
  werkte. De kleurcorrectie die er sinds vanmiddag overheen lag is de eerste
  verdachte: een filter op een ingesloten vlak is een bekend struikelblok voor
  Safari. Die is er weer uit. Een agenda die het op een telefoon niet doet weegt
  zwaarder dan tekst die aan de lichte kant is.
- Om dezelfde reden staat de afronding nu op het vlak zelf in plaats van op een
  omhullende div met `overflow-hidden`. Ook dat kan in WebKit een ingesloten
  vlak laten verdwijnen.
- **De uitweg is een echte knop geworden** in plaats van een klein linkje: blijft
  het vak leeg, dan zie je meteen waar je heen moet.
- **Blijft het leeg, dan is de volgende verdachte het blokkeren van
  derde-partijcookies.** Daar helpt niets van onze kant tegen; dan tonen we op
  een telefoon een knop naar de agenda in plaats van het vlak zelf. Staat in
  `docs/agenda-koppelen.md`.

---

## 2026-09-22 (testpagina voor de agenda) — Gerard (Claude Code, cloud)

- **De agenda blijft leeg op Gerards iPhone, maar de oude site toont hem wel op
  diezelfde telefoon.** Dan ligt het niet aan OO2, niet aan de telefoon en niet
  aan cookies, maar aan iets op onze eigen pagina.
- **`/agenda-test/` is een hulppagina om dat uit te zoeken.** Vier varianten
  onder elkaar: precies zoals de oude site, hetzelfde met `?language=dutch`,
  zoals hij nu op de site staat, en een knop die de agenda los opent. Welke wel
  en niet werken, wijst de oorzaak aan:
  - A werkt, C niet: het ligt aan onze opmaak
  - A werkt, B niet: het ligt aan de taalinstelling in het adres
  - niets werkt: het ligt aan de headers van de site (CSP, Permissions-Policy)
  - alleen D werkt: insluiten kan niet op die telefoon
- De pagina staat niet in het menu en niet in de sitemap, en zoekmachines wordt
  gevraagd hem te laten staan. Hij mag weg zodra het opgelost is.

---

## 2026-09-22 (agenda doet het weer, ook op mobiel) — Gerard (Claude Code, cloud)

- **Gevonden en opgelost.** Het lege vlak op de iPhone kwam door de
  kleurcorrectie die we over de agenda hadden gelegd. Safari rekent zo'n vlak
  dan opnieuw uit en gaf wit terug. Zonder die correctie doet de agenda het weer
  overal.
- **De taal is ook goed:** `?language=dutch` doet wat we hoopten, de agenda is
  Nederlands. OO2 hoeft daar niets voor te doen.
- Les die in `docs/agenda-koppelen.md` staat: leg niets van onze kant over dat
  vlak heen - geen filter, geen omhullende div met `overflow-hidden` en een
  afronding, geen transform. De afronding zit daarom op het vlak zelf.
- De testpagina `/agenda-test/` heeft zijn werk gedaan en is weer verwijderd.
- **Wat blijft:** de datums en teksten in de agenda zijn lichtgrijs op wit. Dat
  is nu volledig een vraag voor OO2; de mail daarvoor staat klaar.

---

## 2026-09-22 (klaar om live te gaan) — Gerard (Claude Code, cloud)

- **Gerard heeft de afspraakduren en de namen in OO2 nagelopen en gecontroleerd.**
  Daarmee is het laatste inhoudelijke punt af en staat alleen het verhuizen van
  het domein nog open.
- Er stond hier ook een stuk over de verhuizing dat ik in `docs/live-gaan.md`
  had geschreven, met Gerard die zelf in Vercel zou klikken. Dat klopte niet:
  Gerard komt helemaal niet bij dat project. Dennis heeft het diezelfde avond
  nagemeten en opnieuw opgeschreven; die versie staat er nu, en die van mij is
  vervallen.

---

---


## 2026-09-22 (avond) — Dennis (Claude Code, cloud)

- **`docs/vercel-toegang.md` klopte op vier punten niet meer**, en stuurde
  daardoor een sessie van Gerard het verkeerde bos in. Nagemeten en rechtgezet:
  previews zitten niet meer achter een inlogscherm, Gerards samenvoegingen gaan
  gewoon live, de taak "Live zetten" in `ci.yml` bestaat niet meer, en het
  domein draait nog op WordPress bij Creative Steps.
- **Het project overzetten naar Gerard kan niet.** Vercel eist dat je lid bent
  van het team waar je naartoe overzet, en een gratis account kan geen leden
  hebben. Dat staat nu met de bron erbij in de handleiding, samen met de drie
  wegen die wél bestaan: laten zoals het is, Vercel Pro, of een tweede project.
- Apart benoemd, want het staat los van het eigenaarschap: het gratis
  abonnement van Vercel is volgens de voorwaarden alleen voor niet-commercieel
  gebruik, en dit wordt de site van een winkel.
- **`docs/live-gaan.md` punt 3** bevat nu de stappen zelf in plaats van een
  verwijzing: de twee domeinen toevoegen, de DNS-regels uitlezen,
  `NEXT_PUBLIC_SITE_URL` zetten, opnieuw bouwen, en wat je daarna nakijkt. Met
  de waarschuwing dat alleen de A- en CNAME-regels om mogen: de e-mail van de
  winkel loopt over hetzelfde domein.
- **Nog open:** zie `docs/open-punten.md` en `docs/live-gaan.md`.
---

## 2026-09-25 (loepbrillen tijdelijk uit) — Gerard (Claude Code, cloud)

- **Oogcontact bij Gerard is tijdelijk gestopt met de loepbrillen van Admetec.**
  Alles wat daarmee te maken heeft is van de site af, maar niets is weggegooid.
- Eén schakelaar regelt het structurele deel: `LOEPBRILLEN_AAN` in
  `config/schakelaars.mjs`. Die haalt de loepbrillen uit het menu, uit de
  voettekst en uit de beeldtegels, stuurt `/loepbrillen/` door naar `/aanbod/`,
  laat de twee loepbrilafspraken weg bij de diensten, haalt Admetec bij de
  merken vandaan en past de kop op de collectiepagina aan.
- `/loepbrillen/` bestond al op de oude WordPress-site, dus het adres mag niet
  doodlopen: het gaat nu naar het aanbod in plaats van een 404. De pagina zelf
  staat er nog en zit dubbel op slot.
- **Elf losse zinnen** op tien pagina's noemden de loepbrillen in een rijtje, en
  **zes hele blokken** gingen er helemaal over (een tegel bij Aanbod, een stuk
  op Brillen, een item bij Collectie, een alinea bij Nauwkeurig meten, een item
  bij Afspraak maken en een veelgestelde vraag op de homepage). Die zijn met de
  hand aangepast; de schakelaar doet dat niet.
- **`docs/loepbrillen-terugzetten.md` is nieuw.** Daar staat de schakelaar, een
  tabel met alle aangepaste zinnen, en alle verwijderde blokken woordelijk,
  zodat het in één keer terug kan. Inclusief de herinnering dat de twee
  afspraken dan ook in OO2 weer aan moeten.
- De teksten van de pagina zelf (`loepbrillen.json`) en de foto's zijn niet
  aangeraakt.

---

## 2026-09-25 (telefoonnummer alleen nog op knoppen) — Gerard (Claude Code, cloud)

- **Het nummer 050 20 64 015 stond op te veel plekken.** Het is overal uit de
  lopende tekst gehaald: veertien zinnen in de paginateksten, plus de algemene
  voorwaarden, de regel onder de agenda en "Wie zijn wij" in de
  privacyverklaring. Daar staat nu een link "bel ons" in plaats van het nummer.
- **In de voettekst is het een knop geworden.** "Bel ons" met een
  telefoonicoontje, naast "App ons" — dezelfde aanpak als bij het 06-nummer.
  Het mailadres blijft er wel gewoon staan.
- **In de hero is het losse nummer naast de openingsregel weg.** De knop "Bel of
  app ons" staat er vlak boven; het nummer eronder voegde niets toe.
- **Waar het nog staat: alleen op knoppen.** Vier plekken: twee op de homepage
  (de knop bij "Naar de agenda" en de knop bij Bezoek de winkel), de tegel
  "Bellen" op de contactpagina, en het blok "Liever even bellen?" op de
  afspraakpagina. Daar hoort het ook: op een laptop doet zo'n knop niets, dus
  daar wil je het nummer kunnen lezen.
- Niet aangeraakt: de bevestigingsmails, het agendabestand en `llms.txt`. Dat
  zijn geen pagina's, en daar is het nummer juist nuttig.

---

## 2026-09-26 (geen dubbele koppen meer) — Gerard (Claude Code, cloud)

- **Boven een kop stond soms hetzelfde als in de kop zelf.** "DE COLLECTIE" in
  kapitalen, en daaronder "De collectie" in het groot. Dat leest als een
  vergissing.
- `SectieKop` laat dat kleine regeltje nu weg zodra het hetzelfde zegt als de
  kop. Hoofdletters en leestekens tellen daarbij niet mee. Eén plek in de code,
  dus het kan ook niet opnieuw insluipen bij een nieuwe pagina.
- Nagemeten in de browser op vijftien pagina's: **zeven dubbele koppen** stonden
  er, nu nul. Vijf op de homepage (Waarom Oogcontact, Ultiem nauwkeurig zicht,
  De collectie, Aanbod, Bezoek de winkel) en twee die Gerard nog niet gezien
  had: Zonnebrillen en Afspraak maken.
- Waar de bovenkop iets anders zegt dan de kop blijft hij gewoon staan, zoals
  "OPTICIEN IN GRONINGEN" boven "Advies op maat".

---

## 2026-10-14 (zin op afspraak maken) — Gerard (Claude Code, cloud)

- Inleiding van `/afspraak-maken/`: "voor de oogmeting, voor het passen en voor
  de koffie erbij" wordt "voor de oogmeting en voor het passen van monturen".

---

## 2026-10-13 (koffie vers gemaakt) — Gerard (Claude Code, cloud)

- Op verzoek van Gerard overal "de koffie wordt vers gezet" vervangen door
  "vers gemaakt": 9 plekken op 8 pagina's. Andere koffiezinnen ("de koffie
  staat klaar") ongewijzigd. `docs/teksten-review.md` opnieuw gegenereerd.

---

## 2026-10-07 (vrijdag 9 oktober dicht) — Gerard (Claude Code, cloud)

- Vlucht geannuleerd, een dag later terug: vrijdag 9 oktober toegevoegd aan de
  afwijkende dagen. De statusregel zegt nu "weer open op zaterdag vanaf 10.00
  uur".
- Eerste nieuwsbericht op de nieuwe site, luchtig van toon:
  `/nieuws/vrijdag-9-oktober-nog-even-dicht/`. Daarmee is de nieuwspagina ook
  niet meer leeg.

---

## 2026-10-06 (nabestellen in het eerste scherm) — Gerard (Claude Code, cloud)

- Gerard miste een snelkoppeling: het kader "Al lensklant?" staat ver onderaan,
  en nabestellen komt vaak voor. Nu staat er een knop "Lenzen nabestellen"
  bovenaan de homepage, direct onder de regel open/gesloten, ook op een
  telefoon. Omlijnd, zodat "Afspraak maken" de opvallendste knop blijft.
- Nagemeten: op 390 en 1440 pixels breed in het eerste scherm, niet onder de
  vaste balk, en de klik gaat naar `/lenzen-nabestellen/`.

---

## 2026-10-06 (doosjes van 6) — Gerard (Claude Code, cloud)

- Tweewekelijkse lenzen gaan per doosje van 6, net als maandlenzen. De
  uitzonderingen laat Gerard bewust buiten het formulier. Daarmee zijn de twee
  open punten over doosjes afgerond.

---

## 2026-10-06 (lenzen nabestellen) — Gerard (Claude Code, cloud)

- Nieuwe pagina `/lenzen-nabestellen/` voor bestaande lensklanten, zonder
  controleafspraak: daglenzen per 30, maandlenzen per doosje van 6, per oog,
  met of zonder vloeistof. Knop op de homepage (bij "Afspraak maken") en op
  `/contactlenzen/`.
- Het formulier verstuurt zelf niets: het opent WhatsApp of de mail met de
  bestelling erin, en de klant drukt daar op verzenden. Zo werkt het zonder
  mailsleutel (het terugbelformulier staat juist uit omdat die er niet is).
- Op verzoek van Gerard erbij: tweewekelijkse lenzen (in doosjes, aantal per
  doosje nog onbekend), harde lenzen (per lens) en een geboortedatum die niet
  verplicht is, net als het telefoonnummer.
- Op de pagina staat nu ook dat Gerard en Gerda een bericht sturen zodra de
  lenzen binnen zijn (via WhatsApp of e-mail, hoe de klant besteld heeft).
- **Nog open:** de aannames in `docs/open-punten.md` §1.2, en de uitwerking
  van de maandlenzen en de tweewekelijkse lenzen.

---

## 2026-10-05 (de laatste knop in de agenda) — Gerard (Claude Code, cloud)

- Klanten missen de knop aan het eind van de agenda van OO2, en dan staat er
  geen afspraak. Die knop zit in het vlak van OO2 en kunnen wij niet aanpassen.
- Daarom op `/afspraak-maken/` de vier stappen boven de agenda gezet, met de
  laatste in een messing kader, en eronder nog een herinnering met de tip om in
  het agendavak te scrollen (`src/components/boeking/AgendaStappen.tsx`).
  Bekeken op telefoon en laptop; geen tekst kleiner dan 16px.
- **Nog open:** de knop zelf. Mail aan OO2 staat klaar in
  `docs/agenda-koppelen.md`, onderaan.

---

## 2026-10-02 (afwijkende openingstijden) — Gerard (Claude Code, cloud)

- De site is live. Op Google stond dat de winkel vandaag eerder dicht is, op de
  site niet: die twee zijn niet gekoppeld. De site heeft zijn eigen lijst,
  `src/content/beheer/uitzonderingen.json`, en die was leeg.
- Ingevuld zoals Gerard het opgaf: vrijdag 2 oktober open tot 13:30, zaterdag 3,
  woensdag 7 en donderdag 8 oktober dicht (maandag en dinsdag zijn al standaard
  dicht).
- **Fout in de statusregel gevonden:** op vrijdagmiddag stond er "weer open op
  vrijdag", wat leest als vandaag. Ligt de heropening een week of verder weg,
  dan staat de datum er nu bij: "weer open op vrijdag 9 oktober". Met een test.
- **Nog open:** het beheerscherm koppelen (`docs/live-gaan.md` punt 4), zodat
  Gerard en Gerda dit voortaan zelf doen. Tot die tijd: een afwijkende dag op
  twee plekken invullen, in Google en op de site.

---

## 2026-10-01 (video tijdelijk eraf) — Gerard (Claude Code, cloud)

- De YouTube-video op `/ultiem-nauwkeurig-zicht/` staat eraf tot er een nieuwe
  link is, samen met de kop "Zien hoe het werkt" en de zin erboven. Ook het
  stukje over YouTube in de cookieverklaring is weg, want dat klopte dan niet
  meer.
- Niets weggegooid: nieuwe schakelaar `VIDEO_AAN` in `config/schakelaars.mjs`.
  Op `true` en alles staat er weer; nagemeten in beide standen.
- **Nog open:** de nieuwe link. Dan alleen `video.youtubeId` in
  `src/content/bedrijf.ts` vervangen en de schakelaar aanzetten.

---

## 2026-10-01 (verwijzing werkt nog niet) — Gerard (Claude Code, cloud)

- Creative Steps had de verwijzing doorgevoerd, maar de site kwam niet
  tevoorschijn. **Nagemeten:** `oogcontactbijgerard.nl` en `www.` wijzen beide
  naar `93.119.12.33`, en dat is geen adres van Vercel (die antwoordt vanaf
  `216.198.79.x`, `64.29.17.x` of `76.76.21.x`).
- **En er mist een stap aan onze kant:** het domein staat nog niet ín het
  Vercel-project. Vercel zoekt per domeinnaam het bijbehorende project; staat
  het er niet bij, dan krijgt de bezoeker een foutpagina van Vercel, hoe goed de
  DNS ook staat. Datzelfde toevoegen zet ook het SSL-certificaat in gang. Eerst
  Vercel, dan de DNS.
- `docs/live-gaan.md` punt 3 uitgebreid met de meting en met die reden, en de
  **mail aan Creative Steps** staat er nu echt in — daar werd al naar verwezen
  maar hij was er nooit geschreven. De twee DNS-regels staan er als TODO in:
  die noemt Vercel pas ná het toevoegen en ze verschillen per project. Ook
  genoteerd in `docs/open-punten.md` §1.2.
- **Nog open:** alleen de eigenaar van het Vercel-project kan het domein
  toevoegen; zie `docs/vercel-toegang.md`.

---

## 2026-09-29 — Dennis (Claude Code, cloud)

- **Het beheerscherm kon niets opslaan, en dat was niet te zien.** Op de live
  site stond `/keystatic` in de stand "schrijf naar de bestanden op deze
  computer". Op Vercel is die computer alleen-lezen en tijdelijk: Gerda had een
  vakantiemelding kunnen typen, op Save kunnen klikken, geen foutmelding
  gekregen, en er was niets gebeurd. Gemeten aan de live pagina, die letterlijk
  "Local" bevatte.
- **Oorzaak:** `keystatic.config.ts` valt terug op `local` als
  `KEYSTATIC_GITHUB_REPO` niet is ingevuld, en die stond niet in Vercel — en
  ook niet in `.env.example`.
- **Vangnet ingebouwd.** `src/lib/beheer-koppeling.ts` beantwoordt op één plek
  de vraag of opslaan kan. Kan het niet, dan toont `/keystatic` een melding
  "Nog niet gekoppeld" in plaats van een scherm dat doet alsof het werkt, en
  antwoordt de bijbehorende API 503 met dezelfde uitleg. Beide kanten
  nagemeten in de gebouwde versie: zonder de variabele geblokkeerd, met de
  variabele gewoon het echte scherm.
- **De stappen staan nu in `docs/live-gaan.md` punt 4**, met de rechten en het
  terugkeeradres rechtstreeks uit het Keystatic-pakket overgenomen
  (`contents: write`, `metadata: read`, `pull_requests: read`, en
  `/api/keystatic/github/oauth/callback`) in plaats van uit het hoofd. De vijf
  variabelen staan in `.env.example`.
- **Nog open:** de koppeling zelf, en zie verder `docs/live-gaan.md`.

---

## 2026-09-27 (oude foto's op de iPhone) — Gerard (Claude Code, cloud)

- **Op de iPhones bleven oude foto's staan, ook na verversen.** Op de MacBook
  hielp hard verversen wel. Dat lag niet aan Safari maar aan ons.
- De verwerkte foto's kregen van de server `max-age=31536000, immutable` mee:
  een jaar bewaren, niet navragen. Het commentaar erbij zei dat de namen een
  hash bevatten en nooit veranderen - **maar die hash was er niet.** De namen
  waren `collectie-1-1280.webp`, en achter zo'n naam hebben we deze week
  meerdere keren een andere foto gezet. Een telefoon die de oude al had, vroeg
  dus niet eens na. Op een iPhone kun je dat niet wegverversen.
- **Nu zit er wel een vingerafdruk in**, acht tekens uit de inhoud van de
  bronfoto plus de uitsnede-instellingen: `collectie-1-1280.7f3a9c02.webp`.
  Wissel je een foto, dan verandert het adres en ziet iedereen hem meteen.
  Daarmee klopt `immutable` eindelijk wel.
- Aangepast: `scripts/process-images.mjs` (vingerafdruk berekenen en in de naam
  zetten), `src/content/beeld.ts` (veld `merk`), `src/components/Beeld.tsx` en
  `src/lib/seo.tsx` (de deelfoto). Alle 21 plekken opnieuw gegenereerd.
- **Let op voor deze ene keer:** wie de site al bezocht heeft, heeft de oude
  foto's nog in het geheugen van zijn browser zitten onder de oude naam. Die
  oude namen bestaan niet meer, dus vanaf nu wordt alles opnieuw opgehaald. Dit
  was de laatste keer dat dit kon gebeuren.

---

## 2026-09-27 (zelf een Vercel-project) — Gerard (Claude Code, cloud)

- Gerard vroeg of hij niet zelf een vers project in Vercel kan opzetten en het
  vandaaruit met Creative Steps kan regelen. **Dat kan, en het is nu het
  makkelijkst dat het ooit wordt.**
- Nagelopen wat er overgezet zou moeten worden: **één instelling**,
  `NEXT_PUBLIC_SITE_URL`. De agenda heeft geen sleutel (OO2 geeft er geen), de
  mail en de spamcontrole horen bij het formulier dat uit staat, en de
  GitHub-koppeling van het beheerscherm is nooit ingesteld.
- In `docs/vercel-toegang.md` stond bij die derde weg nog dat "de sleutels
  opnieuw ingevuld moeten worden". Dat klopt niet meer; rechtgezet, met de
  stappen erbij.
- Het enige waar Dennis nog voor nodig kan zijn: de Vercel-app toegang geven tot
  de repository, als Gerard hem niet in de lijst ziet staan. Half minuutje werk.

---

## 2026-09-27 (zelf importeren kan nog niet) — Gerard (Claude Code, cloud)

- Gerard probeerde het nieuwe Vercel-project te maken. In de importlijst staat
  alleen `gbugel`; **`Rodney360` verschijnt niet**, en dat is geen instelling
  die hij ergens kan aanzetten.
- Nagekeken bij GitHub: `Rodney360` is een **persoonlijk account**, geen
  organisatie, en Gerard heeft daar wel `push` maar **geen `admin`**. Op een
  persoonlijk account bepaalt alleen de eigenaar welke apps erbij mogen.
- Mijn stappen van gisteren gingen ervan uit dat Dennis de Vercel-app even
  toegang kon geven. Dat is niet genoeg: zolang de repository bij `Rodney360`
  staat, kan Gerard er geen eigen project van maken. Rechtgezet in
  `docs/vercel-toegang.md`.
- **Wat wel werkt: Dennis draagt de repository over** (GitHub → Settings →
  Danger Zone → Transfer ownership → `gbugel`). Alles gaat mee, het oude adres
  blijft doorverwijzen, en daarna kan Gerard alles zelf.

---

## 2026-10-01 (favicon) — Dennis (Claude Code, cloud)

- **Het domein staat live op Vercel.** Nagemeten: `oogcontactbijgerard.nl`
  wijst naar Vercel met een geldig certificaat, `www` stuurt door, de oude
  links werken. `mail.` en `webmail.` wijzen nog naar Creative Steps.
- **De favicon was op een tabblad niet te zien.** Er was alleen een icoon van
  512 pixels met de dunne lijnen van het logo; verkleind tot 16 of 32 pixels
  bleef daar een grijs vlekje van over. `/favicon.ico` gaf een 404.
- **Nu:** `scripts/maak-logo.mjs` maakt een `favicon.ico` (16, 32 en 48 pixels)
  en een `icon.png` van 192 pixels: een witte bril op zwart, groter in het vlak
  en met dikkere lijnen. Op verzoek van Dennis zwart-wit in plaats van ivoor op
  inkt. Het icoon voor het beginscherm van de telefoon is ongewijzigd.
