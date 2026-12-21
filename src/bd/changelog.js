// ─────────────────────────────────────────────────────────────────────────
// Changelog - single source of truth for the in-app "Log" tab.
//
// HOW THIS WORKS
//   • Every meaningful change to the app gets ONE entry here, newest first.
//   • Each entry maps 1:1 to a git tag (`gitTag`), which is how you roll back.
//   • The Log tab (src/bd/log-view.jsx) renders this array.
//
// HOW TO ADD AN ENTRY (do this with each change before committing)
//   1. Bump `version` using semver: patch = fix, minor = feature, major = big.
//   2. Set `date` to the real ISO timestamp (UTC) - run `date -u +%Y-%m-%dT%H:%M:%SZ`.
//   3. Fill `title`, `summary`, the `changes[]` detail, and `files[]` touched.
//   4. Keep `gitTag` = `v<version>`; create that tag on the commit (see README/Log).
//   5. Also bump "version" in package.json and the VERSION file to match.
//
// HOW TO ROLL BACK (shown in the Log tab too)
//   • Inspect a version:     git checkout v1.1.0
//   • Undo a version safely:  git revert <commit-of-that-version>
//   • Return to latest:       git checkout main
// ─────────────────────────────────────────────────────────────────────────

export const CURRENT_VERSION = '1.159.1';

export const CHANGELOG = [
  {
    version: '1.172.5',
    date: '2026-12-21T16:20:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'chore',
    title: 'Tijdelijke kerstscan verwijderd',
    summary: 'De mailboxen van Marco, Yarmilla en Olivier zijn gescand. De scanfunctie en de cron zijn weer weg; de app leest geen mailboxen meer voor dit doel.',
    changes: ['De tijdelijke tabel met afzenders en ontvangers blijft staan tot het taggen klaar is, en wordt daarna verwijderd.'],
    files: ['api/mailbox-contacten-scan.js', 'vercel.json'],
    gitTag: 'v1.172.5',
  },
  {
    version: '1.172.4',
    date: '2026-12-21T16:00:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'chore',
    title: 'Tijdelijke kerstscan ook voor Olivier\'s mailbox',
    summary: 'Derde mailbox in dezelfde eenmalige scan, na Marco en Yarmilla. Wordt na het taggen weer verwijderd.',
    changes: ['Alleen afzender, ontvangers en datum, geen inhoud.'],
    files: ['api/mailbox-contacten-scan.js'],
    gitTag: 'v1.172.4',
  },
  {
    version: '1.172.3',
    date: '2026-12-21T15:30:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'chore',
    title: 'Tijdelijke kerstscan ook voor Yarmilla\'s mailbox',
    summary:
      'Dezelfde eenmalige scan als voor Marco, nu ook voor Yarmilla. Eén mailbox per ronde; een afgeronde mailbox wordt overgeslagen. Wordt na het taggen weer verwijderd.',
    changes: ['Alleen afzender, ontvangers en datum, geen inhoud. Spam, prullenbak, concepten en postvak uit tellen niet mee.'],
    files: ['api/mailbox-contacten-scan.js'],
    gitTag: 'v1.172.3',
  },
  {
    version: '1.172.2',
    date: '2026-12-21T09:00:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'chore',
    title: 'Tijdelijke scan van Marco\'s mailbox voor de kerstlijst',
    summary:
      'Een eenmalige scan die bijhoudt met wie Marco in 2026 heeft gemaild, om klanten en partners te taggen voor de kerst. Alleen afzender, ontvangers en datum, geen inhoud. Wordt na het taggen weer verwijderd.',
    changes: [
      'Draait via een cron, omdat de sleutel voor de mailbox alleen op de server staat. Na de eerste volledige run doet hij niets meer.',
      'Spam, prullenbak, concepten en postvak uit tellen niet mee. Gearchiveerde mail wel.',
    ],
    files: ['api/mailbox-contacten-scan.js', 'vercel.json'],
    gitTag: 'v1.172.2',
  },
  {
    version: '1.172.1',
    date: '2026-12-01T10:20:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Bericht 3 werd door de database geweigerd',
    summary:
      'De database liet bij verstuurde berichten alleen stap 1 en 2 toe. Elke poging om bericht 3 te versturen werd geweigerd, en de verzender las dat als "al gedaan" en ging stil door.',
    changes: [
      'Stap 3 is nu toegestaan. Dezelfde gemiste plek als bij v1.171.1, maar dan in de database in plaats van in de code.',
      'Een geweigerde verzending telt alleen nog als al gedaan bij een echte dubbele claim. Elke andere weigering is een fout en komt in de logs. Daardoor was dit de hele ochtend onzichtbaar.',
      'De 18 AE-contacten gaan vandaag alsnog uit, verspreid over de rest van de dag binnen de dagcap van 12.',
    ],
    files: ['api/_lib/outreach-runner.js', 'api/_lib/outreach-send-lib.test.js', 'sql/schema_outreach_message_stap3_2026-12-01.sql'],
    gitTag: 'v1.172.1',
  },
  {
    version: '1.172.0',
    date: '2026-12-01T10:05:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feature',
    title: 'Uitkomst "Via doorverwezen contact" in de outreach',
    summary:
      'Een vierde keuze in de uitkomstlijst: deze persoon niet, maar hij of zij wees naar een collega en via die collega loopt het verder.',
    changes: [
      'Gevraagd voor Microsoft Account Executives 2026, beschikbaar in elke campagne, want doorverwijzingen komen overal voor.',
      'Stopt de opvolgmails zoals de andere keuzes. Maakt geen lead aan: de lead is de collega, en die staat als eigen prospect in de campagne.',
      'In de lijst in een eigen kleur, zodat je hem onderscheidt van geen interesse.',
    ],
    files: [
      'src/lib/outreach-status.js', 'api/_lib/outreach-outcome-lib.js', 'src/bd/marketing-outreach.jsx',
      'sql/schema_outreach_outcome_via_doorverwijzing_2026-12-01.sql',
    ],
    gitTag: 'v1.172.0',
  },
  {
    version: '1.171.2',
    date: '2026-12-01T08:00:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Waarschuwing "limiet bereikt voor tasks (500)" opgelost',
    summary:
      'De app laadde maximaal 500 taken, en er staan er nu precies 500. Bij dat aantal ging de waarschuwing aan, en de volgende taak zou stil uit beeld zijn verdwenen.',
    changes: [
      'Taken worden nu in pagina\'s opgehaald, tot 20.000, net als contacten en bedrijven.',
      'Leads, opportunities, follow-ups en agenda-items stonden op dezelfde vaste grens van 500. Die gaan nu op dezelfde manier, zodat dit niet over een paar maanden bij de volgende tabel gebeurt.',
      'Bij het pagineren is een tweede sortering op id toegevoegd. Veel taken delen een vervaldatum, en zonder vaste volgorde kan een rij op twee pagina\'s of op geen enkele landen.',
    ],
    files: ['src/hooks/usePipelineData.js'],
    gitTag: 'v1.171.2',
  },
  {
    version: '1.171.1',
    date: '2026-11-30T14:35:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Bericht 3 van een outreachreeks ging nooit uit',
    summary:
      'De verzender selecteerde alleen contacten die op bericht 1 of 2 wachtten. Wie bericht 2 al had, kwam nooit meer in beeld, dus bericht 3 vertrok niet.',
    changes: [
      'Bij het toevoegen van bericht 3 (v1.166.0) kreeg de stapbepaling de stand bericht-2-verstuurd erbij, maar de selectie van de verzender niet. Overslaan is geen fout, dus niemand zag het.',
      'Beide lezen nu uit dezelfde lijst, met een test die faalt zodra ze weer uit elkaar lopen.',
      'De 18 AE-contacten met een bericht 3 zijn ingepland op dinsdag 1 december 09:00, zodat de tekst nog nagelezen kan worden. Daarna maximaal 12 per dag.',
      'Campagnes zonder bericht 3 merken hier niets van: daar slaat de verzender de stap over met de reden dat de tekst ontbreekt.',
    ],
    files: [
      'api/_lib/outreach-runner.js',
      'api/_lib/outreach-send-lib.js',
      'api/_lib/outreach-send-lib.test.js',
      'sql/data_ae_bericht3_inplannen_2026-11-30.sql',
    ],
    gitTag: 'v1.171.1',
  },
  {
    version: '1.171.0',
    date: '2026-11-30T14:50:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feature',
    title: 'Bewakingstaak: een mail als er iets stilstaat',
    summary:
      'Elke werkdag om 07:30 kijkt de CRM of de campagnes en de contentkalender doen wat ze moeten doen. Staat er iets stil of dreigt het, dan krijgt Olivier een mail. Loopt alles, dan komt er niets.',
    changes: [
      'Staat stil: de inbox van een campagne is langer dan twaalf uur niet gescand, waardoor opvolgmails blijven liggen. Of er is een hele werkdag niets verstuurd terwijl er mensen aan de beurt zijn. Of een ingepland contentitem is niet verschenen.',
      'Let op: een campagne haalt met de huidige dagcap de stopdatum niet. De mail noemt hoeveel mensen hun volgende bericht dan niet meer krijgen.',
      'Wacht op jou: antwoorden die beoordeeld moeten worden en doorverwijzingen zonder keuze. Die staan in de mail als er toch een gaat, maar zetten zelf geen mail in gang. Bewust geparkeerde zaken zouden anders elke ochtend terugkomen, en dan leer je de mail negeren.',
      'De regels kijken naar uitkomsten, niet naar foutmeldingen: had er iets moeten gebeuren, en is het gebeurd? De stilstand bij AE EMEA sinds 27 november gaf geen enkele fout, en werd bij de eerste proefrun meteen gevonden.',
      'Kan de bewaking zelf iets niet controleren, dan is dat ook een melding. Anders betekent geen mail niet meer dat alles liep.',
      'Elke run schrijft een regel in de Vercel-logs, ook als alles goed is.',
    ],
    files: [
      'api/bewaking-cron.js',
      'api/_lib/bewaking-lib.js',
      'api/_lib/bewaking-lib.test.js',
      'api/_lib/bewaking-data.js',
      'vercel.json',
    ],
    gitTag: 'v1.171.0',
  },
  {
    version: '1.170.2',
    date: '2026-11-30T14:40:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Doorverwijzingenlijst toonde ook verstuurde mails',
    summary:
      'Elk bericht kreeg standaard de stand open, ook elke uitgaande mail. Van de 88 open doorverwijzingen noemden er maar 24 echt iemand.',
    changes: [
      'Alleen een antwoord dat een naam of adres noemt, krijgt nog de stand open. De classificatie zet die nu zelf, in plaats van op een standaardwaarde te leunen.',
      'De werklijst in de Outreach-tab toont alleen rijen waar echt iemand genoemd wordt, ook voor de rijen die al verkeerd stonden.',
      'Database: referral_status is niet langer verplicht en heeft geen standaard meer. De 64 rijen zonder doorverwijzing gaan van open naar leeg. Backup in _dq_backup_outreach_message_20261130.',
      'De migratie van 27 november stond niet in sql/; die is nu alsnog vastgelegd in hetzelfde bestand.',
    ],
    files: [
      'api/_lib/outreach-classify-apply.js',
      'api/_lib/outreach-classify-apply.test.js',
      'src/bd/marketing-outreach.jsx',
      'sql/schema_referral_status_alleen_bij_verwijzing_2026-11-30.sql',
    ],
    gitTag: 'v1.170.2',
  },
  {
    version: '1.170.1',
    date: '2026-11-30T14:15:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Inboxscan bleef hangen bij campagnes met meer dan 25 antwoorden',
    summary:
      'De inboxcron telde elke ronde ook de antwoorden die al verwerkt waren. Boven de 25 schreef hij de scantijd nooit meer weg, en zonder verse scantijd gaan er geen opvolgmails uit.',
    changes: [
      'Getroffen: Microsoft AE EMEA 2026 (39 antwoorden, geen opvolgmails meer sinds 27 november) en Microsoft Account Executives 2026 (27 antwoorden). Glint Prio A en B zaten eronder en liepen gewoon door.',
      'De cron streept nu eerst weg wat al verwerkt is en telt pas daarna. De grens van 25 per ronde geldt alleen nog voor echt nieuwe antwoorden.',
      'Het opzoeken van al verwerkte berichten gaat in stukken van 40, zodat een campagne met honderden antwoorden geen te lange zoekopdracht oplevert.',
      'Er kwam geen foutmelding van, want technisch ging er niets mis. Precies de reden voor de bewakingstaak die hierna komt.',
    ],
    files: [
      'api/outreach-inbox-cron.js',
      'api/_lib/outreach-classify-apply.js',
      'api/_lib/outreach-classify-apply.test.js',
    ],
    gitTag: 'v1.170.1',
  },
  {
    version: '1.170.0',
    date: '2026-11-30T10:10:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feature',
    title: 'Bevestiging opnieuw sturen zonder de status aan te raken',
    summary:
      'Stond iemand al op bevestigd, dan deed die waarde opnieuw aanklikken niets: een keuzelijst reageert alleen op een wijziging. Er staat nu een knopje naast.',
    changes: [
      'Een rondje achter de keuzelijst, alleen zichtbaar bij komt of bevestigd. Bij kan niet of zonder antwoord klopt een bevestigde stoel nooit.',
      'De status, de antwoordteller en de datum beantwoord-op blijven staan. Alleen de verzenddatum van de mail schuift op.',
      'De enige uitweg was tot nu toe de status heen en weer zetten. Dan staat er even dat de deelnemer niets heeft laten weten, telt de teller op en springt beantwoord-op naar vandaag. Drie dingen die niet waar zijn, voor een mail die je gewoon nog eens wilde sturen.',
      'De bevestigingsvraag noemt wanneer de vorige verstuurd is, zodat je niet per ongeluk een derde of vierde stuurt.',
      'Er wordt geen lege deelnemersrij meer aangemaakt als er niets te herhalen valt.',
    ],
    files: [
      'src/bd/marketing-leads.jsx',
      'api/event-confirm-set.js',
      'api/_lib/event-confirm-set-lib.js',
      'api/_lib/event-confirm-set-lib.test.js',
    ],
    gitTag: 'v1.170.0',
    rollback: 'git revert naar v1.169.1.',
  },
  {
    version: '1.169.1',
    date: '2026-11-29T20:50:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Inboxscan draait nu vanaf 5 uur en ook in het weekend',
    summary:
      'De scan stond op werkdagen 7 tot 18 uur, terwijl de verzendronde al om 6 uur begint. Die eerste ronde van de dag ketste dus altijd af op een verouderde scan.',
    changes: [
      'De scan loopt nu elk uur van 5 tot 18, alle dagen. Om 6 uur is er dan altijd een verse scan voor de verzendronde.',
      'Ook in het weekend, want antwoorden komen ook dan binnen. Versturen blijft op werkdagen: dat is een andere cron (outreach-drip, 6 tot 16 uur maandag tot vrijdag).',
      'Dat scheelt ook op maandagochtend: zonder weekendscan was de eerste verzendronde van de week altijd geblokkeerd.',
    ],
    files: ['vercel.json'],
    gitTag: 'v1.169.1',
    rollback: 'git revert naar v1.169.0.',
  },
  {
    version: '1.169.0',
    date: '2026-11-27T22:10:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feature',
    title: 'De inboxscan kan nu zonder browser draaien',
    summary:
      'Bericht 2 en 3 gaan alleen uit als de inboxscan jonger is dan twaalf uur, en die draaide alleen als iemand de CRM openzette. Daardoor stonden campagnes stil zonder foutmelding. Er is nu een cron die het werk overneemt.',
    changes: [
      'Nieuwe cron api/outreach-inbox-cron.js, elk uur op werkdagen tussen 7 en 18 uur. Leest de mailbox van elke actieve e-mailcampagne, matcht antwoorden, classificeert ze en werkt de status bij.',
      'De classificatielus is uit api/outreach-classify.js gehaald naar _lib/outreach-classify-apply.js, zodat de cron en de scan in de browser dezelfde code gebruiken. Dat endpoint ging van 218 naar 53 regels.',
      'De scantijd wordt pas weggeschreven als alle antwoorden beoordeeld zijn. Andersom zou er staan dat de inbox net bekeken is terwijl de helft nog open stond, en dan gaat er een opvolgmail naar iemand die al nee zei.',
      'STAAT NOG UIT. De cron heeft Graph-rechten op naam van de applicatie nodig (Mail.Read als application permission, met admin consent). Zonder die sleutels meldt hij dat netjes en doet hij niets.',
      'De rechten gelden voor alle mailboxen in de tenant. Bewust zo gelaten: de drie gebruikers zenden alle drie zelf uit, dus hun mailbox moet toch gelezen worden. Komt er een mailbox bij die hier niets mee te maken heeft, dan hoort de scope alsnog beperkt te worden; de stappen staan bovenin api/_lib/graph-app.js.',
    ],
    files: [
      'api/outreach-inbox-cron.js',
      'api/_lib/graph-app.js',
      'api/_lib/outreach-classify-apply.js',
      'api/outreach-classify.js',
      'vercel.json',
    ],
    gitTag: 'v1.169.0',
    rollback: 'git revert naar v1.168.0.',
  },
  {
    version: '1.168.0',
    date: '2026-11-27T21:15:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feature',
    title: 'Per doorverwijzing kiezen wat ermee gebeurt',
    summary:
      'Boven de lijst in Outreach staat nu een blok Doorverwijzingen. Per stuk kies je: oppakken, later bij de oorspronkelijke contactpersoon, of niets doen. Pas na een keuze verdwijnt de regel.',
    changes: [
      'Oppakken zet de collega als nieuwe prospect in dezelfde campagne, klaar om te sturen.',
      'Het bericht hergebruikt bericht 1 van de oorspronkelijke prospect, want die collega werkt bij hetzelfde bedrijf en het onderzoekswerk bij dat account klopt dus nog. Alleen de aanhef gaat eruit en er komt een regel bij die uitlegt hoe we bij hem komen.',
      'Die regel is eerlijk: bij een afwezigheidsbericht staat er niet dat de collega je doorverwees, want dat deed hij niet. Een automaat noemde zijn naam. Bij een echte doorverwijzing staat het wel gewoon zo.',
      'Je ziet de tekst voordat je kiest, en kunt hem bijwerken. Hier gaat een koude mail uit naar iemand die ons nooit iets vroeg; dat is te zwaar om achter een knop te verstoppen.',
      'Een doorverwijzing die al opgepakt is kan niet opnieuw, en een collega die al in de campagne staat wordt geweigerd. Allebei zouden dezelfde persoon twee keer bericht 1 sturen.',
      'Het besluit staat op het antwoord zelf, niet op het contact: iemand kan twee keer afwezig zijn met een andere vervanger erin. Dat gebeurde ook echt.',
    ],
    files: [
      'api/outreach-referral.js',
      'src/lib/outreach-doorverwijzing.js',
      'src/lib/outreach-doorverwijzing.test.js',
      'src/bd/marketing-outreach.jsx',
    ],
    gitTag: 'v1.168.0',
    rollback: 'git revert naar v1.167.0.',
  },
  {
    version: '1.167.0',
    date: '2026-11-27T16:55:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feature',
    title: 'Een derde bericht in een outreachreeks',
    summary:
      'De reeks kende twee berichten. De campagne Microsoft Account Executives 2026 was daar helemaal doorheen: 22 mensen hadden allebei gehad en niets laten horen. Die krijgen nu een laatste bericht met nieuws in plaats van een herinnering.',
    changes: [
      'Nieuwe velden msg3_subject en msg3_body op het contact, en een stand msg3_sent in de reeks.',
      'Bericht 3 krijgt een EIGEN onderwerp en niet opnieuw Re:. Een derde mail in dezelfde draad leest als aandringen, terwijl deze juist iets nieuws brengt.',
      'Bericht 2 sluit de reeks niet meer af maar plant bericht 3 in, met dezelfde wachttijd van 5 tot 7 dagen.',
      'KRITIEK bij hervatten: wie bericht 2 al had houdt nu die plek en krijgt bericht 3. Dat zette iedereen terug op bericht 1, wat met deze wijziging bericht 2 een tweede keer zou sturen.',
      'Bericht 3 valt onder dezelfde remmen als bericht 2: niets gaat uit als de inboxscan ouder is dan twaalf uur, of na de harde stopdatum.',
      'Via LinkedIn komt er bij geen enkele stap meer een vervolgdatum. Een datum liet de prospect elke ronde opnieuw opduiken terwijl er niets mocht.',
      'Een campagne zonder derde bericht merkt hier niets van: zonder tekst slaat de selectie de prospect over en gaat er nooit een lege mail uit.',
      'De tekst voor de 22 AEs staat klaar en noemt per persoon het eigen account. Zie sql/data_ae_bericht3_2026-11-27.sql; controleer de claim Fortune Global 500 voordat je laat lopen.',
    ],
    files: [
      'api/_lib/outreach-send-lib.js',
      'api/_lib/outreach-runner.js',
      'src/lib/outreach-html.js',
      'src/lib/outreach-hervatten.js',
      'src/lib/outreach-status.js',
      'src/bd/marketing-outreach.jsx',
      'sql/data_ae_bericht3_2026-11-27.sql',
    ],
    gitTag: 'v1.167.0',
    rollback: 'git revert naar v1.166.0. De teksten haal je weg met het commando onderin het SQL-bestand.',
  },
  {
    version: '1.166.0',
    date: '2026-11-27T16:37:41Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feature',
    title: 'Doorverwijzingen uit afwezigheidsberichten gaan niet meer verloren',
    summary:
      'Een afwezigheidsbericht dat een collega noemt leverde tot nu toe niets op. De naam werd wel uitgelezen en daarna weggegooid. Dat is gerepareerd, en de 85 bestaande antwoorden zijn alsnog nagelopen.',
    changes: [
      'De classificatie haalde referral_name en referral_email al uit elk antwoord, maar geen enkele kolom sloeg ze op. Nu wel, op outreach_message.',
      'Een antwoord kreeg bovendien maar een label. Bij "ik ben tot 8 december weg, neem contact op met mijn collega X" won ooo en verdween de naam. Classificatie en doorverwijzing staan nu los van elkaar.',
      'De reden voor handwerk wordt in een keer samengesteld in plaats van drie keer overschreven. Daardoor viel een doorverwijzing weg zodra het model ook maar een beetje twijfelde, precies waar je hem het hardst nodig hebt.',
      'Nieuw veld ooo_until op het contact. Bewust naast de status en niet erin: de status bepaalt welk bericht iemand krijgt, dus een status afwezig zou die persoon uit de reeks tillen.',
      'De 85 bestaande antwoorden zijn nagelopen: 29 doorverwijzingen gevonden, 21 met e-mailadres, verdeeld over 26 prospects. Die staan nu gemarkeerd als doorverwijzing.',
      'Algemene postbussen (hr@, info@) zijn overgeslagen, want daar zit geen persoon achter om te benaderen.',
      'De gevonden namen en adressen staan alleen in de database. Het zijn gegevens van mensen buiten Eclectik, en een git-geschiedenis is daar de verkeerde plek voor.',
    ],
    files: [
      'api/_lib/outreach-classify-lib.js',
      'api/_lib/outreach-classify-lib.test.js',
      'api/outreach-classify.js',
      'sql/data_outreach_doorverwijzingen_oogst_2026-11-27.sql',
    ],
    gitTag: 'v1.166.0',
    rollback: 'git revert naar v1.165.0. De gegevens draai je terug met het commando onderin het SQL-bestand.',
  },
  {
    version: '1.165.0',
    date: '2026-11-24T15:07:30Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feature',
    title: 'Leads: BMAI-blok voor aanvragen en posterdownloads',
    summary:
      'Aanvragen en posterdownloads van eclectik.co/bmai staan nu in een eigen blok BMAI in de Leads-tab. Ze kwamen al in de database, maar de tab liet ze niet zien.',
    changes: [
      'De site stuurt twee signalen: bmai_enquiry voor het contactformulier onderaan /bmai, en bmai_poster_download voor het formulier van de A3-poster. maakBlokken liet alles behalve eventaanmeldingen en outreachafspraken weg, dus deze vielen stil door. Er was nog geen enkele binnengekomen, dus er is niets gemist.',
      'De kolom Aanvraag zegt wat iemand deed: Poster, of Vraag met de interesse erbij (eigen organisatie, partner, Canvas-app).',
      'Zonder toestemming voor marketingmail staat er geen opt-in naast. Bij de poster is die toestemming verplicht, bij een vraag een keuze. Antwoorden mag dan wel, in een mailing zetten niet.',
      'Eén rij per lead, de nieuwste. Wie de poster haalt en daarna een vraag stelt, staat er met zijn vraag; de download staat in de activiteit als je de rij openklapt.',
      'Het blok heeft geen einddatum en staat dus altijd onder Actief. Het volgt het statusfilter en klapt in zoals de andere blokken.',
      'De opt-in wordt gelezen met magMarketing, dezelfde regel als bij Add to BD.',
    ],
    files: [
      'src/bd/leads-blokken.js',
      'src/bd/leads-blokken.test.js',
      'src/bd/marketing-leads.jsx',
    ],
    gitTag: 'v1.165.0',
  },
  {
    version: '1.164.0',
    date: '2026-11-24T14:35:42Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feature',
    title: 'Leads: afgelopen campagnes wegklappen',
    summary:
      'Bovenaan de Leads-tab staan nu de knoppen Actief, Afgelopen en Alles. Standaard zie je alleen wat nog loopt, en elk blok klapt in als je op de titel klikt.',
    changes: [
      'Een campagne is afgelopen als zijn datum voorbij is. Voor een event is dat de datum in EVENTS, voor de customer session het laatste gekozen slot. Op de dag zelf telt hij nog als actief.',
      'Afspraken uit outreach hebben geen einddatum en blijven altijd onder Actief. Een event dat de app niet kent ook: liever te vaak in beeld dan ongemerkt weg.',
      'Op dit moment: onder Actief Zürich 28 jan en Afspraken uit outreach, onder Afgelopen Amsterdam 17 nov en de customer session.',
      'Klik op de titel van een blok om het in of uit te klappen. De telling blijft naast de titel staan. Een afgelopen blok krijgt onder Alles een label afgelopen.',
      'De keuze en de ingeklapte blokken worden per browser onthouden, dus de tab opent weer zoals je hem achterliet.',
      'Het statusfilter heeft het label Leadstatus gekregen. Zijn knop active gaat over de lead, Actief erboven over de campagne.',
      'De regels staan in src/bd/leads-campagnes.js, met tests. maakBlokken geeft elk blok nu ook zijn datum mee.',
    ],
    files: [
      'src/bd/leads-campagnes.js',
      'src/bd/leads-campagnes.test.js',
      'src/bd/leads-blokken.js',
      'src/bd/leads-blokken.test.js',
      'src/bd/marketing-leads.jsx',
    ],
    gitTag: 'v1.164.0',
  },
  {
    version: '1.163.1',
    date: '2026-11-23T09:29:17Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Dubbel dealnummer blokkeerde de promotie van een lead',
    summary:
      'Een lead van qualify naar develop slepen gaf "duplicate key value violates unique constraint opportunities_deal_no_key". D-0206 stond op twee deals tegelijk.',
    changes: [
      'De promotie neemt het dealnummer van de lead mee. De LHH-lead had D-0206 en dat nummer stond ook op een opportunity, dus brak de promotie af. De constraint deed zijn werk.',
      'Oorzaak: op 20 november zijn twee opportunities buiten de app om ingevoegd met een zelf uitgerekend nummer. Die berekening keek alleen naar de opportunities en niet naar de leads, waar D-0206 al stond.',
      'Daardoor bleef de gedeelde teller ook achter op de data. De eerstvolgende nieuwe deal, van wie dan ook, zou opnieuw zijn vastgelopen. Dat was nog niemand tegengekomen.',
      'De opportunity van University of Staffordshire heeft nu D-0208. Die en niet de lead, want de lead had zijn nummer wel uit de teller gekregen.',
      'De trigger slaat voortaan een bezet nummer over. Een met de hand ingevuld nummer is niet te verbieden, dus vangt de trigger de gevolgen op.',
      'Alleen database, geen code. Zie sql/data_deal_no_dubbel_2026-11-23.sql.',
    ],
    files: [
      'sql/data_deal_no_dubbel_2026-11-23.sql',
    ],
    rollback: 'git revert naar v1.163.0. De databasewijziging draai je terug met het commando onderin het SQL-bestand.',
  },
  {
    version: '1.163.0',
    date: '2026-11-20T12:58:11Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Zurich: PwC Experience Center en de nieuwe eventpagina',
    summary:
      'De roundtable verhuisde van het Microsoft-kantoor naar PwC en de programmapagina kreeg een nieuw pad. De bevestigingsmail stuurde mensen nog naar het oude gebouw.',
    changes: [
      'Locatie is nu PwC\'s Experience Center, Birchstrasse 160, 8050 Zurich. De zaalnamen Eiger en Dufourspitze zijn weg: die waren van Microsoft.',
      'De link wijst naar /events/zurich-2027. De oude link stuurt door, maar in een mail hoort de echte te staan.',
      'Inloop staat nu op 14:00 en het programma op 14:30 tot 17:00, gelijk aan de pagina.',
      'De slug blijft zurich-2026. Daarop koppelen de website en de CRM elkaars rijen, en de site stuurt die nog steeds zo mee; alleen het pad van de pagina is veranderd.',
      'Gegevens overgenomen van de eventpagina zelf, die door PwC is goedgekeurd. Een test houdt locatie en link nu vast.',
    ],
    files: [
      'api/_lib/event-confirmation-mails.js',
      'api/_lib/event-confirmation-mails.test.js',
    ],
    rollback: 'git revert naar v1.162.3.',
  },
  {
    version: '1.162.3',
    date: '2026-11-20T12:56:28Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Zurich wordt ondertekend door het team',
    summary:
      'Olivier is in januari niet in Zurich, dus de bevestigingsmail voor dat event eindigt nu met The Eclectik team in plaats van met zijn naam.',
    changes: [
      'Amsterdam blijft ondertekend met Olivier Arnolds, want daar staat hij zelf.',
      'De mail vertrekt nog steeds van olivier@eclectik.co, zodat een antwoord bij een mens aankomt.',
      'Een test houdt het nu per event vast. Een gast die bij aankomst naar Olivier vraagt omdat de mail zo ondertekend was, is precies het soort kleine teleurstelling waar je niet mee wilt beginnen.',
      'Nog niet gedaan: adres en eventpagina van Zurich. Die gaan naar het PwC Experience Center, maar het exacte adres en de nieuwe URL staan nog niet vast.',
    ],
    files: [
      'api/_lib/event-confirmation-mails.js',
      'api/_lib/event-confirmation-mails.test.js',
    ],
    rollback: 'git revert naar v1.162.2.',
  },
  {
    version: '1.162.2',
    date: '2026-11-20T12:52:46Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Zurich staat nu op 28 januari',
    summary:
      'De roundtable in Zurich is verschoven van 1 december naar donderdag 28 januari 2027. De bevestigingsmail en het label in de tab Leads droegen nog de oude datum.',
    changes: [
      'De bevestigingsmail noemt nu donderdag 28 januari 2027. Tijd, zaal en adres staan er nog zoals ze waren; controleer die bij Microsoft voordat je weer bevestigingen verstuurt.',
      'Het blok in de tab Leads heet nu Zurich 28 jan.',
      'Aanmeldingen van voor de verschuiving dragen 1 december in hun payload en kleuren daardoor als afwijkend. Dat is de bedoeling: het is precies de lijst mensen die de nieuwe datum nog moet horen.',
      'Op de website moet de datum ook om, anders komen nieuwe aanmeldingen opnieuw met 1 december binnen.',
    ],
    files: [
      'api/_lib/event-confirmation-mails.js',
      'src/lib/lead-bron.js',
    ],
    rollback: 'git revert naar v1.162.1.',
  },
  {
    version: '1.162.1',
    date: '2026-11-13T10:44:16Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Een Graph-storing zegt nu wat er aan de hand is',
    summary:
      'De inboxscan meldde alleen "UnknownError" tijdens een wereldwijde storing bij Microsoft, zonder enige aanwijzing dat het buiten de CRM lag.',
    changes: [
      'De melding draagt nu de HTTP-status, de request-id die Microsoft vraagt bij een storingsmelding, en bij een lege UnknownError de regel dat het aan hun kant ligt.',
      'Een hapering wordt opgevangen: bij 429 of 5xx tot drie pogingen, met de wachttijd die Microsoft zelf meegeeft in Retry-After.',
      'De twee leeslussen in graph.js hadden allebei hun eigen kopie van deze afhandeling; die is nu gedeeld.',
      'De storing zelf lost dit niet op. Het scheelt alleen dat je niet meer in je eigen code gaat zoeken.',
    ],
    files: [
      'src/lib/graph-fouten.js',
      'src/lib/graph-fouten.test.js',
      'src/lib/graph.js',
    ],
    rollback: 'git revert naar v1.162.0.',
  },
  {
    version: '1.162.0',
    date: '2026-11-13T09:44:07Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feature',
    title: 'Prospect met de hand hervatten, en de datum zelf zetten',
    summary:
      'In de kolom Volgende actie staat nu een datumveld, en wie vastzit na een afwezigheidsbericht krijgt een knop hervat.',
    changes: [
      'De datum is bewerkbaar: staat de terugkeerdag in het afwezigheidsbericht, dan neem je die over.',
      'Hervat zet iemand terug op msg1_sent met die datum, zodat bericht 2 weer meedoet. Een aparte knop, want dat is een beslissing en geen bijwerking van het typen van een datum.',
      'Nooit voor wie zich afmeldde, bouncete of al een vastgelegde uitkomst heeft.',
      'Ook niet voor wie bericht 2 al kreeg. Op de echte data waren dat 25 mensen die anders een tweede keer dezelfde mail hadden gekregen.',
      'Het antwoord zelf blijft in de geschiedenis staan; alleen de datum heft de blokkade op.',
    ],
    files: [
      'src/lib/outreach-hervatten.js',
      'src/lib/outreach-hervatten.test.js',
      'src/bd/marketing-outreach.jsx',
    ],
    rollback: 'git revert naar v1.161.0.',
  },
  {
    version: '1.161.0',
    date: '2026-11-12T20:00:17Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feature',
    title: 'DMARC-rapporten leesbaar in Admin',
    summary:
      'Nieuwe tab E-mailreputatie: sleep de rapportbestanden erin en zie wie er namens eclectik.co mailt en wat er faalt.',
    changes: [
      'Leest XML, .gz en .zip, en kijkt naar de inhoud in plaats van naar de bestandsnaam.',
      'Bovenaan het oordeel in een zin, daaronder apart wat faalt, want daar moet je iets mee.',
      'Herkent de eigen verzendwegen (Microsoft 365, Barracuda, Resend) bij naam; een onbekende bron blijft bij zijn IP-adres staan.',
      'Hetzelfde rapport twee keer inlezen wordt geweigerd, anders tel je dezelfde mail dubbel.',
      'Nog handmatig uploaden: automatisch ophalen vraagt om een postvak op dmarc@eclectik.co, en dat bestaat nog niet.',
    ],
    files: [
      'src/bd/dmarc-panel.jsx',
      'src/bd/admin-view.jsx',
      'src/lib/dmarc-parse.js',
      'src/lib/dmarc-parse.test.js',
      'src/lib/dmarc-overzicht.js',
      'src/lib/dmarc-overzicht.test.js',
      'sql/schema_dmarc_rapporten_2026-11-12.sql',
    ],
    rollback: 'git revert naar v1.160.2; de twee tabellen mogen blijven staan.',
  },
  {
    version: '1.160.2',
    date: '2026-11-08T21:18:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Campagnelabel weg bij Afspraken uit outreach',
    summary:
      "Op elke rij stond 'Outreach: <campagne>', terwijl de kop al zegt dat het om afspraken uit outreach gaat.",
    changes: [
      'De kolom Uitkomst toont alleen nog de uitkomst zelf; de campagnenaam staat in de tooltip erbij.',
      'In de eventblokken blijft het label staan voor een aanmelding die op een andere datum staat dan het event.',
    ],
    files: ['src/bd/marketing-leads.jsx'],
    rollback: 'git revert naar v1.160.1.',
  },
  {
    version: '1.160.1',
    date: '2026-11-08T21:07:11Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Afspraken uit outreach toont de uitkomst, niet de eventkeuzelijst',
    summary:
      'In dat blok stond de keuzelijst komt / bevestigd / kan niet, terwijl er geen event is om een stoel voor te bevestigen.',
    changes: [
      'De kolom heet daar nu Uitkomst en laat zien wat er in de outreachcampagne is vastgelegd: afspraak, aangemeld of geen interesse.',
      'Lukt de koppeling met de campagne niet, dan staat er onbekend in plaats van een leeg vakje.',
      'In de eventblokken verandert er niets: daar blijft de keuzelijst staan.',
    ],
    files: ['src/bd/marketing-leads.jsx'],
    rollback: 'git revert naar v1.160.0.',
  },
  {
    version: '1.160.0',
    date: '2026-11-05T14:18:29Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feature',
    title: 'Aanwezigheid bijhouden in het Customer session-blok',
    summary:
      'De kolom Voorkeursdata is vervangen door een keuzelijst aangemeld / aanwezig / afwezig, zoals bij de eventaanmeldingen.',
    changes: [
      'Aangemeld is de begintoestand: iedereen in dit blok heeft ja gezegd. Terugzetten naar aangemeld maakt de waarneming weer leeg.',
      'Aanwezigheid staat in een eigen kolom en niet in answer, zodat afwezig het eerdere ja niet uitwist.',
      'Schrijven gaat via een endpoint achter een ingelogde gebruiker: user_session_invites staat op RLS zonder policies, want de tabel draagt per genodigde een token.',
    ],
    files: [
      'src/bd/marketing-leads.jsx',
      'api/session-attendance-set.js',
      'api/_lib/session-attendance-lib.js',
      'api/_lib/session-attendance-lib.test.js',
      'sql/schema_user_session_aanwezigheid_2026-11-05.sql',
    ],
    rollback: 'git revert naar v1.159.1; de drie kolommen op user_session_invites mogen blijven staan.',
  },
  {
    version: '1.159.1',
    date: '2026-11-05T13:05:35Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Restblok Overig weg uit de Leads-tab',
    summary:
      'Het blok ving waitlist en scorecard op, maar die mensen staan ook in het eventoverzicht. Het herhaalde dus alleen wat er al stond.',
    changes: [
      'De Leads-tab heeft nog twee soorten blokken: een per event, en Afspraken uit outreach.',
      'Let op: een nieuw soort activiteit verdwijnt hiermee stilzwijgend uit deze tab. Zo een hoort een eigen plek te krijgen in plaats van een restbak, en dat staat als waarschuwing in de code.',
    ],
    files: ['src/bd/leads-blokken.js', 'src/bd/leads-blokken.test.js'],
    rollback: 'git revert naar v1.159.0.',
  },
  {
    version: '1.159.0',
    date: '2026-11-05T13:00:14Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Een aanmelding maakt geen lead meer aan',
    summary:
      'Sinds 1.158.0 zette de uitkomst aanmelding iemand ook in Marketing > Leads. Dat hoort daar niet: die tab is de lijst van mensen die zich via de website hebben aangemeld.',
    changes: [
      'Wie jij in de outreach met de hand op aanmelding zet, heb je die aanmelding zelf al binnengekregen. Een tweede rij in Leads voegt daar niets aan toe en zou de website-aanmeldingen vervuilen.',
      'Alleen een afspraak maakt nog een lead aan, net als voor 1.158.0. De uitkomst aanmelding wordt gewoon vastgelegd en stopt de reeks.',
      'De activiteit outreach_signup bestaat daarmee niet meer; dat soort is weer uit de code verdwenen.',
      'Het blok Afspraken uit outreach bevat dus alleen nog echte afspraken, en er komt niets meer in Overig terecht uit een eventcampagne.',
    ],
    files: [
      'api/_lib/outreach-outcome-lib.js', 'api/_lib/outreach-outcome-lib.test.js',
      'api/outreach-outcome.js', 'src/lib/lead-bron.js',
      'src/bd/leads-blokken.js', 'src/bd/leads-blokken.test.js', 'src/bd/marketing-leads.jsx',
    ],
    rollback: 'git revert naar v1.158.2.',
  },
  {
    version: '1.158.2',
    date: '2026-11-05T12:52:22Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Afspraken uit outreach bevat weer alleen afspraken',
    summary:
      'Het blok heette sinds 1.158.0 Afspraken en aanmeldingen uit outreach en bevatte allebei. Dat blok is de lijst van gesprekken die eraan komen; een eventaanmelding is iets anders.',
    changes: [
      'De kop heet weer Afspraken uit outreach en het blok bevat alleen activiteiten van het soort outreach_meeting.',
      'Een aanmelding uit een eventcampagne (outreach_signup) valt in Overig, met het campagnelabel erbij zodat je ziet waar hij vandaan komt.',
    ],
    files: ['src/bd/leads-blokken.js', 'src/bd/leads-blokken.test.js'],
    rollback: 'git revert naar v1.158.1.',
  },
  {
    version: '1.158.1',
    date: '2026-11-05T12:28:28Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Aangemeld kon niet bij LinkedIn-prospects',
    summary:
      'De keuze gaf "Geen e-mailadres, dus geen lead" en sloeg niets op. LinkedIn-prospects hebben geen adres: van de 154 in Amsterdam 2026 LinkedIn geen een.',
    changes: [
      'Een lead in Marketing > Leads kan niet zonder e-mailadres; die tabel is er helemaal op gebouwd. Maar dat mocht het vastleggen van de uitkomst niet tegenhouden, want dat is het belangrijkste feit.',
      'De uitkomst wordt nu gewoon opgeslagen en de reeks stopt. Alleen de lead blijft achterwege.',
      'Je krijgt daar een melding over, in oranje en niet in rood: het opslaan is gelukt, er ontbreekt alleen iets. Deze persoon staat dus niet in Marketing > Leads en krijgt langs die weg geen bevestiging.',
      'Bij een prospect met een adres verandert er niets: die komt zoals altijd in Leads te staan.',
    ],
    files: [
      'api/outreach-outcome.js', 'api/_lib/outreach-outcome-lib.test.js',
      'src/bd/marketing-outreach.jsx',
    ],
    rollback: 'git revert naar v1.158.0.',
  },
  {
    version: '1.158.0',
    date: '2026-11-05T12:17:48Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feature',
    title: 'Aanmelding is nu een echte uitkomst, geen label over afspraak heen',
    summary:
      'In 1.157.0 kregen eventcampagnes het woord Aangemeld, maar er werd nog steeds afspraak weggeschreven. In een jaaroverzicht over alle campagnes is dat onleesbaar.',
    changes: [
      'outreach_contact.outcome kent nu drie waarden: afspraak, aanmelding en geen_interesse. Een eventcampagne schrijft aanmelding weg, geen afspraak met een ander etiket.',
      'De keuzelijst biedt per campagne maar een van de twee positieve uitkomsten aan, afhankelijk van outreach_campaign.doel. Je hoeft dus niet bij elke keuze na te denken over een onderscheid dat de campagne al gemaakt heeft.',
      'De activiteit in Marketing > Leads heet outreach_signup bij een aanmelding en blijft outreach_meeting bij een afspraak. Het blok heet nu Afspraken en aanmeldingen uit outreach en bevat allebei; per rij zie je welke van de twee het is.',
      'Niets gemigreerd: de drie bestaande afspraken staan in Microsoft Account Executives 2026 en dat is en blijft een afspraakcampagne.',
      'De weergave leest de waarde nu zelf, zonder de campagne erbij te hoeven halen. Dat was de kern van het bezwaar: een waarde moet buiten zijn context nog kloppen.',
    ],
    files: [
      'sql/schema_outreach_outcome_aanmelding_2026-11-05.sql',
      'sql/schema_outreach_campaign_doel_2026-11-05.sql',
      'api/_lib/outreach-outcome-lib.js', 'api/_lib/outreach-outcome-lib.test.js',
      'api/outreach-outcome.js', 'src/lib/outreach-status.js', 'src/lib/outreach-status.test.js',
      'src/lib/lead-bron.js', 'src/bd/leads-blokken.js', 'src/bd/leads-blokken.test.js',
      'src/bd/marketing-outreach.jsx', 'src/bd/marketing-leads.jsx',
    ],
    rollback: 'git revert naar v1.157.0. Let op: rijen met outcome = aanmelding passen dan niet meer bij de code, hoewel de database ze wel toestaat.',
  },
  {
    version: '1.157.0',
    date: '2026-11-05T12:09:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feature',
    title: 'Eventcampagnes zeggen Aangemeld in plaats van Afspraak',
    summary:
      'De uitkomstkeuze bood Afspraak of Geen interesse. Bij een uitnodiging voor een event plan je geen gesprek, je meldt je aan.',
    changes: [
      'Nieuw veld outreach_campaign.doel met twee waarden: afspraak of aanmelding. De twee Amsterdam-campagnes staan op aanmelding, de vier Microsoft- en Glint-campagnes op afspraak.',
      'De keuzelijst in de Outreach-tab toont nu Aangemeld of Afspraak, afhankelijk van dat veld. De tekst die uitlegt wat de keuze doet volgt mee.',
      'De chip in de Leads-tab zegt hetzelfde: aangemeld bij een eventcampagne, afspraak bij de rest.',
      'De OPGESLAGEN waarde blijft in beide gevallen afspraak. Zo hoeft er niets gemigreerd te worden en blijft de validatie aan de serverkant onveranderd. Het veld zegt dus hoe je de waarde moet lezen, niet wat er staat.',
      'De labels staan op een plek, in uitkomstKeuzes() in src/lib/outreach-status.js, zodat de twee schermen niet uit elkaar lopen.',
    ],
    files: [
      'sql/schema_outreach_campaign_doel_2026-11-05.sql',
      'src/lib/outreach-status.js', 'src/lib/outreach-status.test.js',
      'src/bd/outreach-match.js', 'src/bd/outreach-match.test.js',
      'src/bd/marketing-outreach.jsx', 'src/bd/marketing-leads.jsx',
    ],
    rollback: 'git revert naar v1.156.0. De kolom doel mag blijven staan; zonder deze code wordt hij niet gelezen.',
  },
  {
    version: '1.156.0',
    date: '2026-11-05T12:00:17Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feature',
    title: 'Outreach-tab ververst zichzelf elke minuut',
    summary:
      'De cron verstuurt elke twintig minuten, maar de tab haalde zijn gegevens alleen op bij het openen. Je zag "vandaag 0 van 30" terwijl er net drie herinneringen waren vertrokken.',
    changes: [
      'Elke minuut een stille ronde: de lijst, de tellers en de caps worden bijgewerkt zonder het laadscherm, zodat er niets knippert terwijl je leest.',
      'Niet terwijl er iets loopt. Een verzending, een scan, een herstelactie of een herinnering die wordt weggeschreven houdt het verversen tegen, want de lijst mag niet onder je handen vandaan vervangen worden.',
      'Ook niet terwijl je naar iets kijkt: een open detailpaneel, een verzendplan of een scanrapport blijft staan tot je het zelf sluit.',
      'Een verborgen tabblad haalt niets op. Bij terugkomen staat er binnen een minuut weer verse informatie.',
    ],
    files: ['src/bd/marketing-outreach.jsx'],
    rollback: 'git revert naar v1.155.0.',
  },
  {
    version: '1.155.0',
    date: '2026-11-05T11:42:21Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feature',
    title: 'LinkedIn-inboxscan draait nu elke ochtend vanzelf',
    summary:
      'Bericht 2 wordt geweigerd zolang de inboxscan ouder is dan twaalf uur, en die scan hing aan een knop. Daardoor stond de campagne elke ochtend stil tot iemand eraan dacht.',
    changes: [
      'Nieuwe cron op 06:00 UTC op werkdagen, dus 07:00 in de winter en 08:00 in de zomer. Allebei ruim voor het verzendvenster dat om 09:00 opengaat, en met de twaalfuursgrens is zo\'n scan geldig tot 19:00.',
      'De scan had nooit een ingelogde gebruiker nodig: Unipile, Claude en Supabase draaien alle drie op serversleutels. Alleen het slot op de deur stond op requireUser.',
      'De batchlogica staat nu in api/_lib/outreach-linkedin-scan-lib.js, gedeeld door de knop in de tab en de cron. De code is ongewijzigd verhuisd; alleen de drie foutmeldingen geven nu een waarde terug in plaats van een HTTP-antwoord.',
      'De cron loopt door de porties van veertig met een tijdsbudget van vier minuten. Wat blijft liggen is er de volgende ochtend nog, en de knop blijft gewoon werken.',
      'De scantijd wordt alleen bij de laatste portie vastgelegd. Een half afgemaakte ronde bestempelt de campagne dus niet als vers, en dat is de goede kant om op te falen: liever een dag niet versturen dan een herinnering naar iemand die al geantwoord heeft.',
      'Gepauzeerde campagnes en campagnes voorbij hun stopdatum worden overgeslagen: er gaat toch niets uit, en elke chat is een aanroep naar Unipile.',
      'Dit werkt alleen voor LinkedIn. De mailboxscan leest Marco\'s Outlook in de browser met zijn eigen Microsoft-token en kan pas automatisch als de app-only Graph-koppeling er is.',
    ],
    files: [
      'api/outreach-linkedin-scan-cron.js', 'api/_lib/outreach-linkedin-scan-lib.js',
      'api/_lib/outreach-linkedin-scan-lib.test.js', 'api/outreach-linkedin-scan.js',
      'vercel.json',
    ],
    rollback: 'git revert naar v1.154.0. De cron verdwijnt dan uit vercel.json bij de volgende deploy.',
  },
  {
    version: '1.154.0',
    date: '2026-11-05T11:28:39Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Elke dagregel loopt nu van middernacht tot middernacht',
    summary:
      'De dagcap telde al per kalenderdag, maar de regel die bepaalt hoeveel berichten er per bedrijf uitgaan stond nog op een rollend etmaal. Daardoor kon een bedrijf de ochtend erna nog geblokkeerd zijn.',
    changes: [
      'Bij LinkedIn geldt maximaal twee berichten per bedrijf per dag. Dat venster liep over de laatste 24 uur, dus twee berichten naar KPN om 16:41 hielden die klant de volgende ochtend tot 16:41 dicht.',
      'Nu loopt dat venster van middernacht tot middernacht, Amsterdamse tijd. Om 09:00 begint een nieuwe dag en is alles weer vrij, net als bij de dagcap.',
      'De weekregel voor e-mail, maximaal zoveel per domein per week, blijft wel rollend. Dat is geen dagregel, en een kalenderweek zou op maandagochtend alles in een keer vrijgeven.',
      'Let op: dit raakt niet de twaalfuursregel op de inboxscan. Die staat los van de caps en houdt de opvolging tegen tot er opnieuw gescand is.',
    ],
    files: ['api/_lib/outreach-runner.js'],
    rollback: 'git revert naar v1.153.3.',
  },
  {
    version: '1.153.3',
    date: '2026-11-05T10:35:42Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Keuzelijst komt-of-niet terug in de kolom Aanmelding',
    summary:
      'Die was naar de uitklapregel verhuisd om ruimte te maken voor de outreachstatus. Nu die status bij de campagnechip staat, kan de keuzelijst terug waar hij hoort.',
    changes: [
      'Lezen en wijzigen weer op dezelfde plek: dit is de kolom waar je ernaar kijkt, dus een klik extra om het te kunnen zetten is er een te veel.',
      'Het envelopje en de aantekening gewijzigd staan er weer naast.',
      'De uitklapregel toont weer alleen de activiteiten.',
    ],
    files: ['src/bd/marketing-leads.jsx'],
    rollback: 'git revert naar v1.153.2.',
  },
  {
    version: '1.153.2',
    date: '2026-11-05T10:32:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Campagne en status staan weer bij elkaar',
    summary:
      'De campagnenaam stond in de kolom Uit campagne en de status ernaast bij Aanmelding. Twee helften van hetzelfde feit, die je zelf moest koppelen.',
    changes: [
      'In de eventblokken staat de status nu in dezelfde chip als de campagne: "Amsterdam 2026 · bericht 2".',
      'Dat loste ook een gokspel op: Esther van Lunteren zit in twee campagnes en had twee namen in de ene kolom en twee statussen in de andere, zonder dat zichtbaar was welke bij welke hoorde.',
      'De kolom Aanmelding houdt alleen nog het antwoord over of iemand komt, en een afwijkende eventdatum.',
      'In de blokken zonder campagnekolom, Afspraken uit outreach en Overig, staat de status nog gewoon bij de aanmelding.',
    ],
    files: ['src/bd/marketing-leads.jsx'],
    rollback: 'git revert naar v1.153.1.',
  },
  {
    version: '1.153.1',
    date: '2026-11-05T09:55:35Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Geen "niet benaderd" meer achter elke aanmelding',
    summary:
      'Het stond op bijna elke rij, want de meeste aanmelders komen organisch binnen. Dan is het geen informatie maar ruis.',
    changes: [
      'Zit iemand in geen enkele outreachcampagne, dan blijft de cel leeg. Een lege cel zegt hetzelfde zonder de lijst vol te zetten.',
      'De statuschips blijven staan bij wie wel in een campagne zit.',
    ],
    files: ['src/bd/marketing-leads.jsx'],
    rollback: 'git revert naar v1.153.0.',
  },
  {
    version: '1.153.0',
    date: '2026-11-05T09:46:03Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Uitkomst afspraak staat nu in de lijst, en het blok telt leads',
    summary:
      'Greg Mills en Natalie Viskozki stonden op "geantwoord" terwijl er met de hand een afspraak was vastgelegd. De uitkomst wint nu van de status.',
    changes: [
      'Status zegt waar de berichtenreeks gebleven is, uitkomst zegt wat eruit gekomen is. Staat er een uitkomst, dan is dat het antwoord dat je zoekt en toont de lijst "afspraak" of "geen interesse" in plaats van "geantwoord".',
      'De keuze staat in een tooltip als met de hand vastgelegde uitkomst, zodat het verschil met een automatisch bepaalde status zichtbaar blijft.',
      'Het blok Afspraken uit outreach telt nu leads en niet aanmeldingen: daar heeft niemand zich voor iets aangemeld. Overig telt om dezelfde reden ook leads. De eventblokken blijven aanmeldingen tellen, want dezelfde persoon kan zich voor twee events aanmelden.',
    ],
    files: [
      'src/lib/outreach-status.js', 'src/lib/outreach-status.test.js',
      'src/bd/outreach-match.js', 'src/bd/outreach-match.test.js',
      'src/bd/leads-blokken.js', 'src/bd/leads-blokken.test.js',
      'src/bd/marketing-leads.jsx',
    ],
    rollback: 'git revert naar v1.152.2.',
  },
  {
    version: '1.152.2',
    date: '2026-11-05T09:43:58Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Geen "Event 17 nov" meer op elke rij',
    summary:
      'De kop van het blok zegt al om welk event het gaat, dus het label op elke rij herhaalde dat alleen maar.',
    changes: [
      'In een eventblok staat er nu niets meer in de kolom Aanmelding als de aanmelding op de datum staat waarop het event gepland staat. Dat is het normale geval en hoeft geen label.',
      'Staat een aanmelding op een ANDERE datum, bijvoorbeeld nog op 6 oktober na de verschuiving, dan verschijnt het label wel en in oranje. Juist omdat de rest niets toont valt zo\'n rij nu meteen op, waar hij eerst tussen de groene labels verdween.',
      'Buiten de eventblokken blijft het label staan. Bij Afspraken uit outreach en Overig zegt geen kop waar iemand vandaan komt.',
    ],
    files: ['src/bd/marketing-leads.jsx'],
    rollback: 'git revert naar v1.152.1.',
  },
  {
    version: '1.152.1',
    date: '2026-11-05T09:28:13Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Bevestigingen weer zichtbaar in de lijst',
    summary:
      'Met de keuzelijst verdween ook het antwoord zelf uit de kolom Aanmelding. Negen bevestigingen, een komt en drie afzeggingen waren met de hand verwerkt en stonden ineens achter een klik.',
    changes: [
      'Het vastgelegde antwoord staat weer in de kolom, als label: komt, bevestigd of kan niet, met het envelopje als de bevestigingsmail verstuurd is.',
      'Alleen de keuzelijst blijft in de uitklapregel. Lezen doe je in de lijst, wijzigen door de rij open te klikken.',
      'Wie niets heeft geantwoord krijgt geen label, zodat de kolom niet volloopt met lege waarden.',
    ],
    files: ['src/bd/marketing-leads.jsx'],
    rollback: 'git revert naar v1.152.0.',
  },
  {
    version: '1.152.0',
    date: '2026-11-05T09:27:02Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Lijsten boven de 1000 rijen werden stil afgekapt',
    summary:
      'Greg Mills en Natalie Viskozki stonden in de Leads-tab op "niet benaderd" terwijl ze in de outreach op afspraak staan. Hun rij zat voorbij de duizendste, en PostgREST kapt elk antwoord daar af zonder iets te zeggen.',
    changes: [
      'De oorzaak: PostgREST geeft nooit meer dan 1000 rijen terug (db-max-rows) en een hogere .limit() verandert daar niets aan. Je vraagt er 5000, je krijgt er 1000, en er komt geen foutmelding. De code rekent dus gewoon door met een deel van de gegevens.',
      'De Leads-tab haalde alle outreachprospects op om de campagne en status te kunnen tonen. Daarvan zag hij er 1000 van de 2754, in willekeurige volgorde. Wie buiten die duizend viel kreeg "niet benaderd".',
      'Dezelfde fout zat in de Outreach-tab: de prospectlijst van een campagne stond op .limit(2000), maar Amsterdam 2026 heeft er 1813 en daarvan werden er 813 niet geladen. De tellers boven de lijst telden die mensen dus ook niet mee.',
      'En in de opens- en kliklijst van diezelfde tab: Amsterdam 2026 heeft 2346 uitgaande berichten, waarvan er 1346 niet meetelden.',
      'Alle drie gebruiken nu fetchAllRows, de helper die met .range() doorpagineert. Die bestond al en wordt elders in de app ook gebruikt; hij had alleen nog geen tests, en die zijn er nu wel, want aan deze functie hangt of een lijst compleet is.',
      'Elke gepagineerde query sorteert nu op id als laatste sleutel. Zonder unieke sortering mag de database dezelfde rij in twee pagina\'s teruggeven of een rij overslaan.',
    ],
    files: [
      'src/bd/marketing-leads.jsx', 'src/bd/marketing-outreach.jsx',
      'src/lib/fetch-all-rows.test.js',
    ],
    rollback: 'git revert naar v1.151.2.',
  },
  {
    version: '1.151.2',
    date: '2026-11-05T09:21:39Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Add to BD is oranje',
    summary:
      'Twee knoppen die allebei als hoofdactie lazen. Add to funnel blijft blauw, Add to BD is nu oranje, zodat je ziet dat het twee verschillende bestemmingen zijn.',
    changes: [
      'Nieuwe knopstijl btn-warn in src/bd/styles.css: oranje achtergrond met witte letters. De kleur zit in de achtergrond en niet in de tekst, want oranje tekst op wit leest slecht.',
    ],
    files: ['src/bd/styles.css', 'src/bd/marketing-leads.jsx'],
    rollback: 'git revert naar v1.151.1.',
  },
  {
    version: '1.151.1',
    date: '2026-11-05T09:16:06Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Knop Promoveer heet nu Add to funnel',
    summary:
      'Promoveren zei niet waar iemand terechtkomt. De twee knoppen naast elkaar zeggen nu allebei waar je iemand aan toevoegt: Add to funnel en Add to BD.',
    changes: [
      'De knop Promoveer heet Add to funnel. Hij doet hetzelfde als altijd: een rij in de sales-funnel, en de marketing lead gaat naar converted.',
      'Het bevestigingsvenster vraagt nu "toevoegen aan de funnel?" in plaats van "promoveren naar sales lead?".',
    ],
    files: ['src/bd/marketing-leads.jsx'],
    rollback: 'git revert naar v1.151.0.',
  },
  {
    version: '1.151.0',
    date: '2026-11-05T09:15:31Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feature',
    title: 'Outreachstatus in de Leads-tab, keuzelijst naar de uitklapregel',
    summary:
      'In de kolom Aanmelding stond een keuzelijst waarmee je vastlegde of iemand komt. Daar staat nu de status uit de outreachcampagne: bericht 1, geantwoord, gebounced.',
    changes: [
      'De kolom Aanmelding toont nu per campagne de status van die persoon. Zit iemand in meerdere campagnes, dan staan ze er allemaal: in de mailcampagne al geantwoord en op LinkedIn nog klaarstaan is precies het verschil dat je wilt zien.',
      'Zit iemand in geen enkele campagne, dan staat er "niet benaderd". Dat is een antwoord, geen leegte: deze persoon kwam organisch binnen.',
      'Een status die via een naamkoppeling is gevonden krijgt een vraagteken, net als bij de kolom Uit campagne.',
      'De keuzelijst (nog niets, komt, bevestigd, kan niet) is niet weg maar verhuisd naar de uitklapregel: klik op een rij en hij staat er, met het envelopje en de aantekening gewijzigd. De mail met de knop komt slecht aan, dus met de hand vastleggen moest mogelijk blijven.',
      'De statuslabels stonden alleen in de Outreach-tab en zijn naar src/lib/outreach-status.js verhuisd, zodat een status in beide schermen hetzelfde heet.',
      'De knop "Voeg contact toe" heet nu "Add to BD".',
    ],
    files: [
      'src/lib/outreach-status.js', 'src/lib/outreach-status.test.js',
      'src/bd/marketing-leads.jsx', 'src/bd/marketing-outreach.jsx',
      'src/bd/outreach-match.js', 'src/bd/outreach-match.test.js',
    ],
    rollback: 'git revert naar v1.150.0.',
  },
  {
    version: '1.150.0',
    date: '2026-11-05T08:44:53Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feature',
    title: 'Knop "Voeg contact toe" in de Leads-tab',
    summary:
      'Promoveren maakt een sales lead, en dat is de belofte dat er een deal in zit. Niet elke aanmelding is dat. Deze knop zet iemand in de contactendatabase zonder een rij in de funnel.',
    changes: [
      'Nieuwe knop naast Promoveer en Archiveer. Hij maakt een rij in contacts met naam, e-mail, telefoon, functie, bedrijf en land, bron "Website - marketing lead" en jou als eigenaar. Er komt GEEN rij in leads.',
      'De opt-in voor marketingmail volgt consentMarketing uit het aanmeldformulier, dus wat de deelnemer zelf heeft aangevinkt. Alles wat niet duidelijk ja is, is nee.',
      'Staat het e-mailadres al in de contacten, dan wordt er geen tweede rij gemaakt maar gekoppeld aan het bestaande contact. Alleen lege velden worden aangevuld; wat er al staat blijft staan, want dat is door een mens gezet. De opt-in mag wel van uit naar aan, nooit andersom.',
      'Het bedrijf wordt alleen gekoppeld bij een exacte naam. Sage en Sage Global Services zijn verschillende klanten, en aan het verkeerde account hangen is erger dan geen account.',
      'Nieuwe kolom marketing_leads.contact_id legt vast welk contact erbij hoort. Is die gevuld, dan toont de rij "contact toegevoegd" in plaats van de knop, zodat twee keer klikken geen dubbel contact geeft.',
      'De lead blijft op active staan: toevoegen aan de contacten zegt niets over de funnel, en promoveren kan daarna nog steeds.',
    ],
    files: [
      'src/lib/contact-van-lead.js', 'src/lib/contact-van-lead.test.js',
      'src/bd/marketing-leads.jsx', 'sql/schema_marketing_leads_contact_id_2026-11-05.sql',
    ],
    rollback: 'git revert naar v1.149.1. De kolom contact_id mag blijven staan; hij is leeg zonder deze knop.',
  },
  {
    version: '1.149.1',
    date: '2026-11-05T08:19:36Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Dagcap telt nu de kalenderdag in plaats van de laatste 24 uur',
    summary:
      'Twaalf berichten gisteren om 14:12 betekende vanochtend nog "dagcap bereikt", en pas vanmiddag om 14:12 weer ruimte. De dag loopt nu van middernacht tot middernacht, Amsterdamse tijd.',
    changes: [
      'De dagcap telde over een rollend etmaal. Dat voorkwam stapelen rond middernacht, maar het las verkeerd: een nieuwe dag gaf geen nieuwe ruimte, en de teller zei ook nog eens "vandaag".',
      'De grens ligt nu op middernacht Amsterdamse tijd. Alles van voor middernacht is gisteren, dus een nieuwe dag begint met de volle dagcap.',
      'Amsterdam en niet UTC, want de server draait op UTC en in de zomer zou een nieuwe dag daar pas om 02:00 beginnen.',
      'De stapeling waar het rollende venster tegen beschermde kan sowieso niet: er gaat alleen iets uit tussen 09:00 en 17:00 op werkdagen.',
      'De cron (api/outreach-drip.js) rekende de dag apart uit en gebruikt nu dezelfde grens, anders zou de automaat anders rekenen dan de knop.',
      'De regel die bepaalt hoeveel berichten er per bedrijf uitgaan blijft wel een rollend etmaal. Dat is spreiding en geen budget: met een kalenderdag zouden er om 16:50 twee naar hetzelfde bedrijf kunnen en de volgende ochtend om 09:10 nog twee.',
      'De weekcap blijft ook rollend. Die is er voor LinkedIn, en dat platform rekent zelf per rollende week.',
      'In de tab staat nu "dagcap bereikt, morgen weer ruimte" en de dry-run zegt "Vandaag al verstuurd" in plaats van "Laatste 24 uur".',
    ],
    files: [
      'src/lib/verzenddag.js', 'src/lib/verzenddag.test.js',
      'api/_lib/outreach-runner.js', 'api/outreach-drip.js', 'src/bd/marketing-outreach.jsx',
    ],
    rollback: 'git revert naar v1.149.0.',
  },
  {
    version: '1.149.0',
    date: '2026-11-05T07:40:26Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feature',
    title: 'Leads-tab per event in blokken, met de campagne erbij',
    summary:
      'Eén tabel "Website-aanmeldingen" verborg waar iemand zich voor aanmeldde. De aanmeldingen staan nu per event in een eigen blok, met daarachter de afspraken uit outreach en een restblok.',
    changes: [
      'Blokken op volgorde: de customer session blijft bovenaan, dan een tabel per event (Amsterdam 17 nov, Zürich 1 dec), dan Afspraken uit outreach, dan Overig voor waitlist en scorecard. Overig blijft weg als het leeg is.',
      'Gegroepeerd op aanmelding en niet op persoon. Wie zich voor twee events aanmeldt staat in beide blokken, en dat is de bedoeling. Binnen één blok telt iemand maar één keer: na de datumverschuiving hebben een paar mensen zich opnieuw aangemeld, en dan wint de nieuwste. De koppen tellen daarom aanmeldingen, geen mensen.',
      'Groeperen gaat op de slug van het event en niet op de datum, want Amsterdam is al twee keer verschoven en oude aanmeldingen dragen de oude datum nog bij zich.',
      'Nieuwe kolom Uit campagne in de eventtabellen: uit welke outreachcampagne een aanmelding lijkt te komen. Meerdere campagnes geven meerdere chips, want iemand kan in de mail- en de LinkedIn-campagne zitten en één kiezen vertekent de vraag welk kanaal werkt. Een koppeling op naam krijgt een vraagteken, want die is waarschijnlijk en niet zeker.',
      'De kolom Bron heet nu Zegt via, zodat het verschil met Uit campagne leesbaar is: wat de deelnemer zelf opgaf tegenover wat wij weten.',
      'De statusknoppen staan één keer bovenaan en werken over alle blokken.',
      'De eventdatum stond als één constante in lead-bron.js en klopte alleen voor Amsterdam, waardoor Zürich nooit groen kon kleuren. Het is nu een map per event, die meteen de kopjes levert.',
      'De indeling in blokken staat als pure logica in src/bd/leads-blokken.js met eigen tests, zodat de regels niet in een renderfunctie verdwijnen.',
      'De activiteitenquery haalde op zonder sortering en nam de eerste de beste rij. Bij iemand met twee activiteiten bepaalde het toeval wat er in de kolom Bron stond. Hij sorteert nu op tijd en de nieuwste eventaanmelding wint.',
      'Bekend en niet meeveranderd: de bevestigingskeuzelijst hangt aan het e-mailadres en niet aan het event, dus wie zich voor beide events aanmeldt ziet in beide blokken dezelfde keuze. Dat was al zo, het valt alleen op nu de blokken naast elkaar staan.',
    ],
    files: [
      'src/bd/marketing-leads.jsx', 'src/bd/leads-blokken.js', 'src/bd/leads-blokken.test.js',
      'src/lib/lead-bron.js', 'src/lib/lead-bron.test.js',
      'src/bd/outreach-match.js', 'src/bd/outreach-match.test.js',
    ],
    rollback: 'git revert naar v1.148.4.',
  },
  {
    version: '1.148.4',
    date: '2026-11-03T09:30:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Sjabloon van de LinkedIn-herinnering stond nog op 6 oktober',
    summary:
      'Het event is verzet naar 17 november, maar de standaardtekst in het herinneringsvak noemde nog "the 6th". Wie hem zou gebruiken zette een verkeerde datum klaar.',
    changes: [
      'Nieuwe standaardtekst met de juiste datum, die ook zegt DAT het event verzet is. Zonder die reden leest een tweede bericht als aandringen.',
      'Een link naar de programmapagina zat er niet in en staat er nu wel in.',
      'Het tekstvak is hoger, want de tekst past niet meer op twee regels.',
      'Dit raakt alleen nieuwe klaarzetacties. De 122 contacten in de campagne hadden hun tekst al, en de knop slaat iedereen met een tekst over.',
    ],
    files: ['src/bd/marketing-outreach.jsx'],
    rollback: 'git revert naar v1.148.3.',
  },
  {
    version: '1.148.3',
    date: '2026-11-02T17:05:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Venster vroeg ja of nee maar bood OK en Annuleren',
    summary:
      'De vraag over de bevestigingsmail stond boven de knoppen OK en Annuleren, en die namen zijn niet te veranderen. Annuleren las daardoor alsof je de hele statuswijziging afbrak, terwijl alleen de mail wegvalt.',
    changes: [
      'In de tekst staat nu wat elke knop doet: OK slaat de status op en verstuurt, Annuleren slaat alleen de status op.',
      'De status wordt in beide gevallen opgeslagen. Dat was al zo, maar het venster zei het niet.',
    ],
    files: ['src/bd/marketing-leads.jsx'],
    rollback: 'git revert naar v1.148.2.',
  },
  {
    version: '1.148.2',
    date: '2026-11-02T16:40:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Keuzelijst sprong terug en verstuurde daardoor dubbele bevestigingen',
    summary:
      'Bij iemand zonder uitnodigingsrij sprong de statuskeuze terug naar nog niets terwijl de keuze wel was opgeslagen. Elke nieuwe poging sloeg opnieuw op en stuurde opnieuw een bevestigingsmail. Dennis Pekel kreeg er zo vier.',
    changes: [
      'Het endpoint geeft de bijgewerkte rij terug en de tab voegt die toe als hij hem nog niet kende. De lijst wordt bij het laden opgehaald, dus een rij die pas tijdens het klikken ontstaat zat er niet in.',
      'De view event_confirm_results gaf confirmation_sent_at niet door, dus de tab kon niet zien of de mail al weg was. Nu wel, inclusief aan wie en door wie.',
      'Is de bevestiging al verstuurd, dan zegt de vraag dat erbij met datum en tijd voordat je opnieuw verstuurt.',
    ],
    files: [
      'api/event-confirm-set.js', 'src/bd/marketing-leads.jsx',
      'sql/schema_event_confirm_results_sent_2026-11-02.sql',
    ],
    rollback: 'git revert naar v1.148.1. De view kan blijven zoals hij nu is; extra kolommen storen niet.',
  },
  {
    version: '1.148.1',
    date: '2026-11-02T16:25:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Bevestigingsmail vertrok nooit, ook niet als je ja klikte',
    summary:
      'De status ging wel naar bevestigd, de mail ging nooit weg. Twee fouten uit 1.148.0, allebei stil: er stond geen foutmelding in beeld en geen enkele regel in de logs.',
    changes: [
      'validateSet gaf een schoongemaakt object terug met alleen email en answer. Het endpoint las send_mail van dat object, dus die stond altijd op undefined en de mail dus altijd uit. send_mail hoort nu bij de validatie, waar de rest van de invoer ook wordt nagekeken.',
      'Alleen een echte true stuurt de mail. De tekst "true" of een 1 telt niet: bij iets dat echte post de deur uit doet hoort twijfel de kant van niet-versturen op te vallen.',
      'Terugzetten naar nog niets stuurt nooit een mail, ook niet als de aanroeper send_mail meestuurt.',
      'Daarvoor gaf de check constraint op answer al een 500 bij elke poging om iemand op bevestigd te zetten; die stond alleen yes en no toe en is bijgewerkt.',
    ],
    files: [
      'api/_lib/event-confirm-set-lib.js', 'api/_lib/event-confirm-set-lib.test.js',
      'api/event-confirm-set.js', 'sql/schema_event_confirmation_sent_2026-11-02.sql',
    ],
    rollback: 'git revert naar v1.148.0, maar dan werkt de bevestigingsmail weer niet.',
  },
  {
    version: '1.148.0',
    date: '2026-11-02T15:20:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feat',
    title: 'Status bevestigd, met de bevestigingsmail erachter',
    summary:
      'De statuskeuze in de Leads-tab heeft een vierde stand: bevestigd. Bij komt en bevestigd vraagt de tab of de bevestigingsmail mee moet, en die gaat dan direct weg vanaf olivier@eclectik.co met de tekst die bij het juiste event hoort.',
    changes: [
      'Vierde optie bevestigd, naast nog niets, komt en kan niet. Bij komt en bevestigd verschijnt een venster met een vraag: bevestigingsmail versturen, ja of nee. Bij kan niet en bij terugzetten naar niets niet, want een bevestiging van een stoel klopt daar nooit.',
      'Twee teksten, een voor Amsterdam op 17 november en een voor Zurich op 1 december. Welke er uitgaat volgt uit de aanmelding zelf, dus je kunt niet de verkeerde kiezen. Een onbekend event geeft een foutmelding en nooit een standaardtekst: iemand naar de verkeerde stad sturen is erger dan niets sturen.',
      'De keuzelijst staat nu bij iedereen. Hij hing aan de uitnodigingsrij en ontbrak daardoor juist bij wie zich net via de site had aangemeld, zoals Dennis Pekel, Rob Middendorp en Anna Jaike Stuifbergen-Hut. Het endpoint maakt die rij aan zodra je kiest, maar alleen als er echt een aanmelding ligt.',
      'Eerst de mail, dan de status. Andersom zou een mislukte verzending een rij achterlaten die zegt dat iemand bevestigd is terwijl hij niets kreeg.',
      'Een envelopje in de regel zodra de bevestiging echt weg is, met datum en tijd in de tooltip. Zo hoef je bij twijfel niet opnieuw te sturen.',
      'Het event komt uit de aanmelding en niet uit de uitnodigingsrij. Die van oarnolds@me.com stond op amsterdam-2026 terwijl de aanmelding zurich-2026 was, en dan zou de bevestiging iemand naar de verkeerde stad sturen.',
    ],
    files: [
      'api/_lib/event-confirmation-mails.js', 'api/_lib/event-confirmation-mails.test.js',
      'api/_lib/event-confirm-set-lib.js', 'api/event-confirm-set.js',
      'src/bd/marketing-leads.jsx',
      'sql/schema_event_confirmation_sent_2026-11-02.sql',
    ],
    rollback: 'git revert naar v1.147.0. De kolommen kunnen blijven staan; zonder de tab doen ze niets. Rijen die al op confirmed staan tonen dan weer als nog niets.',
  },
  {
    version: '1.147.0',
    date: '2026-10-30T10:30:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feat',
    title: 'Telefoonnummer bewerkbaar in de Leads-tab',
    summary:
      'De kolom Telefoon is aanklikbaar geworden. Een nummer dat je elders opzoekt kun je er nu zelf in zetten, zonder omweg via de database.',
    changes: [
      'Klik naast het nummer en er verschijnt een invoerveld. Enter of ernaast klikken bewaart, Escape annuleert. Klikken op het nummer zelf belt nog steeds, want deze lijst wordt ook vanaf een telefoon gebruikt.',
      'Het nummer gaat naar de nieuwe kolom marketing_leads.phone en niet naar de payload van de aanmelding. Die payload is het formulier zoals de deelnemer het zelf invulde, en een logregel bijwerken vervalst wat er die dag binnenkwam.',
      'Staat er niets op de lead, dan toont de cel het nummer uit de aanmelding, precies als voorheen. Er hoefde dus niets gemigreerd te worden.',
      'De invoer wordt niet opgeschoond. Een eigen poging tot normaliseren maakt van een buitenlands nummer zo iets onbelbaars.',
      'Alleen Telefoon is bewerkbaar. Naam, bedrijf en rol bewust niet: daar was geen vraag naar en elk bewerkbaar veld is een veld dat per ongeluk veranderd kan worden.',
    ],
    files: [
      'src/bd/marketing-leads.jsx',
      'sql/schema_marketing_leads_phone_2026-10-30.sql',
    ],
    rollback: 'git revert naar v1.146.0. De kolom kan blijven staan; zonder de tab doet hij niets.',
  },
  {
    version: '1.146.0',
    date: '2026-10-29T10:00:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feat',
    title: 'Handtekening van de afzender per outreachcampagne',
    summary:
      'De outreachmodule stuurde nooit een handtekening mee. Dat kan nu per campagne aan, en staat aan voor Microsoft AIBS 2026. De andere campagnes veranderen niet.',
    changes: [
      'Nieuwe kolom outreach_campaign.sender_signature, standaard uit. Een gestileerde footer onder een mail van vier zinnen verraadt dat er een campagne achter zit, dus dat blijft het uitgangspunt; wie hem wil zet hem per campagne aan.',
      'De handtekening komt onder de tekst en BOVEN de afmeldregel. outreachTextToHtml kreeg daarvoor een optie signatureHtml, want appendSignature plakt hem voor </body> en dus onder de afmeldregel.',
      'signatures.js verhuisd van api/_lib naar src/lib, zodat de voorvertoning in de tab dezelfde handtekening toont als wat er echt verstuurd wordt. Een voorvertoning die iets anders laat zien dan de ontvanger krijgt is erger dan geen voorvertoning.',
      'Let op: de eerste twaalf AIBS-mails waren al verstuurd voordat dit live stond. Die gingen zonder handtekening de deur uit; de overige tien en alle opvolgmails krijgen hem wel.',
    ],
    files: [
      'src/lib/signatures.js', 'src/lib/outreach-html.js',
      'api/_lib/outreach-runner.js', 'api/_lib/outreach-send-lib.test.js',
      'src/bd/marketing-outreach.jsx',
      'sql/schema_outreach_sender_signature_2026-10-29.sql',
      'api/marketing-send.js', 'api/resend-broadcast.js',
      'api/content-calendar-execute.js', 'api/content-test-email.js',
    ],
    rollback: 'git revert naar v1.145.1. De kolom kan blijven staan; zonder de code doet hij niets.',
  },
  {
    version: '1.145.1',
    date: '2026-10-29T08:00:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Microsoft AIBS-mails noemen de accounts waar iemand op zit',
    summary:
      'Marco en Yarmilla wilden dat elke eerste mail de klant noemt waar die persoon aan gerelateerd is, en niet alleen de regio. Vijf van de 22 mails zijn aangepast; bij de andere zeventien stond het account er al in.',
    changes: [
      'Charlotte Gomez-Gimeno, Marie-Elena Inacio en Daniel Marquiegui openen nu met hun accounts in plaats van met de regio. Bij Daniel gaan alle vier mee: Boskalis, Liberty Global, Serco en Dentsu.',
      'Sherif Hamza en Nicolette Pringle noemen Pepkor Trading en Pepkor Speciality apart, zoals ze in de bronlijst staan, in plaats van het samengevatte Pepkor.',
      'Laura D\'Ambra en Eric Inch blijven op de regio openen. Zij hangen aan MAIRE en MAIRE is gestopt als klant, dus openen met die naam zou iets beweren wat niet meer klopt. MAIRE staat bij hen in de bewijsregel, in verleden tijd.',
      'De campagne staat nog op draft en alle 22 rijen zijn queued, dus er is geen mail met de oude tekst de deur uit.',
    ],
    files: [
      'docs/microsoft-aibs-mails.md',
      'sql/data_microsoft_aibs_mail1_accounts_2026-10-29.sql',
      'sql/data_microsoft_aibs_campagne_2026-10-28.sql',
    ],
    rollback: 'De oude teksten staan in _dq_backup_outreach_contact_20261029.',
  },
  {
    version: '1.145.0',
    date: '2026-10-28T21:50:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feat',
    title: 'Uitkomst per outreachcontact, en een afspraak landt in Leads',
    summary:
      'Nieuwe kolom Uitkomst in het outreachoverzicht met een keuzelijst: afspraak of geen interesse. Bij een afspraak verschijnt de persoon ook in de tab Leads, zodat wat de campagne oplevert zichtbaar wordt op de plek waar leads al staan.',
    changes: [
      'Keuzelijst per regel met drie standen: leeg, Afspraak, Geen interesse. De klik erop opent niet de mailkaart.',
      'Allebei de keuzes stoppen de reeks: status op done en geen volgende actie. De opvolgmail is voor stilte, en die is er na een antwoord niet meer.',
      'Bij Afspraak wordt een lead aangemaakt of bijgewerkt in Marketing > Leads, met naam, bedrijf en functie uit de outreachrij. De kolom Bron leest dan "Outreach: <campagnenaam>".',
      'Het gaat via /api/outreach-outcome en niet rechtstreeks vanuit de tab, want er worden drie tabellen geraakt en de Supabase-client kent geen transacties. Eerst de lead, dan de uitkomst: andersom zou een contact op afspraak kunnen staan zonder dat er iemand in Leads verschijnt.',
      'Geen toestemming voor marketingmail. Een afspraak is geen opt-in, en die twee door elkaar halen zet iemand in een nieuwsbrief waar hij nooit om vroeg.',
      'De keuze is terug te draaien. De reeks blijft dan gestopt en de lead blijft staan: hervatten is een aparte knop en een lead die stilletjes verdwijnt is erger dan een lead die niets wordt.',
    ],
    files: [
      'api/outreach-outcome.js', 'api/_lib/outreach-outcome-lib.js',
      'api/_lib/outreach-outcome-lib.test.js', 'src/bd/marketing-outreach.jsx',
      'src/lib/lead-bron.js', 'sql/schema_outreach_outcome_2026-10-28.sql',
    ],
    rollback: 'git revert naar v1.144.1. De kolommen kunnen blijven staan; zonder de tab doen ze niets.',
  },
  {
    version: '1.144.1',
    date: '2026-10-28T21:40:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Voorvertoning toonde een afmeldregel die niet meegaat',
    summary:
      'De afmeldregel staat sinds 1.144.0 per campagne uit, maar de voorvertoning in de contactkaart plakte hem er nog altijd onder. Die liet dus iets anders zien dan wat de ontvanger krijgt.',
    changes: [
      'De voorvertoning volgt nu dezelfde twee voorwaarden als het versturen: geen afmeldregel bij een directbericht, en geen bij een campagne met opt_out_footer uit.',
      'Bij de Microsoft AIBS-campagne verdwijnt de regel daarmee uit beeld. Bij Amsterdam en Glint blijft hij staan, want daar gaat hij ook echt mee.',
    ],
    files: ['src/bd/marketing-outreach.jsx'],
    rollback: 'git revert naar v1.144.0.',
  },
  {
    version: '1.144.0',
    date: '2026-10-28T21:20:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feat',
    title: 'Afmeldregel kan per campagne uit, en de Microsoft-campagne staat klaar',
    summary:
      'Een persoonlijke mail aan een handvol mensen hoort er niet uit te zien als een mailing. De zichtbare afmeldregel is daarom per campagne uit te zetten, en de campagne voor de 22 AIBS-specialisten bij Microsoft staat als concept klaar.',
    changes: [
      'Nieuwe kolom outreach_campaign.opt_out_footer, standaard aan. Staat hij uit, dan gaat de mail zonder de regel "If you\'d rather not hear more about this" de deur uit.',
      'De List-Unsubscribe-kop blijft altijd staan. Die ziet de lezer niet maar zijn mailclient wel, dus afmelden kan nog steeds en de bezorging lijdt er niet onder.',
      'Campagne Microsoft AIBS 2026: 22 rijen, elk met een eigen onderwerp en eigen tekst, afzender Marco. Dagcap 12, dus verdeeld over twee dagen.',
      'max_per_company_per_week op 0, want alle 22 delen het domein microsoft.com en de standaard van 2 per week zou er twee per week sturen.',
      'Status draft en auto_send uit: de cron slaat de campagne over tot hij met de hand op actief wordt gezet.',
    ],
    files: [
      'api/_lib/outreach-runner.js',
      'sql/data_microsoft_aibs_campagne_2026-10-28.sql',
    ],
    rollback: 'git revert naar v1.143.1. De kolom kan blijven staan; standaard aan is het oude gedrag.',
  },
  {
    version: '1.143.1',
    date: '2026-10-27T10:00:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feat',
    title: 'Telefoonnummer in de lijst met inschrijvers',
    summary:
      'Het nummer stond wel in de aanmelding maar nergens in beeld. Nu staat het tussen Rol en Bron, als belkoppeling, want deze lijst wordt ook vanaf een telefoon gebruikt.',
    changes: [
      'Nieuwe kolom Telefoon. Tien van de veertien aanmeldingen hebben er een.',
      'Het nummer wordt getoond zoals de deelnemer het invulde. De notaties lopen uiteen van +31611447609 tot 0651502701 tot +905522477488, en zelf opschonen zou van een buitenlands nummer iets onbelbaars kunnen maken.',
      'De belkoppeling houdt alleen cijfers en de plus over. Zonder cijfers komt er geen link, want een lege tel-link opent de belapp met niets erin.',
    ],
    files: ['src/lib/lead-bron.js', 'src/lib/lead-bron.test.js', 'src/bd/marketing-leads.jsx'],
    rollback: 'git revert naar v1.143.0.',
  },
  {
    version: '1.143.0',
    date: '2026-10-26T12:00:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feat',
    title: 'Het antwoord voor het event is nu per persoon te kiezen',
    summary:
      'De mail met de bevestigingsknop komt slecht aan, dus mensen mailen rechtstreeks terug. Dat moest met de hand vastgelegd kunnen worden in plaats van per verzoek in de database.',
    changes: [
      'In de kolom Aanmelding staat per deelnemer een keuzelijst: nog niets, komt, kan niet.',
      'Opslaan gaat via het nieuwe endpoint /api/event-confirm-set, achter een ingelogde gebruiker. De tabel staat op RLS zonder policies omdat hij per deelnemer een token draagt, dus de frontend kan er niet rechtstreeks in schrijven.',
      'De keuzelijst springt pas om als het opslaan bevestigd is, en een mislukking staat in beeld. Optimistisch tonen zou laten zien dat iemand komt terwijl dat nergens vastligt.',
      'Twee kolommen erbij: answer_source en answer_by. Zonder die eerste beweert de tabel dat iemand zelf op de knop heeft gedrukt terwijl hij een mail stuurde. De twee bestaande antwoorden zijn met terugwerkende kracht goed gezet.',
      'Terugzetten naar nog niets telt niet mee als antwoord; dat is een correctie van ons en geen uitspraak van de deelnemer.',
    ],
    files: [
      'api/event-confirm-set.js', 'api/_lib/event-confirm-set-lib.js',
      'api/_lib/event-confirm-set-lib.test.js', 'src/bd/marketing-leads.jsx',
      'sql/schema_event_confirm_answer_source_2026-10-26.sql',
    ],
    rollback: 'git revert naar v1.142.2. De twee kolommen mogen blijven staan.',
  },
  {
    version: '1.142.2',
    date: '2026-10-06T13:00:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Verzenden brak stil af op een telefoon',
    summary:
      'Bevat de mail een persoonlijke link, dan vraagt de composer eerst om bevestiging als niet iedereen er een heeft. Dat is een tweede dialoog kort na de eerste, en Safari op een telefoon onderdrukt die. De code las dat als geweigerd en stopte zonder een woord: de knop deed niets en er stond nergens waarom.',
    changes: [
      'Afbreken zegt nu wat er gebeurd is, en hoeveel ontvangers geen link hebben.',
      'Bij een eventmail stond er ten onrechte bij dat adressen onbruikbaar waren. De reden is dat ze niet in de inschrijvingen staan, en dat stond er al.',
    ],
    files: ['src/bd/marketing-composer.jsx'],
    rollback: 'git revert naar v1.142.1. Dan breekt het verzenden weer stil af.',
  },
  {
    version: '1.142.1',
    date: '2026-10-06T12:00:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Contacten was onbruikbaar op een telefoon',
    summary:
      'De filterbalk is een kolom van vaste 520 pixels die nooit krimpt, met de contactenlijst ernaast. Op een telefoon is die balk alleen al breder dan het scherm: de pagina schuift naar rechts en komt niet meer terug, want de balk is sticky en houdt de scroll vast. Gemeld vanuit Kenia, waar de telefoon de enige weg naar de CRM was.',
    changes: [
      'Onder 900 pixels staan de filterbalk en de lijst onder elkaar in plaats van naast elkaar, en de balk is daar niet meer sticky.',
      'De twee filterkolommen stapelen op diezelfde breedte.',
      'De lijst mag zelf horizontaal schuiven maar sleept de pagina niet meer mee.',
      'In css en niet in de inline stijlen: een mediaquery kan niet inline, en een resize-listener in React zou hetzelfde doen met meer bewegende delen.',
    ],
    files: ['src/bd/styles.css', 'src/bd/marketing-contacts.jsx'],
    rollback: 'git revert naar v1.142.0. Dan is de tab op een telefoon weer onbruikbaar.',
  },
  {
    version: '1.142.0',
    date: '2026-10-06T10:00:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feat',
    title: 'Contacten: filter op het antwoord voor het event',
    summary:
      'Wie nog geen antwoord heeft gegeven op de bevestigingsmail was alleen te vinden via een tag die ik met de hand bijwerkte, en die veroudert zodra iemand antwoordt. Nu staat het als filter in de tab, live uit de database.',
    changes: [
      'Nieuw filter Event 17 nov met Komt, Kan niet en Nog niets, naast de bestaande statusfilters.',
      'Nog niets betekent uitgenodigd en nog geen antwoord. Wie nooit een uitnodiging kreeg valt bij elke keuze af, anders zou een herinnering naar duizend mensen gaan die nergens van weten.',
      'Gebouwd zodat de herinnering verstuurd kan worden door iemand die op dat moment alleen een telefoon heeft en niet eerst een lijst kan laten bijwerken.',
    ],
    files: ['src/bd/marketing-contacts.jsx'],
    rollback: 'git revert naar v1.141.1. Dan is de tag Event 17 nov herinnering weer de enige weg.',
  },
  {
    version: '1.141.1',
    date: '2026-10-05T17:30:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Eventbevestigingen in de bestaande lijst, geen tweede lijst',
    summary:
      'Het losse blok van 1.141.0 is er weer uit. Een inschrijving en een bevestiging zijn dezelfde persoon op twee momenten, en dan horen ze op een regel en niet in twee tabellen boven elkaar.',
    changes: [
      'De kolom Aanmelding toont nu 17 november. De twaalf inschrijvingen die nog op 12 november stonden zijn bijgewerkt; de datum waarop iemand zich werkelijk inschreef blijft bewaard in originalEventDate.',
      'Staat een inschrijving op de huidige eventdatum, dan is het label groen. Wie nog op een oude datum staat valt daarmee meteen op.',
      'Wie geantwoord heeft krijgt er komt of kan niet achter, met de aantekening gewijzigd als het antwoord later is omgezet.',
      'De eventdatum staat nu als EVENT_DATUM op een plek in lead-bron.js. Hij is al twee keer verschoven, dus die ene regel scheelt de volgende keer zoekwerk.',
    ],
    files: ['src/bd/marketing-leads.jsx', 'src/lib/lead-bron.js'],
    rollback: 'git revert naar v1.141.0 brengt het losse blok terug. De datums in de database staan los daarvan, back-up in _dq_backup_marketing_lead_activity_20261005.',
  },
  {
    version: '1.141.0',
    date: '2026-10-05T17:00:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feat',
    title: 'Leads: zie wie zijn deelname aan het event bevestigd heeft',
    summary:
      'De bevestigingsmail was verstuurd en de antwoorden kwamen binnen, maar ze waren alleen in de database te zien. Nu staan ze bovenaan de tab Leads, want dit is op dit moment de vraag waar het om draait: wie komt er.',
    changes: [
      'Nieuw blok Event Amsterdam met de telling komt, kan niet, nog geen antwoord, en een regel per genodigde.',
      'Wie zich bedacht heeft krijgt het label gewijzigd. Het laatste antwoord telt, maar dat iemand geschoven is wil je zien.',
      'Gelezen uit de view event_confirm_results en niet uit de tabel eronder: die draagt het token, en wie een token heeft kan namens die persoon antwoorden.',
    ],
    files: ['src/bd/marketing-leads.jsx'],
    rollback: 'git revert naar v1.140.0. De antwoorden blijven dan gewoon binnenkomen, je ziet ze alleen niet.',
  },
  {
    version: '1.140.0',
    date: '2026-10-05T15:00:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feat',
    title: 'Composer kan de bevestigingslink van het event meesturen',
    summary:
      'De inschrijvers moeten vanuit de BD-app gemaild kunnen worden met een eigen link naar de bevestigingspagina. De composer kende al {{token}} voor de user session, maar die leest uit een andere tabel. Er is nu een tweede plaatshouder.',
    changes: [
      'Nieuwe variabele {{event_token}} naast {{token}}. De naam in de tekst bepaalt uit welke tabel het token komt, dus er valt niets verkeerd in te stellen.',
      'Allebei in een mail wordt geweigerd: de preview kan er maar een tonen en het is vrijwel zeker een vergissing.',
      'De eventmodus maakt nooit een rij aan. Een bevestigingslink hoort alleen te bestaan voor wie zich echt heeft ingeschreven; wie geen inschrijving heeft wordt overgeslagen met melding.',
      'Twee inschrijvers die nog geen contact waren, Armand Rouw en Ceren Gulbudak, zijn aangemaakt en getagd, zodat de elf in een selectie passen.',
    ],
    files: [
      'src/lib/template-vars.js', 'src/lib/template-vars.test.js',
      'src/bd/marketing-composer.jsx', 'api/session-invite-ensure.js',
    ],
    rollback: 'git revert naar v1.139.0. {{token}} blijft dan werken zoals altijd.',
  },
  {
    version: '1.139.0',
    date: '2026-10-05T14:00:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feat',
    title: 'Bevestigingspagina voor het verzette event',
    summary:
      'Wie zich inschreef toen het event nog op 6 oktober stond, krijgt een mail met een persoonlijke link en laat met een klik weten of de nieuwe datum schikt. De website heeft die pagina al; dit is de kant van de CRM.',
    changes: [
      'Nieuw endpoint /api/event-confirm met de acties lookup en answer, achter hetzelfde gedeelde geheim als de andere webhooks.',
      'Nieuwe tabel event_confirm_invites met een token per inschrijving, plus de view event_confirm_results die de uitkomsten toont zonder dat token.',
      'Dertien tokens aangemaakt voor de bestaande inschrijvingen voor amsterdam-2026.',
      'De link sluit na afloop van het event, 17 november 2026 16:30 CET, te verzetten met EVENT_CONFIRM_DEADLINE. Er was geen deadline afgesproken; na het event is het moment waarop een antwoord niets meer betekent.',
      'Een tweede antwoord overschrijft het eerste, want iemand mag zich bedenken. answer_count laat zien dat er geschoven is.',
      'lookup schrijft niets. Linkscanners openen elke URL in een mail, dus het vastleggen zit achter een echte klik.',
    ],
    files: [
      'api/event-confirm.js', 'api/_lib/event-confirm-lib.js',
      'api/_lib/event-confirm-lib.test.js', 'sql/schema_event_confirm_2026-10-05.sql',
    ],
    rollback: 'git revert naar v1.138.0. De tabel mag blijven staan; de rollback-SQL staat onderaan het migratiebestand.',
  },
  {
    version: '1.138.0',
    date: '2026-10-05T12:00:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feat',
    title: 'Interne aanmelding voor de user session',
    summary:
      'De website heeft een pagina /s/intern gekregen waar een collega van CS of PS iemand aanmeldt die in een gesprek heeft gezegd mee te willen doen. Die aanmelding komt in dezelfde tabel als de aanmeldingen via de uitnodigingsmail, anders klopt de telling per datum niet. Dit is de enige route die een rij mag aanmaken; de publieke route doet dat nog steeds nooit.',
    changes: [
      'Nieuwe actie register op /api/session-invite, achter hetzelfde gedeelde geheim. Antwoordt ok, of needs_confirm met wat er nu staat.',
      'Twee kolommen erbij: source (email_link of internal, met een check) en registered_by. De spec vroeg ook om email, maar die stond er al met een unieke index, dus geen backfill nodig.',
      'De deadline geldt niet voor een interne aanmelding. Die bestaat om een klant te beletten vlak voor de sessie nog te antwoorden; een collega die daarna iemand aanmeldt heeft die persoon net gesproken.',
      'Herhaald posten is idempotent. Om bevestiging wordt alleen gevraagd als er een antwoord van de klant zelf ligt, dus een tweede klik op Register vindt zijn eigen invoer en schrijft door.',
      'confirm en submit leggen vast dat de klant zelf antwoordde. Een klik doet dat bewust niet: dat is juist de actie die linkscanners uitvoeren.',
      'De tab toont per deelnemer of hij zich zelf aanmeldde of via welke collega.',
    ],
    files: [
      'api/session-invite.js', 'api/_lib/session-invite-lib.js',
      'api/_lib/session-invite-lib.test.js', 'src/bd/marketing-leads.jsx',
      'sql/schema_user_session_intern_2026-10-05.sql',
    ],
    rollback: 'git revert naar v1.137.1. De twee kolommen mogen blijven staan; de rollback-SQL staat onderaan het migratiebestand.',
  },
  {
    version: '1.137.1',
    date: '2026-09-29T13:40:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Bron is wat de deelnemer opgeeft, niet wie de uitnodiging stuurde',
    summary:
      'In 1.137.0 heette dit veld in de code de uitnodiger, alsof het registreert wie de mail verstuurd heeft. Het is het omgekeerde: de deelnemer geeft in het formulier zelf aan via wie hij bij ons terecht is gekomen. Iemand kan via Zoom binnenkomen op een mail die van ons kwam. De kolom toonde het goede, de naam eromheen zou de volgende lezer op het verkeerde been zetten.',
    changes: [
      'De functie heet nu gekomenVia in plaats van uitnodiger, met een toelichting waarom de payloadnaam invitedBy misleidend is.',
      'Comments en changelogtekst van 1.137.0 rechtgezet. Aan wat er in beeld staat verandert niets.',
    ],
    files: ['src/lib/lead-bron.js', 'src/lib/lead-bron.test.js', 'src/bd/marketing-leads.jsx'],
    rollback: 'Alleen naamgeving en tekst; git revert naar v1.137.0 verandert niets aan het scherm.',
  },
  {
    version: '1.137.0',
    date: '2026-09-29T13:40:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feat',
    title: 'Leads: sector vervangen door de bron die de deelnemer opgeeft',
    summary:
      'De kolom Sector stond er wel maar was bij de eventaanmeldingen niet gevuld, dus die toonde alleen streepjes. Via wie iemand binnenkwam staat wel in elke aanmelding en is bij het nakijken de vraag die ertoe doet.',
    changes: [
      'Sector is nu Bron: Eclectik, Zoom/Workvivo of Other, zoals de deelnemer het zelf invult.',
      'De bestaande kolom Bron heet nu Aanmelding, want die toont iets anders (Event 12 nov). Twee kolommen met dezelfde kop leest niet.',
      'Sector blijft wel in de notitie staan bij het promoveren naar een sales lead; daar is het nog steeds context.',
    ],
    files: ['src/lib/lead-bron.js', 'src/lib/lead-bron.test.js', 'src/bd/marketing-leads.jsx'],
    rollback: 'git revert naar v1.136.1.',
  },
  {
    version: '1.136.1',
    date: '2026-09-29T09:25:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Alles wat nog 6 oktober zei staat nu op 12 november',
    summary:
      'Na het verschuiven van het event noemden de outreach-teksten, de harde stopdatums en de documentatie nog de oude datum. De stopdatums waren het risico: die stonden vlak voor 6 oktober en zouden een hervatte campagne meteen weer blokkeren.',
    changes: [
      'Berichtteksten: 832 eerste en 903 tweede berichten die nog open staan noemen nu 12 november.',
      'Wie het bericht al gekregen heeft houdt de tekst die hij werkelijk gelezen heeft: 873 eerste en 470 tweede berichten blijven op 6 oktober staan. De scheidslijn is of er een verstuurd bericht bestaat, niet de status, want dat is het feit en status is de afgeleide.',
      'Harde stopdatums 37 dagen opgeschoven, net zoveel als het event: Amsterdam 2026 naar 8 november, de LinkedIn-campagne en Glint Prioriteit A naar 11 november. De afstand tot de eventdatum blijft daarmee gelijk.',
      'De handover, CLAUDE.md, het importscript en een verouderd comment noemen nu de nieuwe datum.',
    ],
    files: ['CLAUDE.md', 'docs/outreach-handover.md', 'scripts/import-linkedin-outreach.py', 'src/bd/marketing-leads.jsx'],
    rollback: 'git revert naar v1.136.0 voor de tekst. De data staat in _dq_backup_outreach_contact_20260929 en _dq_backup_outreach_campaign_20260929.',
  },
  {
    version: '1.136.0',
    date: '2026-09-29T09:15:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feat',
    title: 'Het event is verschoven naar 12 november',
    summary:
      'De kolom Bron in de tab Leads zei altijd "Event 6 okt", want dat stond als vaste tekst in de code. Nu het event verschuift klopt dat voor geen enkele aanmelding meer, en bij de volgende verschuiving zou het weer misgaan. De datum staat gewoon in de aanmelding zelf, dus die draagt het label voortaan.',
    changes: [
      'Het bronlabel komt uit de payload van de aanmelding (src/lib/lead-bron.js, met tests). Verschuift het event nog eens, dan volgt de tab vanzelf.',
      'De tien bestaande aanmeldingen staan nu op 12 november. De oorspronkelijke datum is bewaard als originalEventDate, dus er gaat niets verloren.',
      'De tag heet nu "Event 12 nov aangemeld" in plaats van "Event 6 okt aangemeld".',
      'Esther van Lunteren heeft zich opnieuw aangemeld met een ander adres. De oude aanmelding, lead en contact zijn verwijderd; het nieuwe adres staat in de contacten met de tag erbij.',
    ],
    files: ['src/lib/lead-bron.js', 'src/lib/lead-bron.test.js', 'src/bd/marketing-leads.jsx'],
    rollback: 'git revert naar v1.135.2 voor de code. De data staat in _dq_backup_*_20260929.',
  },
  {
    version: '1.135.2',
    date: '2026-09-28T12:20:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feat',
    title: 'De kolom Herinnering zegt nu verstuurd in plaats van klaargezet',
    summary:
      'De tekst blijft na verzending staan, dus de cel bleef klaargezet zeggen. Dat leest als iets dat nog moet gebeuren, terwijl het bericht al bij de ander in beeld staat. Na de eerste achttien herinneringen was dat op één scherm niet meer uit elkaar te houden.',
    changes: [
      'Is bericht 2 verstuurd, dan staat er verstuurd in grijs in plaats van klaargezet in het blauw. Grijs en niet groen, want groen is al de kleur van "kan": de stand waar je juist iets mee moet.',
      'Die cel is niet meer aanklikbaar. Uitzetten zou de tekst wissen terwijl het bericht al weg is.',
      'Het regeltje boven de tabel telt klaargezet en verstuurd apart.',
    ],
    files: ['src/bd/marketing-outreach.jsx'],
    rollback: 'git revert naar v1.135.1. Dan zegt een verstuurde herinnering weer klaargezet.',
  },
  {
    version: '1.135.1',
    date: '2026-09-28T12:05:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'De knop telde ook herinneringen die al verstuurd waren',
    summary:
      'Na het versturen blijft de klaargezette tekst gewoon staan; alleen de status verschuift naar msg2_sent. De teller keek alleen naar die tekst en bleef daarom 18 zeggen terwijl er nog 8 konden. Dat leest als een verzending die de helft laat liggen, terwijl de selectie het altijd goed had.',
    changes: [
      'De knop telt nu alleen contacten die nog op msg1_sent staan, dus wat er werkelijk nog uit kan.',
      'Het filter "klaargezet" blijft alles tonen, ook het al verstuurde: daar wil je juist terug kunnen kijken.',
    ],
    files: ['src/bd/marketing-outreach.jsx'],
    rollback: 'git revert naar v1.135.0. Dan telt de knop weer te hoog.',
  },
  {
    version: '1.135.0',
    date: '2026-09-28T11:55:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feat',
    title: 'Advertenties: een upload ruimt nu dagen op die LinkedIn niet meer meldt',
    summary:
      'Opslaan ging met een upsert, en die overschrijft wel maar verwijdert nooit. Zolang LinkedIn een gecorrigeerde dag op nul zet gaat dat goed. Laat LinkedIn de regel helemaal weg, dan bleef het oude en hogere getal staan en telde het mee in het totaal. Niets geks te zien, alleen te veel. Aanleiding: op 23 september bracht LinkedIn een dag terug van 1162 vertoningen en 8 kliks naar 7 en 0. Dat ging goed omdat de regel bleef bestaan.',
    changes: [
      'Een export geldt nu als het volledige antwoord voor zijn eigen rapportperiode en zijn eigen campagnes. Dagen binnen die periode die niet in het bestand staan worden verwijderd.',
      'Het opruimen gebeurt per bestand, niet over de hele sleep heen. Anders zou een export van campagne A over dertig dagen de week van campagne B wissen.',
      'Een leeg rapport wist niets: zonder campagnes in het bestand is er geen uitspraak gedaan.',
      'Het voorbeeldscherm zegt vooraf hoeveel regels er verdwijnen, dus je ziet het voor je op Opslaan drukt.',
      'Opruimen gebeurt pas nadat de nieuwe cijfers binnen zijn; een mislukte upsert laat geen gat achter.',
    ],
    files: [
      'src/lib/linkedin-ads-cleanup.js', 'src/lib/linkedin-ads-cleanup.test.js',
      'src/bd/marketing-ads.jsx',
    ],
    rollback: 'git revert naar v1.134.4. Dan blijven verdwenen dagregels weer staan.',
  },
  {
    version: '1.134.4',
    date: '2026-09-28T11:35:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Een verstuurde LinkedIn-herinnering sloot de reeks niet af',
    summary:
      'In statusAfterSend stond de kanaalcheck voor de stapcheck, nog uit de tijd dat LinkedIn maar een bericht kende. Daardoor bleef een contact na bericht 2 op msg1_sent staan, en dat is precies de status die stap 2 selecteert. Bij een volgende ronde stond dezelfde persoon weer klaar voor het bericht dat hij net had gekregen. Gevonden bij de eerste echte verzending, voordat er iets dubbel de deur uit ging.',
    changes: [
      'De LinkedIn-uitzondering geldt nu alleen voor bericht 1. Bericht 2 zet de status op msg2_sent, op LinkedIn net zo goed als bij e-mail.',
      'Test toegevoegd die stap 2 op het LinkedIn-kanaal afdekt. Die was er alleen voor stap 1, daar kon dit in wegglippen.',
      'De contacten die de herinnering al gekregen hadden zijn met de hand op msg2_sent gezet, met een back-uptabel vooraf.',
    ],
    files: ['api/_lib/outreach-send-lib.js', 'api/_lib/outreach-send-lib.test.js'],
    rollback: 'git revert naar v1.134.3. Dan kan dezelfde herinnering opnieuw verstuurd worden.',
  },
  {
    version: '1.134.3',
    date: '2026-09-28T10:20:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Het herinneringsplan las alsof het naar alle contacten keek',
    summary:
      'De selector loopt altijd de hele campagne af en telt per reden hoeveel contacten afvallen. Bij een herinneringsplan valt iedereen zonder bericht 2 af op "andere stap", en die telling van ruim honderd stond gewoon in beeld. Dat leest als: hij pakt alle records, terwijl er juist correct gefilterd werd.',
    changes: [
      '"andere stap" staat niet meer in de regel Overgeslagen. Het is geen blokkade maar het filter zelf.',
      'Gaat er niets uit, dan staat er nu "Er gaat nu niets uit. Geblokkeerd door: ..." in plaats van een kale opsomming. De regel telt contacten per reden, niet losse records.',
    ],
    files: ['src/bd/marketing-outreach.jsx'],
    rollback: 'git revert naar v1.134.2. Dan komt de ruis in het planblok terug.',
  },
  {
    version: '1.134.2',
    date: '2026-09-28T09:00:28Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Patstelling: zonder nieuwe antwoorden kon de scan niet vastgelegd worden',
    summary:
      'De reparatie van 1.134.1 legde de scantijd alleen vast bij een echte run, en die knop verscheen alleen als de droge run nieuwe antwoorden vond. Zijn alle antwoorden al verwerkt, dan komen ze terug als "al bekend" en niet als "antwoord". Dus geen knop, dus geen scantijd, dus bericht 2 bleef geblokkeerd. Een kringetje waar je niet uitkwam.',
    changes: [
      'Een afgeronde droge run is nu genoeg om te mogen verwerken; er hoeven geen nieuwe antwoorden te zijn. Een echte run zonder iets te verwerken is ongevaarlijk en noteert alleen dat er gekeken is.',
      'De knop heet dan Scan vastleggen in plaats van Verwerk deze antwoorden, en de bevestiging zegt wat er gebeurt en waarom het nodig is.',
      'Bij gevonden antwoorden staat het aantal nu in de knop.',
      'Dit was de derde schakel in dezelfde keten: de scan die zich niet noteerde, de tab die de reden niet toonde, en nu de knop die niet verscheen. Elk onderdeel klopte op zichzelf.',
    ],
    files: ['src/bd/marketing-outreach.jsx'],
    rollback: 'git revert naar v1.134.1. Dan keert de patstelling terug zodra alle antwoorden verwerkt zijn.',
    gitTag: 'v1.134.2',
  },
  {
    version: '1.134.1',
    date: '2026-09-28T08:56:06Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Herinneringen gingen niet uit: de LinkedIn-scan liet geen spoor na',
    summary:
      'Achttien klaargezette herinneringen vielen stuk voor stuk af op "inboxscan verouderd". Bericht 2 wordt geweigerd zolang de inboxscan ouder is dan twaalf uur, en een ontbrekende scantijd telt daarbij als oneindig oud. De LinkedIn-scan schreef die tijd nergens weg, dus stond er voor die campagne geen enkele rij in outreach_sync_state.',
    changes: [
      'De LinkedIn-scan legt de scantijd nu vast, met dezelfde sleutel die de verzendkant leest.',
      'Alleen bij de laatste portie van een echte run. Anders zou een scan van veertig contacten de hele campagne als vers bestempelen, en een droge run heeft niets gecontroleerd wat blijft staan.',
      'De scan werkte en het versturen werkte; ze wisten alleen niets van elkaar. Dezelfde soort fout als de hold-bug en de ontbrekende supabase-import: twee helften die elk kloppen en elkaar niet raken.',
      'De tab toonde na een echte verzending alleen "0 verstuurd" zonder reden, terwijl het antwoord gewoon in de response stond. Het endpoint geeft het plan altijd terug; de tab gebruikte het alleen na een droge run. Nu wordt het altijd getoond, inclusief de regel Overgeslagen met de reden per contact.',
    ],
    files: ['api/outreach-linkedin-scan.js', 'src/bd/marketing-outreach.jsx'],
    rollback: 'git revert naar v1.134.0. Dan gaan er weer geen herinneringen uit.',
    gitTag: 'v1.134.1',
  },
  {
    version: '1.134.0',
    date: '2026-09-28T08:04:34Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Antwoorden binnen drie minuten tellen niet meer mee',
    summary:
      'De bevestigingsstap bleek geen bescherming tegen scanners. Defender Safe Links en Barracuda ATP openen een pagina in een echte browser met JavaScript, en doorlopen die stap dus gewoon. Bij de eerste echte verzending kwamen elf van de dertien antwoorden binnen 47 tot 105 seconden na verzenden, met afwisselend ja en nee, en geen van hen vulde een datum of opmerking in.',
    changes: [
      'Nieuwe regel isRuis met tests: een bevestiging binnen drie minuten na het aanmaken van de uitnodiging telt niet mee. De grens ligt in het gat dat de data laat zien: elf antwoorden onder de 105 seconden, daarna niets tot 316 seconden, waar de eerste echte reactie zat die ook een datum koos.',
      'Het endpoint markeert zo een bevestiging voortaan zelf, met bot_suspected. Bewust markeren en niet weigeren: wie weigert, laat een snelle echte lezer de bedankpagina zien terwijl er niets wordt vastgelegd, en die antwoordt daarna nooit meer.',
      'De elf bestaande antwoorden zijn met terugwerkende kracht gemarkeerd. Er blijven twee echte ja-zeggers over: Randi van Falck op ruim vijf minuten, die als enige ook data koos, en Mareike van Douglas op acht en een halve minuut.',
      'Het Customer session-blok laat gemarkeerde antwoorden weg en meldt in de kop hoeveel er als ruis zijn weggelaten, zodat het verschil zichtbaar blijft.',
      'Eerder stond in de changelog dat vier mensen op de landingspagina iets anders kozen dan de knop waarop ze klikten. Dat was een verkeerde uitleg van dezelfde data: het was een scanner die beide links opent, niet iemand die zich bedacht.',
    ],
    files: ['api/_lib/session-invite-lib.js', 'api/_lib/session-invite-lib.test.js', 'api/session-invite.js', 'src/bd/marketing-leads.jsx'],
    rollback: 'git revert naar v1.133.1. De markering op de elf bestaande rijen blijft dan staan; die is te vinden via _dq_backup_session_ruis_20260928.',
    gitTag: 'v1.134.0',
  },
  {
    version: '1.133.1',
    date: '2026-09-28T07:53:58Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Alleen de ja-zeggers in het Customer session-blok',
    summary:
      'Na de eerste echte verzending stonden er 87 rijen in het blok, want iedereen die een uitnodiging kreeg krijgt een rij. Daarvan hadden er 74 nog niets gedaan en 5 nee gezegd. Het blok toont nu alleen wie ja zegt; dat zijn er 8.',
    changes: [
      'De aantallen blijven in de kop staan (8 ja, 5 nee, 74 nog geen antwoord, van 87 uitgenodigd). Een lijst van acht zonder noemer zegt niets over hoe de uitvraag loopt.',
      'De kolom Antwoord is weg, want daar stond per definitie Ja in.',
      'Wie op Ja klikte maar niet bevestigde krijgt een eigen teller in de kop, en alleen als het voorkomt. Zo iemand valt anders stilzwijgend onder "nog geen antwoord" terwijl het een warm signaal kan zijn. Bewust niet bij de ja-zeggers: het kan ook een scanner zijn.',
      'Uit de eerste verzending bleek iets dat het bevestigingsmechanisme rechtvaardigt: 4 van de 13 mensen kozen op de landingspagina iets anders dan de knop waarop ze klikten. Drie klikten Nee en zeiden Ja, een klikte Ja en zei Nee. Had de klik als antwoord geteld, dan was bijna een derde fout geweest.',
    ],
    files: ['src/bd/marketing-leads.jsx'],
    rollback: 'git revert naar v1.133.0. Puur weergave.',
    gitTag: 'v1.133.1',
  },
  {
    version: '1.133.0',
    date: '2026-09-27T22:41:41Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feature',
    title: 'Scannerkliks gescheiden van echte kliks',
    summary:
      'De kolom Geklikt telde alles mee wat Resend als klik doorgaf, en dat is voor meer dan de helft beveiligingssoftware. Barracuda, Mimecast en Defender openen elke link in een bericht om te zien waar hij heen gaat. Op de Amsterdam-campagne waren van de 83 kliks er 45 scanner en 38 een mens.',
    changes: [
      'Nieuwe pure functie klikOordeel met zeven tests. Een klik binnen twee minuten na verzenden telt als scanner, en een klik binnen twee seconden na de open ook: dat is dezelfde scanner die eerst de pixel ophaalt en daarna de links langsloopt.',
      'Die grenzen komen uit de gemeten verdeling: 19 kliks onder de 30 seconden, 19 tussen 30 seconden en 2 minuten, en 17 binnen 2 seconden na de open. De snelste klik viel 4 seconden na verzending.',
      'De grens ligt bewust royaal op twee minuten. Liever een scanner die als mens telt dan een echte lezer die je wegfiltert.',
      'De kolom toont nu het aantal echte kliks, met de scannerkliks er gedempt achter als +n scan. De tooltip legt uit waarom.',
      'De teller Geklikt en het bijbehorende filter kijken alleen nog naar echte kliks.',
      'Een onleesbare kliktijd telt als onbekend en niet als geen klik. Dat zijn verschillende dingen: in het eerste geval is er wel geklikt en weten we alleen niet wanneer.',
    ],
    files: ['src/bd/outreach-match.js', 'src/bd/outreach-match.test.js', 'src/bd/marketing-outreach.jsx'],
    rollback: 'git revert naar v1.132.0. Puur weergave; er wordt niets geschreven.',
    gitTag: 'v1.133.0',
  },
  {
    version: '1.132.0',
    date: '2026-09-26T12:51:18Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feature',
    title: 'Reacties op de user session in de Leads-tab',
    summary:
      'De antwoorden op de uitnodiging stonden alleen in de database. Ze staan nu bovenaan de Leads-tab in een eigen blok, los van de website-aanmeldingen, want het zijn geen leads van de website en ze horen daar niet tussen te verdwijnen.',
    changes: [
      'Nieuw blok Customer session met naam, bedrijf, antwoord, voorkeursdata, opmerking en wanneer. In de kop staat hoeveel er ja zeggen.',
      'Gelezen uit de view user_session_results en niet uit de tabel eronder. Die bevat het token, en wie een token heeft kan namens die persoon antwoorden. De view laat dat veld weg en draait met de rechten van de eigenaar, zodat het team de uitkomsten ziet zonder bij de tokens te kunnen.',
      'Geklikt maar niet bevestigd is een eigen stand, in oranje. De klik zet alleen pending_answer; pas de landingspagina maakt er een antwoord van. Zo kan een linkscanner van Outlook of Mimecast nooit namens iemand ja zeggen, en dat verschil hoor je te zien.',
      'Een rij waar de site een scanner vermoedde krijgt een bot-markering.',
      'De kolom Bron toonde bij elke lead een streepje, want first_src is bij de aanmeldingen voor 6 oktober niet gevuld. De bron wordt nu afgeleid uit de activiteit, dus die negen staan nu als Event 6 okt in de lijst.',
      'De bestaande lijst heeft een eigen kop Website-aanmeldingen gekregen, zodat de scheiding tussen beide soorten meteen zichtbaar is.',
    ],
    files: ['src/bd/marketing-leads.jsx'],
    rollback: 'git revert naar v1.131.5. Puur weergave; er wordt niets geschreven.',
    gitTag: 'v1.132.0',
  },
  {
    version: '1.131.5',
    date: '2026-09-26T11:26:11Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Toelichting bij de tokenmodus las als een foutmelding',
    summary:
      'Zodra er een token in de body staat verschijnt er uitleg naast de verzendkeuze. Die stond in waarschuwingsoranje en begon met wat er niet kan, waardoor hij overkwam als een blokkade terwijl er juist niets mis is: hij verschijnt omdat de tokenmodus werkt.',
    changes: [
      'De tekst begint nu met wat er gebeurt (een eigen link per ontvanger, kies Transactioneel) en noemt daarna pas waarom Broadcast afvalt.',
      'Kleur van waarschuwingsoranje naar gewone hulptekst, want het is een toelichting en geen probleem.',
      'Er wordt bewust nog steeds niet automatisch omgeschakeld naar Transactioneel. Wie denkt een newsletter te versturen moet zien dat het een 1-op-1-verzending wordt, met een andere limiet en een ander afmeldmechanisme.',
    ],
    files: ['src/bd/marketing-composer.jsx'],
    rollback: 'git revert naar v1.131.4. Puur tekst en kleur.',
    gitTag: 'v1.131.5',
  },
  {
    version: '1.131.4',
    date: '2026-09-26T10:31:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Spamcheck keek korter terug dan de server, met een doodlopend pad tot gevolg',
    summary:
      'De composer controleerde 3 dagen, api/marketing-send.js houdt 5 dagen aan. Wie vier dagen geleden gemaild was glipte langs het venster in de tab, kreeg dus geen keuze, en werd daarna door de server geweigerd. De enige melding was een rode regel achteraf en er was nergens meer een knop om het alsnog te doen.',
    changes: [
      'Beide vensters staan nu op 5 dagen, via de constante COOLDOWN_DAGEN met een comment dat hij gelijk moet lopen met EMAIL_COOLDOWN_DAYS aan de serverkant.',
      'Daarmee komt iedereen die de server zou blokkeren eerst langs het keuzevenster, waar Verzend toch de cooldown aan beide kanten opzij zet.',
      'De teksten in dat venster noemen nu de constante in plaats van een hard getal, zodat ze niet uit de pas lopen als de termijn ooit wijzigt.',
    ],
    files: ['src/bd/marketing-composer.jsx'],
    rollback: 'git revert naar v1.131.3. Dan keert het doodlopende pad terug voor contacten tussen 3 en 5 dagen.',
    gitTag: 'v1.131.4',
  },
  {
    version: '1.131.3',
    date: '2026-09-26T10:28:07Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Plaatshouders trekken zich niets meer aan van hoofdletters',
    summary:
      'De knoppen in de uitnodiging gebruikten {{TOKEN}} met hoofdletters. Dat gold als een onbekende naam, werd een lege string, en de link was weer dood terwijl de knop er goed uitzag. De derde variant van dezelfde stille fout op een dag.',
    changes: [
      'renderTemplate vergelijkt de naam nu ongevoelig voor hoofdletters. {{TOKEN}}, {{Token}} en {{token}} doen allemaal hetzelfde, net als {{First_Name}} en {{first_name}}.',
      'bevatToken idem, zodat ook de tokenmodus aanslaat en de tokens worden aangemaakt.',
      'Een echt onbekende naam wordt nog steeds weggestreken. Dat gedrag blijft.',
      'Wie een plaatshouder intypt bedoelt de variabele, niet een bepaalde schrijfwijze. De oude strengheid leverde geen enkele bescherming op, alleen een dode link zonder melding.',
    ],
    files: ['src/lib/template-vars.js', 'src/lib/template-vars.test.js'],
    rollback: 'git revert naar v1.131.2. Dan moet de plaatshouder weer exact in kleine letters.',
    gitTag: 'v1.131.3',
  },
  {
    version: '1.131.2',
    date: '2026-09-26T06:39:40Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'UTM-tags maakten de plaatshouder in een link onleesbaar',
    summary:
      'Een plaatshouder die in een link staat, zoals ?t={{token}}, kwam in de verstuurde mail terecht met gecodeerde accolades. addUtmToUrl bouwt de link met new URL() en toString(), en dat zet een accolade om in %7B. renderTemplate herkent die vorm niet meer, dus de plaatshouder bleef onvervangen en de knop kwam uit op /s/invalid.',
    changes: [
      'addUtmToUrl herstelt de accolades van onze eigen plaatshouders na het taggen. Alleen die vorm; een url die om een andere reden een gecodeerde accolade bevat blijft ongemoeid.',
      'Dit stond los van de whitelist uit 1.131.0. Ook met token als bekende variabele zou de link stuk zijn gegaan, want de templating kreeg hem nooit in een vorm die zij kon matchen. Twee onafhankelijke oorzaken voor dezelfde dode knop.',
      'Gevonden door te kijken wat er werkelijk de deur uit ging: in campaigns.html_body stond de knoplink met een gecodeerde SESSION_TOKEN erin.',
      'De hele keten getoetst, van body met plaatshouder via de utm-stap naar de templating, plus vier tests op utm.js.',
    ],
    files: ['src/lib/utm.js', 'src/lib/utm.test.js'],
    rollback: 'git revert naar v1.131.1. Dan komt de plaatshouder weer gecodeerd in de mail en zijn de knoppen weer dood.',
    gitTag: 'v1.131.2',
  },
  {
    version: '1.131.1',
    date: '2026-09-26T06:23:32Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Spamcheck met twee knoppen die zeggen wat ze doen',
    summary:
      'De spamcheck gebruikte window.confirm met OK en Annuleren, en daar verstuurden allebei de knoppen: OK naar de overigen, Annuleren naar iedereen. Er was geen enkele manier om ertussenuit te stappen. Nu een echt venster met Verzend niet en Verzend toch.',
    changes: [
      'Verzend niet breekt af en stuurt niets. Dat kon voorheen helemaal niet.',
      'Verzend toch stuurt naar iedereen en zet ook de vijfdaagse cooldown in api/marketing-send.js opzij. Zonder dat kies je hier bewust voor versturen en slaat de serverkant dezelfde mensen alsnog stil over.',
      'Die cooldown kreeg nooit een ignoreCooldown mee, dus hij gold altijd. Dat is de reden dat een tweede testmail naar een adres dat in contacts staat nooit aankwam, zonder melding.',
      'Een testverzending negeert de cooldown voortaan altijd. Een testmail aan jezelf die stil wordt overgeslagen is nooit wat je bedoelt.',
      'Vervallen: de optie om alleen naar de overige ontvangers te sturen. Die zat op de OK-knop en is met deze twee keuzes weg. Terug te zetten als derde knop als je hem mist.',
    ],
    files: ['src/bd/marketing-composer.jsx'],
    rollback: 'git revert naar v1.131.0. Let op dat daarmee ook de ignoreCooldown weer verdwijnt en testmails weer stil kunnen wegvallen.',
    gitTag: 'v1.131.1',
  },
  {
    version: '1.131.0',
    date: '2026-09-26T06:00:58Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feature',
    title: 'Token per ontvanger in de marketingtab',
    summary:
      'De uitnodiging voor de user session bevat per ontvanger een eigen Ja- en Nee-link. De eerste testverzending mislukte omdat {{token}} geen bekende variabele was: renderTemplate maakte er stilletjes een lege string van, de link werd ?t=&a=yes en iedereen belandde op /s/invalid. In de preview zag de knop er goed uit. Dat stille gedrag was de eigenlijke fout.',
    changes: [
      'token is nu een bekende variabele. Een onbekende plaatshouder wordt nog steeds weggestreken, want dat is bestaand gedrag, maar token valt daar niet meer onder.',
      'Nieuw endpoint api/session-invite-ensure.js zet vlak voor het verzenden een rij klaar in user_session_invites voor elke geselecteerde ontvanger. Server-side, want die tabel staat op RLS zonder policies: wie een token leest kan namens die persoon antwoorden.',
      'Het aanmaken volgt de campagnedoelgroep in plaats van een eigen regel. Er was al scripts/maak-session-invites.py met een eigen selectie van 51 contacten; twee lijsten die in de pas moeten lopen gaan uit elkaar lopen. De ontvangers van de mail zijn nu de enige bron.',
      'Een bestaand token wordt altijd hergebruikt, anders sterft de link uit een eerdere mail. Nieuwe unieke index user_session_invites_email_uniek op lower(btrim(email)) maakt dat een garantie in plaats van een applicatiebelofte, en vangt de race af waarin twee verzendingen tegelijk hetzelfde adres willen aanmaken.',
      'Voor het verzenden verschijnt wat er gaat gebeuren: hoeveel ontvangers al een uitnodiging hebben en hoeveel er worden aangemaakt. Automatisch mag, onzichtbaar niet, want het schrijft in de database.',
      'Lukt het aanmaken voor iemand niet, dan wordt die overgeslagen en gemeld. Een dode link is erger dan een niet verstuurde mail: de ontvanger klikt, belandt op /s/invalid en je hoort er niets meer van.',
      'Broadcast is geblokkeerd zolang {{token}} in de body staat, met uitleg in de interface en bij een verzendpoging. Dat pad geeft de lijst aan Resend, die daarna een body voor iedereen rendert; een token per ontvanger kan daar principieel niet. Bewust weigeren in plaats van stilletjes omschakelen, want transactioneel heeft een andere limiet en een ander afmeldmechanisme.',
      'De preview toont het echte token van de voorbeeldontvanger als dat er al is, en anders zichtbaar TOKEN-VOLGT-BIJ-VERZENDEN. Nooit meer een lege string.',
      'Zonder {{token}} in de body verandert er niets. Dat blok slaat dan over.',
      '22 nieuwe tests op de variabelen en op de verdeling in bestaand, nieuw en onbruikbaar.',
    ],
    files: [
      'src/lib/template-vars.js',
      'src/lib/template-vars.test.js',
      'api/session-invite-ensure.js',
      'api/_lib/session-invite-ensure-lib.js',
      'api/_lib/session-invite-ensure-lib.test.js',
      'src/bd/marketing-composer.jsx',
      'sql/schema_user_session_invites_uniek_email_2026-09-26.sql',
    ],
    rollback: 'git revert naar v1.130.3. De unieke index mag blijven staan. Al aangemaakte tokens blijven geldig, maar zonder deze code komt {{token}} weer als lege string in de mail.',
    gitTag: 'v1.131.0',
  },
  {
    version: '1.130.3',
    date: '2026-09-26T05:52:26Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feature',
    title: 'De linter houdt nu daadwerkelijk tegen',
    summary:
      'Het build-script draait eerst eslint. Vercel gebruikt npm run build, dus een fout van deze soort komt niet meer langs een deploy. Zonder deze stap zou de linter alleen maar melden en nergens iets voorkomen.',
    changes: [
      'build is nu "eslint src api && vite build". Faalt de lint, dan draait vite niet eens en stopt de deploy.',
      'Getoetst in plaats van aangenomen: met een nagebootste versie van de fout van 25 september stopt npm run build met exitcode 1 en zonder die fout met 0. Beide gemeten, niet afgeleid uit de uitvoer.',
      'Alleen fouten blokkeren. De 37 bestaande waarschuwingen van exhaustive-deps laten de build gewoon door, want die vragen om oordeel per geval.',
      'Op de build gezet en niet op pretest, want een pretest helpt alleen als iemand toevallig tests draait. De build is wat Vercel uitvoert en dus de enige plek die een slechte deploy echt tegenhoudt.',
    ],
    files: ['package.json'],
    rollback: 'Zet build terug op "vite build". De linter blijft dan bestaan via npm run lint, maar blokkeert niets meer.',
    gitTag: 'v1.130.3',
  },
  {
    version: '1.130.2',
    date: '2026-09-26T05:48:29Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'refactor',
    title: 'Alle lintfouten opgeruimd, nul over',
    summary:
      'De 76 meldingen van no-use-before-define zijn weg, verdeeld over tien bestanden en tien commits. npm run lint staat nu op nul fouten. Geen enkele gedragswijziging: alles is verplaatst, niets herschreven.',
    changes: [
      'Het waren vrijwel allemaal stijlconstanten die onderaan een bestand stonden en in JSX erboven werden gebruikt. Bij het draaien ging dat goed, maar de regel kan dat niet onderscheiden van een echt gevaarlijk geval, en dat onderscheid handmatig blijven maken is precies hoe de crash van gisteren ontstond.',
      'Twee gevallen vroegen een andere aanpak. In marketing-contacts.jsx hingen filtered en selected van een halve component af, dus daar zijn de negen gebruikende functies naar beneden gegaan in plaats van de declaraties omhoog. In BDApp.jsx is een gewone functie verplaatst omdat de useState niet mocht verschuiven.',
      'In lane-accounts.jsx stond een import van supabase midden in het bestand, op regel 239. Naar het importblok bovenaan verplaatst.',
      'Per bestand gecontroleerd dat de hook-volgorde identiek bleef, met een checksum over de reeks hook-aanroepen voor en na. Een verschoven hook geeft bij React een crash bij de eerstvolgende render, en dat is niet iets wat je op het oog wilt beoordelen.',
      'Ook gecontroleerd dat elke commit een pure verplaatsing is: de gesorteerde regels zijn voor en na identiek.',
      'Wat blijft: 37 waarschuwingen van react-hooks/exhaustive-deps. Die vragen om oordeel per geval en horen in een eigen ronde.',
      'Afdwingen in de build is nog niet aangezet. Nu er nul fouten staan kan dat wel, en dat is de stap die de linter pas echt iets laat voorkomen.',
    ],
    files: ['10 bestanden in src/bd', 'src/bd/BDApp.jsx'],
    rollback: 'git revert van de tien refactor-commits. Puur volgorde, geen gedrag.',
    gitTag: 'v1.130.2',
  },
  {
    version: '1.130.1',
    date: '2026-09-26T05:39:01Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Spam-preventie in de composer werkte nooit',
    summary:
      'De check die waarschuwt als iemand in de afgelopen drie dagen al een campagnemail kreeg, heeft sinds 11 juni nooit gewerkt. marketing-composer.jsx gebruikt supabase maar importeerde het niet, dus de eerste aanroep gooide een ReferenceError. De catch eromheen ving die op, schreef een console.warn en ging door zonder filter.',
    changes: [
      'De import toegevoegd. Meer was het niet.',
      'Gevolg van drieenhalve maand: recentIds en recentEmails bleven altijd leeg, skip.length was altijd nul, en de bevestigingsvraag "X van de Y contacten kregen al een mail" verscheen nooit. Elke verzending ging ongefilterd door.',
      'Het enige spoor was console.warn("Recent-send check faalde, doorgaan zonder filter"). Dat is hetzelfde patroon als de hold-bug en de LinkedIn-scan: het ziet eruit alsof het werkt en het doet stil niets.',
      'Gevonden door ESLint (no-undef) op de dag dat die werd aangezet, in de eerste run.',
      'De tabel campaign_sends bevat 1016 verzendingen sinds 7 mei, dus de check heeft nu ook echt iets om op te zoeken.',
    ],
    files: ['src/bd/marketing-composer.jsx'],
    rollback: 'git revert naar v1.130.0 zet de kapotte situatie terug; niet doen.',
    gitTag: 'v1.130.1',
  },
  {
    version: '1.130.0',
    date: '2026-09-26T05:05:25Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feature',
    title: 'ESLint erbij, plus de eerste bug die hij vond',
    summary:
      'Na de crash van de outreach-tab: een variabele werd voor haar declaratie gebruikt, de build slaagde en de tests slaagden, en pas het openen van de tab bracht het aan het licht. ESLint vangt precies die klasse. Aangezet met een bewust kleine set regels, nog niet afgedwongen.',
    changes: [
      'npm run lint draait nu. Twee blokken: src op browserglobals, api op node. Alleen regels die crashes vangen; geen stijlregels, geen opmaak.',
      'Getoetst voordat het werd aangezet: no-use-before-define op de kapotte versie van gisteren geeft twee meldingen, precies op de bug.',
      'Meteen gevonden en gerepareerd: in AddCompanyModal.jsx stond een useState na een early return. Bij een gesloten venster draaiden er twee hooks en bij een open venster drie, waarop React "Rendered more hooks than during the previous render" gooit. Dat venster hangt aan de accountlijst van het oude dashboard, dat main.jsx nog steeds achter een schakelaar rendert.',
      'Stand nu: 78 fouten en 37 waarschuwingen. De 76 use-before-define zitten in tien bestanden, waarvan vijf er samen 59 hebben. Die ruimen we per bestand op, in eigen commits.',
      'Nog niet afgedwongen. Zolang die 78 er staan zou een blokkade in de build alleen maar in de weg zitten.',
      'Een overbodige eslint-disable-regel in marketing-outreach.jsx verwijderd; die verwees naar een regel die we niet aanzetten.',
    ],
    files: ['eslint.config.js', 'package.json', 'src/components/forms/AddCompanyModal.jsx', 'src/bd/marketing-outreach.jsx', 'docs/superpowers/specs/2026-09-26-eslint-voorstel.md'],
    rollback: 'git revert naar v1.129.5, plus npm uninstall eslint eslint-plugin-react-hooks globals. De fix in AddCompanyModal wil je houden.',
    gitTag: 'v1.130.0',
  },
  {
    version: '1.129.5',
    date: '2026-09-26T04:52:45Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Outreach-tab crashte na de herinneringswijziging',
    summary:
      'De tab gaf "Something went wrong". Oorzaak: in 1.129.3 ging de teller herinneringenKlaar de variabele isLinkedIn gebruiken, maar die wordt ruim vijftig regels verderop pas gedeclareerd. Een const bestaat daarvoor nog niet, en de dependency-array van een useMemo wordt bij elke render meteen uitgerekend. Dat gaf een ReferenceError en dus een lege tab.',
    changes: [
      'De teller kijkt nu rechtstreeks naar campaign.channel in plaats van naar isLinkedIn. Dat veld is state vanaf het begin van het onderdeel, dus het probleem kan zich daar niet voordoen.',
      'Naar beneden verplaatsen was geen optie: tussen beide punten staan drie early returns, en een hook mag daar niet achter.',
      'De build ziet dit niet. Het is geen syntaxfout maar een fout op het moment van renderen, en vite bouwt vrolijk door.',
      'Het hele onderdeel is nagelopen op hetzelfde patroon. Negen andere treffers bleken vals alarm: objectsleutels, lokale variabelen in andere functies en een woord binnen een string. Dit was de enige echte.',
      'Dit project heeft geen linter. ESLint met no-use-before-define zou deze klasse fouten voor de deploy vangen, maar dat is een eigen afweging.',
    ],
    files: ['src/bd/marketing-outreach.jsx'],
    rollback: 'git revert naar v1.129.4 brengt de crash terug; niet doen. Terug naar v1.129.2 haalt de hele herinneringskolom weg.',
    gitTag: 'v1.129.5',
  },
  {
    version: '1.129.4',
    date: '2026-09-25T20:26:46Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Em-dashes uit de rest van de app',
    summary:
      'Vervolg op 1.129.2, dat alleen de Log-tab en de outreach-lijst opruimde. Nu de overige 195 in zichtbare tekst: knoppen, tooltips, labels, plaatshouders en lege-waardetekens, verspreid over 59 bestanden. Overal vervangen door een gewoon streepje, wat CLAUDE.md 2b als alternatief voorschrijft.',
    changes: [
      '195 vervangen in tekst die een mens op het scherm ziet. De grootste groepen zaten in de war room, reporting, de topbar, inline-details en de marketingschermen.',
      '194 in code-commentaar blijven staan. CLAUDE.md 2b sluit commentaar expliciet uit; die regels gelden voor tekst die naar een mens gaat, niet voor wat een ontwikkelaar leest.',
      'Twee plekken bewust met rust gelaten. In content-audience-logic.test.js staat een test die juist controleert dat er GEEN em-dash in een samenvatting zit; die moet het teken houden om op te kunnen toetsen. En TimelineView.jsx splitst binnenkomende titels op " - "; dat is een parseerteken, geen schermtekst.',
      'Vooraf gecontroleerd op functioneel gebruik (split, replace, match, RegExp, vergelijkingen) zodat er niets stilletjes brak. Alleen die twee kwamen eruit.',
      'Testuitslag onveranderd: 430 groen, plus de vier bekende fouten in broadcast-recipients.test.js die hier los van staan.',
    ],
    files: ['59 bestanden in src/ en api/'],
    rollback: 'git revert naar v1.129.3. Puur tekst, geen gedrag.',
    gitTag: 'v1.129.4',
  },
  {
    version: '1.129.3',
    date: '2026-09-25T20:25:16Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Herinnering is weer alleen een LinkedIn-begrip',
    summary:
      'In de mailcampagne stonden 1355 contacten op "klaargezet" terwijl niemand iets had aangezet. Oorzaak: het idee "een gevulde msg2_body betekent klaargezette herinnering" is bedacht voor LinkedIn, waar dat veld leeg was, en daarna op alle campagnes losgelaten. Bij e-mail is msg2_body gewoon de opvolgmail uit de import, dus daar loog de kolom.',
    changes: [
      'De kolom Herinnering, de twee filters, de teller en de knop Verstuur herinneringen zijn nu alleen zichtbaar bij een LinkedIn-campagne.',
      'Er gingen geen extra mails uit en er stond er ook geen klaar: van de 1813 contacten in de mailcampagne kwam er op dat moment precies een in aanmerking voor bericht 2, en dat is de gewone campagneloop die sinds 9 september draait.',
      'De wijziging van 1.129.0 raakte e-mail sowieso niet: die parameter geldt alleen voor LinkedIn, en bericht 2 mocht bij e-mail altijd al uitgaan.',
      'Kolomtelling bijgewerkt: e-mail gaat van 11 naar 10 kolommen, LinkedIn blijft 9.',
    ],
    files: ['src/bd/marketing-outreach.jsx'],
    rollback: 'git revert naar v1.129.2. Puur weergave.',
    gitTag: 'v1.129.3',
  },
  {
    version: '1.129.2',
    date: '2026-09-25T20:21:43Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Em-dashes uit de Log-tab en de outreach-lijst',
    summary:
      'De changelog rendert in de Log-tab en bevatte 105 em-dashes, het teken dat volgens de projectregels nergens in zichtbare tekst hoort. Vervangen door een gewoon streepje met spaties, wat de regel zelf als alternatief voorschrijft. Betekenis ongewijzigd; historische regels zijn niet herschreven.',
    changes: [
      '105 in changelog.js, allemaal als scheidingsteken in lopende tekst.',
      'Drie in de outreach-lijst: twee lege-waardetekens in de kolommen Geopend en Geklikt, en de scheiding tussen naam en bedrijf in het contactvenster. Daar was het teken zelf de betekenis, dus per geval bekeken in plaats van mechanisch vervangen.',
      'Code-commentaar is ongemoeid gelaten. CLAUDE.md 2b sluit dat expliciet uit van de contentregels; die gelden voor tekst die naar een mens gaat.',
      'Nog niet gedaan: ongeveer 200 stuks in zichtbare tekst verspreid over zestig andere bestanden. Dat is een eigen opruimactie waard, niet een bijvangst van deze release.',
    ],
    files: ['src/bd/changelog.js', 'src/bd/marketing-outreach.jsx'],
    rollback: 'git revert naar v1.129.1. Puur tekst.',
    gitTag: 'v1.129.2',
  },
  {
    version: '1.129.1',
    date: '2026-09-25T16:08:06Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Bericht 2 zichtbaar in het contactvenster',
    summary:
      'Je kon een herinnering wel aanzetten maar nergens teruglezen. Het contactvenster verbergt tab Bericht 2 bij LinkedIn, want tot deze middag ging er via dat kanaal maar een bericht uit. Nu verschijnt die tab zodra een contact een klaargezette herinnering heeft.',
    changes: [
      'De tab verschijnt alleen bij wie een gevulde msg2_body heeft, dus hij toont precies wie er iets krijgt. Bij de rest blijft het venster ongewijzigd.',
      'Het bijschrift bij bericht 2 beschreef de mailregel ("gaat 5 tot 7 dagen na bericht 1"). Bij LinkedIn klopt dat niet: daar gaat het pas uit als je zelf op Verstuur herinneringen klikt.',
      'Het bijschrift bij bericht 1 zei nog dat het het enige bericht is dat via LinkedIn uitgaat. Dat is sinds 1.129.0 niet meer waar.',
    ],
    files: ['src/bd/marketing-outreach.jsx'],
    rollback: 'git revert naar v1.129.0. Puur weergave; er wordt niets door geschreven.',
    gitTag: 'v1.129.1',
  },
  {
    version: '1.129.0',
    date: '2026-09-25T15:57:43Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feature',
    title: 'Herinnering via LinkedIn, per contact aangezet',
    summary:
      'De kolom Herinnering gaf advies maar deed niets. Nu is het woord "kan" een knop: klikken zet de herinnering aan voor die ene persoon. Versturen gebeurt met de hand, via een eigen knop die uitsluitend om bericht 2 vraagt. De cron blijft er voorlopig vanaf.',
    changes: [
      'Drie sloten in plaats van de harde blokkade op een tweede LinkedIn-DM. Die regel is geen verbod meer maar een parameter, en wie hem opent verschilt per aanroeper.',
      'Slot 1: de knop in de tab opent hem alleen als je expliciet om bericht 2 vraagt. Een gewone batch stuurt stap 1 en 2 door elkaar; zo zou een herinnering meeliften zonder dat iemand dat bedoelde.',
      'Slot 2: nieuwe kolom outreach_campaign.linkedin_followup, standaard uit. De cron (outreach-drip, elke 20 minuten) stuurt alleen herinneringen als die aanstaat, en dat staat bij alle campagnes uit. Bewust: eerst met de hand, later pas automatisch.',
      'Slot 3, en het idee van Olivier: een gevulde msg2_body is de aan-stand per contact. Wie je niet aanklikt heeft geen tekst, en de bestaande controle "tekst ontbreekt" slaat die persoon over. Dat werkt ook als de cron ooit aangezet wordt.',
      'Klikken op "kan" schrijft de tekst weg voor dat contact en het woord wordt "klaargezet"; nog een keer klikken maakt het ongedaan. Een bulkknop doet hetzelfde voor de getoonde selectie, voor als het er zeventig zijn in plaats van twintig.',
      'Twee filters erbij: "Herinnering kan" en "Herinnering klaargezet", zodat je kunt nalopen wie je hebt aangezet voordat je verstuurt.',
      'Het sjabloon is Engels, want de campagne is dat ook: "Just a friendly reminder. Have you been able to consider attending our session on the 6th?" Kort met opzet, want in een DM-draad staat het eerste bericht er letterlijk boven.',
      'Een eigen droge run voor de herinneringen. Het bestaande Toon plan vraagt niet om stap 2 en laat ze dus juist niet zien.',
      'Het stapnummer uit de request body wordt omgezet naar een getal. Kwam "2" als string binnen, dan viel de herinnering stil weg en leek het alsof de knop niets deed.',
      'linkedin_followup zat niet in de select van de cron, waardoor de rem goed stond om de verkeerde reden (undefined in plaats van false). Toegevoegd.',
      'Ongewijzigd: batch van maximaal 10 bij LinkedIn, dagcap 30, weekcap 150, 12 tot 25 seconden tussen berichten, groepering per bedrijf, en de guard die iedereen overslaat die inmiddels geantwoord heeft. 64 tests op de verzendlogica.',
    ],
    files: [
      'sql/schema_outreach_linkedin_followup_2026-09-25.sql',
      'api/_lib/outreach-send-lib.js',
      'api/_lib/outreach-send-lib.test.js',
      'api/_lib/outreach-runner.js',
      'api/outreach-send.js',
      'api/outreach-drip.js',
      'src/bd/marketing-outreach.jsx',
      'docs/superpowers/specs/2026-09-25-linkedin-herinnering-design.md',
    ],
    rollback: 'git revert naar v1.128.0. De kolom linkedin_followup mag blijven staan; zonder de code doet hij niets. Al weggeschreven msg2_body-teksten blijven ook staan, maar zonder deze release gaat er via LinkedIn geen bericht 2 uit.',
    gitTag: 'v1.129.0',
  },
  {
    version: '1.128.0',
    date: '2026-09-25T15:35:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feature',
    title: 'Filter op locatie en regio in cold outreach',
    summary:
      'Het event is in Amsterdam, dus de terugkerende vraag is wie er makkelijk kan komen. Dat vroeg tot nu toe een databasequery. Nu staat er een filter naast status en prioriteit, met de regio als handvat boven de losse plaatsnamen.',
    changes: [
      'Drie regio\'s: Amsterdam, Rotterdam Den Haag en Utrecht. Daaronder blijven de losse plaatsnamen kiesbaar, gesorteerd op aantal.',
      'Een regio is nodig omdat location vrije tekst is. "Amsterdam", "Amsterdam-Duivendrecht" en "1506 MA Zaandam" horen bij elkaar maar zijn drie verschillende strings; een kale stedenlijst trekt die uit elkaar.',
      'De vergelijking toetst op woordbegin, niet op kale substring. Einde van een woord mag wel, want Weesperkarspel en Aalsmeerderbrug zijn dezelfde plek.',
      'Er zijn twee dorpen die Ouderkerk heten: Ouderkerk aan de Amstel ligt bij Amsterdam, Ouderkerk aan den IJssel bij Rotterdam. Het fragment pakte ze allebei. Opgelost met een expliciete uitzondering plus een test die controleert dat Capelle aan den IJssel gewoon in de Rotterdamse regio blijft.',
      'location stond niet in de kolommen die de tab ophaalt. Zonder die toevoeging had het filter op lege waarden gedraaid en er kapot uitgezien.',
      'De regiologica is over de echte locatiewaarden van de campagne gedraaid. Daarbij vielen Lijnden, Velsen-Noord, Vleuten en Maarssen eerst in geen enkele regio terwijl ze op forensafstand liggen; Vleuten is zelfs gemeente Utrecht. Toegevoegd, met tests.',
      'Opgeloste beoordelingen laten geen vlaggetje meer achter: paused_reason werd wel gezet maar nooit gewist, waardoor vier mensen met een keurige classificatie als handwerk bleven staan. Alleen wat een scan zelf schreef wordt opgeruimd; een reden die een mens intypt blijft.',
      '78 tests op de pure logica.',
    ],
    files: [
      'src/bd/outreach-match.js',
      'src/bd/outreach-match.test.js',
      'src/bd/marketing-outreach.jsx',
      'api/outreach-classify.js',
      'api/outreach-linkedin-scan.js',
    ],
    rollback: 'git revert naar v1.127.1. Het filter is puur weergave; er wordt niets door geschreven.',
    gitTag: 'v1.128.0',
  },
  {
    version: '1.127.1',
    date: '2026-09-25T15:07:18Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Classificatie kreeg te weinig ruimte om te antwoorden',
    summary:
      'Zes van de twaalf LinkedIn-antwoorden kwamen binnen als "check handmatig: onbekend (0%)". Dat leek een onzeker model, maar het was een storing: op claude-opus-5 staat thinking standaard aan, en max_tokens stond op 200. Dat budget moest het denkwerk en de JSON samen dekken. Bij een kort antwoord lukt dat, bij een lang bericht is het op voordat de JSON eruit komt.',
    changes: [
      'max_tokens in classifyWithClaude van 200 naar 2000. Het antwoord zelf blijft een regel JSON; die ruimte is voor het denkwerk ervoor, en er wordt alleen betaald voor wat gebruikt wordt.',
      'De fout kwam aan het licht doordat de scan hele gespreksdraden ging meesturen in plaats van alleen het laatste bericht. Langere tekst betekent meer denkwerk, dus ging het van een mislukking naar zes. Victorina de Boer en Jaimy van Os hadden bij de eerste scan nog een nette classificatie en verloren die bij de herscan.',
      'De mailscan had exact dezelfde zwakte, want beide kanalen delen classifyWithClaude. Daar is het nooit opgevallen omdat e-mailantwoorden korter binnenkwamen.',
      'Een mislukte classificatie en een onzeker model heetten allebei "onbekend (0%)" en waren daardoor niet uit elkaar te houden. Een storing zegt nu dat hij een storing is.',
      'Assistant prefill was de eerste ingeving om de JSON af te dwingen, maar dat geeft een 400 op claude-opus-5. Niet gedaan.',
    ],
    files: [
      'api/_lib/outreach-classify-run.js',
      'api/outreach-classify.js',
      'api/outreach-linkedin-scan.js',
    ],
    rollback: 'git revert naar v1.127.0. Let op: de zes contacten met een mislukte classificatie moeten daarna opnieuw beoordeeld worden met het vinkje Opnieuw beoordelen.',
    gitTag: 'v1.127.1',
  },
  {
    version: '1.127.0',
    date: '2026-09-25T14:30:35Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'De hele gespreksdraad, in plaats van het laatste bericht',
    summary:
      'De eerste echte scan vond 12 antwoorden op 151 LinkedIn-DM\'s. Bij Josja van der Maas van IKEA stond als antwoord alleen "josjavandermaas@gmail.com", met classificatie "other" en 0.30 zekerheid. Oorzaak: de scan bewaarde alleen het LAATSTE inkomende bericht. Het bericht ervoor, waarin ze inhoudelijk reageerde, was weggegooid, en zonder die context kon de classificatie er niets van maken.',
    changes: [
      'De scan neemt nu alle inkomende berichten sinds onze verzending mee, als een tekst, en classificeert daarop. provider_message_id blijft het id van het laatste bericht, zodat de idempotentie ongewijzigd blijft: een nieuw antwoord later is een nieuw id en dus een nieuwe rij.',
      'Nieuwe herscan-stand in het endpoint, met het vinkje "Opnieuw beoordelen" in het scanpaneel. Die laat al verwerkte contacten opnieuw beoordelen op de volledige draad en werkt de bestaande rij bij in plaats van er een toe te voegen.',
      'Het vinkje omzetten gooit een eerdere droge run weg. Anders kun je een gewone run bekijken, daarna het vinkje aanzetten en op verwerken klikken, en pas je iets anders toe dan wat je gezien hebt.',
      'Het contactvenster toonde last_reply_summary, en dat veld is bewust kort omdat het ook de smalle kolom Toelichting vult. De volledige tekst stond al in outreach_message.body_full maar werd niet opgehaald. Nu wel.',
      'Het scanrapport kapte de antwoordtekst af op 200 tekens, terwijl dat juist het scherm is waarop je beoordeelt of de classificatie klopt. Nu 2000, met regeleinden intact zodat losse berichten in een draad herkenbaar blijven.',
      'Klikken op het antwoordblok opent de volledige gespreksdraad, live uit Unipile. Daarmee zie je ook berichten die buiten de campagne om zijn gestuurd, want die staan niet in outreach_message. Alleen voor contacten met een linkedin_chat_id, en de berichten worden pas opgehaald bij openen omdat elke aanroep een echte vraag aan LinkedIn is.',
      'De toelichting onderaan de tab zei nog "Antwoorden lees je in de Comms-lane". Dat stamde uit de tijd dat er geen scan was en klopt niet meer.',
    ],
    files: [
      'api/outreach-linkedin-scan.js',
      'src/bd/marketing-outreach.jsx',
    ],
    rollback: 'git revert naar v1.126.0. Let op: een herscan heeft body_full, body_preview, classification en classification_confidence van bestaande inbound-rijen overschreven met de volledige draadtekst. Terugdraaien van de code herstelt die rijen niet; dat zou een nieuwe scan vergen.',
    gitTag: 'v1.127.0',
  },
  {
    version: '1.126.0',
    date: '2026-09-25T14:08:04Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feature',
    title: 'LinkedIn-antwoorden komen binnen in cold outreach',
    summary:
      'De campagne verstuurde 151 LinkedIn-DM\'s en registreerde nul antwoorden. Reden: last_inbound_at werd alleen gezet door de mailboxscan, en een LinkedIn-scan bestond niet. Antwoorden bleven in Marco\'s LinkedIn-inbox liggen zonder dat de campagne ervan wist. Die scan is er nu, en het overzicht toont per contact of er een conversatie is geweest en of een gentle reminder kan. Dat laatste is advies; versturen blijft handmatig.',
    changes: [
      'Nieuw endpoint api/outreach-linkedin-scan.js dat per contact de Unipile-chat leest op het exacte linkedin_chat_id. Anders dan de mailscan is er geen naamvergelijking nodig: de chat is de conversatie.',
      'Droge run staat standaard aan. Alleen een echte boolean dry_run:false laat het schrijven; een ontbrekende body, de tekst "false" of een 0 vallen allemaal naar de veilige kant.',
      'Hergebruikt classifyWithClaude en statusAfterClassification, zodat een LinkedIn-antwoord hetzelfde betekent als een e-mailantwoord en er geen tweede statusmachine ontstaat.',
      'De scanknop stond nooit in beeld bij een LinkedIn-campagne, want er viel geen inbox te scannen. Nu wel. Verwerken kan pas na een volledig afgeronde droge run en vraagt nog een bevestiging met het aantal erbij.',
      'Twee kolommen in het overzicht: conversatie (geen, antwoord, heen en weer) en herinnering (kan, te vroeg, al herinnerd, niet doen), met de reden in de tooltip. Een kolom die alleen "nee" zegt levert een vraag op in plaats van een antwoord.',
      'Wachttijd voor een herinnering is tien dagen, als constante HERINNERING_NA_DAGEN. Een lopende afwezigheidsdatum gaat daar altijd voor.',
      'De blokkade op een tweede LinkedIn-DM in outreach-send-lib.js blijft staan. De kolom is advies, Marco verstuurt zelf. Handmatig een herinnering sturen is iets anders dan een cron die er honderdvijftig achter elkaar uitgooit, en dat tweede is wat een account kost.',
      'Gevonden bij review: de paginering sorteerde alleen op created_at, en de 151 contacten van deze campagne delen precies twee created_at-waarden (99 en 52 rijen, uit twee importblokken). De paginagrenzen vielen daar middenin, dus over paginagrenzen heen werden contacten stil overgeslagen. Opgelost met id als tweede sorteersleutel.',
      'Ook uit de review: de contact-update gaat nu voor de berichtinsert en wordt op fouten gecontroleerd. Andersom bleef bij een mislukte update de berichtrij achter, waarna elke volgende scan op de unieke index botste en het contact voorgoed zonder last_inbound_at bleef zitten.',
      'Contacten zonder bekend verzendmoment of zonder bericht-id worden overgeslagen in plaats van onbeschermd verwerkt. Zonder drempel zou een oud gesprek uit de tijd dat iemand Marco zelf schreef als antwoord op de campagne gelezen worden.',
      'Ontdubbelen gebeurt nu voor de Claude-aanroep in plaats van erna, zodat een tweede scan niet opnieuw betaalt voor antwoorden die al bekend zijn.',
      'Comms-tab: de koppeling van een LinkedIn-chat aan een contactpersoon vergeleek attendee_provider_id (ACoAAA...) met linkedin_url (de publieke slug). Twee verschillende nummersystemen, dus nul treffers op acht geteste records. Nu eerst exact op linkedin_chat_id en anders op de slug uit de profiel-URL, zoals unipile-webhook.js het al deed.',
      'Geen migratie nodig; alle kolommen bestonden al. 29 nieuwe tests op de drie pure functies.',
    ],
    files: [
      'api/outreach-linkedin-scan.js',
      'api/_lib/unipile-chat.js',
      'src/bd/outreach-match.js',
      'src/bd/outreach-match.test.js',
      'src/bd/marketing-outreach.jsx',
      'src/bd/lane-comms.jsx',
      'docs/superpowers/specs/2026-09-25-linkedin-outreach-conversatie-design.md',
      'docs/superpowers/plans/2026-09-25-linkedin-outreach-conversatie.md',
    ],
    rollback: 'git revert naar v1.125.0. De scan schrijft alleen last_inbound_at, status, next_action_at, paused_reason en last_reply_summary op outreach_contact, plus inbound-rijen in outreach_message. Die rijen zijn te vinden met channel=\'linkedin\' and direction=\'inbound\'.',
    gitTag: 'v1.126.0',
  },
  {
    version: '1.125.0',
    date: '2026-09-25T10:03:37Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feature',
    title: 'Uitnodigingen voor de Glint user session',
    summary:
      'De Ja/Nee-knoppen in de uitnodigingsmail landen straks op eclectik.co. De site houdt geen databasesleutels, dus de antwoorden komen via een nieuw endpoint hier binnen. Een klik telt nog niet als antwoord: dat wordt het pas als de landingspagina het bevestigt, want de linkscanners van Outlook en Mimecast openen elke link in een bericht.',
    changes: [
      'Nieuwe tabel user_session_invites met een token per ontvanger, plus de view user_session_results die de uitkomsten toont zonder dat token.',
      'De tabel staat op RLS zonder policies, dus alleen de service key komt erbij. Dat wijkt af van de uniforme policy die de rest van de tabellen heeft, omdat wie een token leest namens die persoon kan antwoorden. Het team leest de view.',
      'Nieuw endpoint api/session-invite.js met de acties click, confirm en submit, achter hetzelfde WEBSITE_WEBHOOK_SECRET als website-signal en scorecard-intake.',
      'De klik schrijft alleen pending_answer en hoogt de teller op; answer wordt uitsluitend door de bevestiging gezet, met het antwoord dat de pagina meestuurt. Een scanner kan daardoor geen antwoord achterlaten en ook geen bestaand antwoord omgooien.',
      'De deadline (22 oktober 2026 23:59 CEST) wordt hier nog een keer gecontroleerd, zodat hij niet te omzeilen is door de landingspagina over te slaan. Te verzetten met de env-var SESSION_INVITE_DEADLINE.',
      'Een onbekend token krijgt hetzelfde antwoord als een bestaand token na sluiting: status 200 en een reason. Nergens is aan de statuscode af te lezen of een token bestond.',
      'Geen IP-adressen en geen user agents in de database; bot_suspected komt als boolean binnen van de site.',
      'scripts/maak-session-invites.py zet de ontvangerslijst klaar: contacten bij accounts met een lopend Glint-project, met een willekeurig token van 32 tekens per persoon en een csv voor de mailmerge. Dry-run tenzij je --apply meegeeft.',
      'De migratie is NIET gedraaid. Het sql-bestand ligt klaar voor de Supabase SQL Editor.',
    ],
    files: [
      'sql/schema_user_session_invites_2026-09-25.sql',
      'api/session-invite.js',
      'api/_lib/session-invite-lib.js',
      'api/_lib/session-invite-lib.test.js',
      'scripts/maak-session-invites.py',
    ],
    rollback: 'drop view public.user_session_results; drop table public.user_session_invites; (staat onderaan het sql-bestand)',
    gitTag: 'v1.125.0',
  },
  {
    version: '1.124.0',
    date: '2026-09-24T18:20:27Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feature',
    title: 'Listening-platform per account vastgelegd',
    summary:
      'Bij een account staat nu welk employee listening platform ze draaien, met de datum waarop dat voor het laatst is gezien.',
    changes: [
      'Zes nieuwe velden op companies: listening_platform, listening_platforms_all, listening_evidence_date, listening_glint_last_seen, listening_source en listening_checked_at.',
      'Eerste vulling voor 91 accounts uit Sumble, dat technologieen herkent in vacatureteksten. Daarvan 34 met een Glint-vermelding uit 2026, 17 met een ouder spoor en 40 op een ander platform.',
      'Let op: dit is afgeleid bewijs, geen bevestiging door de klant. listening_source zegt waar het vandaan komt en listening_checked_at wanneer de check draaide, zodat je ziet of het toe is aan een verversing.',
      'Backup voor de vulling staat in _dq_backup_companies_20260924.',
    ],
    files: [
      'sql/schema_listening_platform_2026-09-24.sql',
      'sql/data_listening_platforms_2026-09-24.sql',
    ],
    gitTag: 'v1.124.0',
  },
  {
    version: '1.123.0',
    date: '2026-09-23T16:50:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feature',
    title: 'Vandaag als periode in de Analytics-tab',
    summary:
      'Naast 7, 28 en 90 dagen kun je nu ook alleen vandaag bekijken.',
    changes: [
      'De vergelijking loopt dan tegen gisteren.',
      'Er staat een regel bij dat de dag nog loopt: een halve dag tegen een hele dag gisteren valt bijna altijd negatief uit, dus kijk naar de aantallen zelf.',
    ],
  },
  {
    version: '1.122.0',
    date: '2026-09-23T16:20:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feature',
    title: 'Grafiek toont nu de advertenties los van elkaar',
    summary:
      'Een lijn per advertentie in plaats van een optelling, met een knop om te kiezen wat je op de as zet: besteed, vertoningen, kliks of CTR.',
    changes: [
      'Besteding en vertoningen stonden eerst samen in een grafiek met twee verschillende schalen. Zo zeggen twee lijnen die elkaar kruisen niets, want ze staan niet in dezelfde eenheid.',
      'Legenda met de kop van de advertentie, en dezelfde kleur in de tabel eronder.',
      'Kleur hoort bij de advertentie, niet bij haar plek in de ranglijst: filteren verft de grafiek niet opnieuw.',
    ],
  },
  {
    version: '1.121.0',
    date: '2026-09-23T15:10:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Advertentietab leest nu ook de Engelse export',
    summary:
      'Campaign Manager wisselt zelf van taal. De Engelse export werd geweigerd als onleesbaar; nu leest de tab de taal per bestand af, inclusief de punten en komma\'s in bedragen.',
    changes: [
      'Nederlandse en Engelse exports worden allebei herkend, per bestand.',
      'Bedragen en datums worden per taal gelezen. 1.234 is 1234 in het Nederlands en 1,234 in het Engels; dat valt niet te raden uit de waarde zelf.',
      'Een export die de hele periode optelt tot één regel per advertentie wordt geweigerd met uitleg, in plaats van die bedragen op de eerste dag te boeken.',
    ],
  },
  {
    version: '1.120.0',
    date: '2026-09-23T12:40:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Geen opvolgmail meer naar wie al geantwoord heeft',
    summary:
      'Kwam een antwoord binnen dat niet te beoordelen was, dan kreeg die persoon bij de eerstvolgende ronde alsnog de opvolgmail. Veertien mensen overkwam dat, van wie drie hadden geschreven dat ze er niet meer werken.',
    changes: [
      'Een binnengekomen antwoord zonder vervolgdatum blokkeert de opvolgmail nu, tot iemand ernaar gekeken heeft.',
      'Een herkend afwezigheidsbericht blijft gewoon hervatten zodra de terugkeerdatum voorbij is.',
      'Automatisch versturen staat uit voor de e-mailcampagne tot de wachtrij nagelopen is.',
    ],
  },
  {
    version: '1.119.0',
    date: '2026-09-23T14:05:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Antwoorden in outreach werden na 255 tekens afgekapt',
    summary:
      'Microsoft leverde alleen de eerste 255 tekens van een antwoord. Dat stond niet alleen halverwege afgebroken in de tab, het ging ook zo naar de beoordeling die bepaalt of iemand nog een opvolgmail krijgt.',
    changes: [
      'De scan haalt voortaan per antwoord de volledige tekst op, zonder de geciteerde keten eronder.',
      'De beoordeling leest die volledige tekst, en de samenvatting in de lijst ook.',
      'Nieuwe knop "Afgekapte antwoorden herstellen" voor de 49 antwoorden die al binnen waren.',
      'Die herstelactie verandert geen statussen. Een deel is met de hand afgehandeld en dat werk mag niet overschreven worden; wijkt de nieuwe beoordeling af, dan komt de prospect in de lijst voor handwerk.',
    ],
  },
  {
    version: '1.118.0',
    date: '2026-09-23T09:30:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feature',
    title: 'LinkedIn-advertenties onder Marketing',
    summary:
      'Een tab waar je de export uit Campaign Manager in sleept en ziet wat de advertenties opleveren, met de advertentietekst erbij zodat je ziet welke boodschap werkt.',
    changes: [
      'Besteding, vertoningen, kliks, CTR en kosten per klik over 7, 28 of 90 dagen, of alles.',
      'Verloop over tijd en een tabel per advertentie, gesorteerd op besteding.',
      'Meerdere bestanden tegelijk mag. Voor opslaan zie je eerst wat er gaat gebeuren.',
      'Hetzelfde bestand twee keer uploaden telt niets dubbel: regels met dezelfde datum en advertentie worden overschreven.',
      'Een leeg rapport krijgt een andere melding dan een onleesbaar bestand. Leeg is normaal zodra een campagne in die periode niets uitleverde.',
    ],
  },
  {
    version: '1.117.0',
    date: '2026-09-22T12:32:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Excel-restanten uit namen bij het importeren',
    summary:
      'Bij 74 contacten stond _x000D_ achter de achternaam. Zo schrijft Excel een regeleinde weg; je ziet het niet in een spreadsheet en wel in elke mail die je daarna stuurt.',
    changes: [
      'De importscripts halen die codes er voortaan uit en melden hoeveel cellen zijn opgeschoond.',
      'De bestaande contacten zijn rechtgezet.',
    ],
  },
  {
    version: '1.116.0',
    date: '2026-09-18T15:10:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feature',
    title: 'Opens en kliks als kolom per prospect',
    summary:
      'Zoals op de campagnepagina: twee kolommen met het aantal opens en kliks per persoon, in plaats van een labeltje dat alleen zei dat het gebeurd was.',
    changes: [
      'Het labeltje is vervallen; de kolommen zeggen hetzelfde maar met het aantal erbij.',
      'Alleen bij een e-mailcampagne. Bij LinkedIn vallen de kolommen weg, want een DM kent geen opens of kliks.',
    ],
  },
  {
    version: '1.115.0',
    date: '2026-09-18T11:50:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feature',
    title: 'Opens en kliks zichtbaar in de Outreach-tab',
    summary:
      'De webhook legde ze al vast sinds september, maar er keek niemand naar. Nu staan ze als tegel, als filter en als label bij de prospect, en in de popup per bericht.',
    changes: [
      'De cijfers waren er al: 634 verstuurd, 605 afgeleverd, 274 geopend en 47 geklikt. Er was alleen geen scherm dat ze toonde.',
      'Geklikt weegt zwaarder dan geopend, dus bij een prospect die allebei deed toont de lijst de klik.',
      'Alleen bij e-mail. Een LinkedIn-DM kent geen opens of kliks.',
      'Met de kanttekening erbij dat een open met een onzichtbaar plaatje wordt gemeten: mailprogramma\'s die plaatjes blokkeren tellen niet mee en Apple laadt ze juist vooraf voor iedereen. Een klik is wel hard.',
    ],
  },
  {
    version: '1.114.0',
    date: '2026-09-18T11:30:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Per-bedrijf-regel uitzetten kan nu ook echt',
    summary:
      'Die regel op 0 zetten blokkeerde iedereen in plaats van de regel op te heffen. Nu betekent 0 of leeg: geen limiet.',
    changes: [
      'De vergelijking was 0 >= 0 en dus waar voor iedereen. Dat is precies wat je intikt als je de regel wilt uitzetten, en een campagne die stil niets meer verstuurt is een dure manier om daarachter te komen.',
      'De e-mailcampagne Amsterdam 2026 staat nu zonder bedrijfslimiet, zodat meerdere mensen bij hetzelfde bedrijf op dezelfde dag benaderd kunnen worden.',
      'Nieuw importscript voor de aanvullende contactenlijst, dat alleen director- en head-niveau meeneemt en rolaccounts zoals careers@ eruit filtert.',
    ],
  },
  {
    version: '1.113.1',
    date: '2026-09-18T10:45:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Scorecard-trechter compacter en op zijn plek',
    summary:
      'De trechter stond over de volle breedte bovenaan. Hij staat nu in het raster onder Waar komt het vandaan, en de regels zijn zo opgemaakt dat ze in een halve kolom passen.',
    changes: [
      'De opzet met vier kolommen naast elkaar werd in een halve kolom onleesbaar. Nu staan label en aantal op een regel met de balk eronder.',
      'Derde positie in het raster, zodat hij op een breed scherm precies onder Waar komt het vandaan valt.',
    ],
  },
  {
    version: '1.113.0',
    date: '2026-09-18T10:30:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feature',
    title: 'Sessieduur en tijd per pagina',
    summary:
      'Een tegel met de gemiddelde sessieduur, en bij elke pagina hoe lang bezoekers er gemiddeld zijn. Dat zegt meer over een pagina dan het aantal weergaven.',
    changes: [
      'Tijd per pagina wordt gerekend zoals GA4 het zelf doet: betrokken tijd gedeeld door de actieve bezoekers op die pagina.',
      'Duur wordt getoond als 1m 23s in plaats van het kommagetal in seconden dat GA teruggeeft.',
      'Er staat expliciet bij dat GA4 alleen tijd telt als het tabblad op de voorgrond staat. Iemand die leest en wegklikt zonder te scrollen kan op nul uitkomen, dus een lage tijd is een aanwijzing en geen oordeel.',
    ],
  },
  {
    version: '1.112.0',
    date: '2026-09-18T10:20:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feature',
    title: 'Scorecard-trechter in het Analytics-dashboard',
    summary:
      'De scorecard op de website vuurt al vijf gebeurtenissen af, maar niemand keek ernaar. Nu zie je van starten tot doorklikken waar bezoekers afhaken.',
    changes: [
      'Gerekend in bezoekers en niet in gebeurtenissen. Wie twee keer begint is een bezoeker en twee gebeurtenissen; op gebeurtenissen rekenen laat de uitval kleiner lijken dan hij is.',
      'sc_q_answered zit bewust niet in de trechter, want die gaat per vraag af. Iemand die tien vragen beantwoordt zou anders als tien tellen. Het staat apart als losse teller.',
      'Zonder verkeer tonen we niets in plaats van nullen en oneindige percentages.',
      'De startpagina heet nu "/ (homepage)" in plaats van een kale schuine streep, want dat las als een gat in de data.',
      '5 tests op de trechterberekening.',
    ],
  },
  {
    version: '1.111.0',
    date: '2026-09-17T17:45:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feature',
    title: 'Outreach toont wie zich al aangemeld heeft',
    summary:
      'Bij elke prospect staat nu of die zich voor het event heeft ingeschreven, met een tegel en een filter erbij. Dat is preciezer dan wat Analytics kan tonen, want daar zie je alleen aantallen per bron.',
    changes: [
      'Gekoppeld op e-mailadres waar dat kan, en anders op naam. Die tweede is hier onmisbaar: LinkedIn-prospects hebben bij ons geen adres, en wie van baan wisselt meldt zich aan met een ander adres dan waarop wij hem benaderden.',
      'Een naamkoppeling toont een vraagteken en legt in de popup uit dat het adres afwijkt, vaak omdat iemand een nieuwe baan heeft. Een aanwijzing dus, geen bewijs.',
      'Zo kwam Esther van Lunteren boven water: benaderd bij Qbuzz, aangemeld met haar eigen bedrijf.',
      'Lukt het ophalen van de aanmeldingen niet, dan werkt de rest van de tab gewoon door en ontbreekt alleen het label.',
    ],
  },
  {
    version: '1.110.0',
    date: '2026-09-17T17:00:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feature',
    title: 'Aanmeldingen in het Analytics-dashboard, toegerekend aan de bron',
    summary:
      'Niet alleen hoeveel bezoek er kwam, maar hoeveel aanmeldingen het opleverde en waar die vandaan kwamen. De website vuurde die gebeurtenis al af; het dashboard vroeg er alleen niet naar.',
    changes: [
      'Er hoefde niets aan de website te veranderen. Die stuurt bij een geslaagde inschrijving al event_registration mee, uit trackEventRegistration in de website-repo.',
      'Uitgelezen via eventCount met een filter op de gebeurtenisnaam, en niet via keyEvents. Zo hoeft niemand die gebeurtenis in GA4 eerst als sleutelgebeurtenis te markeren, en blijft het werken als die instelling ooit terugdraait.',
      'Nieuwe tegel Aanmeldingen met de vorige periode ernaast, en een kader dat ze toerekent aan bron, medium en campagne.',
      'Samen met de tagging van de outreach betekent dit dat je straks kunt zien of een LinkedIn-DM of een mail de aanmelding bracht.',
    ],
  },
  {
    version: '1.109.0',
    date: '2026-09-17T16:35:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feature',
    title: 'Ook outreach tagt zijn links, per kanaal apart',
    summary:
      'De LinkedIn-DM\'s en de outreach-mails krijgen nu ook utm-tags mee. Daarmee is in de Analytics-tab te zien welk kanaal het bezoek aan de eventpagina bracht.',
    changes: [
      'Drie herkomsten die uit elkaar te houden zijn: campagne (composer), outreach (e-mail) en linkedin (DM). Ze staan op een plek in de code, want deze waarden komen letterlijk in de rapporten en een tikfout levert stilletjes een tweede bron op.',
      'De mediums zijn met opzet termen die Google kent: email en social. Een zelfbedacht medium als dm zou in Niet toegewezen vallen en dan is het kanaaloverzicht stuk. Dat het om een DM gaat staat in utm_content, dat GA met rust laat.',
      'Taggen gebeurt bij het versturen, niet bij het importeren. Anders zou een hernoemde campagne met de oude tags blijven rondlopen.',
      'Raakt precies waar het nog uitmaakt: alle 154 LinkedIn-berichten linken naar de eventpagina en daarvan staan er nog ruim honderd in de wachtrij, en bij e-mail zit de link in bericht 2 dat nog grotendeels moet.',
    ],
  },
  {
    version: '1.108.0',
    date: '2026-09-17T16:00:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feature',
    title: 'De composer tagt links automatisch voor Analytics',
    summary:
      'Links naar onze eigen site krijgen nu utm-tags mee, zodat in de Analytics-tab zichtbaar wordt welke mail het bezoek bracht. Zonder die tags ziet Google verkeer uit een mail als direct verkeer.',
    changes: [
      'Alleen eigen domeinen worden getagd. Een link naar LinkedIn of een nieuwsartikel taggen heeft geen zin en vervuilt andermans statistieken.',
      'Een link die al een utm_source heeft blijft ongemoeid: dan heeft iemand bewust iets ingesteld.',
      'Afmeldlinks, mailto-links, ankers en de merge-tag van Resend worden overgeslagen.',
      'De tags worden toegevoegd voordat de preview wordt opgebouwd, niet pas bij het versturen. Zo tonen preview, test-mail en echte verzending dezelfde links, en staat de getagde versie ook in de opgeslagen campagne.',
      'De campagnenaam wordt de utm_campaign-waarde, teruggevallen op het onderwerp. Uit te zetten met een vinkje. 12 tests.',
    ],
  },
  {
    version: '1.107.1',
    date: '2026-09-17T15:55:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Analytics: de privesleutel in meer vormen accepteren',
    summary:
      'De sleutel wordt nu ook herkend als het hele JSON-bestand is geplakt of als de regeleinden onderweg spaties zijn geworden. Lukt het alsnog niet, dan zegt de melding wat er mis is in plaats van een onleesbare OpenSSL-fout.',
    changes: [
      'Vier vormen worden opgevangen: het volledige JSON-bestand, \\n in plaats van echte regeleinden, aanhalingstekens eromheen, en alles op een regel met spaties.',
      'De foutmelding beschrijft de vorm van de waarde (ontbreekt de BEGIN-regel, staat alles op een regel, is hij te kort) en nooit de inhoud. Zo is het op te lossen zonder dat de sleutel ergens in beeld komt.',
      '5 tests erbij op precies die vormen.',
    ],
  },
  {
    version: '1.107.0',
    date: '2026-09-17T15:30:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feature',
    title: 'Analytics-tab onder Marketing',
    summary:
      'Een dashboard met de belangrijkste cijfers uit Google Analytics 4: sessies, bezoekers, waar het verkeer vandaan komt, welke campagnes het brachten en de best bezochte pagina\'s, telkens met de vorige periode ernaast.',
    changes: [
      'Zonder nieuwe dependency. De googleapis-bibliotheek kan dit ook maar sleept tientallen megabytes mee voor twee HTTP-aanroepen; een serviceaccount-token is een zelf ondertekende JWT en dat is met Node\'s eigen crypto een handvol regels.',
      'Ook geen grafiekbibliotheek: een lijn over de tijd en een balkje per rij zijn met gewone SVG een paar regels.',
      'Bewust geen kopie van GA. Dit beantwoordt de vraag die je in het CRM stelt: komt er bezoek, waar komt het vandaan, en welke uiting bracht het.',
      'Een 403 van Google wordt vertaald naar de echte oorzaak. Dat is bijna nooit de sleutel maar de toegang: het serviceaccount moet als Viewer op de property staan.',
      'Vereist GA_PROPERTY_ID, GA_CLIENT_EMAIL en GA_PRIVATE_KEY in de Vercel-omgeving. Ontbreken die, dan legt de tab uit wat er nog moet gebeuren in plaats van een foutmelding te tonen.',
    ],
  },
  {
    version: '1.106.0',
    date: '2026-09-17T09:40:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feature',
    title: 'Naam en e-mailadres aanpassen in de outreach-popup',
    summary:
      'Na een bounce klopt vaak de schrijfwijze niet of is het adres veranderd. Dat zet je nu recht met de knop Bewerk in de contactpopup, zonder de hele lijst opnieuw te importeren.',
    changes: [
      'Het e-maildomein wordt automatisch meegeschreven. Dat is afgeleide data die elders echt gebruikt wordt, voor het koppelen van antwoorden en voor de regel van maximaal zoveel per bedrijf per week; blijft het oude domein staan, dan wijst het naar het vorige bedrijf.',
      'Een adres dat al in deze campagne voorkomt wordt geweigerd met een leesbare melding in plaats van een databasefout. Dezelfde uiting mag niet twee keer bij iemand aankomen.',
      'Bij een e-mailcampagne is een leeg adres niet toegestaan, bij een LinkedIn-campagne wel.',
      'De wijziging raakt alleen deze campagne, niet het contact in het CRM. Dat staat er ook bij.',
      'Wissel je van persoon in de keuzelijst terwijl je aan het bewerken bent, dan klapt het formulier dicht: anders sla je de naam van de vorige persoon op bij deze.',
    ],
  },
  {
    version: '1.105.0',
    date: '2026-09-14T11:30:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feature',
    title: 'Knop Bekijk tekst in de Outreach-tab',
    summary:
      'De berichttekst zat alleen achter een klik op een rij in de lijst. Er staat nu een knop in de verzendbalk die de popup opent, met een keuzelijst om door de prospects te bladeren.',
    changes: [
      'Anders dan bij een campagne heeft elke outreach-prospect zijn eigen tekst, dus een keuzelijst is hier geen luxe maar de kern: zonder die lijst zie je de tekst van een willekeurige persoon.',
      'De keuzelijst zit in de bestaande popup, dus je kunt ook vanuit een aangeklikte rij doorbladeren zonder te sluiten. De lijst volgt je filters, dus filter je op Onbeantwoord, dan blader je alleen daar doorheen.',
      'De volgorde en het bedrijf staan in de keuzelijst, zodat je ziet wie er als eerste aan de beurt is.',
    ],
  },
  {
    version: '1.104.0',
    date: '2026-09-14T09:20:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feature',
    title: 'De verstuurde tekst staat nu bij de campagne',
    summary:
      'Klik je een campagne open, dan zie je boven de ontvangerslijst de mail zoals hij eruitzag, met onderwerp, afzender en de tekst zelf.',
    changes: [
      'De opgeslagen tekst is het sjabloon met {{first_name}} erin, terwijl de ontvanger de ingevulde versie kreeg. Daarom kies je een ontvanger en wordt de tekst voor die persoon ingevuld, met dezelfde functie als het verzendendpoint gebruikt.',
      'Voor die invulling worden nu ook de functie en de bedrijfsnaam van het contact opgehaald, anders zou de preview gaten laten zien waar de ontvanger gewoon zijn bedrijfsnaam las.',
      'Er staat expliciet bij dat de handtekening en de afmeldlink pas bij het versturen worden toegevoegd en dus niet in deze opgeslagen tekst zitten. Dat is niet te reconstrueren uit wat we bewaren.',
      'Het blok is in te klappen, want meestal kom je voor de cijfers.',
    ],
  },
  {
    version: '1.103.2',
    date: '2026-09-11T17:50:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Weekendcheck valt nu dicht in plaats van open',
    summary:
      'De weekendcontrole liet door als de weekdag niet te bepalen was, en een onbekende tijdzone liet de hele cron klappen. Allebei omgedraaid naar de veilige kant.',
    changes: [
      'Alleen maandag tot en met vrijdag laat door; alles wat daar niet aantoonbaar aan voldoet houdt tegen. Een gemiste run haal je de volgende dag in, een berichtenreeks op zondagochtend vanaf iemands eigen account niet.',
      'Een onbekende tijdzone gooide een fout die de cron zou laten falen. Nu wordt die opgevangen en houdt de verzending stil.',
      'Twee tests erbij die dit vastleggen.',
    ],
  },
  {
    version: '1.103.1',
    date: '2026-09-11T17:05:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Verzendvenster op 09:00 tot 17:00 Amsterdamse tijd',
    summary:
      'Het venster stond op een vast UTC-rooster en liep daarmee tot 19:00 in de zomer. Nu staat de grens in lokale tijd, dus hij klopt ook na de overgang naar de wintertijd.',
    changes: [
      'Vercel-cron kent alleen UTC. Een vast rooster zou met de zomertijd een uur verschuiven en in de winter vanaf acht uur s ochtends gaan sturen. De cron draait daarom ruimer en de echte grens zit in de code, via de tijdzone Europe/Amsterdam.',
      'Weekend wordt ook in lokale tijd gecontroleerd, niet alleen door het cron-rooster.',
      'Tests prikken bewust op beide kanten van de zomertijd, in september en in december.',
    ],
  },
  {
    version: '1.103.0',
    date: '2026-09-11T16:45:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feature',
    title: 'Automatisch versturen: de dagcap wordt over de dag uitgesmeerd',
    summary:
      'Zet je automatisch versturen aan, dan gaan er elke 20 minuten een paar berichten uit tot de dagcap vol is, op werkdagen tussen 09:00 en 19:00. Geen klikken meer en niet zelf bijhouden wanneer er weer ruimte is.',
    changes: [
      'Eén klik kan de dagcap niet halen: bij LinkedIn zit er 12 tot 25 seconden tussen twee berichten, dus 30 stuks is negen minuten en een functie mag er vijf draaien. Vandaar een cron in plaats van een grotere batch.',
      'De portiegrootte is de resterende dagruimte gedeeld door het aantal resterende momenten, met een bovengrens van 4 per keer. Zo loopt het gelijk op met de dag en haalt het zichzelf in na een gemiste run, zonder aan het eind alles ineens te dumpen.',
      'De verzendlogica is uit het endpoint gehaald naar api/_lib/outreach-runner.js, zodat de knop en de cron letterlijk dezelfde code draaien. Daar zit de claim-dan-verstuur-volgorde die een dubbel bericht onmogelijk maakt, en die hoort maar op een plek te staan.',
      'Staat standaard uit en is per campagne aan te zetten. Campagne op paused blijft de killswitch, ook voor de cron. 9 tests op de doseerlogica.',
      'Het cron-rooster IS het verzendvenster: buiten werkdagen en kantooruren draait hij niet, want berichten om drie uur s nachts vallen op.',
    ],
  },
  {
    version: '1.102.0',
    date: '2026-09-11T16:15:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feature',
    title: 'Zichtbaar hoeveel ruimte er nog is in de dag- en weekcap',
    summary:
      'Na een batch van 10 bij een dagcap van 30 was nergens te zien of er nog ruimte was. Dat staat nu in de verzendbalk, zonder dat je er een dry-run voor hoeft te doen.',
    changes: [
      'Twee tellers bij Verzenden: vandaag X van de dagcap met de resterende ruimte, en bij een weekcap hetzelfde voor de week. Rollende vensters, precies zoals het verzendendpoint telt.',
      'Bij LinkedIn staat eronder hoeveel klikken er nog nodig zijn. Er loopt niets door op de achtergrond: een klik stuurt maximaal 10, met tientallen seconden ertussen, en de rest van de dagcap vraagt dus een volgende klik.',
      'Is de cap bereikt, dan kleurt de teller oranje in plaats van dat de knop stil niets doet.',
    ],
  },
  {
    version: '1.101.3',
    date: '2026-09-11T15:55:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Stop outreach vult geen reden meer in, en de knoppen hebben kleur',
    summary:
      'Het redenveld stond voorgevuld met \'niet meer werkzaam bij dit bedrijf\'. Liet je dat staan, dan werd die aanname vastgelegd bij een prospect waar het vaak niet over ging.',
    changes: [
      'Het redenveld is leeg en optioneel. Vul je niets in, dan wordt er ook niets vastgelegd.',
      'De regel Gestopt: <reden> onder de naam is weg; de statusbadge rechtsboven zegt al dat iemand gepauzeerd is.',
      'Stop outreach is rood en Hervat outreach groen, dezelfde kleuren als de statussen elders in de tab, zodat een knop leest als wat hij doet.',
      'De ene prospect waar die aanname al was weggeschreven is opgeschoond; de status blijft gepauzeerd.',
    ],
  },
  {
    version: '1.101.2',
    date: '2026-09-11T15:35:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Afkoelperiode blokkeerde de naverzending zonder uitweg',
    summary:
      'Iemand die naar een nieuw adres is verhuisd telde als recent gemaild, want de afkoelperiode gaat op de contactpersoon en niet op het adres. De melding verwees naar een vinkje dat op dat moment niet meer op het scherm stond.',
    changes: [
      'Er staat nu een knop Toch versturen in het resultaat, die de afkoelperiode overslaat. Die haalt eerst opnieuw op wie de mail al gehad heeft, zodat bij een gedeeltelijke verzending niemand een tweede mail krijgt.',
      'De melding legt nu ook uit waarom het gebeurt, in plaats van te verwijzen naar een vinkje dat er niet meer is.',
      'De selectieregels staan nu als losse functie met 5 tests. Dit stukje ging al een keer mis door op de persoon te kijken in plaats van op het adres.',
    ],
  },
  {
    version: '1.101.1',
    date: '2026-09-11T15:05:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Add to campaign keek naar de persoon in plaats van naar het adres',
    summary:
      'De check of iemand de mail al gehad had, matchte op contactpersoon. Juist in het geval waar dit scherm voor bestaat is dat dezelfde persoon met een nieuw adres, dus viel die ten onrechte af en bleef de verstuurknop uit.',
    changes: [
      'De dubbelcheck kijkt nu alleen naar het e-mailadres. Het adres bepaalt of een mail is aangekomen, de persoon niet: op het oude adres bouncede hij, het nieuwe heeft hem nooit gehad.',
      'De verstuurknop bleef uit omdat er na die check niemand overbleef. Onderin staat nu waarom hij uit staat.',
      'De laadvlag van de controle kon blijven hangen als het scherm tussentijds van campagne wisselde, wat de knop voorgoed uitschakelde zonder zichtbare fout.',
    ],
  },
  {
    version: '1.101.0',
    date: '2026-09-11T14:40:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feature',
    title: 'Add to campaign stuurt de mail van een bestaande campagne',
    summary:
      'Iemand die de campagnemail alsnog moet krijgen, bijvoorbeeld een vervanger na een bounce, voeg je nu toe vanuit de contactentab. De mail komt uit de campagne zelf, dus die persoon krijgt letterlijk dezelfde uiting als de rest.',
    changes: [
      'Verstuurt via marketing-send met het id van de BESTAANDE campagne, dus de verzending landt als campaign_sends-rij onder diezelfde campagne en de statistieken, de webhook en de bounceafhandeling blijven kloppen.',
      'Nieuwe append-stand op marketing-send. Zonder die stand zou een naverzending recipient_count van 383 naar 1 zetten en sent_at naar vandaag, en daarmee de rapportage van die campagne wissen. Nu telt hij alleen op bij het aantal ontvangers.',
      'Wie al een verzending onder deze campagne heeft, valt er automatisch uit, op contact en op adres. Dezelfde uiting mag nooit twee keer bij iemand aankomen.',
      'De afkoelperiode van 5 dagen is met een vinkje te negeren, want voor een vervanger die deze mail nog nooit gehad heeft is die periode meestal niet bedoeld.',
    ],
  },
  {
    version: '1.100.0',
    date: '2026-09-11T14:10:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feature',
    title: 'Weekcap op outreach, LinkedIn naar 30 per dag',
    summary:
      'LinkedIn rekent per week: voor een premium account ligt de grens rond 150 berichten aan eerstegraads connecties. De LinkedIn-campagne staat nu op 30 per dag met 150 per week als harde grens.',
    changes: [
      'Een dagcap alleen is hier geen bescherming. 30 per dag lijkt binnen 150 te blijven, maar dat geldt alleen bij vijf verzenddagen; zeven dagen achter elkaar is 210. Daarom een echte weekcap in plaats van vertrouwen op niet-versturen in het weekend.',
      'Rollende week, net als de dagcap een rollend etmaal is. Een kalenderweek zou 150 op zondagavond gevolgd door 150 op maandagochtend toestaan.',
      'De dry-run en de kopregel tonen de weekstand, en de reden voor overslaan maakt nu onderscheid tussen dagcap, weekcap en batchlimiet.',
      'NULL = geen weeklimiet, dus de e-mailcampagnes veranderen niet. 4 tests erbij.',
    ],
  },
  {
    version: '1.99.0',
    date: '2026-09-11T13:55:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feature',
    title: 'Add to campaign: iemand alsnog in een lopende outreachcampagne zetten',
    summary:
      'Na een bounce blijkt vaak dat iemand ergens weg is. Is die persoon bij het nieuwe bedrijf juist interessant, dan zet je hem nu vanuit de contactentab alsnog in de campagne, met een knop in de selectiebalk.',
    changes: [
      'Werkt voor een of meer geselecteerde contacten, en voor beide kanalen: e-mail en LinkedIn-DM.',
      'De tekst is het lastige deel, want elke outreachtekst is met de hand per bedrijf geschreven. Staat er al iemand van hetzelfde bedrijf in de campagne, dan wordt die tekst als startpunt overgenomen met de aanhef vervangen door {{voornaam}}. Anders begin je leeg. Je leest en bewerkt altijd zelf voordat er iets wordt weggeschreven.',
      'De samenvoeging van {{voornaam}} en {{bedrijf}} gebeurt bij het opslaan, niet bij het versturen. De verzendkant stuurt de tekst zoals hij in de rij staat, dus wat je in de outreachtab ziet is exact wat de prospect leest.',
      'Overgeslagen met reden: al in de campagne, geen adres (of geen profiel bij LinkedIn), do-not-email, en inactief of former. Dat laatste omdat de oude rol juist het probleem is dat je aan het oplossen bent.',
      'Handmatig toegevoegde mensen krijgen tier top. Zonder tier zouden ze achter de hele lijst aansluiten en de campagne waarschijnlijk niet meer halen.',
    ],
  },
  {
    version: '1.98.1',
    date: '2026-09-11T13:20:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Stopknop bovenaan, en geen dubbele antwoorden meer',
    summary:
      'De stopknop stond onder het mailvoorbeeld en was daardoor niet te vinden; die staat nu direct onder de naam. En elk antwoord kwam sinds de mailboxbrede scan dubbel in de historie te staan.',
    changes: [
      'Stop outreach staat nu boven de berichten in plaats van eronder. Het is de uitweg als blijkt dat iemand er niet meer werkt, en daar scrol je niet eerst een mailvoorbeeld voor door.',
      'Graph geeft een bericht een NIEUW id zodra het naar een andere map verhuist. De dubbelcheck stond alleen op dat id, dus een gearchiveerd antwoord werd bij de volgende scan opnieuw vastgelegd. Nu ontdubbelen we ook op internetMessageId, dat vastligt bij het opstellen van de mail en nooit verandert.',
      'Binnen een scan wordt een bericht ook maar een keer geteld, want dezelfde mail kan in twee mappen liggen.',
      'De 5 dubbele regels van vandaag zijn opgeruimd (sql/data_fix_outreach_dubbele_inbound_2026-09-11.sql).',
    ],
  },
  {
    version: '1.98.0',
    date: '2026-09-11T13:00:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'De scan leest de hele mailbox, niet alleen de Inbox',
    summary:
      'Antwoorden die Marco al had gelezen en opgeruimd waren onzichtbaar voor de scan. Daardoor bleef een prospect op bericht 1 verstuurd staan met de opvolgmail nog ingepland, terwijl er allang een out-of-office was binnengekomen.',
    changes: [
      'Nieuwe getMailboxMessagesSince() leest over alle mappen heen, inclusief Archief en Verwijderde items. Een antwoord dat iemand heeft weggegooid is nog steeds een antwoord.',
      'Het datumfilter doet Graph nu zelf, dus we halen niet eerst honderden oude berichten op om ze daarna weg te gooien.',
      'Zo kwam het aan het licht: de drie antwoorden van 10 september werden die middag nog gevonden, alles van 11 september niet meer. De scan van 12:20 vond nul kandidaten terwijl er die ochtend een out-of-office binnen was gekomen.',
    ],
  },
  {
    version: '1.97.0',
    date: '2026-09-11T12:45:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feature',
    title: 'Stop outreach vanuit de contactpopup',
    summary:
      'Blijkt uit een antwoord dat iemand er niet meer werkt, dan zet je die persoon nu met een knop stil, met de reden erbij. Omkeerbaar, want een vergissing moet je kunnen terugdraaien.',
    changes: [
      'Stoppen zet de prospect op gepauzeerd met de ingevulde reden en haalt de vervolgactie weg. Bewust geen nieuwe status: gepauzeerd is precies wat de verzendselectie al overslaat en staat al in de filters.',
      'Hervatten zet terug op de stap waar iemand stond, afgeleid uit wat er echt verstuurd is. Zonder die afleiding zou iemand die al een bericht kreeg terugvallen op klaar-om-te-sturen en het nog een keer krijgen.',
      'De popup houdt de status nu zelf bij, anders bleef er na het stoppen gewoon Bericht 1 verstuurd staan tot je de lijst herlaadde.',
    ],
  },
  {
    version: '1.96.1',
    date: '2026-09-11T12:20:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Antwoord zonder classificatie raakte de prospect niet',
    summary:
      'Een binnengekomen antwoord waarvan de AI-classificatie niets bruikbaars opleverde werd wel vastgelegd, maar de prospect bleef onaangeraakt: geen antwoorddatum, niet zichtbaar als Onbeantwoord, en de opvolgmail stond nog gewoon ingepland. Dat trof twee out-of-office-antwoorden van 10 september.',
    changes: [
      'outreach-classify.js stopt niet meer bij een lege classificatie. De prospect krijgt nu de hold die er altijd voor bedoeld was: status ongemoeid, opvolging vervalt, gemarkeerd als handmatig te checken. Liever een opvolgmail te weinig dan een naar iemand die al geantwoord heeft.',
      'De twee prospects van 10 september zijn hersteld (sql/data_fix_outreach_unclassified_2026-09-11.sql).',
      '2 tests erbij op de hold-regel.',
    ],
  },
  {
    version: '1.96.0',
    date: '2026-09-11T12:30:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feature',
    title: 'LinkedIn-outreach spreidt over bedrijven',
    summary:
      'Er gaan niet langer meerdere mensen van hetzelfde bedrijf achter elkaar een DM van Marco krijgen. De bestaande per-bedrijf-regel telt bij LinkedIn op de bedrijfsnaam in plaats van op het e-maildomein, dat daar niet bestaat.',
    changes: [
      'companyKey() normaliseert de bedrijfsnaam: leestekens en rechtsvorm eraf, zodat KPN, K.P.N. en KPN B.V. dezelfde emmer zijn. Verder gaan dan dat doen we bewust niet, want twee echt verschillende bedrijven samenvoegen laat iemand onterecht liggen.',
      'Bij LinkedIn telt de regel over een rollend etmaal in plaats van een week. KPN heeft 13 mensen in de lijst; met 2 per week zouden er maar 6 voor het event bereikt worden, met 2 per dag is dat bedrijf in een week rond en krijgen er nooit drie op dezelfde dag een bericht.',
      '4 nieuwe tests, waaronder de regel dat contacten zonder bedrijfsnaam elkaar niet blokkeren (leeg betekent onbekend, niet allemaal hetzelfde bedrijf).',
    ],
  },
  {
    version: '1.95.1',
    date: '2026-09-11T12:10:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'LinkedIn-lijst geimporteerd: 154 contacten klaar',
    summary:
      'De netwerkanalyse van Marco staat in de campagne "Amsterdam 2026 LinkedIn" (draft, dagcap 20). Wie ook in de e-mailcampagne staat krijgt gewoon een DM: een persoonlijk bericht aan een bestaande connectie staat los van een koude mail.',
    changes: [
      'Het importscript gebruikt geen PostgREST-upsert meer. Het conflictdoel was een partiele index op een expressie en daar kan ON CONFLICT niet naar verwijzen (42P10). Nu bepaalt het script zelf wat nieuw is; de index blijft het vangnet tegen dubbelen.',
      '--pause-email-duplicates is vervallen (dat raakte de lopende e-mailcampagne aan). Daarvoor in de plaats --skip-email-duplicates, dat alleen de LinkedIn-campagne pauzeert en standaard uit staat.',
      '--overwrite raakt bij bestaande rijen alleen de tekst en de volgorde aan, nooit de status: dat zou een al verstuurd bericht weer op klaar-om-te-sturen zetten.',
      'Geimporteerd: 154 contacten, 27 tier A, 43 tier B, 84 tier C, allemaal met tekst en profiel-URL, geen dubbelen.',
    ],
  },
  {
    version: '1.95.0',
    date: '2026-09-11T11:50:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feature',
    title: 'Outreach verstuurt nu ook LinkedIn-berichten',
    summary:
      'De verzendkant kent het kanaal van de campagne: e-mail gaat via Resend, LinkedIn via een DM met Unipile vanaf het account van de afzender. De Outreach-tab past zich aan en laat weg wat bij een DM niet bestaat.',
    changes: [
      'api/outreach-send.js: vertakt op het kanaal, maar de claim-dan-verstuur-volgorde blijft ongewijzigd. Bij LinkedIn maximaal 10 per aanroep, 12 tot 25 seconden ertussen en een tijdsbudget van 4 minuten, zodat de functie netjes stopt in plaats van halverwege afgekapt te worden (een afgebroken run laat claims achter zonder verstuurd bericht).',
      'Geen tweede bericht via LinkedIn: een ongevraagde herinnering aan iemand die niet reageerde is precies het gedrag waar accounts op beperkt worden, en er staat ook geen tweede tekst in de lijst.',
      'De per-bedrijf-regel telt op e-maildomein en doet bij LinkedIn dus niets; de dagcap en de harde stop werken daar wel gewoon.',
      'De Unipile provider_id wordt na de eerste verzending bewaard. Elke profielopvraag telt als een echte profielweergave, dus dat scheelt bij 150 mensen de helft van de acties op het account.',
      'Outreach-tab: kanaallabel, geen inboxscan bij een DM (antwoorden lees je in de Comms-lane), geen bericht 2 en geen bounce-tegel, en de preview toont platte tekst in plaats van een e-mailvoorbeeld.',
      '13 nieuwe tests op de selectieregels van het LinkedIn-kanaal.',
    ],
  },
  {
    version: '1.94.0',
    date: '2026-09-11T10:40:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feature',
    title: 'Outreach kan nu ook via LinkedIn (fundament)',
    summary:
      'De outreach-module kent nu een kanaal: e-mail via Resend of een LinkedIn-DM via Unipile. Dit is de basis voor de 154 persoonlijke berichten uit Marco\'s netwerkanalyse voor het event van 6 oktober. De verzendkant en de tab volgen; hiermee staan het schema en de import klaar.',
    changes: [
      'Schema: channel op campagne, prospect en bericht; email mag leeg zijn bij een LinkedIn-prospect; uniek profiel per LinkedIn-campagne (sql/schema_outreach_linkedin_2026-09-11.sql).',
      'Bewust dezelfde tabellen als e-mail, zodat de statemachine, de dagcap, de harde stop en de claim-dan-verstuur-idempotentie niet gedupliceerd hoeven te worden. Alleen de verzendweg verschilt.',
      'scripts/import-linkedin-outreach.py: importeert de netwerkanalyse, leidt tier A/B/C af, zet de volgorde op tier en bewaart de berichttekst per persoon. Dry-run is de standaard.',
      'Kruisregel tegen dubbel benaderen: wie al een mail kreeg uit Amsterdam 2026 krijgt geen DM, en wie nog in de e-mailwachtrij staat wordt gemeld in plaats van stilzwijgend dubbel benaderd.',
      'Dagcap staat standaard op 20 per dag, een zesde van de e-mailcap. LinkedIn beperkt accounts die in korte tijd veel DM\'s sturen en dat account is niet vervangbaar.',
    ],
  },
  {
    version: '1.93.0',
    date: '2026-09-09T16:57:47Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feature',
    title: 'Outreach: Resend-bounces en spamklachten komen nu in de app terecht',
    summary:
      'De Resend-webhook werkt nu ook de outreach-tabellen bij. Een hard gebounced adres wordt automatisch op bounced gezet en de opvolgmail vervalt; een spamklacht zet de prospect op afgemeld en ook op do_not_email in het CRM. Dit gat kwam boven water bij de eerste echte batch: 5 van 25 bouncede, en de app wist daar niets van.',
    changes: [
      'marketing-webhook.js: outreach-events worden afgehandeld VOOR de campaign_sends-lookup, want outreach-mails hebben geen campaign_sends-rij en vielen dus in de unknown-message-id-return.',
      'api/_lib/outreach-webhook-lib.js: pure beslislogica met 13 tests. Een tijdelijke bounce raakt de prospect niet aan (het adres kan morgen werken), een permanente wel. Bij een onbekend bouncetype geldt permanent, want doorgaan met mailen naar een dood adres schaadt de domeinreputatie terwijl een onterecht gestopte prospect zichtbaar en handmatig te herstellen is.',
      'Opens en clicks worden op het outreach-bericht geteld zonder de status te raken.',
      'Eenmalige datacorrectie: de 5 bounces uit de eerste batch op bounced gezet en hun opvolgmail van 15/16 september verwijderd.',
    ],
    files: [
      'api/marketing-webhook.js',
      'api/_lib/outreach-webhook-lib.js (new)',
      'api/_lib/outreach-webhook-lib.test.js (new)',
      'VERSION',
      'package.json',
      'src/bd/changelog.js',
    ],
    gitTag: 'v1.93.0',
  },
  {
    version: '1.92.1',
    date: '2026-09-09T16:15:51Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Outreach: scantijd per campagne, anders kon bericht 2 op een verkeerde scan vertrouwen',
    summary:
      'De inboxscan legde zijn tijdstip vast onder een sleutel die alle campagnes deelden. Een scan met de testcampagne geselecteerd matchte alleen tegen testcontacten, maar liet de echte campagne wel als recent gescand zien. Bericht 2 kon daardoor de verse-scan-controle passeren op basis van een scan die nooit naar de echte antwoorden had gekeken.',
    changes: [
      'De scantijd wordt nu per campagne opgeslagen (sleutel inbox:<campagne-id>), zowel bij het schrijven in de tab als bij het lezen in het verzend-endpoint.',
      'Gevolg: een campagne die zelf nog niet gescand is, geldt als niet gescand en blokkeert bericht 2. Dat is de veilige stand.',
    ],
    files: [
      'src/bd/marketing-outreach.jsx',
      'api/outreach-send.js',
      'VERSION',
      'package.json',
      'src/bd/changelog.js',
    ],
    gitTag: 'v1.92.1',
  },
  {
    version: '1.92.0',
    date: '2026-09-09T16:05:12Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feature',
    title: 'Outreach: klikbare statussen, Onbeantwoord, en antwoorden vanuit de detailpagina',
    summary:
      'De statustegels filteren nu de lijst. Er is een weergave Onbeantwoord voor prospects die geantwoord hebben terwijl wij nog niets terugstuurden, en vanuit de detailpagina kun je zelf een antwoord versturen. Dat zet de geautomatiseerde opvolging met bericht 2 stop.',
    changes: [
      'Statustegels zijn knoppen die de lijst filteren; nog een keer klikken zet het filter uit. Tegels gesplitst naar bericht 1 en bericht 2.',
      'Weergave "Onbeantwoord" plus een label "wacht op ons" in de lijst. Bewust GEEN nieuwe DB-status: het is afgeleid uit last_inbound_at en answered_at, omdat "heeft geantwoord" en "wij moeten nog terug" onafhankelijke feiten zijn. Blijft daardoor ook kloppen als iemand twee keer achter elkaar antwoordt. 5 tests.',
      'api/outreach-reply.js: antwoord versturen vanaf de campagne-afzender, met dezelfde 429-backoff. Zet next_action_at op null (opvolging stopt) en answered_at (verdwijnt uit Onbeantwoord). Weigert te sturen naar wie zich afmeldde.',
      'De inboxscan leest nu ook Sent Items, zodat een antwoord dat Marco zelf uit Outlook stuurt ook als beantwoord telt (handover §5, stap 1).',
      'DB: outreach_contact.last_inbound_at en answered_at; de outbound-constraint staat nu een handmatig antwoord zonder stapnummer toe.',
    ],
    files: [
      'sql/schema_outreach_answered_2026-09-09.sql (new)',
      'api/outreach-reply.js (new)',
      'api/outreach-classify.js',
      'src/bd/outreach-match.js',
      'src/bd/outreach-match.test.js',
      'src/bd/marketing-outreach.jsx',
      'VERSION',
      'package.json',
      'src/bd/changelog.js',
    ],
    gitTag: 'v1.92.0',
  },
  {
    version: '1.91.0',
    date: '2026-09-09T15:50:09Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feature',
    title: 'Outreach: mails per contact bekijken, campagne kiezen, en een testcampagne',
    summary:
      'Klik in de Outreach-tab op een contact en je ziet beide mails precies zoals ze aankomen, plus wat er al verstuurd of ontvangen is. Er is een keuzelijst voor de campagne (nodig nu er een aparte testcampagne is) en het cryptische ruitje bij bedrijfsnamen is een leesbaar CRM-label geworden.',
    changes: [
      'Detail-modal per contact: onderwerp en volledige mail in een preview, met tabs voor bericht 1 en 2, wanneer ze verstuurd zijn, en het verloop inclusief classificatie van antwoorden.',
      'De preview gebruikt exact dezelfde renderfunctie als het verzend-endpoint. Daarvoor is die naar src/lib/outreach-html.js verhuisd en importeert api daaruit, zodat een preview nooit kan afwijken van wat er echt uitgaat.',
      'Campagne-keuzelijst in de kop, zichtbaar zodra er meer dan een campagne is.',
      'Het ruitje bij bedrijfsnamen is vervangen door een leesbaar CRM-label (betekent: dit bedrijf staat al als account in het CRM).',
      'Testcampagne "TEST Amsterdam 2026" aangemaakt met een intern adres, apart van de echte campagne zodat de cijfers daarvan niet vervuilen.',
    ],
    files: [
      'src/lib/outreach-html.js (new)',
      'src/bd/marketing-outreach.jsx',
      'api/_lib/outreach-send-lib.js',
      'api/_lib/outreach-send-lib.test.js',
      'VERSION',
      'package.json',
      'src/bd/changelog.js',
    ],
    gitTag: 'v1.91.0',
  },
  {
    version: '1.90.0',
    date: '2026-09-09T15:33:22Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feature',
    title: 'Outreach: verzendkant met dagcap, per-bedrijf-regel en afmeldlink',
    summary:
      'De Outreach-tab kan nu ook versturen. Elke prospect krijgt zijn eigen handgeschreven mail vanaf Marco, met reply-to op hetzelfde adres zodat antwoorden in zijn inbox landen. Dagcap, max 2 per bedrijf per week, harde stopdatum en een killswitch zitten erin, en bericht 2 gaat alleen uit als de inboxscan jonger is dan 12 uur.',
    changes: [
      'api/outreach-send.js: per persoon een mail via Resend transactioneel, met 429-backoff die Retry-After respecteert (wat marketing-send.js mist). Claimt eerst een rij in outreach_message en verstuurt daarna, zodat een crash halverwege nooit een dubbele mail oplevert; de unieke index maakt een tweede claim onmogelijk.',
      'api/_lib/outreach-send-lib.js: pure selectielogica (dagcap over een rollend etmaal, per-bedrijf-regel, harde stop, staleness-rem op bericht 2, volgorde op tier en prio). 32 tests.',
      'Kale URL-linkificatie: alle 474 opvolgteksten bevatten een https-link zonder markdown, die anders als platte tekst zou aankomen.',
      'api/outreach-unsubscribe.js: afmeldlink plus List-Unsubscribe en List-Unsubscribe-Post headers (one-click). Zet de prospect op opted_out en, indien gekoppeld, do_not_email in de CRM. Bewust publiek: de token is de autorisatie.',
      'Tab: dry-run die toont wie er uitgaat en waarom anderen afvallen, verzendknop met bevestiging, en een pauzeer/activeer-schakelaar als killswitch.',
      'Tab: prioriteit-kolom uit de lijst met filter erop.',
      'Geen merkhandtekening onder deze mails: het moet een persoonlijke 1-op-1-mail blijven.',
    ],
    files: [
      'api/outreach-send.js (new)',
      'api/outreach-unsubscribe.js (new)',
      'api/_lib/outreach-send-lib.js (new)',
      'api/_lib/outreach-send-lib.test.js (new)',
      'src/bd/marketing-outreach.jsx',
      'VERSION',
      'package.json',
      'src/bd/changelog.js',
    ],
    gitTag: 'v1.90.0',
  },
  {
    version: '1.89.0',
    date: '2026-09-09T15:18:02Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feature',
    title: 'Outreach-module: tab onder Marketing met inboxscan en replydetectie',
    summary:
      'Nieuwe tab Marketing > Outreach voor de e-mailoutreach van het event Amsterdam (6 okt). Toont de geimporteerde prospects met hun status, en scant met een knop de inbox van de afzender om antwoorden aan prospects te koppelen en te classificeren. Verzenden zit er nog niet in; dat volgt als aparte stap en wordt geblokkeerd zolang de inboxscan verouderd is.',
    changes: [
      'DB: outreach_campaign / outreach_contact / outreach_message / outreach_sync_state, met een unieke index die dubbel versturen van dezelfde stap naar dezelfde prospect op DB-niveau onmogelijk maakt.',
      'scripts/import-outreach-list.py: importeert de lijst (957 rijen, 570 in golf 1, 352 direct verzendbaar), splitst subject/body, en cross-matcht op e-mail en domein tegen contacts en companies zodat bestaande relaties en do_not_email automatisch op paused komen.',
      'src/bd/outreach-match.js: tweetraps matching (afzenderadres zeker, domein alleen flaggen), bounce- en autoreply-herkenning en statusovergangen met een confidence-drempel van 70 procent. 24 tests.',
      'api/outreach-classify.js + api/_lib/outreach-classify-lib.js: classificeert antwoorden met Claude (interested/declined/ooo/referral/bounce), idempotent op het Graph-message-id. 17 tests op de parser.',
      'marketing-outreach.jsx: overzicht, filters, en de inboxscan met een prominente indicator hoe oud de laatste scan is.',
      'Geen Azure-app nodig: de scan gebruikt het bestaande Graph-token van de ingelogde gebruiker.',
      'Het hele team kan scannen, niet alleen de afzender: de scan leest altijd de mailbox van de campagne-afzender, via /me als dat jezelf bent en anders via /users/{afzender} met de nieuwe delegated scope Mail.Read.Shared. Ontbreken de leesrechten, dan komt er geen lege lijst maar een uitleg met de twee stappen om het te regelen.',
    ],
    files: [
      'src/lib/graph.js',
      'src/lib/auth.jsx',
      'sql/schema_outreach_2026-09-09.sql (new)',
      'scripts/import-outreach-list.py (new)',
      'src/bd/outreach-match.js (new)',
      'src/bd/outreach-match.test.js (new)',
      'api/outreach-classify.js (new)',
      'api/_lib/outreach-classify-lib.js (new)',
      'api/_lib/outreach-classify-lib.test.js (new)',
      'src/bd/marketing-outreach.jsx (new)',
      'src/bd/marketing-view.jsx',
      'docs/outreach-handover.md',
      'VERSION',
      'package.json',
      'src/bd/changelog.js',
    ],
    gitTag: 'v1.89.0',
  },
  {
    version: '1.88.0',
    date: '2026-09-09T12:51:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feature',
    title: 'Afbeelding bij een LinkedIn-post in de Content Calendar',
    summary:
      'Een LinkedIn-post kan nu een afbeelding meekrijgen. In de editor van een post staat een veld Afbeelding: uploaden, vervangen of verwijderen. De afbeelding wordt in de Storage-bucket content-images bewaard en bij publicatie door de cron als bijlage met de post meegestuurd via Unipile. Kopieer naar draft neemt de afbeelding mee. In het rapport en op de kalenderkaart zie je dat een post een afbeelding heeft.',
    changes: [
      'content_calendar_items.image_url (nieuwe nullable kolom) + Storage-bucket content-images (publiek leesbaar, uploaden alleen voor ingelogde teamleden). SQL in sql/schema_content_calendar_image_2026-09-09.sql, toegepast via Supabase MCP.',
      'unipile-post.js: createLinkedInPost accepteert imageUrl, haalt de afbeelding op en stuurt hem als attachments-veld mee. Als de afbeelding niet op te halen is, wordt de post NIET zonder afbeelding geplaatst; de cron probeert het de volgende run opnieuw.',
      'content-calendar-execute.js: geeft item.image_url door bij linkedin_post.',
      'content-calendar-view.jsx: veld Afbeelding in de editor (alleen type linkedin_post), thumbnail in het rapport, icoon op de kalenderkaart, image_url mee bij kopieer naar draft.',
      'Nieuwe tests api/_lib/unipile-post.test.js (ophalen, validatie, attachments-veld, geen post zonder afbeelding bij fout).',
    ],
    files: [
      'api/_lib/unipile-post.js',
      'api/_lib/unipile-post.test.js',
      'api/content-calendar-execute.js',
      'src/bd/content-calendar-view.jsx',
      'sql/schema_content_calendar_image_2026-09-09.sql',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.88.0',
  },
  {
    version: '1.87.2',
    date: '2026-09-09T08:20:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feature',
    title: 'Deelnemerslijst toont door wie de gast is uitgenodigd',
    summary:
      'Het inschrijfformulier op de website vraagt nu wie de gast heeft uitgenodigd: Eclectik, Zoom/Workvivo of Other. Het event wordt door twee partijen georganiseerd die het allebei naar hun eigen relaties pushen, dus achteraf wil je weten welke kant een aanmelding vandaan kwam. De waarde staat in de payload; het leesendpoint geeft hem terug als invited_by.',
    changes: [
      'event-registrations-lib.js: invited_by toegevoegd aan shapeRegistration, gelezen uit payload.invitedBy. Inschrijvingen van voor dit veld bestond geven null.',
    ],
    files: [
      'api/_lib/event-registrations-lib.js',
      'api/_lib/event-registrations-lib.test.js',
      'VERSION',
      'package.json',
      'src/bd/changelog.js',
    ],
    gitTag: 'v1.87.2',
  },
  {
    version: '1.87.1',
    date: '2026-09-08T21:00:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Deelnemerslijst toonde verouderde naam, bedrijf en functie van terugkerende inschrijvers',
    summary:
      'Gevonden bij de rooktest op productie. upsertMarketingLead overschrijft bestaande profielvelden nooit, dus een e-mailadres dat al eens op de site was langsgekomen hield de gegevens van dat eerste bezoek. Het leesendpoint las die leadkolommen als eerste, waardoor iemand die zich in juli op de waitlist zette als Head of HR bij bedrijf X en zich nu inschrijft als CPO bij bedrijf Y, als Head of HR bij X op de badgelijst kwam.',
    changes: [
      'event-registrations-lib.js: payload krijgt voorrang op de leadkolom voor full_name, company en role; de leadkolom blijft terugval. Alleen in dit endpoint, want voor de rest van het CRM is de bestaande volgorde juist goed.',
      'Twee tests erbij: payload wint van een gevulde maar verouderde leadkolom, en de leadkolom wint als de payload het veld mist.',
    ],
    files: [
      'api/_lib/event-registrations-lib.js',
      'api/_lib/event-registrations-lib.test.js',
      'VERSION',
      'package.json',
      'src/bd/changelog.js',
    ],
    gitTag: 'v1.87.1',
  },
  {
    version: '1.87.0',
    date: '2026-09-08T20:35:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feature',
    title: 'Leesendpoint /api/event-registrations voor de deelnemerslijst van een event',
    summary:
      'De website stuurt inschrijvingen voor het event van 6 oktober als website-signal met event "event_registered" en de eventSlug in de payload. Dit endpoint haalt die lijst weer op voor de wachtwoordbeveiligde overzichtspagina op eclectik.co. Puur lezend, achter hetzelfde WEBSITE_WEBHOOK_SECRET als het schrijfendpoint.',
    changes: [
      'api/event-registrations.js: GET met verplichte event-slug, geneste select over marketing_lead_activity naar marketing_leads, Cache-Control no-store omdat het persoonsgegevens zijn.',
      'api/_lib/event-registrations-lib.js: slugvalidatie (streng, want de waarde gaat de PostgREST-querystring in) plus vormgeven en ontdubbelen op e-mailadres; PostgREST kent geen DISTINCT ON en een view zou DDL op productie vragen.',
      'Ontwerp: eclectik-website docs/superpowers/specs/2026-09-08-event-amsterdam-2026-design.md, onderdeel 4.',
    ],
    files: [
      'api/event-registrations.js',
      'api/_lib/event-registrations-lib.js',
      'api/_lib/event-registrations-lib.test.js',
      'VERSION',
      'package.json',
      'src/bd/changelog.js',
    ],
    gitTag: 'v1.87.0',
  },
  {
    version: '1.86.1',
    date: '2026-09-07T18:06:27Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Campaign composer: klikbare invoegknoppen voor merge-vars (voorkomt {{first_name}}-typefouten)',
    summary:
      'Een handmatig getypte variabele met een spatie of enkele accolade (bv. "{first name}") bleef letterlijk in de mail staan, omdat renderTemplate alleen exact {{first_name}} herkent. De composer heeft nu invoegknoppen (Voornaam/Achternaam/…) die de juiste token op de cursor plakken, in zowel HTML- als Plain text-modus.',
    changes: [
      'marketing-composer.jsx: "Invoegen"-knoppen boven het body-frame plakken {{first_name}} e.d. exact op de cursor; werkt in beide modi via één gedeelde textarea-ref.',
      'Vervangt de passieve "Variables:"-hint door klikbare knoppen.',
    ],
    files: [
      'src/bd/marketing-composer.jsx',
      'VERSION',
      'package.json',
      'src/bd/changelog.js',
    ],
    gitTag: 'v1.86.1',
  },
  {
    version: '1.86.0',
    date: '2026-09-07T16:03:26Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feature',
    title: 'Campaign composer: handtekening van de afzender meesturen',
    summary:
      'De campaign-composer kan nu de persoonlijke handtekening (Marco/Olivier/Yarmilla) onder de mail plakken - net als de content-kalender al deed. Een vinkje "Handtekening toevoegen" staat standaard aan als je als persoon verstuurt en uit bij Marketing@. Werkt op beide verzendwegen (newsletter/broadcast en transactioneel/test).',
    changes: [
      'senders.js: markeer welke afzenders een handtekening hebben + hasSignature()-helper.',
      'marketing-composer.jsx: toggle "Handtekening toevoegen" (default aan bij een persoon, uit bij Marketing@), volgt de afzenderkeuze; stuurt append_signature mee.',
      'marketing-send.js: plakt de handtekening onder de body (transactioneel + test) via de gedeelde appendSignature.',
      'resend-broadcast.js: plakt de handtekening onder de body vóór sendBroadcast; de verplichte afmeldlink komt er daarna onder (body -> handtekening -> afmeldlink).',
      'Handtekening-HTML blijft server-side (api/_lib/signatures.js) als single source of truth; de preview toont hem niet, de test-mail wel.',
    ],
    files: [
      'src/lib/senders.js',
      'src/bd/marketing-composer.jsx',
      'api/marketing-send.js',
      'api/resend-broadcast.js',
      'VERSION',
      'package.json',
      'src/bd/changelog.js',
    ],
    gitTag: 'v1.86.0',
  },
  {
    version: '1.85.0',
    date: '2026-09-07T15:50:14Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feature',
    title: 'Campaign composer: keuze HTML of Plain text boven het body-frame',
    summary:
      'Boven het linker body-frame kies je nu tussen HTML en Plain text. In plain-text-modus typ je gewone tekst; bij verzenden wordt die omgezet naar nette, veilige HTML (witregels behouden, links klikbaar, {{first_name}} blijft werken). Werkt op alle verzendwegen (newsletter/broadcast, transactioneel en test); geen backend-wijziging.',
    changes: [
      'marketing-composer.jsx: HTML/Plain text-toggle boven het linkerframe; aparte tekst- en HTML-state zodat wisselen niets wist.',
      'Plain text → HTML-conversie met escaping (geen injectie), klikbare http(s)-links en behoud van merge-vars; live-preview toont exact wat verstuurd wordt.',
      '"Open file…" alleen zichtbaar in HTML-modus; verzendknoppen valideren op de actieve body.',
    ],
    files: [
      'src/bd/marketing-composer.jsx',
      'VERSION',
      'package.json',
      'src/bd/changelog.js',
    ],
    gitTag: 'v1.85.0',
  },
  {
    version: '1.84.2',
    date: '2026-09-04T08:50:43Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Funnel: "+ New Lead" - een nieuw record start altijd in Qualify',
    summary:
      'De knop heet nu "+ New Lead" en een nieuw record start altijd als lead in de qualify-lane. De stage-keuze bij aanmaken is weggehaald; je kon eerder direct een "develop-lead" maken die nooit een opportunity werd (onzichtbaar voor alles wat alleen opportunities leest). Promotie naar develop/opportunity gebeurt nu uitsluitend via slepen, met de bestaande atomic lead->opp-promotie.',
    changes: [
      'lane-funnel.jsx: knoplabel "+ New deal" -> "+ New Lead".',
      'new-deal-modal.jsx: stage-keuze verwijderd; sub_status is vast \'qualify\'. Titel/knop -> New Lead / Add lead, met uitleg dat promotie via slepen gaat.',
      'Losse eenmalige DB-migratie (sql/data_promote_develop_leads_2026-09-04.sql) promoveert de twee bestaande develop-leads D-0167 (Zurich) en D-0185 (Sonova) naar opportunities.',
    ],
    files: [
      'src/bd/lane-funnel.jsx',
      'src/bd/new-deal-modal.jsx',
      'sql/data_promote_develop_leads_2026-09-04.sql (new)',
      'VERSION',
      'package.json',
      'src/bd/changelog.js',
    ],
    gitTag: 'v1.84.2',
  },
  {
    version: '1.84.1',
    date: '2026-09-04T08:22:47Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Playbook-cron: interne taken werden stil geweigerd (POST /tasks 400)',
    summary:
      'De playbook-cron voegde interne taken toe met een veld "type" dat niet op de tasks-tabel bestaat; PostgREST weigerde die met een 400 en de fout werd nergens getoond. Nu getagd via de bestaande task_group-kolom, en een mislukte insert wordt gelogd + in de cron-stats gemeld i.p.v. genegeerd.',
    changes: [
      'api/playbook-execute.js: task-insert gebruikt task_group=\'playbook_task\' i.p.v. de niet-bestaande kolom type (oorzaak van de 400).',
      'api/playbook-execute.js: insert-fout wordt nu gecontroleerd, gelogd en als enrollment-fout in stats.errors gemeld (geen silent fail meer).',
    ],
    files: [
      'api/playbook-execute.js',
      'VERSION',
      'package.json',
      'src/bd/changelog.js',
    ],
    gitTag: 'v1.84.1',
  },
  {
    version: '1.84.0',
    date: '2026-09-03T06:44:18Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feature',
    title: 'Account 360: "+ Add comms"-knop bij Recent comms om een note toe te voegen',
    summary:
      'In de Account 360 staat naast de kop "Recent comms" nu een knop "+ Add comms" waarmee je direct een note aan het account toevoegt. Hergebruikt de bestaande note-modal; de note verschijnt meteen in de lijst.',
    changes: [
      'lane-accounts.jsx: "+ Add comms"-actie in de Recent comms-sectiekop (alleen bij een bestaand account) opent de note-modal met dit account voorgeselecteerd.',
      'Hergebruikt CreateNoteModal (comms-rij met channel=\'note\', gekoppeld via company_id); na opslaan volgt een refetch zodat de note direct zichtbaar is.',
    ],
    files: [
      'src/bd/lane-accounts.jsx',
      'VERSION',
      'package.json',
      'src/bd/changelog.js',
    ],
    gitTag: 'v1.84.0',
  },
  {
    version: '1.83.0',
    date: '2026-08-24T11:52:48Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feature',
    title: 'Content Calendar: kopieer uiting naar draft + nooit dezelfde uiting 2x naar 1 contact',
    summary:
      'Je kunt een content-item nu naar een nieuwe draft kopiëren (zelfde tekst, andere doelgroep) - bijvoorbeeld de Glint-mail van vorige week ook naar andere contacten sturen. ' +
      'Een tweede vangnet zorgt dat dezelfde uiting nooit twee keer bij hetzelfde contact aankomt, los van de bestaande 5-dagen-cooldown.',
    changes: [
      'DB: content_calendar_items.origin_item_id koppelt een kopie aan het originele item (de "root"); alle kopieën van dezelfde uiting vormen één familie.',
      'DB: RPC content_family_reached() geeft de contacten die de uiting (root + alle kopieën) al ontvingen - gematcht op contact_id én e-mail. Enige bron van waarheid voor de familie-definitie.',
      'Nieuwe knop "Kopieer naar draft" in de item-modal (ook voor gepubliceerde items): maakt een draft met dezelfde tekst/afzender, met een lege doelgroep en planning.',
      'Publish-cron sluit contacten die de uiting al kregen hard uit (naast opt-in/former/inactief), ook bij drip; aantal overgeslagen wordt gelogd.',
      'Item-modal toont vooraf "N van je selectie kreeg deze uiting al en wordt overgeslagen".',
      'Pure, geteste helper excludeAlreadyReached() (content-calendar-logic.js) voor de uitsluiting.',
    ],
    files: [
      'sql/schema_content_calendar_origin_2026-08-24.sql (new)',
      'src/bd/content-calendar-logic.js',
      'src/bd/content-calendar-logic.test.js',
      'src/bd/content-calendar-view.jsx',
      'api/content-calendar-execute.js',
      'VERSION',
      'package.json',
      'src/bd/changelog.js',
    ],
    gitTag: 'v1.83.0',
  },
  {
    version: '1.82.0',
    date: '2026-08-19T13:56:11Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feature',
    title: 'Content Calendar: e-mail engagement (opens/kliks) in de rapportage',
    summary: 'De rapportage-popup toont per e-mailitem hoeveel ontvangers openden en klikten. Hergebruikt de Resend-webhook + campaign_sends; broadcast-opens/kliks worden nu voor het eerst geteld.',
    changes: [
      'DB: campaigns.content_item_id (harde koppeling) + RPC content_item_engagement(), via Supabase MCP.',
      'send-broadcast.js + content-calendar-execute.js: elke content-verzending wordt aan zijn content-item gekoppeld.',
      'marketing-webhook.js: broadcast-fallback telt opens/kliks van broadcasts (voorheen genegeerd), tolerant voor dubbele ontvanger-rijen.',
      'content-calendar-view.jsx: engagement-blok (geopend/geklikt %) in de rapportage-popup.',
      'Eenmalige backfill voor bestaande content-items (nu no-op: nog geen verstuurde content-mails).',
    ],
    files: [
      'sql/schema_campaigns_content_item_2026-08-19.sql',
      'sql/data_backfill_campaigns_content_item_2026-08-19.sql',
      'api/_lib/send-broadcast.js',
      'api/content-calendar-execute.js',
      'api/marketing-webhook.js',
      'src/bd/content-calendar-view.jsx',
    ],
    gitTag: 'v1.82.0',
  },
  {
    version: '1.81.0',
    date: '2026-08-19T11:35:58Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feature',
    title: 'Content Calendar: rapportage-popup per contentstuk',
    summary: 'Elk kaartje krijgt rechtsboven een 📊-icoon dat een popup opent met pijplijn-status, verzendresultaat en inhoud (gestructureerd + optionele AI-samenvatting). Draait op bestaande data; geen nieuwe tracking.',
    changes: [
      'content-calendar-logic.js: pure itemReport() met waarschuwingsregels (geen datum / verstreken / geen doelgroep / geen ontvanger) + 11 unit-tests.',
      'content-calendar-view.jsx: nieuwe ContentReportModal + 📊-icoon op ItemCard (weekweergave + tray met ongeplande stukken; maandweergave heeft geen kaartjes). Klik op het icoon opent de rapportage, niet de editor.',
      'api/content-summary.js: nieuw endpoint (requireUser-guard, Haiku) voor een AI-samenvatting op verzoek.',
    ],
    files: [
      'src/bd/content-calendar-logic.js',
      'src/bd/content-calendar-logic.test.js',
      'src/bd/content-calendar-view.jsx',
      'api/content-summary.js',
    ],
    gitTag: 'v1.81.0',
  },
  {
    version: '1.80.1',
    date: '2026-08-19T10:49:51Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'change',
    title: 'Content Calendar: Criticus-moderatie uit het CRM gehaald',
    summary: 'De AI-Criticus draait al in de externe Eclectik Content Agent bij het schrijven; de tweede check bij goedkeuren in het CRM voegde niets toe (paste de tekst niet aan, alleen feedback) en is verwijderd.',
    changes: [
      'content-calendar-view.jsx: de moderatie-poortwachter bij het aanzetten van "Goedgekeurd" is weg. Goedkeuren slaat nu direct op, zonder Criticus-tussenstap of "toch goedkeuren"-override.',
      'api/content-moderate.js verwijderd (was het enige aanroeppunt).',
    ],
    files: [
      'src/bd/content-calendar-view.jsx',
      'api/content-moderate.js',
    ],
    gitTag: 'v1.80.1',
  },
  {
    version: '1.80.0',
    date: '2026-08-19T08:03:10Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feature',
    title: 'E-mail: drip-verzending, 5-daagse cooldown + afmeldlink in testmail',
    summary:
      'Cold-outreach e-mails worden nu gedoseerd verstuurd (drip, ~28/uur, instelbaar) ' +
      'om spamdetectie te minimaliseren i.p.v. 470 in één keer. Nieuwe kolom ' +
      'contacts.last_email_date wordt bij elke marketing-mail gezet; contacten die ' +
      '< 5 dagen geleden gemaild zijn worden overgeslagen (anti-spam). De testmail ' +
      'toont nu ook een (voorbeeld-)afmeldlink.',
    changes: [
      'api/content-calendar-execute.js: cold-outreach dript per run (CONTENT_DRIP_PER_RUN, default 7); voortgang in content_calendar_items.sent_emails; item blijft scheduled tot alles verstuurd is.',
      'api/_lib/send-broadcast.js + api/marketing-send.js: 5-daagse cooldown (EMAIL_COOLDOWN_DAYS) o.b.v. contacts.last_email_date; last_email_date wordt na verzending gezet; cooled_down in het resultaat.',
      'api/content-test-email.js: voorbeeld-afmeldlink onderaan de testmail.',
      'DB: content_calendar_items.sent_emails (jsonb) + contacts.last_email_date (date), via Supabase MCP.',
    ],
    files: [
      'api/content-calendar-execute.js',
      'api/_lib/send-broadcast.js',
      'api/marketing-send.js',
      'api/content-test-email.js',
      'sql/schema_content_drip_sent_emails_2026-08-19.sql',
      'sql/schema_contacts_last_email_date_2026-08-19.sql',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.80.0',
  },
  {
    version: '1.79.13',
    date: '2026-08-19T07:02:18Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'improvement',
    title: 'Yarmilla-handtekening: sage-kleur naar #d3e5da',
    summary:
      'De achtergrondkleur van Yarmilla\'s handtekening is aangepast naar de ' +
      'gewenste tint #d3e5da (in zowel de kop-afbeelding als het onderblok).',
    changes: [
      'public/eclectik-email-header-light.png: achtergrond #d3e5da.',
      'api/_lib/signatures.js: THEME_LIGHT.bg = #d3e5da.',
    ],
    files: [
      'public/eclectik-email-header-light.png',
      'api/_lib/signatures.js',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.79.13',
  },
  {
    version: '1.79.12',
    date: '2026-08-19T06:56:54Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feature',
    title: 'E-mail-handtekening: eigen (lichte) versie voor Yarmilla',
    summary:
      'Afzender Yarmilla krijgt een handtekening in haar eigen kleurstelling: ' +
      'sage-groene achtergrond, navy logoletters, teal tagline en het icoon met ' +
      'blauwe lijnen. De module ondersteunt nu themas (donker voor Marco/Olivier, ' +
      'licht voor Yarmilla).',
    changes: [
      'public/eclectik-email-header-light.png: lichte kop (sage bg, navy letters, teal tagline, blauw-lijnen icoon).',
      'api/_lib/signatures.js: THEME_DARK/THEME_LIGHT; personSignature(person, theme); yarmilla@ toegevoegd met het lichte thema.',
    ],
    files: [
      'public/eclectik-email-header-light.png',
      'api/_lib/signatures.js',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.79.12',
  },
  {
    version: '1.79.11',
    date: '2026-08-19T06:48:40Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feature',
    title: 'E-mail-handtekening: eigen versie voor Olivier',
    summary:
      'Afzender Olivier krijgt nu een eigen handtekening (Olivier Arnolds, Chief ' +
      'Marketing Officer, olivier@eclectik.co, persoonlijke LinkedIn) i.p.v. die ' +
      'van Marco. Zelfde logo-kop en LEARN/CONNECT; alleen het naam-blok verschilt.',
    changes: [
      'api/_lib/signatures.js: personSignature() gedeeld; aparte handtekeningen voor marco@ en olivier@ (naam/functie/e-mail/persoonlijke LinkedIn per persoon).',
    ],
    files: [
      'api/_lib/signatures.js',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.79.11',
  },
  {
    version: '1.79.10',
    date: '2026-08-19T06:44:46Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'improvement',
    title: 'E-mail-handtekening: afgeronde hoeken van het blauwe blok',
    summary:
      'Het blauwe blok heeft weer afgeronde hoeken zoals in de eerste versie: ' +
      'de bovenhoeken zijn in de kop-afbeelding gebakken (transparant) en de ' +
      'onderhoeken via CSS afgerond.',
    changes: [
      'public/eclectik-email-header.png: afgeronde bovenhoeken (transparant).',
      'api/_lib/signatures.js: navy-achtergrond alleen op het onderblok; onderhoeken border-radius; kop-cel transparant zodat de ronde hoeken doorkijken.',
    ],
    files: [
      'public/eclectik-email-header.png',
      'api/_lib/signatures.js',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.79.10',
  },
  {
    version: '1.79.9',
    date: '2026-08-18T21:09:21Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'improvement',
    title: 'E-mail-handtekening: volledig logo-icoon met witte lijnen',
    summary:
      'Het volledige logo-icoon (alle vier de cirkels, witte lijnen + foto) staat ' +
      'nu rechts in de kop, i.p.v. alleen de losse bubbel. Wordmark blijft 15% ' +
      'kleiner en de lijn loopt van de E van THRIVE naar de onderste ronding van het icoon.',
    changes: [
      'public/eclectik-email-header.png: volledig icoon (witte lijnen, uit het logo) i.p.v. de losse bubbel.',
    ],
    files: [
      'public/eclectik-email-header.png',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.79.9',
  },
  {
    version: '1.79.8',
    date: '2026-08-18T21:05:28Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'improvement',
    title: 'E-mail-handtekening: complete bubbel + lijn naar onderste ronding',
    summary:
      'De foto-bubbel is nu een volledige cirkel met witte ring (oogde eerder ' +
      'incompleet), en de lijn loopt precies van de E van THRIVE naar de onderste ' +
      'ronding van de bubbel (stopt daar, niet eronderdoor).',
    changes: [
      'public/eclectik-email-header.png: bubbel als volle cirkel met witte ring; lijn van tagline-E naar de onderkant van de bubbel.',
    ],
    files: [
      'public/eclectik-email-header.png',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.79.8',
  },
  {
    version: '1.79.7',
    date: '2026-08-18T20:55:17Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'improvement',
    title: 'E-mail-handtekening: wordmark kleiner, lijn tegen tagline, losse bubbel',
    summary:
      'Kop-afbeelding bijgewerkt: de wordmark is 15% kleiner, de lijn raakt de ' +
      'onderkant van de tagline (de E van THRIVE), en rechts staat alleen de ' +
      'linkerbubbel van het icoon (de ronde foto-bubbel) die op de lijn ligt.',
    changes: [
      'public/eclectik-email-header.png: nieuwe compositie (wordmark -15%, lijn op taglinehoogte, losse foto-bubbel op de lijn).',
    ],
    files: [
      'public/eclectik-email-header.png',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.79.7',
  },
  {
    version: '1.79.6',
    date: '2026-08-18T20:47:41Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'E-mail-handtekening: kop als één afbeelding (wordmark komt nu door)',
    summary:
      'De wordmark bleef in sommige clients wegvallen als losse witte-transparante ' +
      'laag. De kop is nu één samengestelde afbeelding (navy + Eclectik + tagline + ' +
      'lijn + groter icoon dat op de lijn ligt), dus de tekst kan niet meer verdwijnen. ' +
      'Rendert overal betrouwbaar; klikbare links staan er als HTML onder.',
    changes: [
      'public/eclectik-email-header.png: samengestelde kop (2x, 1360px), getoond op 680px.',
      'api/_lib/signatures.js: kop = één <img> (HEADER_URL) i.p.v. losse wordmark/icoon; icoon groter en op de lijn.',
      'Losse eclectik-email-wordmark.png/eclectik-email-icon-blue.png verwijderd.',
    ],
    files: [
      'api/_lib/signatures.js',
      'public/eclectik-email-header.png',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.79.6',
  },
  {
    version: '1.79.5',
    date: '2026-08-18T20:41:01Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'E-mail-handtekening: witte letters altijd zichtbaar + lijn lager',
    summary:
      'De witte wordmark verdween in mailclients die de CSS-achtergrond negeren ' +
      '(o.a. Outlook): witte letters op wit. Nu is de donkere achtergrond via het ' +
      'bgcolor-attribuut afgedwongen, dus altijd zichtbaar. De lijn staat lager ' +
      '(op taglinehoogte) en loopt door tot onder het icoon.',
    changes: [
      'api/_lib/signatures.js: bgcolor-attribuut op de tabel en cellen (Outlook-proof); lijn als border-bottom op taglinehoogte, doorlopend tot onder het icoon.',
    ],
    files: [
      'api/_lib/signatures.js',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.79.5',
  },
  {
    version: '1.79.4',
    date: '2026-08-18T20:33:33Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'improvement',
    title: 'E-mail-handtekening: echte logo-onderdelen (wordmark + blauw icoon)',
    summary:
      'De handtekening gebruikt nu de echte logo-onderdelen uit het aangeleverde ' +
      'bestand: de wordmark "Eclectik" + tagline (merk-font) linksboven, en het ' +
      'cirkel-icoon met de blauwe foto rechts. De lijn loopt onderlangs de tagline ' +
      'naar het icoon. Uitgesneden uit het logo en gehost vanuit public/.',
    changes: [
      'public/eclectik-email-wordmark.png + eclectik-email-icon-blue.png: uit het logo gesneden onderdelen.',
      'api/_lib/signatures.js: wordmark-afbeelding linksboven, lijn onderlangs, blauw icoon rechts (WORDMARK_URL/ICON_URL).',
      'Oude eclectik-email-logo.png/eclectik-email-icon.png verwijderd (niet meer gebruikt).',
    ],
    files: [
      'api/_lib/signatures.js',
      'public/eclectik-email-wordmark.png',
      'public/eclectik-email-icon-blue.png',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.79.4',
  },
  {
    version: '1.79.3',
    date: '2026-08-18T20:21:24Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'improvement',
    title: 'E-mail-handtekening: split-layout + bredere balk',
    summary:
      'De handtekening is opnieuw ingedeeld: "Eclectik" + tagline aan de linkerkant, ' +
      'een lijn naar rechts, en het cirkel-icoon rechts. De donkerblauwe balk is ' +
      'breder (tot 680px). Het icoon staat nu als los, gehost bestand.',
    changes: [
      'api/_lib/signatures.js: split-header (wordmark/tagline links, lijn, icoon rechts); balk max-width 600 -> 680.',
      'public/eclectik-email-icon.png: los wit cirkel-icoon (gehost).',
    ],
    files: [
      'api/_lib/signatures.js',
      'public/eclectik-email-icon.png',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.79.3',
  },
  {
    version: '1.79.2',
    date: '2026-08-18T20:09:02Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'improvement',
    title: 'E-mail-handtekening: ook onder afzender Olivier',
    summary:
      'Marco\'s handtekening hangt nu ook onder afzender Olivier, zodat Olivier ' +
      'kan testen/versturen zonder Marco\'s afzenderadres te gebruiken.',
    changes: [
      'api/_lib/signatures.js: olivier@eclectik.co gekoppeld aan dezelfde handtekening als marco@eclectik.co.',
    ],
    files: [
      'api/_lib/signatures.js',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.79.2',
  },
  {
    version: '1.79.1',
    date: '2026-08-18T20:04:14Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'improvement',
    title: 'E-mail-handtekening: Eclectik-logo toegevoegd',
    summary:
      'Het Eclectik-logo (beeldmerk + wordmark + tagline, wit op transparant) staat ' +
      'nu bovenaan Marco\'s e-mail-handtekening. Gehost vanuit public/ op het CRM-' +
      'domein, dus het laadt in elke mailclient. Vervangt de losse HTML-wordmark.',
    changes: [
      'public/eclectik-email-logo.png: gehost logo-bestand.',
      'api/_lib/signatures.js: LOGO_URL ingevuld; logo-afbeelding als kop i.p.v. tekst-wordmark/tagline (tekst blijft als fallback).',
    ],
    files: [
      'public/eclectik-email-logo.png',
      'api/_lib/signatures.js',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.79.1',
  },
  {
    version: '1.79.0',
    date: '2026-08-18T19:56:56Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feature',
    title: 'Content Calendar: automatische e-mail-handtekening (Marco)',
    summary:
      'Kies je bij een e-mail-item afzender Marco, dan wordt automatisch zijn ' +
      'Eclectik-handtekening onder de mail geplaatst (bij verzending én in de ' +
      'testmail), boven de afmeldlink. E-mail-veilige HTML met echte klikbare ' +
      'links (Services, About, Resources, website, LinkedIn, e-mail). Het merk-' +
      'logo kan later als gehoste afbeelding worden toegevoegd.',
    changes: [
      'api/_lib/signatures.js: nieuwe gedeelde signature-module; per afzender een handtekening (nu Marco). appendSignature() plakt de HTML vóór </body>.',
      'api/content-calendar-execute.js + api/content-test-email.js: handtekening automatisch toegevoegd op basis van from_email.',
      'Logo volgt als gehoste PNG (LOGO_URL in signatures.js) zodra het bestand beschikbaar is.',
    ],
    files: [
      'api/_lib/signatures.js',
      'api/content-calendar-execute.js',
      'api/content-test-email.js',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.79.0',
  },
  {
    version: '1.78.0',
    date: '2026-08-18T19:11:50Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feature',
    title: 'Content Calendar: cold outreach + contact_tags-paging',
    summary:
      'E-mail-items hebben nu een "Cold outreach"-schakelaar: aan negeert de ' +
      'opt-in-eis in de cron (voor koude prospects zoals de Glint-lijst), terwijl ' +
      'afgemelde/do-not-email/inactieve contacten altijd uitgesloten blijven. ' +
      'Ook gefixt: de contact_tags-koppeltabel werd op 1000 rijen afgekapt waardoor ' +
      'de prio-tags 0 leken; die wordt nu volledig gepagineerd geladen.',
    changes: [
      'content-calendar-view.jsx: checkbox "Cold outreach - negeer de opt-in-eis" (alleen e-mail) met waarschuwing; opgeslagen als item.cold_outreach.',
      'api/content-calendar-execute.js: recipientsForItem laat bij cold_outreach de opt-in-filter weg (do_not_email/afgemeld/former/inactief blijven uit).',
      'usePipelineData.js: contact_tags-fetch nu via fetchAllRows() (paging) - loste de "prio-tags tonen 0"-melding op.',
      'DB: kolom cold_outreach op content_calendar_items (Supabase MCP).',
    ],
    files: [
      'src/bd/content-calendar-view.jsx',
      'api/content-calendar-execute.js',
      'src/hooks/usePipelineData.js',
      'sql/schema_content_calendar_cold_outreach_2026-08-18.sql',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.78.0',
  },
  {
    version: '1.77.2',
    date: '2026-08-18T19:06:22Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Contacten >1000 volledig laden (paging)',
    summary:
      'Na de Glint-import (>1000 contacten) kapte de app de contactenlijst af op ' +
      '1000 rijen (Supabase geeft standaard max 1000 per query terug) met de melding ' +
      '"limiet bereikt voor contacts (1000)". Contacten en bedrijven worden nu via ' +
      '.range()-paging volledig geladen, dus alle records zijn weer zichtbaar.',
    changes: [
      'usePipelineData.js: companies + contacts via fetchAllRows() (paging) i.p.v. losse .limit(); FETCH_LIMITS naar 20000; fetchAllRows geëxporteerd.',
      'BDApp.jsx + lane-accounts.jsx: contacts-fetch voor agenda-sync gepagineerd (haalde eerder ook max 1000 op).',
      'lane-reporting.jsx: team-contacten gepagineerd (was .limit(2000), kreeg stil max 1000).',
    ],
    files: [
      'src/hooks/usePipelineData.js',
      'src/bd/BDApp.jsx',
      'src/bd/lane-accounts.jsx',
      'src/bd/lane-reporting.jsx',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.77.2',
  },
  {
    version: '1.77.1',
    date: '2026-08-18T09:38:32Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'improvement',
    title: 'Content Calendar: breder draft-scherm',
    summary:
      'Het detail-/draftscherm is breder (tot 920px) zodat je minder hoeft te ' +
      'scrollen om alles te lezen of een knop te bereiken. Onderwerp en Afzender ' +
      'staan nu naast elkaar, wat een rij scheelt.',
    changes: [
      'content-calendar-view.jsx: modal-breedte min(920px, 95vw) (was 620px), maxHeight 92vh; onderwerp + afzender op één rij (flexwrap op smalle schermen).',
    ],
    files: [
      'src/bd/content-calendar-view.jsx',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.77.1',
  },
  {
    version: '1.77.0',
    date: '2026-08-18T09:18:53Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feature',
    title: 'Content Calendar: afzender kiezen + testmail',
    summary:
      'Bij een e-mail-item kun je nu de afzender kiezen (de vier geverifieerde ' +
      'eclectik.co-adressen) en direct een testmail naar jezelf sturen om de opmaak ' +
      'te controleren. De testmail gaat buiten planning en opt-in om, met de ' +
      'merge-tags ingevuld met een voorbeeldnaam en de links al klikbaar.',
    changes: [
      'content-calendar-view.jsx: afzender-dropdown (gedeelde SENDERS-lijst) na het onderwerp, en een testmail-blok (adres + "Stuur testmail") dat /api/content-test-email aanroept.',
      'api/content-test-email.js: nieuw endpoint (requireUser) dat één transactionele testmail via Resend stuurt, merge-tags met voorbeeldnaam invult en links omzet.',
      'api/_lib/content-html.js: gedeelde tekst→HTML-rendering (incl. [woord](url)-links), hergebruikt door de publish-cron en de testmail.',
      'api/content-calendar-execute.js: gebruikt de gedeelde renderer en geeft de per-item afzender (from_email/from_name) door aan sendBroadcast.',
      'src/lib/senders.js: gedeelde afzenderlijst (uit de marketing-composer gehaald, niet langer gedupliceerd).',
      'sql/schema_content_calendar_from_sender_2026-08-18.sql: kolommen from_email/from_name op content_calendar_items (via Supabase MCP toegepast).',
    ],
    files: [
      'src/bd/content-calendar-view.jsx',
      'api/content-test-email.js',
      'api/_lib/content-html.js',
      'api/content-calendar-execute.js',
      'src/lib/senders.js',
      'src/bd/marketing-composer.jsx',
      'sql/schema_content_calendar_from_sender_2026-08-18.sql',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.77.0',
  },
  {
    version: '1.76.0',
    date: '2026-08-18T06:55:29Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feature',
    title: 'Content Calendar: personalisatie-tags + link invoegen',
    summary:
      'In de tekst van een e-mail-item staan nu invoegknoppen boven het tekstvak: ' +
      '"+ Voornaam" en "+ Achternaam" zetten {{first_name}}/{{last_name}} op de cursor ' +
      '(worden per ontvanger ingevuld), en "🔗 Link invoegen" koppelt een link aan een ' +
      'geselecteerd woord. Zo hoef je geen kale, lange URL meer in de tekst te plakken en ' +
      'staat er niet langer een letterlijke placeholder als [Customer Name] in de mail.',
    changes: [
      'content-calendar-view.jsx: toolbar boven het tekstvak (alleen bij e-mail, niet na publicatie) met merge-tag- en link-invoegknoppen + uitleg-tip; cursor/selectie wordt netjes hersteld.',
      'api/content-calendar-execute.js: textToHtml zet [woord](https://…) om naar een echte klikbare <a>; achternaam wordt nu ook uit contacts opgehaald.',
      'api/_lib/send-broadcast.js: {{last_name}} → Resend {{{LAST_NAME}}}; nieuwe Resend-contacten krijgen ook de achternaam mee.',
      'broadcast-recipients.js: last_name meegemapt naar het Resend-contactobject.',
      'api/content-moderate.js: de Criticus flagt merge-tags en [woord](url)-links niet meer als opmaakfout.',
    ],
    files: [
      'src/bd/content-calendar-view.jsx',
      'api/content-calendar-execute.js',
      'api/_lib/send-broadcast.js',
      'src/lib/broadcast-recipients.js',
      'api/content-moderate.js',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.76.0',
  },
  {
    version: '1.75.0',
    date: '2026-08-17T14:52:18Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feature',
    title: 'Content Calendar: doelgroep leegmaken',
    summary:
      'In de doelgroepkiezer kun je nu de hele doelgroep in één keer leegmaken via ' +
      'de knop "Doelgroep leegmaken" (in zowel de samenstel- als de bekijk-modus). ' +
      'Er komt eerst een bevestiging, zodat je niet per ongeluk wist.',
    changes: [
      'content-audience-picker.jsx: knop "Doelgroep leegmaken" (met window.confirm) in beide footers; uitgeschakeld als de doelgroep al leeg is.',
    ],
    files: [
      'src/bd/content-audience-picker.jsx',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.75.0',
  },
  {
    version: '1.74.0',
    date: '2026-08-17T13:36:51Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feature',
    title: 'Content Calendar: doelgroep opbouwen uit meerdere selecties + bekijken/uitvinken',
    summary:
      'De doelgroepkiezer is nu optellend: je stelt met filters een selectie samen en ' +
      'klikt "Voeg deze selectie toe" om die bij de doelgroep op te tellen (dedupe). De ' +
      'kiezer blijft open met lege filters, zodat je meerdere verschillende selecties ' +
      'achter elkaar kunt toevoegen. Met "Bekijk doelgroep" (in de kiezer en als aparte ' +
      'knop in de draft-popup) zie je de volledige opgetelde doelgroep gegroepeerd per ' +
      'bedrijf en kun je contacten uitvinken. Contacten die al in de doelgroep zitten ' +
      'worden bij het samenstellen gemarkeerd ("al in doelgroep").',
    changes: [
      'content-audience-picker.jsx: herbouwd naar optellend model met build- en bekijk-modus; "Voeg deze selectie toe" (blijft open, filters leeg), "Bekijk doelgroep" (uitvinken), live onChange van de lopende set.',
      'content-calendar-view.jsx: tweede knop "Bekijk doelgroep (N)" opent de kiezer direct in bekijk-modus; kiezer koppelt live (geen auto-sluiten); audience_summary alleen opgeslagen bij een niet-lege doelgroep.',
      'content-audience-logic.js: audienceCountLabel(count) voor de telling-samenvatting (getest).',
    ],
    files: [
      'src/bd/content-audience-picker.jsx',
      'src/bd/content-audience-logic.js',
      'src/bd/content-audience-logic.test.js',
      'src/bd/content-calendar-view.jsx',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.74.0',
  },
  {
    version: '1.73.0',
    date: '2026-08-17T12:39:31Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feature',
    title: 'Content Calendar: doelgroep per e-mail samenstellen met filters (tijdelijke selectie i.p.v. vaste tag)',
    summary:
      'De permanente "Doelgroep (tag)"-keuze op een content-e-mail is vervangen door ' +
      'een doelgroepkiezer met marketing-achtige filters (tags, account-status, land, ' +
      'industrie, e-mail aanwezig, opt-in). De selectie is een tijdelijke, bevroren ' +
      'lijst contacten voor dat ene bericht - geen permanente tag. Bij grote accounts ' +
      'komt snel overkill boven, dus de kiezer groepeert per bedrijf en kent een "max ' +
      'per bedrijf"-knop (1/2/3) die automatisch de best-passende houdt op basis van ' +
      'functietitel-senioriteit met een HR/People-boost; daarna kun je per contact ' +
      'handmatig bijsturen. De publish-cron verstuurt naar die bevroren lijst maar ' +
      'houdt het compliance-vangnet aan: alleen opted-in, actieve contacten met e-mail; ' +
      'bestaande items met alleen een tag blijven werken via een fallback.',
    changes: [
      'Nieuw src/bd/content-audience-logic.js (pure, getest): filter- + samenvattingslogica en per-bedrijf rangorde (seniorityScore/isHrRole/contactRank/surplusExclusions).',
      'Nieuw src/bd/content-audience-picker.jsx: modal met filters, per-bedrijf gegroepeerde lijst, "max per bedrijf"-voorselectie en handmatig afvinken.',
      'content-calendar-view.jsx: tag-dropdown vervangen door "Doelgroep samenstellen"-knop + samenvatting; slaat target_contact_ids + audience_summary op; goedkeur-waarschuwing checkt op selectie.',
      'api/content-calendar-execute.js: recipientsForItem gebruikt bevroren target_contact_ids (tag als fallback), beide door dezelfde opt-in/actief/e-mail-guard.',
      'DB: content_calendar_items uitgebreid met target_contact_ids (uuid[]) en audience_summary (text); sql/content_target_contact_ids_2026-08-17.sql.',
    ],
    files: [
      'src/bd/content-audience-logic.js',
      'src/bd/content-audience-logic.test.js',
      'src/bd/content-audience-picker.jsx',
      'src/bd/content-calendar-view.jsx',
      'src/bd/BDApp.jsx',
      'api/content-calendar-execute.js',
      'sql/content_target_contact_ids_2026-08-17.sql',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.73.0',
  },
  {
    version: '1.72.0',
    date: '2026-08-17T08:21:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feature',
    title: 'Content Calendar: AI-moderatie ("Criticus") als poortwachter bij goedkeuren',
    summary:
      'Bij het goedkeuren van een content-item draait nu eerst een AI-moderatie op ' +
      'basis van de Criticus-rol uit het Claude Project: onderbouwing van claims ' +
      '(geen verzonnen cijfers/bronnen), bronhiërarchie (externe bron blijft leidend, ' +
      'klantcase alleen ter ondersteuning), herhaling/clichés, scherpte van de ' +
      'invalshoek, plus de externe-communicatieregels (CLAUDE.md §2b) en de ' +
      'redactionele lijn. Bij bezwaren blokkeert de goedkeuring en toont de Criticus ' +
      'concrete verbeterpunten; de mens kan altijd "toch goedkeuren" (eind-' +
      'verantwoordelijk blijft de gebruiker). Tekst aanpassen triggert een nieuwe ' +
      'beoordeling. De huisstijl-check is data-gestuurd gebouwd maar staat op ' +
      'overslaan tot er echte voorbeeldposts in het sjabloon staan (STYLE_GUIDE in ' +
      'api/content-moderate.js) - dan gaat die check vanzelf leven zonder herbouw.',
    changes: [
      'api/content-moderate.js: nieuw endpoint (requireUser-guard) met de Criticus-instructies + §2b + redactionele lijn als system-prompt; retourneert {verdict, issues[], suggestion, checked_style}. Model claude-sonnet-5 met fallback claude-haiku-4-5.',
      'content-calendar-view.jsx: bij goedkeuren van een nog niet-goedgekeurd item eerst /api/content-moderate; fail blokkeert + toont verbeterpunten met "toch goedkeuren"-override; tekstwijziging reset het oordeel.',
      'Huisstijl-check leest een leeg STYLE_GUIDE-sjabloon (Merk/Doelgroep/Tone-of-voice/Wat wel/Wat niet/Kanalen + voorbeeldposts); leeg = overslaan.',
    ],
    files: [
      'api/content-moderate.js',
      'src/bd/content-calendar-view.jsx',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.72.0',
  },
  {
    version: '1.71.3',
    date: '2026-08-17T07:22:49Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Status-filters: overal Yes/No + nette uitlijning',
    summary:
      'In het Status-filterblok gebruikte "Status Email" nog symbolen (✓/❌). Die zijn ' +
      'nu ook "Yes"/"No" (met "Nog niet" als derde optie). Alle filterlabels hebben ' +
      'een vaste breedte en dezelfde knop-padding, zodat de Yes/No-knoppen netjes ' +
      'onder elkaar uitlijnen. Paneel iets breder (520px) zodat alles op één rij past.',
    changes: [
      'marketing-contacts.jsx: EmailStatusFilter ✓/❌ → Yes/No; label vaste breedte 108px + nowrap; knop-padding gelijk (2px 12px).',
      'marketing-contacts.jsx: aside 500px → 520px; linkerkolom flex 1.4 → 1.5.',
    ],
    files: [
      'src/bd/marketing-contacts.jsx',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.71.3',
  },
  {
    version: '1.71.2',
    date: '2026-08-17T07:18:23Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Filterpaneel: linkerkolom breder zodat "Nog niet" op één rij past',
    summary:
      'De filteropties-kolom (links) was net te smal, waardoor de knop "Nog niet" ' +
      'van het Status Email-filter naar een tweede regel viel. De linkerkolom is nu ' +
      'breder (asymmetrisch t.o.v. rechts) en het paneel iets breder (500px).',
    changes: [
      'marketing-contacts.jsx: aside 460px → 500px; linkerkolom flex 1 → 1.4 (rechts blijft 1).',
    ],
    files: [
      'src/bd/marketing-contacts.jsx',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.71.2',
  },
  {
    version: '1.71.1',
    date: '2026-08-15T12:55:52Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Filterpaneel: kolomindeling zoals gevraagd',
    summary:
      'De 2-koloms-indeling van het filterpaneel klopte nog niet. Nu: Tags bovenaan ' +
      'over de volle breedte, daaronder links Account status en Status, rechts Deals ' +
      'en Account.',
    changes: [
      'marketing-contacts.jsx: Tags full-width; linkerkolom = Account status + Status, rechterkolom = Deals + Account.',
    ],
    files: [
      'src/bd/marketing-contacts.jsx',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.71.1',
  },
  {
    version: '1.71.0',
    date: '2026-08-15T12:49:24Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feature',
    title: 'Marketing overzichtelijker: vol breedte, 2-koloms filters, e-mail als icoon',
    summary:
      'De marketing-tab is opgeruimd. De inhoud gebruikt nu de volle breedte (de ' +
      '1400px-cap is eraf, samen met het standaard ingeklapte Account 360-paneel), ' +
      'zodat de bulk-actiebalk op één rij past. Het linker filterpaneel is breder en ' +
      'in twee kolommen ingedeeld, zodat álle filters (ook de Status-filters die ' +
      'eerst onder de vouw lagen) zonder scrollen zichtbaar zijn. In de contactlijst ' +
      'is het volledige e-mailadres vervangen door een compact @-icoon: gevuld = ' +
      'e-mail aanwezig, grijs/gestippeld = geen e-mail. Hover toont het echte adres, ' +
      'klik opent de inline-edit.',
    changes: [
      'marketing-view.jsx: maxWidth 1400 verwijderd → marketing gebruikt de volle breedte.',
      'marketing-contacts.jsx: filterpaneel naar 2 kolommen (kolom A Tags/Deals/Account status, kolom B Account/Status), breder (460px).',
      'marketing-contacts.jsx: e-mailadres in de contactrij vervangen door @-icoon (aanwezig/afwezig) met adres in de tooltip.',
    ],
    files: [
      'src/bd/marketing-view.jsx',
      'src/bd/marketing-contacts.jsx',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.71.0',
  },
  {
    version: '1.70.1',
    date: '2026-08-15T12:33:07Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Marketing bulk-actiebalk: terug naar één rij',
    summary:
      'De actiebalk brak af over twee rijen, wat rommeliger oogde. Nu weer op één ' +
      'rij: de knoppen wikkelen hun eigen tekst (bijv. "Enrich / via / LinkedIn" ' +
      'onder elkaar) en de brede ruimte komt van het ingeklapte Account 360-paneel. ' +
      'Past het op een smal scherm toch niet, dan scrollt de balk horizontaal in ' +
      'plaats van dat er iets buiten beeld valt.',
    changes: [
      'marketing-contacts.jsx: flexWrap "wrap" → "nowrap" + overflowX auto op de bulk-actiebalk.',
    ],
    files: [
      'src/bd/marketing-contacts.jsx',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.70.1',
  },
  {
    version: '1.70.0',
    date: '2026-08-15T12:25:09Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feature',
    title: 'Marketing: Account 360 standaard ingeklapt + bulk-actiebalk breekt af',
    summary:
      'De marketing-tab was te krap: de bulk-actiebalk propte alle knoppen op één ' +
      'rij en "Clear" viel buiten beeld. Nu klapt het Account 360-paneel automatisch ' +
      'in zodra je naar Marketing gaat, zodat de contacttabel en de actiebalk de ' +
      'volle breedte krijgen. Bij het verlaten van Marketing opent het paneel weer ' +
      '(een handmatige inklap op een andere view blijft gerespecteerd). De actiebalk ' +
      'breekt bovendien netjes af over meerdere regels, zodat er nooit meer iets ' +
      'buiten het frame valt.',
    changes: [
      'BDApp.jsx: activeView === "marketing" klapt het rechter Account 360-paneel in (auto-restore bij verlaten).',
      'marketing-contacts.jsx: bulk-actiebalk flexWrap + rowGap zodat knoppen (incl. Clear) altijd zichtbaar blijven.',
    ],
    files: [
      'src/bd/BDApp.jsx',
      'src/bd/marketing-contacts.jsx',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.70.0',
  },
  {
    version: '1.69.2',
    date: '2026-08-15T12:07:40Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Marketing bulk-actiebalk: resterende NL-labels naar Engels',
    summary:
      'De actiebalk die verschijnt zodra je contacten aanvinkt, was deels nog ' +
      'Nederlands. Alle zichtbare knop-labels, hover-tooltips en de bijbehorende ' +
      'pop-ups zijn vertaald naar Engels, in lijn met de rest van de UI.',
    changes: [
      'marketing-contacts.jsx: "✉️ Nodig uit" → "✉️ Invite", "🔗 Check connectie" → "🔗 Check connection".',
      '"📣 Content aan/uit" → "📣 Content on / 🔕 Content off", "Email suggesties (patroon)" → "Email suggestions (pattern)".',
      'Tooltips (Follow/Unfollow, connectiecheck, invite-drip, content) en de bijbehorende alert/confirm-pop-ups vertaald.',
    ],
    files: [
      'src/bd/marketing-contacts.jsx',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.69.2',
  },
  {
    version: '1.69.1',
    date: '2026-08-15T12:07:40Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Marketing-toolbar: Sync-knop en meldingen naar Engels',
    summary:
      'De laatste Nederlandse teksten in de marketing-toolbar zijn vertaald naar ' +
      'Engels, in lijn met de rest van de UI: de "Sync afmeldingen"-knop, de ' +
      'tooltip en de status-meldingen. De tab-titels waren al Engels.',
    changes: [
      'marketing-view.jsx: "↻ Sync afmeldingen" → "↻ Sync unsubscribes", "Synced…" → "Syncing…".',
      'Tooltip en sync-meldingen (verwerkt / up-to-date / mislukt) vertaald.',
    ],
    files: [
      'src/bd/marketing-view.jsx',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.69.1',
  },
  {
    version: '1.69.0',
    date: '2026-08-15T09:10:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feature',
    title: 'Connectie-drip: rijke invite-modal met placeholders + preview',
    summary:
      'De kale browser-prompt voor het connectiebericht is vervangen door een echte ' +
      'modal: schrijf een bericht met placeholders ({{voornaam}}, {{bedrijf}}, ' +
      '{{naam}}), met knoppen om ze in te voegen, een live preview op een ' +
      'voorbeeldcontact en een tekenteller (LinkedIn ~300). Bij het aanzetten wordt ' +
      'het bericht per contact gepersonaliseerd en zo in de wachtrij gezet.',
    changes: [
      'marketing-contacts.jsx: InviteEnrollModal (placeholder-knoppen, preview, tekenteller) i.p.v. window.prompt.',
      'renderInviteTemplate: vult {{voornaam}}/{{bedrijf}}/{{naam}} per contact in bij het aanzetten.',
    ],
    files: [
      'src/bd/marketing-contacts.jsx',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.69.0',
  },
  {
    version: '1.68.0',
    date: '2026-08-15T08:55:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feature',
    title: 'Marketing: filter "Connected" (verbonden ja/nee) naast "Checked"',
    summary:
      'Naast "Checked" (is de connectie al opgevraagd?) is er nu een aparte ' +
      '"Connected"-ja/nee-filter, gekoppeld aan het gekozen account. Belangrijk ' +
      'onderscheid: Checked=no betekent nog niet gecheckt; Connected=no betekent ' +
      'gecheckt én niet verbonden - precies de groep die je voor de connectie-drip ' +
      'wilt. Connected=yes toont je 1e-graads connecties via dat account.',
    changes: [
      'marketing-contacts.jsx: YesNoFilter "Connected 🔗 (account)"; yes=connected, no=not_connected (gecheckt).',
    ],
    files: [
      'src/bd/marketing-contacts.jsx',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.68.0',
  },
  {
    version: '1.67.2',
    date: '2026-08-15T08:45:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Marketing: Status Email toont alleen ✓/❌ (geen "Surfe")',
    summary:
      'De Status Email-filteropties en de per-rij badge tonen nu alleen een vinkje ' +
      'of kruis (gevonden / niet gevonden), zonder het woord "Surfe" - dat is toch ' +
      'de enige bron. De betekenis staat in een tooltip.',
    changes: [
      'marketing-contacts.jsx: EmailStatusFilter labels ✓/❌ + tooltip; EmailStatusBadge ✓/❌ zonder "Surfe".',
    ],
    files: [
      'src/bd/marketing-contacts.jsx',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.67.2',
  },
  {
    version: '1.67.1',
    date: '2026-08-15T08:35:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Marketing: Werknemers-filter nu uitklapbaar (zoals Land)',
    summary:
      'Het Werknemers-filter in het linkermenu is nu een inklapbare sectie met een ' +
      '▸/▾-kop, net als Bedrijf/Land/Stad/Industrie. Standaard dichtgeklapt, zodat ' +
      'het menu rustiger oogt; uitklappen toont de bucket-knoppen. Ook is het ' +
      'linkermenu iets breder zodat filteropties beter op één regel passen.',
    changes: [
      'marketing-contacts.jsx: Werknemers-sectie met open/dicht-toggle (empOpen), buckets in het uitgeklapte deel.',
      'marketing-contacts.jsx: linker filtermenu iets breder.',
    ],
    files: [
      'src/bd/marketing-contacts.jsx',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.67.1',
  },
  {
    version: '1.67.0',
    date: '2026-08-15T08:20:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feature',
    title: 'Marketing: connectie-drip (gedoseerd LinkedIn-uitnodigingen sturen)',
    summary:
      'Zet niet-verbonden contacten "aan" voor een connectie-drip: een cron stuurt ' +
      'dan gedoseerd connectieverzoeken via een gekozen persoonlijk account - max ' +
      '~15/dag per account, verspreid over de dag op werkdagen, tot de set leeg is ' +
      '(~3 weken). In Marketing selecteer je (filter op not_connected), kiest een ' +
      'account, optioneel een kort bericht, en klikt "Nodig uit". Wachtrij in ' +
      'linkedin_invite_queue; per rij een ✉-badge (in rij / verstuurd / al verbonden ' +
      '/ mislukt). Zo bouw je veilig je netwerk op zonder invite-ban-risico van bursts.',
    changes: [
      'DB: tabel linkedin_invite_queue (contact_id, account_id, status, message, attempts).',
      'api/_lib/unipile-invite.js: sendLinkedInInvite (profiel → provider_id → POST /users/invite; slaat al-verbonden over).',
      'api/linkedin-invite-drip.js: cron met dagcap per account (INVITE_DAILY_CAP, default 15) + klein aantal per run.',
      'vercel.json: cron 0 7-16 * * 1-5 (elk uur, werkdagen, kantooruren).',
      'marketing-contacts.jsx: "✉️ Nodig uit"-bulkknop + per-rij drip-badge; window.prompt voor optioneel bericht.',
    ],
    files: [
      'sql/schema_linkedin_invite_queue_2026-08-15.sql',
      'api/_lib/unipile-invite.js',
      'api/linkedin-invite-drip.js',
      'vercel.json',
      'src/bd/marketing-contacts.jsx',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.67.0',
  },
  {
    version: '1.66.2',
    date: '2026-08-15T07:35:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Content Calendar: weekenddag verschijnt zodra er een item op staat',
    summary:
      'Het weekend blijft standaard verborgen (ma-vr), maar een za/zo-dag wordt nu ' +
      'wél getoond zodra er een gepland item op valt - zodat een op een weekenddag ' +
      'gepland item nooit meer stilletjes onzichtbaar wordt. Weekweergave toont de ' +
      'betreffende weekenddag als kolom; maandweergave schakelt naar 7 kolommen als ' +
      'die maand weekend-content heeft.',
    changes: [
      'content-calendar-view.jsx: weekDays voegt za/zo toe als die dag een item heeft; WeekGrid dynamische kolommen + label per datum.',
      'MonthGrid: 7 kolommen als de maand weekend-content bevat, anders 5.',
    ],
    files: [
      'src/bd/content-calendar-view.jsx',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.66.2',
  },
  {
    version: '1.66.1',
    date: '2026-08-14T18:05:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feature',
    title: 'Marketing: filter "Checked" (LinkedIn-connectie al gecheckt?)',
    summary:
      'Nieuwe ja/nee-filter onderin het linkermenu van Marketing: toon contacten die ' +
      'voor het gekozen account al wel/niet op LinkedIn-connectie gecheckt zijn. Zo ' +
      'selecteer je makkelijk alleen de nog-niet-gecheckte contacten en voorkom je ' +
      'dubbel werk (en onnodige profielweergaven). Het label toont het actieve ' +
      'account (M/Y/O).',
    changes: [
      'marketing-contacts.jsx: YesNoFilter "Checked 🔗" gekoppeld aan het gekozen connectie-account.',
    ],
    files: [
      'src/bd/marketing-contacts.jsx',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.66.1',
  },
  {
    version: '1.66.0',
    date: '2026-08-14T17:55:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feature',
    title: 'Content Calendar: LinkedIn-DM auto-verzending (stap 8)',
    summary:
      'Een linkedin_dm-item stuurt nu op de geplande tijd automatisch een DM naar ' +
      'één gekozen CRM-contact, via het gekozen account. In de modal kies je de ' +
      'ontvanger (zoeken op naam, alleen contacten met LinkedIn-URL) en zie je meteen ' +
      'of dat account 1e-graads verbonden is (op basis van de connectie-cache), zodat ' +
      'je weet of de DM kans van slagen heeft. De cron zoekt het profiel op via ' +
      'Unipile (provider_id) en start een nieuwe chat met het bericht. Hiermee zijn ' +
      'alle drie de kanalen (e-mail, post, DM) geautomatiseerd.',
    changes: [
      'DB: content_calendar_items.recipient_contact_id (FK contacts).',
      'api/_lib/unipile-dm.js: sendLinkedInDM (profiel → provider_id → POST /chats).',
      'api/content-calendar-execute.js: cron-branch linkedin_dm (ontvanger-contact + account).',
      'content-calendar-view.jsx: ontvanger-zoekkiezer + connectie-waarschuwing in de modal.',
      'BDApp.jsx: contacts doorgegeven aan de Content Calendar-view.',
    ],
    files: [
      'sql/schema_content_calendar_dm_recipient_2026-08-14.sql',
      'api/_lib/unipile-dm.js',
      'api/content-calendar-execute.js',
      'src/bd/content-calendar-view.jsx',
      'src/bd/BDApp.jsx',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.66.0',
  },
  {
    version: '1.65.0',
    date: '2026-08-14T17:25:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feature',
    title: 'Marketing: bulk LinkedIn-connectiecheck per account (DM-dekking)',
    summary:
      'Check in bulk of Marco/Yarmilla/Olivier 1e-graads verbonden is met contacten, ' +
      'zodat je weet via wie je een LinkedIn-DM kunt sturen. In de Marketing-lijst ' +
      'kies je een account en checkt de geselecteerde contacten (met LinkedIn-URL), ' +
      'max 25 per ronde en gedoseerd (LinkedIn rate-limits). Resultaat wordt gecacht ' +
      '(tabel contact_connections), per rij een 🔗-badge met wie verbonden is, en een ' +
      'dekkingsteller (bv. "Marco: 12/40 verbonden"). Voedt de latere DM-stap.',
    changes: [
      'DB: tabel contact_connections (contact_id, account_id, status, network_distance).',
      'api/_lib/unipile-relation.js: gedeelde checkRelation (network_distance → connected/not_connected).',
      'api/linkedin-connections.js: bulk-endpoint, max 25/ronde, pacing + tijd-budget (timeout-veilig).',
      'api/unipile.js: check-relation-actie gebruikt nu de gedeelde helper.',
      'marketing-contacts.jsx: account-select + "🔗 Check connectie"-bulkknop, per-rij badge, dekkingsteller.',
    ],
    files: [
      'sql/schema_contact_connections_2026-08-14.sql',
      'api/_lib/unipile-relation.js',
      'api/linkedin-connections.js',
      'api/unipile.js',
      'src/bd/marketing-contacts.jsx',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.65.0',
  },
  {
    version: '1.64.1',
    date: '2026-08-14T17:00:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feature',
    title: 'Content Calendar: weekend (za/zo) uit week- en maandweergave',
    summary:
      'Er wordt geen content in het weekend gepland, dus het rooster toont nu alleen ' +
      'werkdagen (ma-vr). Dat geeft meer ruimte per dag in zowel de week- als de ' +
      'maandweergave.',
    changes: [
      'content-calendar-view.jsx: weekweergave 5 dagkolommen (ma-vr); maandrooster 5 kolommen, weekend-cellen weggelaten.',
    ],
    files: [
      'src/bd/content-calendar-view.jsx',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.64.1',
  },
  {
    version: '1.64.0',
    date: '2026-08-14T16:50:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feature',
    title: 'Content Calendar: statusregel onderin de modal na publicatie',
    summary:
      'Zodra een content-stuk gepubliceerd is, toont de detail-modal onderin een ' +
      'duidelijke groene statusregel: bij e-mail "E-mail gestuurd aan x contacten", ' +
      'bij een LinkedIn-post "Gepost via LinkedIn van <naam>", bij een LinkedIn-DM ' +
      '"Bericht gestuurd via LinkedIn van <naam>" (naam = het gebruikte account), ' +
      'met datum/tijd. Het ontvangersaantal wordt bij verzenden vastgelegd.',
    changes: [
      'DB: content_calendar_items.published_recipient_count (int, nullable); cron vult dit bij e-mail.',
      'content-calendar-view.jsx: groene statusregel in de modal-footer; knop heet "Sluiten" bij gepubliceerde items.',
    ],
    files: [
      'sql/schema_content_calendar_recipient_count_2026-08-14.sql',
      'api/content-calendar-execute.js',
      'src/bd/content-calendar-view.jsx',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.64.0',
  },
  {
    version: '1.63.2',
    date: '2026-08-14T16:35:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Content Calendar: LinkedIn-post gaf Unipile 400 (verkeerde content-type)',
    summary:
      'De geplande testpost werd niet geplaatst: de cron riep Unipile POST /posts ' +
      'aan met application/x-www-form-urlencoded (zoals de chat-endpoints), maar ' +
      '/posts vereist multipart/form-data - Unipile antwoordde met 400. De helper ' +
      'gebruikt nu een echte FormData (fetch zet zelf de multipart-boundary) en ' +
      'toont bij een fout de echte Unipile-detailmelding i.p.v. een generieke tekst. ' +
      'Diagnose via de Vercel-runtime-logs.',
    changes: [
      'api/_lib/unipile-post.js: FormData i.p.v. URLSearchParams; geen handmatige content-type; foutmelding bevat Unipile-detail.',
    ],
    files: [
      'api/_lib/unipile-post.js',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.63.2',
  },
  {
    version: '1.63.1',
    date: '2026-08-14T14:55:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feature',
    title: 'Content Calendar: LinkedIn-account zichtbaar + kiesbaar in de modal',
    summary:
      'Voor LinkedIn-items (post/DM) toont de detail-modal nu welk account gaat ' +
      'plaatsen en laat je het kiezen (Marco/Yarmilla/Olivier; standaard Marco). ' +
      'Een "Wordt geplaatst via: …"-regel maakt de keuze meteen zichtbaar. De keuze ' +
      'schrijft naar content_calendar_items.linkedin_account_id.',
    changes: [
      'content-calendar-view.jsx: account-select + "Wordt geplaatst via"-regel voor linkedin_post/linkedin_dm.',
      'LINKEDIN_ACCOUNTS-map (CLAUDE.md §5) in de view; leeg = standaard Marco.',
    ],
    files: [
      'src/bd/content-calendar-view.jsx',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.63.1',
  },
  {
    version: '1.63.0',
    date: '2026-08-14T14:45:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feature',
    title: 'Content Calendar: optioneel per-item LinkedIn-account',
    summary:
      'Een linkedin_post/linkedin_dm-item kan nu een eigen Unipile-account meekrijgen ' +
      '(kolom linkedin_account_id). Leeg = default (Marco, env CONTENT_LINKEDIN_ACCOUNT_ID); ' +
      'gevuld = post via dat account. Handig om via je eigen account te testen en voor ' +
      'toekomstige flexibiliteit.',
    changes: [
      'DB: content_calendar_items.linkedin_account_id (text, nullable).',
      'content-calendar-execute.js: publishLinkedInPost gebruikt item.linkedin_account_id || default.',
    ],
    files: [
      'sql/schema_content_calendar_li_account_2026-08-14.sql',
      'api/content-calendar-execute.js',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.63.0',
  },
  {
    version: '1.62.0',
    date: '2026-08-14T14:35:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feature',
    title: 'Content Calendar: LinkedIn-post auto-publicatie (stap 7)',
    summary:
      'Goedgekeurde, geplande linkedin_post-items worden nu op hun tijd automatisch ' +
      'op LinkedIn geplaatst via Marco\'s account (afspraak; overschrijfbaar via env ' +
      'CONTENT_LINKEDIN_ACCOUNT_ID). Nieuwe Unipile-actie create-post (POST ' +
      '/api/v1/posts) via dezelfde DSN/auth als de werkende messaging. Bij succes: ' +
      'status=published + external_message_id (Unipile post_id). LinkedIn-DM volgt ' +
      'in stap 8. Er wordt niets geplaatst tot je een linkedin_post-item goedkeurt ' +
      'en inplant.',
    changes: [
      'api/_lib/unipile-post.js: gedeelde createLinkedInPost (X-API-KEY, form-encoded, POST /posts).',
      'api/content-calendar-execute.js: cron-branch linkedin_post via Marco\'s account; alleen linkedin_dm blijft nog over.',
      'api/unipile.js: nieuwe action=create-post (thin wrapper op de gedeelde helper).',
    ],
    files: [
      'api/_lib/unipile-post.js',
      'api/content-calendar-execute.js',
      'api/unipile.js',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.62.0',
  },
  {
    version: '1.61.3',
    date: '2026-08-14T14:20:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Content Calendar: cron slaat inactieve/former contacten over',
    summary:
      'De publish-cron bepaalde ontvangers op tag + opt-in, maar filterde niet op ' +
      'actief/inactief. Een inactief of former contact met de tag en de content-opt-in ' +
      'zou zo toch een content-mail krijgen. De cron slaat nu contacten met ' +
      'stage "inactive" of former=true over (zelfde regel als de rest van de app).',
    changes: [
      'api/content-calendar-execute.js: recipientsForItem filtert former=true en stage="inactive" eruit.',
    ],
    files: [
      'api/content-calendar-execute.js',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.61.3',
  },
  {
    version: '1.61.2',
    date: '2026-08-14T14:10:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Content Calendar: cron-verzending werd niet in campaigns gelogd',
    summary:
      'De eerste geplande content-mail werd correct verstuurd, maar verscheen niet ' +
      'in de campagne-/contacthistorie. Oorzaak: campaigns.from_name is NOT NULL, ' +
      'terwijl de cron geen from_name meestuurt en de insert from_name || null ' +
      'gebruikte → de campaigns-insert botste stil op de constraint (de verzending ' +
      'zelf zit ervóór, vandaar dat de mail wél aankwam). sendBroadcast gebruikt nu ' +
      'overal de resolved afzendernaam (met fallback), zodat de logging ook zonder ' +
      'meegestuurde from_name slaagt.',
    changes: [
      'api/_lib/send-broadcast.js: fromName met fallback (from_name || MARKETING_FROM_NAME || "Marketing") in zowel de from-header als de campaigns-insert.',
    ],
    files: [
      'api/_lib/send-broadcast.js',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.61.2',
  },
  {
    version: '1.61.1',
    date: '2026-08-14T13:05:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Content Calendar: meerdere items per dag nu allemaal zichtbaar',
    summary:
      'De weekweergave toonde per kanaal-dag maar één kaart met een niet-klikbaar ' +
      '"+N meer"-label, waardoor een tweede draft op dezelfde dag onbereikbaar was. ' +
      'Nu worden alle items in de cel gestapeld getoond.',
    changes: [
      'content-calendar-view.jsx: weekcel rendert alle items (geen slice(0,1) + dood "+N meer" meer).',
    ],
    files: [
      'src/bd/content-calendar-view.jsx',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.61.1',
  },
  {
    version: '1.61.0',
    date: '2026-08-14T11:45:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feature',
    title: 'Content Calendar: auto-publicatie e-mail via cron (stap 6)',
    summary:
      'Goedgekeurde, geplande e-mail-items worden nu automatisch verstuurd op hun ' +
      'geplande tijd. Een nieuwe cron (elke 15 min) pakt items op met status ' +
      '"scheduled" waarvan de tijd verstreken is, bepaalt de ontvangers (contacten ' +
      'met de gekozen doelgroep-tag én de marketingcontent-opt-in), verstuurt via ' +
      'de bestaande Resend-broadcast en zet het item op "published". In de modal ' +
      'kies je nu per e-mail-item de doelgroep-tag. LinkedIn-publicatie volgt in ' +
      'stap 7-8 (die items blijven voorlopig staan). De hard-won broadcast-logica ' +
      'is verplaatst naar een gedeeld lib zodat composer én cron dezelfde weg delen.',
    changes: [
      'api/_lib/send-broadcast.js: gedeelde Resend-broadcast-logica (segment/rate-limit/eventual-consistency).',
      'api/resend-broadcast.js: afgeslankt tot dunne user-wrapper rond sendBroadcast (gedrag identiek).',
      'api/content-calendar-execute.js: publish-cron (requireCron), e-mail via tag+opt-in, markeert published/external_message_id.',
      'vercel.json: cron */15 * * * * op /api/content-calendar-execute.',
      'content-calendar-view.jsx: doelgroep-tag-kiezer in de modal + waarschuwing bij goedkeuren zonder tag.',
    ],
    files: [
      'api/_lib/send-broadcast.js',
      'api/resend-broadcast.js',
      'api/content-calendar-execute.js',
      'vercel.json',
      'src/bd/content-calendar-view.jsx',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.61.0',
  },
  {
    version: '1.60.0',
    date: '2026-08-14T11:35:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feature',
    title: 'Content Calendar: slepen + goedkeuren/plannen (stap 5)',
    summary:
      'Items zijn nu versleepbaar in de weekweergave: sleep een kaart naar een andere ' +
      'dag om te (her)plannen, of naar de "Nog in te plannen"-lade om van de kalender ' +
      'te halen. Slepen behoudt de tijd (anders 09:00) en verandert nooit de ' +
      'goedkeuring. Klik een kaart voor de detail-modal: tekst + onderwerp bewerken, ' +
      'bron, datum/tijd-picker en een "Goedgekeurd"-toggle. Status is een afgeleide: ' +
      'draft (niet goedgekeurd) → approved (goedgekeurd, geen datum) → scheduled ' +
      '(goedgekeurd + datum, dit pakt de cron in stap 6 op). Gepubliceerde items zijn ' +
      'read-only en niet versleepbaar.',
    changes: [
      'content-calendar-view.jsx: HTML5 drag-drop (zelfde patroon als de funnel), drop op weekcellen + unschedule-lade.',
      'Slepen kan het kanaal niet wijzigen (drop alleen op de eigen kanaalrij) en raakt goedkeuring niet aan.',
      'ContentItemModal: onderwerp/tekst bewerken, bron, datum+tijd, Goedgekeurd-toggle met uitleg; published = read-only.',
      'content-calendar-logic.js: pure statuslogica (isApproved/deriveStatus/statusAfterMove), los van de UI.',
      'content-calendar-logic.test.js: 8 tests borgen dat slepen de goedkeuring nooit omklapt.',
    ],
    files: [
      'src/bd/content-calendar-view.jsx',
      'src/bd/content-calendar-logic.js',
      'src/bd/content-calendar-logic.test.js',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.60.0',
  },
  {
    version: '1.59.1',
    date: '2026-08-14T11:20:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Content Calendar: topbar-knop ontbrak (casing-slip bij git add)',
    summary:
      'De "Content"-knop in de topbar was wel lokaal gemaakt maar niet meegegaan ' +
      'in de push: het bestand heet topbar.jsx (kleine letter) maar werd als ' +
      'Topbar.jsx (hoofdletter) ge-add. macOS is hoofdletter-ongevoelig dus lokaal ' +
      'viel het niet op; git tracked alleen de kleine-letter-versie. Nu correct ' +
      'gecommit zodat de tab bereikbaar is.',
    changes: [
      'topbar.jsx: knop "Content" (I.calendar) na Marketing - nu daadwerkelijk gecommit.',
    ],
    files: [
      'src/bd/topbar.jsx',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.59.1',
  },
  {
    version: '1.59.0',
    date: '2026-08-14T11:00:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feature',
    title: 'Content Calendar: week- en maandweergave (stap 4)',
    summary:
      'De Content-tab toont nu een echte kalender. Week-view (default): rijen = ' +
      'kanalen (GLINT/SEER/ROI/ROE, vaste kleuren), kolommen = ma-zo, kaarten met ' +
      'type-badge (Mail/Post/DM) en achtergrondkleur per status. Samenvattingschips ' +
      'per kanaal met een oranje waarschuwing bij 0 items die week. Maand-toggle ' +
      'rechtsboven: maandrooster met gekleurde stipjes per kanaal; klik een dag om ' +
      'naar die week te springen. Drafts zonder datum staan in een "Nog in te ' +
      'plannen"-lade. Read-only; goedkeuren + plannen volgt in stap 5.',
    changes: [
      'content-calendar-view.jsx: WeekGrid met kanaal-swimlanes + dagkolommen (ma-zo).',
      'Kaart: type-badge boven titel, status-tint als achtergrond (tekst blijft leesbaar).',
      'Kanaal-chips met ⚠-waarschuwingsstijl bij 0 items die week.',
      'MonthGrid: 6-weeks maandrooster met kanaal-stipjes; klik dag → spring naar week.',
      'Week/maand-navigatie (‹ Vandaag ›) + view-toggle.',
      'UnscheduledTray: drafts zonder scheduled_at apart getoond.',
    ],
    files: [
      'src/bd/content-calendar-view.jsx',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.59.0',
  },
  {
    version: '1.58.0',
    date: '2026-08-14T10:52:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feature',
    title: 'Content Calendar: nieuwe tab (scaffold - Content Calendar stap 3)',
    summary:
      'Nieuwe "Content"-tab in de topbar voor de content-kalender. Voorlopig een ' +
      'lege lijstweergave die items uit content_calendar_items toont met kanaal, ' +
      'status en geplande datum. De week- en maandweergave met goedkeuren + plannen ' +
      'volgt in de volgende stappen.',
    changes: [
      'Nieuw component content-calendar-view.jsx (lijst-scaffold, kanaal-legenda GLINT/SEER/ROI/ROE).',
      'BDApp.jsx: content-calendar toegevoegd aan NAV_VIEWS + SCROLL_VIEWS + render-blok (unified shell).',
      'Topbar.jsx: knop "Content" (I.calendar) na Marketing.',
    ],
    files: [
      'src/bd/content-calendar-view.jsx',
      'src/bd/BDApp.jsx',
      'src/bd/Topbar.jsx',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.58.0',
  },
  {
    version: '1.57.0',
    date: '2026-08-14T10:50:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feature',
    title: 'Marketing-lijst: marketingcontent opt-in als kolom + bulk-actie',
    summary:
      'De marketingcontent-opt-in uit 1.56.0 is nu ook zichtbaar en bewerkbaar in ' +
      'de Marketing-contactenlijst: een 📣/🔕-knopje per rij (naast de e-mail-opt-out) ' +
      'en twee bulk-knoppen ("Content aan" / "Content uit") voor de selectie. Zo kun ' +
      'je in één keer bepalen wie content-mails ontvangt.',
    changes: [
      'adapters.js: adaptContact geeft marketing_content_opt_in door (level-2 pikt velden expliciet).',
      'marketing-contacts.jsx: per-rij 📣/🔕-toggle met optimistische update (contentOptInOverrides).',
      'marketing-contacts.jsx: bulk-knoppen "📣 Content aan (N)" / "🔕 Content uit (N)" voor de selectie.',
    ],
    files: [
      'src/bd/adapters.js',
      'src/bd/marketing-contacts.jsx',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.57.0',
  },
  {
    version: '1.56.0',
    date: '2026-08-14T10:40:31Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feature',
    title: 'Contact: globale opt-in "Marketingcontent" (Content Calendar - stap 2)',
    summary:
      'Voorbereiding op de Content Calendar-tab: contacten krijgen een globale ' +
      'opt-in voor marketingcontent. Los van de bestaande e-mail-blokkade ' +
      '(do_not_email, die gaat over campagnes/transactioneel): straks ontvangt ' +
      'een contact een content-mail alleen als deze opt-in aan staat EN het contact ' +
      'de bijbehorende tag heeft. Nieuwe klikbare toggle in de contactdetails, ' +
      'direct onder de e-mail-status. Standaard uit (bewuste keuze wie content krijgt).',
    changes: [
      'DB: contacts.marketing_content_opt_in (boolean, not null, default false).',
      'inline-details.jsx: toggle "Ontvangt marketingcontent" / "Geen marketingcontent" onder Email status.',
      'Globale opt-in (één schakelaar), niet per kanaal - zo afgesproken.',
    ],
    files: [
      'sql/schema_marketing_content_optin_2026-08-14.sql',
      'src/bd/inline-details.jsx',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.56.0',
  },
  {
    version: '1.55.7',
    date: '2026-08-11T12:58:20Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Marketing: newsletter-broadcast bereikte maar ~9 van de 107 (rate-limit)',
    summary:
      'Bij een broadcast naar een grote lijst werd het Resend-segment veel te ' +
      'snel gevuld (8 tegelijk, geen herhaling bij een rate-limit). Resend ' +
      'limiteert per seconde, dus na ±9 contacten viel de rest stil weg en ging ' +
      'de nieuwsbrief maar naar een handvol mensen. Nu wordt het segment rustig ' +
      'gevuld met retries bij een 429 en veegrondes, en mislukte contacten komen ' +
      'terug in het antwoord (composer toont "x mislukt"). Daarnaast schrijft het ' +
      'broadcast-pad nu per ontvanger een campaign_sends-rij, zodat een verstuurde ' +
      'nieuwsbrief ook in de contacthistorie zichtbaar is.',
    changes: [
      'resend-broadcast.js: rs() herprobeert bij 429/5xx met backoff (respecteert Retry-After).',
      'Segment vullen met lagere gelijktijdigheid (4) + max 3 veegrondes voor mislukte contacten.',
      'Eerlijke telling: alleen echt-toegevoegde contacten tellen; failed_emails in het antwoord.',
      'Per ontvanger een campaign_sends-rij (status sent) → zichtbaar op het contact.',
      'Composer toont het werkelijke aantal mislukt bij een broadcast.',
      'toResendContacts neemt contact_id mee (nodig voor campaign_sends).',
    ],
    files: [
      'api/resend-broadcast.js',
      'src/lib/broadcast-recipients.js',
      'src/lib/broadcast-recipients.test.js',
      'src/bd/marketing-composer.jsx',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.55.7',
  },
  {
    version: '1.55.6',
    date: '2026-08-04T08:13:41Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Comms: LinkedIn niet meer uit DB laden (komt al live uit Unipile)',
    summary:
      'De comms-fetch haalde duizenden oude LinkedIn-rijen uit de database, ' +
      'terwijl LinkedIn in de app al live uit Unipile komt. Die rijen worden nu ' +
      'overgeslagen, waardoor de comms-fetch klein en snel blijft (alleen ' +
      'email/teams). De LinkedIn-tab blijft ongewijzigd werken.',
    changes: [
      'Comms-query sluit channel=linkedin uit (.neq).',
      'LinkedIn blijft live via Unipile (lane-comms.jsx) - ongewijzigd.',
    ],
    files: [
      'src/hooks/usePipelineData.js',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.55.6',
  },
  {
    version: '1.55.5',
    date: '2026-08-04T08:07:03Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Comms: alle records laden (waarschuwing "limiet bereikt" opgelost)',
    summary:
      'De comms-tabel liep tegen de laadlimiet van 1000 aan (grotendeels oude ' +
      'LinkedIn-berichten), waardoor de oudste records niet meer zichtbaar waren ' +
      'en de gele waarschuwing bovenin verscheen. Comms worden nu in pagina\'s ' +
      'opgehaald tot 5000 records, zodat alles geladen wordt.',
    changes: [
      'FETCH_LIMITS.comms verhoogd van 1000 naar 5000.',
      'Nieuwe fetchAllRows-helper: pagineert met .range() in batches van 1000, ' +
        'zodat de server-side max-rows limiet (vaak 1000) omzeild wordt.',
      'Comms-fetch gebruikt nu deze gepagineerde helper.',
    ],
    files: [
      'src/hooks/usePipelineData.js',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.55.5',
  },
  {
    version: '1.55.4',
    date: '2026-07-14T09:46:05Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feat',
    title: 'Contactdetails - email-status (geblokkeerd / mag gemaild) tonen + togglen',
    summary:
      'In de contactdetails (accountview-paneel en zoekpopup) staat nu onder het ' +
      'e-mailadres een "Email status"-regel: rood ⊘ "Geblokkeerd voor email" of ' +
      'groen ✉ "Mag gemaild worden". Klikken schakelt de blokkade (do_not_email) ' +
      'meteen om, met dezelfde kleuren als het icoon in de marketing-lijst.',
    changes: [
      'InlineContactDetail toont do_not_email als klikbare status onder het e-mailveld.',
      'Toggle schrijft via de bestaande saveField-helper en ververst de lijst.',
    ],
    files: ['src/bd/inline-details.jsx', 'src/bd/changelog.js', 'VERSION', 'package.json'],
    gitTag: 'v1.55.4',
  },
  {
    version: '1.55.3',
    date: '2026-07-14T09:24:20Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feat',
    title: 'Newsletter - afmeldingen syncen naar het verzendstatus-icoon',
    summary:
      'Als iemand zich bij Resend afmeldt, werd het groene envelop-icoon in de ' +
      'marketing-tab niet rood (do_not_email veranderde niet mee). Resend stuurt ' +
      'daar geen betrouwbare webhook voor. Nu haalt de CRM de actuele afmeld-status ' +
      'op uit Resend - automatisch bij het openen van de marketing-tab en via een ' +
      'knop "Sync afmeldingen" - en zet afgemelde contacten op do_not_email.',
    changes: [
      'Nieuw endpoint api/resend-sync-unsubscribes.js: leest alle afgemelde contacten (GET /contacts, gepagineerd) en zet ze in de CRM op do_not_email.',
      'Eenrichting: een bestaande blokkade wordt nooit automatisch opgeheven (niemand ongewild opnieuw mailen).',
      'Case-ongevoelige e-mailmatch tussen Resend en CRM.',
      'Marketing-tab: auto-sync bij openen + knop "↻ Sync afmeldingen" met statustekst; herlaadt de lijst als er nieuwe afmeldingen zijn.',
    ],
    files: ['api/resend-sync-unsubscribes.js', 'src/bd/marketing-view.jsx', 'src/bd/changelog.js', 'VERSION', 'package.json'],
    gitTag: 'v1.55.3',
  },
  {
    version: '1.55.2',
    date: '2026-07-14T09:01:07Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Newsletter - broadcast werkt weer (aangepast aan Resend\'s nieuwe segments-API)',
    summary:
      'Resend heeft "Audiences" hernoemd naar top-level "Segments" en het API-model ' +
      'gewijzigd. Daardoor werden contacten niet meer correct aan het verzend-segment ' +
      'gekoppeld en faalde elke broadcast met "The audience you are sending has no ' +
      'contacts" (422). De broadcast koppelt contacten nu via de nieuwe endpoints en ' +
      'wacht tot het segment gevuld is voor het verstuurt.',
    changes: [
      'Segment maken zonder audience_id (segments zijn nu top-level); RESEND_AUDIENCE_ID niet meer nodig.',
      'Bestaand contact -> POST /contacts/{email}/segments/{id}; nieuw contact -> POST /contacts met segments:[{id}].',
      'Afmelden is nu globaal per contact; afgemelden worden overgeslagen en in de CRM op do_not_email gezet.',
      'Verificatie-poll op segment-inhoud voor het versturen (voorkomt de 422 door eventual consistency).',
    ],
    files: ['api/resend-broadcast.js', 'src/bd/changelog.js', 'VERSION', 'package.json'],
    gitTag: 'v1.55.2',
  },
  {
    version: '1.55.1',
    date: '2026-07-14T08:52:55Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Newsletter - echte Resend-foutmelding tonen bij mislukte broadcast',
    summary:
      'Bij een mislukte broadcast toonde de app alleen een vage tekst zoals ' +
      '"broadcast versturen faalde", terwijl Resend de echte reden in een ' +
      'detail-veld teruggeeft. Die reden wordt nu op het scherm getoond en ' +
      'server-side gelogd, zodat de oorzaak van een mislukte verzending direct ' +
      'zichtbaar is.',
    changes: [
      'resend-broadcast.js logt nu status + Resend-detail bij elke mislukte stap (segment/broadcast/send).',
      'Composer toont Resend\'s detail-boodschap achter de generieke fouttekst.',
      'Diagnostische log van segment-vulling (inSeg/skipped) toegevoegd.',
    ],
    files: ['api/resend-broadcast.js', 'src/bd/marketing-composer.jsx', 'src/bd/changelog.js', 'VERSION', 'package.json'],
    gitTag: 'v1.55.1',
  },
  {
    version: '1.55.0',
    date: '2026-07-14T08:23:34Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feat',
    title: 'Newsletter - afmeldingen worden onthouden (vaste audience + segment)',
    summary:
      'De newsletter-broadcast gebruikt nu één vaste Resend-audience met een ' +
      'segment per verzending, in plaats van elke keer een nieuwe audience. ' +
      'Daardoor blijven afmeldingen bewaard en worden afgemelde contacten nooit ' +
      'opnieuw gemaild. Afmeldingen worden bij elke verzending teruggesynct naar ' +
      'do_not_email in de CRM (Resend stuurt daar zelf geen webhook voor).',
    changes: [
      'Vaste audience (RESEND_AUDIENCE_ID) + per-campagne segment als doelgroep.',
      'Bestaand contact -> PATCH in segment (afmeld-status behouden); nieuw -> POST. Nooit meer unsubscribed:false forceren.',
      'Afgemelde contacten worden overgeslagen en in de CRM op do_not_email gezet (pull-sync).',
      'Dode contact.updated-webhooktak + tijdelijke diagnostiek verwijderd; secret-normalisatie behouden.',
    ],
    files: ['api/resend-broadcast.js', 'api/marketing-webhook.js', 'src/bd/changelog.js', 'VERSION', 'package.json', 'CLAUDE.md'],
    gitTag: 'v1.55.0',
  },
  {
    version: '1.54.3',
    date: '2026-07-13T22:46:20Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Newsletter - afmeld-footer in het Engels',
    summary:
      'De automatische afmeld-footer in broadcasts staat nu in het Engels ' +
      '("You are receiving this email because you are in contact with Eclectik. Unsubscribe").',
    changes: [
      'Afmeld-footer tekst van Nederlands naar Engels.',
    ],
    files: ['api/resend-broadcast.js', 'src/bd/changelog.js', 'VERSION', 'package.json'],
    gitTag: 'v1.54.3',
  },
  {
    version: '1.54.2',
    date: '2026-07-13T22:37:38Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Newsletter - werkende afmeldlink in broadcasts',
    summary:
      'Broadcasts bevatten nu een werkende afmeldlink. Resend voegt die niet ' +
      'automatisch toe; de HTML moet de merge-tag {{{RESEND_UNSUBSCRIBE_URL}}} ' +
      'bevatten. Zonder die link deed afmelden niets en werd niemand afgemeld. ' +
      'De app voegt nu een afmeld-footer toe als de nieuwsbrief die tag niet heeft.',
    changes: [
      'resend-broadcast.js voegt automatisch een afmeld-footer met {{{RESEND_UNSUBSCRIBE_URL}}} toe als de HTML die mist (wettelijk verplicht + nodig voor afmeld-sync).',
      'Pas als iemand via die link afmeldt, vuurt Resend contact.updated en zet de webhook do_not_email in de CRM.',
    ],
    files: ['api/resend-broadcast.js', 'src/bd/changelog.js', 'VERSION', 'package.json'],
    gitTag: 'v1.54.2',
  },
  {
    version: '1.54.1',
    date: '2026-07-13T22:14:20Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Webhook - robuustere afmeld-verificatie + diagnostiek',
    summary:
      'De Resend-webhook (afmeldingen + e-mail-tracking) normaliseert de signing ' +
      'secret nu (strip quotes/whitespace) zodat een plak-artefact in de env-var ' +
      'de handtekeningcontrole niet meer laat falen. Bij een mislukte controle ' +
      'wordt nu diagnostiek gelogd (zonder de secret te tonen).',
    changes: [
      'verifySvixSignature trimt en strip-t quotes rond RESEND_WEBHOOK_SECRET.',
      'Bij 401 wordt secret-lengte/prefix + aanwezige svix-headers gelogd voor diagnose.',
    ],
    files: ['api/marketing-webhook.js', 'src/bd/changelog.js', 'VERSION', 'package.json'],
    gitTag: 'v1.54.1',
  },
  {
    version: '1.54.0',
    date: '2026-07-13T21:52:03Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feat',
    title: 'Newsletter via Resend Broadcasts (marketingplan i.p.v. transactioneel)',
    summary:
      'Een campagne kun je nu als newsletter versturen via Resend Broadcasts, zodat ' +
      'het marketing (contact-)plan wordt gebruikt en niet langer de transactionele ' +
      'daglimiet. In de composer kies je "Verzenden via": Newsletter (Broadcast) of ' +
      'Transactioneel (1-op-1). De 1-op-1 playbook-mails blijven transactioneel.',
    changes: [
      'Nieuwe verzendmodus in de composer: Newsletter (Broadcast) is de default; transactioneel blijft beschikbaar.',
      'Per campagne wordt een Resend-audience aangemaakt, gevuld met exact de geselecteerde contacten, en als broadcast verstuurd.',
      'Personalisatie: voornaam via Resend merge-tag (uit {{first_name}}).',
      'Afmelden via de Resend-link zet do_not_email in de CRM (contact.updated-webhook).',
      'Afzenderkeuze (v1.51.6) wordt meegenomen; broadcast-modus slaat de 3-daagse spam-preventie over (je mailt bewust de hele lijst).',
    ],
    files: [
      'src/lib/broadcast-recipients.js',
      'api/resend-broadcast.js',
      'api/marketing-webhook.js',
      'src/bd/marketing-composer.jsx',
      'sql/schema_campaign_broadcast_2026-07-13.sql',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
      'CLAUDE.md',
    ],
    gitTag: 'v1.54.0',
  },
  {
    version: '1.53.0',
    date: '2026-07-09T13:43:30Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feat',
    title: 'Scorecard-intake - antwoorden afgeschermd, samenvatting bij de lead',
    summary:
      'De AI Transformation Scorecard op de nieuwe website levert nu leads op. ' +
      'Ruwe antwoorden gaan naar een afgeschermde form_responses-tabel (niet ' +
      'zichtbaar in de CRM); de marketing lead krijgt alleen scores, kwadrant ' +
      'en route in de historie. Marco krijgt direct mail bij een assessment-' +
      'route of een index van 70 of hoger.',
    changes: [
      'Nieuwe afgeschermde tabel form_responses (generiek: toekomstige formulieren zijn een nieuwe form_type).',
      'Nieuw endpoint /api/scorecard-intake: herberekent scores server-side, slaat ruwe antwoorden afgeschermd op.',
      'Marketing lead + scorecard_completed-activiteit met alleen de samenvatting (privacyregel uit de scorecard-spec).',
      'Notificatiemail bij hete leads; statistiek-views scorecard_weekly_stats en scorecard_stats_by_role.',
    ],
    files: [
      'api/scorecard-intake.js',
      'api/_lib/scorecard-lib.js',
      'api/_lib/marketing-lead-store.js',
      'api/website-signal.js',
      'sql/schema_form_responses.sql',
      'src/bd/changelog.js', 'VERSION', 'package.json',
    ],
    gitTag: 'v1.53.0',
  },
  {
    version: '1.52.0',
    date: '2026-07-08T13:53:34Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feat',
    title: 'Marketing leads - website-aanmeldingen in een eigen administratie',
    summary:
      'Aanmeldingen op de nieuwe website (benchmark-waitlist, straks ook de ' +
      'scorecards) komen nu binnen in een eigen marketing-leads-administratie, ' +
      'los van de sales-funnel. Nieuwe tab Marketing → Leads toont ze met hun ' +
      'volledige historie; promoveren naar een sales lead is een bewuste ' +
      'handmatige actie.',
    changes: [
      'Nieuwe tabellen marketing_leads en marketing_lead_activity (losstaand, geen koppeling met de funnel).',
      'Nieuw endpoint /api/website-signal: beveiligde intake vanaf de website; dedupliceert op e-mail en bewaart elke interactie apart.',
      'Marketing → Leads tab: filteren op status, historie uitklappen, "Promoveer" (maakt sales lead aan), "Archiveer" en "Heractiveer".',
      'Toekomstige formulieren (extra waitlist-vragen, scorecards) passen in het datamodel zonder schemawijziging.',
    ],
    files: [
      'api/website-signal.js',
      'api/_lib/website-signal-lib.js',
      'src/bd/marketing-leads.jsx',
      'src/bd/marketing-view.jsx',
      'sql/schema_marketing_leads.sql',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.52.0',
  },
  {
    version: '1.51.6',
    date: '2026-07-01T14:24:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feat',
    title: 'Campaign - afzender (From) aanpasbaar',
    summary:
      'In de campagne-composer kun je nu de afzender kiezen: een keuzelijst met ' +
      'de teamadressen op eclektik.co (Marketing, Olivier, Marco, Yarmilla) plus ' +
      'een vrij aanpasbare weergavenaam. Voorheen stond de From vast op ' +
      'Marketing <marketing@eclectik.co>.',
    changes: [
      'From-adres via keuzelijst (alleen geverifieerde eclektik.co-adressen, i.v.m. bezorging via Resend).',
      'Weergavenaam vrij aanpasbaar; vult automatisch mee bij het kiezen van een ander adres.',
      'from_name/from_email worden meegestuurd naar de verzend-API (die dit al ondersteunde).',
    ],
    files: [
      'src/bd/marketing-composer.jsx',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.51.6',
  },
  {
    version: '1.51.5',
    date: '2026-07-01T12:35:24Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feat',
    title: 'Status Email - zie de Surfe-uitkomst per contact in Marketing',
    summary:
      'Als je via "Find emails (Surfe)" een e-mail probeert te vinden, wordt de ' +
      'uitkomst nu per contact vastgelegd en getoond in de Marketing-tab: een ' +
      'groene "✓ Surfe" bij gevonden, een rode "❌ Surfe" als er niets gevonden is. ' +
      'Zo zie je in één oogopslag wie na een Surfe-poging nog steeds geen e-mail ' +
      'heeft (handig voor een LinkedIn-only aanpak of een volgende zoekronde).',
    changes: [
      'Nieuwe kolom email_status op contacten (found_surfe / not_found_surfe / leeg).',
      'Surfe-zoekactie schrijft de uitkomst per contact terug; bij een API-fout blijft de status ongemoeid.',
      'Badge in de contactenlijst: ✓ Surfe (groen) / ❌ Surfe (rood).',
      'Nieuw "Status Email"-filter in het linkermenu: gevonden / niet gevonden / nog niet gezocht.',
    ],
    files: [
      'sql/schema_email_status_2026-07-01.sql',
      'api/surfe.js',
      'src/bd/adapters.js',
      'src/bd/marketing-contacts.jsx',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.51.5',
  },
  {
    version: '1.51.4',
    date: '2026-06-30T12:08:31Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Org chart - $/⭐-knoppen in contactdetail-naambalk',
    summary:
      'In het contactblok dat je vanuit de org chart opent, staan nu ook de ' +
      '$- (financieel contact) en ⭐- (primary contact) knoppen rechtsboven in de ' +
      'naambalk, net als in het normale contactblok. Zo kun je een contact direct ' +
      'als financieel of primary markeren zonder eerst naar de contactenlijst te gaan.',
    changes: [
      '$-knop (blauw) zet financieel contact aan/uit; ⭐-knop (groen) zet primary contact aan/uit.',
      'Gedrag en kleuren gelijk aan de knoppen in de normale contactenlijst.',
      'Sluitknop blijft uiterst rechts in de balk.',
    ],
    files: [
      'src/bd/lane-accounts.jsx',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.51.4',
  },
  {
    version: '1.51.3',
    date: '2026-06-30T10:58:50Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Org chart - contactdetail in dezelfde grijze kaart als normale weergave',
    summary:
      'Het contactblok dat je vanuit de org chart opent, ziet er nu hetzelfde uit ' +
      'als het normale contactdetailblok in de accountweergave: een lichtgrijze ' +
      'kaart met bovenin een balk met avatar, naam en functie van de contactpersoon. ' +
      'Voorheen was de achtergrond wit en stond er alleen een klein "Contact"-labeltje ' +
      'zonder naam.',
    changes: [
      'Contact-highlight krijgt een lichtgrijze kaart (var(--fill-1)) met rand, gelijk aan het normale blok.',
      'Naambalk bovenin: avatar (met primary/financieel-ring), naam en functie van de contactpersoon.',
      'Sluitknop blijft rechtsboven in de balk om terug te gaan naar het account.',
    ],
    files: [
      'src/bd/lane-accounts.jsx',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.51.3',
  },
  {
    version: '1.51.2',
    date: '2026-06-30T08:50:34Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Org chart - contactdetails openen bovenaan (geen scrollen)',
    summary:
      'De contactdetails die je vanuit de org chart opent, verschijnen nu direct ' +
      'onder de bedrijfsnaam bovenin het accountview-paneel, zodat alles in één ' +
      'keer zichtbaar is zonder te scrollen. Met een sluitknop ga je terug naar de ' +
      'gewone accountweergave.',
    changes: [
      'Contact-highlight toont InlineContactDetail bovenaan (onder de hero) i.p.v. inline in de lijst.',
      'Sluitknop zet de view terug naar het account.',
      'In-lijst auto-uitklap + scroll teruggedraaid.',
    ],
    files: [
      'src/bd/lane-accounts.jsx',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.51.2',
  },
  {
    version: '1.51.1',
    date: '2026-06-30T08:44:33Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Org chart - contact opent in accountview i.p.v. popup',
    summary:
      'Klik op een contact in de org chart opende een popup; dat gebeurt nu in het ' +
      'rechter accountview-paneel. Het juiste contact klapt daar inline open en ' +
      'scrollt in beeld, zonder modal eroverheen.',
    changes: [
      'Nieuw context-type "contact" in resolveContext (lane-accounts): toont het account met het contact als highlight.',
      'Contactrij klapt inline open bij highlight (key-wissel forceert heropenen) en scrollt in beeld.',
      'BDApp: org-chart onOpenContact zet rightContext {type:contact} i.p.v. de ContactDetailModal.',
    ],
    files: [
      'src/bd/lane-accounts.jsx',
      'src/bd/BDApp.jsx',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.51.1',
  },
  {
    version: '1.51.0',
    date: '2026-06-30T08:38:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feature',
    title: 'Org chart - klik op contact opent contactdetails',
    summary:
      'Klik je in de org chart op een contact-blokje, dan opent de contactdetail-' +
      'weergave (dezelfde als elders in de app). Slepen om een blokje te verplaatsen ' +
      'opent niets - alleen een echte klik. Placeholders (onbekend contact) hebben ' +
      'geen detailweergave.',
    changes: [
      'OrganogramView: onNodeClick opent de contactdetails via onOpenContact.',
      'BDApp: onOpenContact gekoppeld aan de bestaande ContactDetailModal (openContactId).',
    ],
    files: [
      'src/components/organogram/OrganogramView.jsx',
      'src/bd/BDApp.jsx',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.51.0',
  },
  {
    version: '1.50.5',
    date: '2026-06-29T19:37:34Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Org chart - tab in het Engels + menu-naam "Org.chart"',
    summary:
      'Alle teksten in de organogram-tab staan nu in het Engels. De naam in de ' +
      'menubalk bovenaan is "Org.chart" geworden.',
    changes: [
      'Topbar-knop hernoemd naar "Org.chart".',
      'Alle UI-teksten in OrganogramView, OrgPalette, ContactNode en DealPicker vertaald naar het Engels.',
    ],
    files: [
      'src/bd/topbar.jsx',
      'src/components/organogram/OrganogramView.jsx',
      'src/components/organogram/OrgPalette.jsx',
      'src/components/organogram/ContactNode.jsx',
      'src/components/organogram/DealPicker.jsx',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.50.5',
  },
  {
    version: '1.50.4',
    date: '2026-06-29T19:32:56Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Organogram - contactenlijst A-Z gesorteerd',
    summary:
      'De contactpersonen in het linkermenu staan nu alfabetisch op naam (A-Z), ' +
      'net als in de accountweergave.',
    changes: [
      'OrganogramView: accContacts gesorteerd op naam (localeCompare).',
    ],
    files: [
      'src/components/organogram/OrganogramView.jsx',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.50.4',
  },
  {
    version: '1.50.3',
    date: '2026-06-29T16:35:35Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Organogram - primary/financieel-ringen ook in linkermenu',
    summary:
      'De groene (primary) en blauwe (financieel) rondjes om de initialen staan nu ' +
      'ook in het linkermenu bij de contactpersonen, gelijk aan de blokjes op het canvas.',
    changes: [
      'OrgPalette: avatar-ring (groen primary / blauw financieel, gelaagd bij beide).',
    ],
    files: [
      'src/components/organogram/OrgPalette.jsx',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.50.3',
  },
  {
    version: '1.50.2',
    date: '2026-06-29T16:33:43Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Organogram - functietitels netjes + functies in linkermenu',
    summary:
      'Contactblokjes worden niet meer breed bij een lange functiebenaming: de ' +
      'titel breekt af naar de volgende regel (max 2 regels, daarna afgekapt) en ' +
      'het blokje heeft een maximumbreedte. Daarnaast staan in het linkermenu nu ' +
      'ook de functies onder de naam van elke contactpersoon.',
    changes: [
      'ContactNode: maxWidth op het blokje; functietitel breekt af tot 2 regels (line-clamp).',
      'OrgPalette: functie/rol onder de naam in de contactenlijst.',
    ],
    files: [
      'src/components/organogram/ContactNode.jsx',
      'src/components/organogram/OrgPalette.jsx',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.50.2',
  },
  {
    version: '1.50.1',
    date: '2026-06-29T16:30:40Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Organogram - gekoppelde deals onder elkaar',
    summary:
      'De deal-chips op een contactblokje stonden naast elkaar (wrappend). Ze ' +
      'staan nu onder elkaar, wat de leesbaarheid verbetert bij meerdere deals.',
    changes: [
      'ContactNode: deal-chips van horizontale wrap naar verticale kolom.',
    ],
    files: [
      'src/components/organogram/ContactNode.jsx',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.50.1',
  },
  {
    version: '1.50.0',
    date: '2026-06-29T16:25:48Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feature',
    title: 'Organogram - zichtbare Opslaan-knop',
    summary:
      'Naast de automatische opslag is er nu een expliciete "Opslaan"-knop bovenin ' +
      'het organogram. Klik erop om direct op te slaan; je ziet "Opslaan…" tijdens ' +
      'het opslaan en daarna kort "✓ opgeslagen". Mislukt het, dan verschijnt ' +
      '"⚠ niet opgeslagen".',
    changes: [
      'Opslaan-knop in de kop (alleen zichtbaar als er een account gekozen is).',
      'Statusfeedback: Opslaan… / ✓ opgeslagen / ⚠ niet opgeslagen.',
      'Autosave blijft actief op de achtergrond.',
    ],
    files: [
      'src/components/organogram/OrganogramView.jsx',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.50.0',
  },
  {
    version: '1.49.2',
    date: '2026-06-29T16:17:10Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Organogram - opslaan werkt nu echt (RLS-policy)',
    summary:
      'Een organogram verdween bij het wisselen tussen accounts. Oorzaak zat in ' +
      'de database, niet in de code: de tabellen organogram_nodes/edges hadden ' +
      'RLS aan staan maar geen toegangs-policy (deny-all), zodat de frontend niet ' +
      'kon lezen of schrijven - opslaan faalde stil en laden gaf niets terug. De ' +
      'uniforme project-policy (authenticated full access) is toegevoegd; de fix is ' +
      'direct actief (server-side, geen deploy nodig).',
    changes: [
      'Policy "Authenticated full access" toegevoegd op organogram_nodes en organogram_edges.',
      'SQL bewaard in sql/schema_organogram_rls_2026-06-29.sql.',
    ],
    files: [
      'sql/schema_organogram_rls_2026-06-29.sql',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.49.2',
  },
  {
    version: '1.49.1',
    date: '2026-06-29T15:48:53Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Organogram - deal koppelen werkt weer',
    summary:
      '"Koppel deal aan contact" deed niets bij het droppen op een blokje. ' +
      'Oorzaak: de deal-sleep gebruikte effectAllowed "link", terwijl het canvas ' +
      'bij dragover dropEffect "move" zet; die combinatie weigert de browser, ' +
      'waardoor het drop-event nooit afging. Nu overal "move", zodat de dropdown ' +
      'met deals weer verschijnt.',
    changes: [
      'OrgPalette: deal-sleep effectAllowed van "link" naar "move".',
      'ContactNode: dropEffect voor deal-drop van "link" naar "move".',
    ],
    files: [
      'src/components/organogram/OrgPalette.jsx',
      'src/components/organogram/ContactNode.jsx',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.49.1',
  },
  {
    version: '1.49.0',
    date: '2026-06-29T15:40:55Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feature',
    title: 'Organogram - verbonden contact wegklikken wordt placeholder',
    summary:
      'Klik je een contact weg (×) dat verbonden is met andere contacten, dan ' +
      'verdwijnt de structuur niet langer: het blokje wordt automatisch een ' +
      '"onbekend contact" op dezelfde plek met dezelfde lijnen, en de ' +
      'contactpersoon komt weer terug in de linkerbalk (zodat je hem elders kunt ' +
      'plaatsen of de placeholder later opnieuw kunt invullen). Een blokje zonder ' +
      'verbindingen verdwijnt gewoon, zoals voorheen.',
    changes: [
      'onRemoveNode: verbonden contact -> placeholder (contactId null, label/dealRefs gewist); lijnen + positie blijven.',
      'Los blokje of placeholder zonder verbindingen wordt nog steeds verwijderd.',
    ],
    files: [
      'src/components/organogram/OrganogramView.jsx',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.49.0',
  },
  {
    version: '1.48.0',
    date: '2026-06-29T15:12:59Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feature',
    title: 'Organogram - onbekend contact (placeholder)',
    summary:
      'Je kunt nu een "onbekend contact" op het canvas zetten: een placeholder ' +
      'voor iemand wiens naam je nog niet weet (bv. de teamlead boven een team). ' +
      'Zo zet je alvast de structuur. Sleep later een contactpersoon uit de ' +
      'linkerbalk bovenop de placeholder om die te vervangen - positie en lijnen ' +
      'blijven behouden. Dubbelklik op een placeholder voor een rolhint (bv. "Teamlead").',
    changes: [
      'Sleepbaar "＋ Onbekend contact" in de linkerbalk → placeholder-blokje (?) op canvas.',
      'Placeholder vervangen door echt contact: contact uit linkerbalk erop slepen.',
      'Rolhint op placeholder via dubbelklik (optioneel label).',
      'DB: organogram_nodes.contact_id mag nu leeg zijn + nieuw label-veld.',
      'IO + tests bijgewerkt voor nullable contactId en label.',
    ],
    files: [
      'sql/schema_organogram_unknown_2026-06-29.sql',
      'src/components/organogram/ContactNode.jsx',
      'src/components/organogram/OrgPalette.jsx',
      'src/components/organogram/OrganogramView.jsx',
      'src/components/organogram/OrganogramContext.js',
      'src/components/organogram/lib/organogramIO.js',
      'src/components/organogram/lib/organogramIO.test.js',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.48.0',
  },
  {
    version: '1.47.0',
    date: '2026-06-29T15:01:45Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feature',
    title: 'Organogram - contact terugzetten + peers via zijkanten',
    summary:
      'Twee verbeteringen aan het organogram. Elk blokje heeft nu een ×-knop: ' +
      'klik die en het blokje (met zijn lijnen) verdwijnt van het canvas en de ' +
      'contactpersoon komt weer sleepbaar terug in de linkerbalk. En je kunt ' +
      'contactpersonen op gelijk niveau koppelen via de linker- en rechterzijde ' +
      'van hun blokje: dat wordt automatisch een peer-relatie met een duidelijk ' +
      'andere lijn (gestippeld blauw, horizontaal), naast de hiërarchie boven/onder ' +
      '(doorgetrokken grijs). Het relatietype volgt uit de gebruikte kant en blijft ' +
      'na herladen behouden.',
    changes: [
      'ContactNode: ×-knop verwijdert het blokje van het canvas (terug naar linkerbalk).',
      'ContactNode: handles op links/rechts (peer, blauw) naast boven/onder (hiërarchie, grijs).',
      'onConnect leidt rel_type af uit de gebruikte kant; handlesFor() koppelt rel_type aan handles.',
      'Edges bewaren geen handle-kolom; de kant wordt afgeleid uit rel_type bij laden.',
      'Dubbelklik op een lijn wisselt type én verplaatst de aanhechting mee.',
    ],
    files: [
      'src/components/organogram/ContactNode.jsx',
      'src/components/organogram/OrganogramView.jsx',
      'src/components/organogram/OrganogramContext.js',
      'src/components/organogram/lib/organogramIO.js',
      'src/components/organogram/lib/organogramIO.test.js',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.47.0',
  },
  {
    version: '1.46.0',
    date: '2026-06-29T14:06:26Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feature',
    title: 'Organogram - org-charts per account',
    summary:
      'Nieuwe view "Organogram" tussen Meetings en Comms. Per account bouw je ' +
      'een organogram door contactpersonen vanuit de linkerbalk op een canvas te ' +
      'slepen (React Flow, zoals Playbooks). Je legt hiërarchie (rapporteert aan) ' +
      'en peer-relaties (gelijk niveau, bv. 2 partners) met onderscheiden lijnen; ' +
      'losstaande groepjes blijven gewoon onverbonden. Deals koppel je visueel aan ' +
      'een contact door "Koppel deal" op een blokje te slepen en in de dropdown een ' +
      'deal te kiezen (chip op het blokje). De accountkeuze synct met de rechter ' +
      'Account 360-tab. Alles wordt automatisch opgeslagen.',
    changes: [
      'Twee nieuwe tabellen: organogram_nodes + organogram_edges (per account).',
      'React Flow-canvas met custom ContactNode (avatar, ★/$ badges, deal-chips).',
      'Sleep-palette met contactpersonen (al-geplaatste gedimd) en deal-koppeling.',
      'Twee lijnsoorten: reports_to (doorgetrokken) en peer (gestippeld); dubbelklik wisselt.',
      'Deal-koppeling puur visueel via deal_refs (jsonb); chip klikt door naar de deal.',
      'Autosave (gedebounced); accountkeuze gesynct met BDApp/Account 360.',
    ],
    files: [
      'sql/schema_organogram_2026-06-29.sql',
      'src/components/organogram/OrganogramView.jsx',
      'src/components/organogram/ContactNode.jsx',
      'src/components/organogram/OrgPalette.jsx',
      'src/components/organogram/DealPicker.jsx',
      'src/components/organogram/OrganogramContext.js',
      'src/components/organogram/lib/organogramIO.js',
      'src/components/organogram/lib/organogramIO.test.js',
      'src/bd/topbar.jsx',
      'src/bd/BDApp.jsx',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.46.0',
  },
  {
    version: '1.45.0',
    date: '2026-06-29T10:19:42Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feature',
    title: 'Account 360 - financieel contact ($) + meerdere primary contacten',
    summary:
      'Contactrijen in Account 360 hebben nu naast het sterretje (primary) een ' +
      'dollarteken ($) waarmee je iemand als financieel contact markeert. Beide ' +
      'vlaggen mogen bij meerdere personen per account tegelijk staan. Het sterretje ' +
      'kleurt het avatar-rondje groen, het dollarteken blauw (beide samen = groene ' +
      'binnenring + blauwe buitenring). "Mark former" is verhuisd van de hover-knop ' +
      'in de rij naar een vaste knop naast "Inactivate" in de uitgeklapte contactdetails.',
    changes: [
      'Nieuwe kolom contacts.is_financial (boolean, default false) - additieve migratie.',
      'is_financial doorgevoerd in usePipelineData.adaptContact + adapters.adaptContact.',
      'Nieuw $-icoon in atoms.jsx; $-knop links van het sterretje in de contactrij.',
      'Sterretje staat nu meerdere primary-contacten per account toe (clear-others verwijderd).',
      'Avatar-ring: groen = primary, blauw = financieel, gelaagd bij beide.',
      '"Mark former" als vaste knop naast Inactivate in inline-details.jsx; weg uit de rij-hover.',
    ],
    files: [
      'src/bd/lane-accounts.jsx',
      'src/bd/inline-details.jsx',
      'src/bd/atoms.jsx',
      'src/bd/adapters.js',
      'src/hooks/usePipelineData.js',
      'sql/schema_contact_is_financial_2026-06-29.sql',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.45.0',
  },
  {
    version: '1.44.0',
    date: '2026-06-24T05:39:26Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feature',
    title: 'Account 360 - vrije industrie invoeren (met suggesties)',
    summary:
      'Het Industry-veld in Account 360 was een dropdown met 15 vaste ' +
      'sectoren. Nu kun je elke industrie typen (bv. "Utilities"), met de 15 ' +
      'sectoren plus alle al-gebruikte industrieën als suggestie. Een nieuwe ' +
      'waarde verschijnt voortaan vanzelf als suggestie.',
    changes: [
      'Industry-dropdown vervangen door een vrij-tekstveld met datalist-suggesties.',
      'Suggesties = 15 sectoren + alle distinct industrieën uit de DB.',
      'InlineField kreeg een optionele "suggestions"-prop (autocomplete).',
      'Reporting rolt vrije industrieën op via SECTOR_OF; "Utilities" toegevoegd ' +
        'aan de map (→ Energy, Resources & Agriculture). Onbekende waarden ' +
        'vallen onder "Other" tot ze gemapt worden.',
    ],
    files: [
      'src/bd/inline-details.jsx',
      'src/bd/industry-breakdown.jsx',
      'src/bd/changelog.js',
    ],
    gitTag: 'v1.44.0',
  },
  {
    version: '1.43.1',
    date: '2026-06-24T05:39:26Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Account 360 - velden wijzigen ververst nu de rest van de app',
    summary:
      'Een account-veld aanpassen in Account 360 (bv. aantal werknemers ' +
      'invullen) werkte de DB wel bij, maar niet de gedeelde data. Daardoor ' +
      'bleef een bedrijf bv. onder het Werknemers-filter "Onbekend" staan tot ' +
      'een harde refresh. Nu wordt na het opslaan direct ververst.',
    changes: [
      'InlineAccountDetails roept refetch() aan na het opslaan van een veld ' +
        '(en bij parent wijzigen) - consistent met InlineContactDetail.',
    ],
    files: [
      'src/bd/inline-details.jsx',
      'src/bd/lane-accounts.jsx',
      'src/bd/changelog.js',
    ],
    gitTag: 'v1.43.1',
  },
  {
    version: '1.43.0',
    date: '2026-06-24T05:39:26Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feature',
    title: 'Marketing - accountlijst beweegt live mee met je filters',
    summary:
      'Terwijl je in de Marketing-tab contacten filtert, toont het ' +
      'Account-paneel rechts alleen de bedrijven van de overgebleven ' +
      'contacten. Zo open en bewerk je die accounts direct in Account 360.',
    changes: [
      'Accountlijst (rechterpaneel) versmalt live tot de bedrijven van de ' +
        'gefilterde contacten - alleen in de Marketing-view, en alleen als er ' +
        'daadwerkelijk gefilterd wordt.',
      'Banner in de accountlijst: "Gefilterd op je marketing-selectie (N)".',
      'Eigen zoek/type-filter van de accountlijst blijft werken (AND erbinnen).',
      'Geen koppeling buiten de Marketing-view; filters loslaten = lijst weer ' +
        'volledig.',
    ],
    files: [
      'src/bd/BDApp.jsx',
      'src/bd/marketing-view.jsx',
      'src/bd/marketing-contacts.jsx',
      'src/bd/lane-accounts.jsx',
      'src/bd/changelog.js',
    ],
    gitTag: 'v1.43.0',
  },
  {
    version: '1.42.2',
    date: '2026-06-24T05:39:26Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feature',
    title: 'Marketing - "(leeg)"-optie bij Land/Stad/Industrie/Werknemers',
    summary:
      'De account-filters Land, Stad en Industrie hebben nu een "(leeg)"-optie ' +
      'en Werknemers een "Onbekend"-knop. Daarmee vind je contacten waarvan ' +
      'het gekoppelde account die waarde mist (of helemaal geen account heeft).',
    changes: [
      '"(leeg)"-optie bovenaan de Land/Stad/Industrie-dropdowns, met telling.',
      '"Onbekend"-knop bij Werknemers voor accounts zonder employee_count.',
      'Bedrijf houdt bewust geen leeg-optie (contact zonder account = geen naam).',
    ],
    files: [
      'src/bd/marketing-contacts.jsx',
      'src/bd/changelog.js',
    ],
    gitTag: 'v1.42.2',
  },
  {
    version: '1.42.1',
    date: '2026-06-24T05:39:26Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Marketing - stadfilter toont echte stad i.p.v. straatadres',
    summary:
      'Het Stad-filter in de Marketing-tab toonde het straatadres in plaats ' +
      'van de stadsnaam (bv. London). De adapter-keten overschreef de stad ' +
      'met het adres; nu wordt de echte companies.city gebruikt.',
    changes: [
      'usePipelineData: echte stadsnaam bewaard als cityName (los van het ' +
        'city-veld dat bewust het straatadres toont).',
      'adaptAccount gebruikt cityName voor account.city → marketing-stadfilter.',
    ],
    files: [
      'src/hooks/usePipelineData.js',
      'src/bd/adapters.js',
      'src/bd/changelog.js',
    ],
    gitTag: 'v1.42.1',
  },
  {
    version: '1.42.0',
    date: '2026-06-24T05:39:26Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feature',
    title: 'Marketing - filter contacten op account-gegevens',
    summary:
      'In de Marketing-tab kun je contacten nu filteren op kenmerken van het ' +
      'gekoppelde account: bedrijf, land, stad, industrie en aantal ' +
      'werknemers. Bijvoorbeeld: kies land = United Kingdom en je ziet alle ' +
      'contacten waarvan het bedrijf in UK zit.',
    changes: [
      'Nieuw "Account"-blok in de linker filtersidebar van de Contacts-tab.',
      'Bedrijf / Land / Stad / Industrie als zoekbare multi-select dropdowns ' +
        '(meerdere waarden tegelijk, met telling per waarde).',
      'Werknemers-filter met vaste buckets: 1-50, 51-200, 201-1000, ' +
        '1001-5000, 5000+ (meerdere tegelijk aanklikbaar).',
      'AND tussen categorieën, OR binnen een categorie; combineert met alle ' +
        'bestaande filters (tags, status, deals, email/linkedin).',
      'employeeCount toegevoegd aan de account-adapter (uit companies.employee_count).',
    ],
    files: [
      'src/bd/marketing-contacts.jsx',
      'src/bd/adapters.js',
      'src/bd/changelog.js',
    ],
    gitTag: 'v1.42.0',
  },
  {
    version: '1.41.16',
    date: '2026-06-18T14:08:35Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Account 360 - leesbaarheid hero-iconen en linkermarge',
    summary:
      'Het potlood- en chevron-icoon naast de bedrijfsnaam zijn groter voor ' +
      'leesbaarheid. De kerngegevens en secties krijgen meer ruimte aan de ' +
      'linkerkant zodat tekst niet meer onder de inklap-knop of tegen de ' +
      'framerand plakt.',
    changes: [
      'Chevron naast naam 10px -> 13px, potlood-icoon 11px -> 14px.',
      'Inklap-knop versmald (22px -> 16px) zodat content erlangs past.',
      'Horizontale padding account-paneel 14px -> 18px (hero, highlight, sectiekop, sectiebody).',
      'Kerngegevens-grid kreeg eigen horizontale padding van 18px (was 0).',
    ],
    files: [
      'src/bd/lane-accounts.jsx',
      'src/bd/styles.css',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.41.16',
  },
  {
    version: '1.41.15',
    date: '2026-06-18T14:08:35Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feature',
    title: 'Marketing - Tag yes/no filter in linker menu',
    summary:
      'Onder de Active yes/no filter staat nu een Tag yes/no filter. Yes toont ' +
      'alleen contacten met minstens 1 tag, No alleen contacten zonder tags.',
    changes: [
      'Nieuwe tagFilter-state + YesNoFilter "Tag" onder "Active" in marketing-contacts.jsx.',
      'Filtert op of het contact tags heeft (c.tags array niet leeg).',
    ],
    files: [
      'src/bd/marketing-contacts.jsx',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.41.15',
  },
  {
    version: '1.41.14',
    date: '2026-06-18T14:08:35Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feature',
    title: 'Account 360 - bedrijfsnaam inline aanpasbaar',
    summary:
      'De bedrijfsnaam in de account-hero (rechter accountview) heeft nu een ' +
      'potlood-knop. Klik erop om de naam ter plekke aan te passen; Enter slaat ' +
      'op, Esc annuleert. Schrijft direct naar companies.name.',
    changes: [
      'Nieuw EditableAccountName-component in lane-accounts.jsx (zelfde patroon als EditableDealTitle).',
      'Hero-naam toont nu een potlood-knop wanneer een account geselecteerd is.',
      'Opslaan via supabase.from("companies").update({ name }) + refetch.',
    ],
    files: [
      'src/bd/lane-accounts.jsx',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.41.14',
  },
  {
    version: '1.41.13',
    date: '2026-06-17T13:25:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'One-pager: ROI-lead met ROI in topic ook weren',
    summary:
      'Een legacy-lead (Moreno Scarfo bij Microsoft) had de ROI-aanduiding in het topic-veld i.p.v. product_line, waardoor de product_line-filter \'m niet ving. Lead-ROI-check verbreed: een lead met topic = "ROI" telt nu ook als ROI en valt uit de Leads-kolom. "ROE"-topics blijven (terecht) staan.',
    changes: [
      'onepager-modal.jsx: isROILead = isROI(product_line) OF topic === "ROI".',
    ],
    files: ['src/bd/onepager-modal.jsx', 'src/bd/changelog.js', 'VERSION', 'package.json'],
    gitTag: 'v1.41.13',
  },
  {
    version: '1.41.12',
    date: '2026-06-17T13:05:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'One-pager: alleen leads met bekende account in de Leads-kolom',
    summary:
      'De Leads-kolom toont nu alleen leads waar een account (bedrijf) aan gekoppeld is. Losse leads zonder bedrijf vallen weg. Filter geldt op de leads-tabel én op de qualify/develop-opps. Effect op de leads-tabel: van 33 non-ROI leads blijven er 11 met account over.',
    changes: [
      'onepager-modal.jsx: leadItems gefilterd op een resolvebare company-naam; earlyOpps krijgen dezelfde accountNameOf-check.',
    ],
    files: ['src/bd/onepager-modal.jsx', 'src/bd/changelog.js', 'VERSION', 'package.json'],
    gitTag: 'v1.41.12',
  },
  {
    version: '1.41.11',
    date: '2026-06-17T12:40:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'One-pager: geen omzetcijfers meer tonen',
    summary:
      'Op verzoek (contractors mogen geen omzet zien): de KPI-tegel "Won revenue 2026" (€408k) is weg, en de New-vs-recurring-sectie toont nu het AANTAL gewonnen deals i.p.v. €-bedragen - bars per jaar (new vs recurring), groei in aantal deals YoY en recurring-share %. De "€717k full year"-referentie is verwijderd. eurK-helper en won-revenue-berekening zijn geschrapt; nergens in de one-pager staat nog een omzetbedrag.',
    changes: [
      'onepager-modal.jsx: KPI-rij 6→5 (Won revenue weg); NewRecurring op deal-count basis (newN/recN) i.p.v. €; eurK + wonRevFull/wonRevCur/wonRevPrevFull verwijderd.',
    ],
    files: ['src/bd/onepager-modal.jsx', 'src/bd/changelog.js', 'VERSION', 'package.json'],
    gitTag: 'v1.41.11',
  },
  {
    version: '1.41.10',
    date: '2026-06-17T12:20:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'One-pager: ROI ook uit de Leads-kolom',
    summary:
      'ROI-leads worden nu ook uit de Leads-kolom geweerd (eerder bleven die staan). Filter geldt zowel op de leads-tabel (product_line=ROI) als op de qualify/develop-opps. Effect op de leads-tabel: 52 → 33 (19 ROI-leads weg). De hele lifecycle is daarmee ROI-vrij.',
    changes: [
      'onepager-modal.jsx: product_line toegevoegd aan leads-fetch; leadItems en earlyOpps gefilterd op !isROI.',
    ],
    files: ['src/bd/onepager-modal.jsx', 'src/bd/changelog.js', 'VERSION', 'package.json'],
    gitTag: 'v1.41.10',
  },
  {
    version: '1.41.9',
    date: '2026-06-17T12:05:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'One-pager: employee_count met decimaal/komma correct geparsed',
    summary:
      'De Company size-band parste employee_count door alle niet-cijfers weg te strepen, waardoor "1600.0" (IMC) als 16000 in de band 5.000+ belandde. Nu parseFloat na verwijderen van duizendtal-/spatie-scheiders, zodat "1600.0" → 1.600 (band 1.000–4.999) en "10,000" → 10.000. Lege/tekst-waarden blijven unknown.',
    changes: [
      'onepager-modal.jsx: size-band parse via Math.round(parseFloat(cleaned)) i.p.v. niet-cijfers strippen.',
    ],
    files: ['src/bd/onepager-modal.jsx', 'src/bd/changelog.js', 'VERSION', 'package.json'],
    gitTag: 'v1.41.9',
  },
  {
    version: '1.41.8',
    date: '2026-06-17T11:45:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'One-pager: ROI-opportunities uit kolommen proposal..sleeping',
    summary:
      'In de lifecycle-kolommen Proposal / Onboarding / Running / Sleeping worden ROI-opportunities (product_line = ROI) nu weggelaten - die sectie toont alleen de niet-ROI (Glint c.s.) projecten. De Leads-kolom houdt bewust álle types, inclusief ROI. Effect: proposal 9→8, running 17→15, sleeping 28→26 (5 ROI-deals weg uit de funnel; onboarding had er geen).',
    changes: [
      'onepager-modal.jsx: isROI-helper (product_line=ROI); proposal/onboarding/active/sleeping-buckets gefilterd op !isROI; leadsBucket ongewijzigd (alle types).',
    ],
    files: ['src/bd/onepager-modal.jsx', 'src/bd/changelog.js', 'VERSION', 'package.json'],
    gitTag: 'v1.41.8',
  },
  {
    version: '1.41.7',
    date: '2026-06-17T11:30:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feat',
    title: 'One-pager: lifecycle leads → sleeping (5 kolommen)',
    summary:
      'De projecten-sectie is omgebouwd van proposal→completed (4 kolommen) naar de volledige lifecycle (5 kolommen): Leads → Proposal → Onboarding → Running/Completed → Sleeping. Leads = de leads-tabel (qualify) + qualify/develop-opps (pre-proposal pijplijn). Running/Completed = stage active. Sleeping = stage past + Won (afgerond, revivable). In dit datamodel is een afgerond project gelijk aan sleeping, dus "completed" valt onder Sleeping; de active-kolom toont de lopende/af te ronden projecten.',
    changes: [
      'onepager-modal.jsx: leads-fetch nu rijen (id/full_name/topic/company_id) i.p.v. count; leadsBucket = leads-tabel + qualify/develop-opps; nieuwe sleeping-bucket (past/Won); funnel-grid naar 5 kolommen; footer-regel over early pipeline verwijderd.',
    ],
    files: ['src/bd/onepager-modal.jsx', 'src/bd/changelog.js', 'VERSION', 'package.json'],
    gitTag: 'v1.41.7',
  },
  {
    version: '1.41.6',
    date: '2026-06-17T11:05:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'One-pager-knop verplaatst naar War room (weg uit topbar)',
    summary:
      'De "📊 One-pager"-knop staat niet langer in de hoofd-topbar maar in het War room-tabblad, naast de sub-tabs Projects / Customer journey / Client coverage. De modal zelf blijft globaal in BDApp (full-screen overlay), alleen de trigger is verhuisd.',
    changes: [
      'lane-warroom.jsx: One-pager-knop naast de sub-tabs (prop onOpenOnepager).',
      'BDApp.jsx: onOpenOnepager doorgegeven aan WarRoomLane; verwijderd van Topbar.',
      'topbar.jsx: One-pager-knop + prop verwijderd.',
    ],
    files: ['src/bd/lane-warroom.jsx', 'src/bd/BDApp.jsx', 'src/bd/topbar.jsx', 'src/bd/changelog.js', 'VERSION', 'package.json'],
    gitTag: 'v1.41.6',
  },
  {
    version: '1.41.5',
    date: '2026-06-17T10:45:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feat',
    title: 'One-pager: win rate (alleen proposal-stage verliezen tellen)',
    summary:
      'Win-rate-blok toegevoegd, vergelijkbaar met de Reporting-tab maar met een striktere loss-definitie: alleen verloren deals die tot een proposal kwamen tellen als loss. pipeline_phase (Dynamics-veld) codeert de bereikte fase; 3-Propose of 4-Close = er is een proposal geweest, qualify/develop strandingen tellen niet mee. Geverifieerd tegen de DB: 49 won vs 46 proposal-stage lost = 52% (versus 43% als je alle 64 verliezen meetelt).',
    changes: [
      'onepager-modal.jsx: pipeline_phase aan fetch; reachedProposal = /propose|close/; winRate = won / (won + proposal-stage lost); nieuw WinRate-component (groot %, won/lost-balk, uitleg) tussen KPI-rij en projecten.',
    ],
    files: ['src/bd/onepager-modal.jsx', 'src/bd/changelog.js', 'VERSION', 'package.json'],
    gitTag: 'v1.41.5',
  },
  {
    version: '1.41.4',
    date: '2026-06-17T10:25:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feat',
    title: 'One-pager: client-profiel (geo / sector / omvang) i.p.v. lost-lijst',
    summary:
      'De "Lost in 2026"-sectie is vervangen door een client-profiel over de bedrijven waar we daadwerkelijk leveren (gewonnen / lopend / onboarding deals): geografie (US vs EMEA), sector-sterkte (industrieën geclusterd naar sectoren, want de ruwe industry-tekst is te versnipperd) en bedrijfsomvang naar werknemersaantal (employee_count, in banden). De "Lost in 2026"-KPI bovenin blijft staan voor funnel-compleetheid. Live berekend over dezelfde set, en geverifieerd tegen de database (35 clients: EMEA 22 / US 13; sectoren Life Sciences 6 · Manufacturing 6 · Consumer & Retail 5 · Technology 5 · Financial 4; omvang overwegend 1.000+ medewerkers).',
    changes: [
      'onepager-modal.jsx: companies-fetch uitgebreid met country/industry/employee_count; client-base = won/active/onboarding; region/sector/size berekend; nieuwe ProfilePanel-component; lost-sectie verwijderd (KPI-tegel blijft).',
    ],
    files: ['src/bd/onepager-modal.jsx', 'src/bd/changelog.js', 'VERSION', 'package.json'],
    gitTag: 'v1.41.4',
  },
  {
    version: '1.41.3',
    date: '2026-06-17T10:00:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'One-pager: grotere lettertypes voor presentatie',
    summary:
      'Tekst overal vergroot zodat de schermvullende one-pager goed leesbaar is op afstand tijdens een meeting. Project- en bedrijfsnamen het meest (11→15 / 9→12), plus KPI-cijfers (28→36), kolomkoppen en -tellingen, sectietitels, de new/recurring-balken en de groei-indicator.',
    changes: [
      'onepager-modal.jsx: font-sizes opgehoogd in Kpi, Section, FunnelCol (project/klant), lost-chips, header, footer en NewRecurring; balkhoogte + paddings iets ruimer.',
    ],
    files: ['src/bd/onepager-modal.jsx', 'src/bd/changelog.js', 'VERSION', 'package.json'],
    gitTag: 'v1.41.3',
  },
  {
    version: '1.41.2',
    date: '2026-06-17T09:40:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'One-pager: eerlijke YTD-vs-YTD omzetvergelijking',
    summary:
      'De new-vs-recurring vergelijking zette een half jaar 2026 (t/m vandaag) tegen een vol jaar 2025, wat structureel een daling toonde (-43%) ongeacht de werkelijke prestatie. Nu worden beide jaren op dezelfde periode geteld: 1 jan t/m dezelfde kalenderdag (MM-DD). De groei-% is daarmee een echte like-for-like vergelijking. Het volledige jaar 2025 staat als losse referentieregel eronder. De "new = eerste gewonnen deal per klant"-bepaling kijkt nog steeds naar de volledige historie; alleen de jaar-aggregatie krijgt de YTD-grens.',
    changes: [
      'onepager-modal.jsx: nrYtdFor(yr) telt won-deals t/m current_date MM-DD per jaar; groei-% = YTD vs YTD; rij-labels "2025 YTD"/"2026 YTD"; sectietitel + voetnoot tonen de YTD-periode; volledig jaar 2025 als referentie.',
    ],
    files: ['src/bd/onepager-modal.jsx', 'src/bd/changelog.js', 'VERSION', 'package.json'],
    gitTag: 'v1.41.2',
  },
  {
    version: '1.41.1',
    date: '2026-06-17T09:15:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'One-pager: volledig Engels + schermvullend',
    summary:
      'De one-pager is nu schermvullend (full-viewport modal i.p.v. een gecentreerde kaart) en alle user-facing tekst is naar het Engels vertaald, want de contractors spreken alleen Engels. Bedragen gebruiken nu en-US duizendtal-notatie en de datum een en-GB-formaat. Inhoud en cijfers ongewijzigd.',
    changes: [
      'onepager-modal.jsx: modal full-screen (100vw/100vh, borderRadius 0), body gecentreerd met max-breedte 1400px; alle labels/secties/knoppen vertaald naar Engels; eurK → en-US, datum → en-GB.',
    ],
    files: ['src/bd/onepager-modal.jsx', 'src/bd/changelog.js', 'VERSION', 'package.json'],
    gitTag: 'v1.41.1',
  },
  {
    version: '1.41.0',
    date: '2026-06-17T08:30:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feat',
    title: 'One-pager: live overzicht 2026 (knop in topbar)',
    summary:
      'Nieuwe "📊 One-pager"-knop rechts in de topbar opent een full-screen overzicht, bedoeld voor een informele meeting (bv. met contractors). Leest live uit Supabase via de ingelogde sessie en toont: kerncijfers 2026 (afgerond / nu lopend / in onboarding / in offerte / gevallen + totale gewonnen omzet), de delivery-funnel met de projectnamen (klanten) per fase, en new business vs recurring business 2025 → 2026 als omzetvergelijking met groei-%. Alleen totaalbedragen, geen per-deal omzet. Definities zijn 1-op-1 met de Reporting-tab (won = status Won, omzet = COALESCE(actual_revenue, est_revenue), jaar uit actual_close_date || close_date, new = eerste gewonnen deal per klant).',
    changes: [
      'src/bd/onepager-modal.jsx: nieuw component - eigen focus-fetch (opportunities + companies + leads-count), funnel-snapshot + new/recurring over alle product-lijnen, presentatie-styling, Print/PDF-knop.',
      'topbar.jsx: nieuwe One-pager-knop in topbar-right (prop onOpenOnepager).',
      'BDApp.jsx: showOnepager-state + OnepagerModal in de globale-modal-set.',
    ],
    files: ['src/bd/onepager-modal.jsx', 'src/bd/topbar.jsx', 'src/bd/BDApp.jsx', 'src/bd/changelog.js', 'VERSION', 'package.json'],
    gitTag: 'v1.41.0',
  },
  {
    version: '1.40.7',
    date: '2026-06-12T19:00:00Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'feat',
    title: 'Deal panel weighted value + funnel close-period filter',
    summary:
      'Deal panel now shows a Weighted line under value/probability (value × probability, e.g. €142k · 60% of €236k). Funnel gets a "Close" period filter for the current year: All / Q1 / Q2 / Q3 / Q4 / Overdue, filtering deals by their close date. Overdue = open deals whose expected close has already passed - the chase list.',
    changes: [
      'inline-details.jsx: InlineDealDetail shows probability-weighted value.',
      'lane-funnel.jsx: close-period filter - All / Q1 / Q2 / Q3 / Q4 (current calendar year) / Overdue.',
      'lane-accounts.jsx: deal-row headers (Open/Active/Sleeping) show probability + expected close.',
      'lane-funnel.jsx: deal cards now show expected close next to probability.',
      'usePipelineData.js: open deals now use est_close_date (expected close) as their close date, so editing it updates cards/rows/filter (a stale close_date no longer masks the change).',
      'lane-reporting.jsx: hover tips on Won-by-quarter and New-vs-recurring bars list the client names + deal size in EUR for that quarter/segment.',
    ],
    files: ['src/bd/inline-details.jsx', 'src/bd/lane-funnel.jsx', 'src/bd/changelog.js', 'VERSION', 'package.json'],
    gitTag: 'v1.40.7',
  },
  {
    version: '1.40.6',
    date: '2026-06-12T18:00:00Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'fix',
    title: 'Deal panel: show the expected close date you entered',
    summary:
      'On an open opportunity, the "Close date" field saved your input to est_close_date but displayed close_date first, so a stale close_date hid the date you typed. Relabelled it "Expected close" for opportunities and it now shows/saves est_close_date (leads still use close_date). No effect on funnel or reporting placement.',
    changes: [
      'inline-details.jsx: opportunity close-date field reads + writes est_close_date, labelled "Expected close".',
    ],
    files: ['src/bd/inline-details.jsx', 'src/bd/changelog.js', 'VERSION', 'package.json'],
    gitTag: 'v1.40.6',
  },
  {
    version: '1.40.5',
    date: '2026-06-12T16:40:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'chore',
    title: 'Enrich response: duidelijker veld-namen',
    summary:
      'Response van find-contact-linkedin had used_account.owner_email naast owner_name wat verwarrend leest wanneer cascade de owner overslaat (Microsoft = Marco, maar Yarmillas account vond Edwin). Hernoemd naar company_owner (top-level, naam van de bedrijfs-owner) en used_linkedin_account.email (de account die uiteindelijk de hit had). Per-account-tried entries hebben nu ook gewoon email ipv owner_email.',
    changes: [
      'api/unipile.js: used_account → used_linkedin_account; owner_email → email (op zowel used_linkedin_account als accounts_tried entries); owner_name → company_owner (top-level).',
    ],
    files: ['api/unipile.js', 'src/bd/changelog.js', 'VERSION', 'package.json'],
    gitTag: 'v1.40.5',
  },
  {
    version: '1.40.4',
    date: '2026-06-12T16:30:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Vercel build fix: unescaped apostrof in v1.40.3 changelog-entry',
    summary:
      'De Nederlandse contractie in de v1.40.3 summary sloot de JS-string vroegtijdig waardoor Vercel build faalde met "Expected , or }". Apostrof verwijderd, build draait weer. Geen functionele wijziging - de cascade-fallback uit v1.40.3 zit hier dus ook in en is voor het eerst live.',
    changes: [
      'src/bd/changelog.js: summary van v1.40.3 herschreven zonder de string-brekende apostrof.',
    ],
    files: ['src/bd/changelog.js', 'VERSION', 'package.json'],
    gitTag: 'v1.40.4',
  },
  {
    version: '1.40.3',
    date: '2026-06-12T16:20:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feat',
    title: 'Enrich-via-LinkedIn cascadeert naar collega-accounts bij 0 hits',
    summary:
      'LinkedIn-search is netwerk-afhankelijk: Marco vindt Edwin niet als die geen 1st-degree connection is, terwijl Olivier hem wel ziet. Nu probeert find-contact-linkedin eerst de owner-LinkedIn-account met alle 3 attempts, en pas bij 0 hits over de hele linie valt de search terug op de andere gekoppelde LinkedIn-accounts in volgorde. Eerste account die hits geeft wint. Geen extra API-calls in het normale geval (eerste account werkt), wel hogere recall in randgevallen. Response bevat nu accounts_tried met per-account-per-attempt count voor debug, plus used_account met de account die uiteindelijk de hit had.',
    changes: [
      'api/unipile.js (find-contact-linkedin): accountChain = [owner, ...others] cascade; per account doorlopen we alle 3 attempts vóór we naar volgende account gaan; workingAccount tracked; accounts_tried in no-results response; used_account in alle response-paden.',
    ],
    files: ['api/unipile.js', 'src/bd/changelog.js', 'VERSION', 'package.json'],
    gitTag: 'v1.40.3',
  },
  {
    version: '1.40.2',
    date: '2026-06-12T16:00:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Enrich-via-LinkedIn: gebruik LinkedIn-account van account-owner',
    summary:
      'De Enrich-via-LinkedIn server-flow pakte tot nu toe altijd de eerste LinkedIn-account die Unipile teruggaf. Dat hoefde niet die van de juiste owner te zijn - voor een Microsoft-contact owned by Marco werd soms Yarmilla\'s of Olivier\'s LinkedIn gebruikt, en die geeft andere search-resultaten (1st-degree connections, geo-bias, rate limits). Resultaat: "no-results" terwijl Marco\'s LinkedIn de match wel had. Nu wordt op basis van companies.owner de juiste Unipile-account gekozen (Marco / Yarmilla / Olivier name → email → account_id). Fallback: eerste LinkedIn-account als owner onbekend. Response bevat voortaan used_account.owner_email zodat je in debug kan zien welke account gebruikt is.',
    changes: [
      'api/unipile.js (find-contact-linkedin): companies.owner toegevoegd aan contact-fetch; NAME_TO_EMAIL + UNIPILE_BY_EMAIL inline mapping bepaalt voorkeurs-account; fallback naar eerste LinkedIn-account; used_account in alle response-paden.',
    ],
    files: ['api/unipile.js', 'src/bd/changelog.js', 'VERSION', 'package.json'],
    gitTag: 'v1.40.2',
  },
  {
    version: '1.40.1',
    date: '2026-06-12T15:25:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'LinkedIn-search uit contact-detail: company-naam ipv slug',
    summary:
      'De "Search this person on LinkedIn" link in de contact-detail bouwde de zoekstring als full_name + company-slug (uit companies.linkedin_url). Voor Microsoft Switzerland werd dat "Kahina Hanis hubswiss" - niet wat je verwacht. Nu altijd gewoon full_name + company-naam, dus "Kahina Hanis Microsoft Switzerland".',
    changes: [
      'inline-details.jsx: linkedinSearch() - slug-extractie weggehaald, gebruikt nu altijd companies.name (met fallback company_name).',
    ],
    files: ['src/bd/inline-details.jsx', 'src/bd/changelog.js', 'VERSION', 'package.json'],
    gitTag: 'v1.40.1',
  },
  {
    version: '1.40.0',
    date: '2026-06-12T15:00:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feat',
    title: 'Contact last-updated zichtbaar + sorteer-toggle in Marketing',
    summary:
      'De DB houdt al automatisch contacts.updated_at bij (trg_contacts_updated_at trigger). Nu maken we het ook zichtbaar: (1) klein mono-relatief tijdje "· 2d" achter de contactnaam in de Marketing-lijst met de volle datum als hover-tooltip; (2) "Updated X ago" in de contact-detail popup header, met de created-datum erachter als ze niet gelijk zijn; (3) sorteer-toggle "Sort: Account | Recent" naast Select all - Account is de oude default (company A-Z + naam), Recent sorteert op meest recent geüpdate eerst. Nieuw helper relativeTime() in lib/constants centraliseert de "5m / 3h / 2d / 6w" formatter.',
    changes: [
      'lib/constants.js: relativeTime(input) helper voor "5m / 3h / 2d / 6w / 3mo / 2y" formatter.',
      'adapters.js: updatedAt + createdAt (camelCase) doorgegeven via pass-2 adaptContact.',
      'marketing-contacts.jsx: relatief tijd-chipje achter contactnaam; sortMode-state (account|updated) + sorteer-toggle naast Select all.',
      'inline-details.jsx: contact-detail popup header toont "Updated X ago" met optioneel · created datum.',
    ],
    files: ['src/lib/constants.js', 'src/bd/adapters.js', 'src/bd/marketing-contacts.jsx', 'src/bd/inline-details.jsx', 'src/bd/changelog.js', 'VERSION', 'package.json'],
    gitTag: 'v1.40.0',
  },
  {
    version: '1.39.12',
    date: '2026-06-12T14:45:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'fix',
    title: 'Clear-knop × in Marketing-zoekbalk naar links verplaatst',
    summary:
      'De × in de Marketing-zoekbalk stond rechts; nu links - vóór het zoekwoord. Padding van de input is gespiegeld zodat de tekst niet over de knop loopt.',
    changes: [
      'marketing-contacts.jsx: × button van right: 8 naar left: 8; input padding-left ipv padding-right wanneer searchText gevuld is.',
    ],
    files: ['src/bd/marketing-contacts.jsx', 'src/bd/changelog.js', 'VERSION', 'package.json'],
    gitTag: 'v1.39.12',
  },
  {
    version: '1.39.11',
    date: '2026-06-12T14:35:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feat',
    title: 'Clear-knop (×) in Marketing-zoekbalk',
    summary:
      'Kleine × verschijnt rechts in de Marketing-zoekbalk zodra je iets typt. Klik = zoektekst meteen leeg, lijst toont weer alle contacten (rekening houdend met de actieve sidebar-filters). Geen × als de balk leeg is.',
    changes: [
      'marketing-contacts.jsx: search-input in een relative container; conditionele × button rechts wanneer searchText niet leeg is.',
    ],
    files: ['src/bd/marketing-contacts.jsx', 'src/bd/changelog.js', 'VERSION', 'package.json'],
    gitTag: 'v1.39.11',
  },
  {
    version: '1.39.10',
    date: '2026-06-12T14:25:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feat',
    title: 'Reactivate-knop pakt ook former=true contacten',
    summary:
      'De Reactivate-toggle in de contact-detail popup bekeek alleen stage=Inactive - contacten die via Account 360 → mark former (former=true, stage blijft Active) waren afgevoerd toonden nog steeds Inactivate. Nu telt former=true ook als "inactief", dus Sophia Driess et al. tonen Reactivate. Klikken zet stage=Active, wist inactive_reason + inactivated_at, en zet former=false - dus 1 enkele plek om vanuit Marketing iemand weer actief te maken.',
    changes: [
      'inline-details.jsx: isInactive folde stage=Inactive OF former=true; Reactivate-handler reset alle drie de inactiviteits-velden.',
    ],
    files: ['src/bd/inline-details.jsx', 'src/bd/changelog.js', 'VERSION', 'package.json'],
    gitTag: 'v1.39.10',
  },
  {
    version: '1.39.9',
    date: '2026-06-12T14:10:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feat',
    title: 'Inactivate-knop is nu een toggle: ook reactiveren mogelijk',
    summary:
      'De rode "Inactivate"-knop onderaan een contact-detail werkt nu twee kanten op. Voor een actief contact toont hij Inactivate (rood, archive-icoon) en vraagt om een reden zoals voorheen. Voor een inactief contact (stage=Inactive) toont hij Reactivate (accent-kleur, check-icoon) met als hover-tooltip de oude inactive_reason als die er was. Reactivate zet stage terug naar Active en wist inactive_reason + inactivated_at. De "mark former"-toggle in Account 360 blijft een aparte mechanism (per account-link).',
    changes: [
      'inline-details.jsx: rode Inactivate-knop omgebouwd naar conditionele Inactivate/Reactivate toggle op basis van row.stage.',
    ],
    files: ['src/bd/inline-details.jsx', 'src/bd/changelog.js', 'VERSION', 'package.json'],
    gitTag: 'v1.39.9',
  },
  {
    version: '1.39.8',
    date: '2026-06-12T13:50:00Z',
    author: 'Olivier Arnolds (via Claude)',
    type: 'feat',
    title: 'Inactivate-reden zichtbaar als chip in Marketing-lijst',
    summary:
      'In de Marketing → Contacts lijst staat nu naast de naam van elke inactieve contact een klein grijs chipje met de reden van inactivatie (bv. "duplicate", "left company"). Voor contacten die alleen via "mark former" zijn afgevoerd (former=true zonder stage=Inactive) toont het chipje "former". De inactive_reason wordt nu ook door de adapter-keten geleid (adapters.adaptContact) zodat het veld doorkomt in de Marketing-prop.',
    changes: [
      'adapters.js: inactive_reason doorgeven via pass-2 adaptContact.',
      'marketing-contacts.jsx: grijze chip naast contactnaam zodra c.isFormer, met reden of fallback "former".',
    ],
    files: ['src/bd/adapters.js', 'src/bd/marketing-contacts.jsx', 'src/bd/changelog.js', 'VERSION', 'package.json'],
    gitTag: 'v1.39.8',
  },
  {
    version: '1.39.7',
    date: '2026-06-10T16:30:00Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'feat',
    title: 'Customer journey rebuilt on CRM deals (single source of truth)',
    summary:
      'The journey board now reads straight from CRM deals instead of the glint_delivery project sheet. It shows every Glint deal that is onboarding, active or sleeping (Won/past) as a card with client + deal name + deal # (D-####). Project numbers (P-####) are gone, from both the board and the deal panel. Kept the People Science green/red dot and the contractor first names. Dragging a card between lanes now saves on the deal itself (opportunities.journey_stage) and survives reloads; default lane derives from the deal stage (onboarding→Configure, active→Survey live, sleeping→Enablement) until you hand-place it.',
    changes: [
      'opportunities: new journey_stage column (manual lane placement per deal).',
      'usePipelineData + adapters: thread journeyStage onto deals.',
      'lane-warroom.jsx: JourneyBoard rebuilt deal-based (onboarding/active/sleeping Glint deals); card = client + deal name + D-####, PS dot, contractor first names; drag saved to opportunities.journey_stage.',
      'inline-details.jsx + journey cards: removed P-#### project numbers.',
    ],
    files: ['src/bd/lane-warroom.jsx', 'src/bd/inline-details.jsx', 'src/bd/adapters.js', 'src/hooks/usePipelineData.js', 'sql/schema_opportunities_journey_stage_2026-06-10.sql', 'src/bd/changelog.js', 'VERSION', 'package.json'],
    gitTag: 'v1.39.7',
  },
  {
    version: '1.39.6',
    date: '2026-06-10T15:30:00Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'feat',
    title: 'Customer journey ↔ deals: deal names on cards + P-#### shown on the deal',
    summary:
      'Tightened the link between journey projects and CRM deals, both directions. Journey cards now show the CRM deal name (the same name as in the 360) instead of the raw sheet project name - resolved via deal_no. And the deal panel in the 360 now shows its linked journey project id(s) (P-####). Ran a full consistency check across all 39 projects vs their deals and companies: every project links to a valid deal and the project company matches the deal company - zero mismatches. Note: most projects deals are stage past/Won (i.e. "sleeping" in the funnel), so they disappear from the pipeline view - the journey board is the place that always shows all projects regardless of deal stage.',
    changes: [
      'lane-warroom.jsx: journey card shows the linked deal name (dealByNo map by deal_no); falls back to the sheet name if no deal match.',
      'inline-details.jsx: deal panel lists its linked journey project id(s) P-#### (fetched from glint_delivery by deal_no).',
      'Consistency check: 39/39 projects link to a valid deal with matching company - no orphans or mismatches.',
    ],
    files: ['src/bd/lane-warroom.jsx', 'src/bd/inline-details.jsx', 'src/bd/changelog.js', 'VERSION', 'package.json'],
    gitTag: 'v1.39.6',
  },
  {
    version: '1.39.5',
    date: '2026-06-10T14:45:00Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'fix',
    title: 'Stop edits from resetting the view; fixes journey-tab jump + 360 product-line save',
    summary:
      'Editing a field in Account 360 (or anywhere) triggered a data refetch, and BDApp showed a full-screen "Loading…" on every refetch - which unmounted the current view. That reset the War-room tab back to Projects and made changes like picking a product line in the 360 appear not to save (the view re-mounted before the refetch settled). Now the loading screen only shows on the very first load; later refetches keep the current view and tab mounted, so edits stick and you stay where you were. Also removed a redundant PIMCO Prime Real Estate Graveyard card (P-0029) that only existed because of the earlier IMC mislink.',
    changes: [
      'BDApp.jsx: loading screen gated to first load only (loadedOnceRef) - background refetches no longer blank/unmount the view.',
      'glint_delivery: deleted graveyard card P-0029 (PIMCO Prime, false duplicate of the real project P-0028); backup _dq_backup_glint_delivery_p0029_20260610.',
    ],
    files: ['src/bd/BDApp.jsx', 'src/bd/changelog.js', 'VERSION', 'package.json'],
    gitTag: 'v1.39.5',
  },
  {
    version: '1.39.4',
    date: '2026-06-10T14:00:00Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'fix',
    title: 'Fix: PIMCO Prime Real Estate projects mislinked to IMC',
    summary:
      'The 3 "PIMCO Prima Real Estate" journey projects pointed at IMC\'s account because the sync matched the substring "imc" inside "pIMCo". Fixed the company matcher in glint-sync (no short reverse-substring matches; a name must be >= 5 chars to match inside a longer client name) plus an explicit alias for the sheet\'s "Prima" vs company "Prime" typo, so a re-sync can no longer re-break it. Repointed the 3 rows to PIMCO Prime Real Estate. Checked all 40 journey links - the rest were correct.',
    changes: [
      'api/glint-sync.js: matchCompany hardened - alias map + min-length guards to stop "IMC" matching inside "PIMCO".',
      'glint_delivery: P-0026/27/28 repointed to PIMCO Prime Real Estate (backup _dq_backup_glint_delivery_20260610).',
    ],
    files: ['api/glint-sync.js', 'sql/data_glint_delivery_pimco_relink_2026-06-10.sql', 'src/bd/changelog.js', 'VERSION', 'package.json'],
    gitTag: 'v1.39.4',
  },
  {
    version: '1.39.3',
    date: '2026-06-10T13:30:00Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'tweak',
    title: 'Customer journey: Client Accountability Review as its own column',
    summary:
      'Moved the Client Accountability Review lane out of the Enablement column into its own standalone column, positioned between Enablement & embedding and Off Rails.',
    changes: [
      'lane-warroom.jsx: JOURNEY_COLUMNS now [prep] · [configure/launch/live] · [rollout/review] · [embed] · [car] · [offrails/graveyard].',
    ],
    files: ['src/bd/lane-warroom.jsx', 'src/bd/changelog.js', 'VERSION', 'package.json'],
    gitTag: 'v1.39.3',
  },
  {
    version: '1.39.2',
    date: '2026-06-10T13:00:00Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'feat',
    title: 'Customer journey: reflow lanes + new Client Accountability Review lane',
    summary:
      'Reordered the journey board to follow the cadence vertically: Survey live now sits under Launch (under Configure & QA), and Insights review & action sits under Close & results rollout. Added a new PS lane "Client Accountability Review" after Enablement & embedding - the quarterly PS check-in on how things are moving and whether managers acted on their results (and how often they checked in). New lane starts empty; drag projects in and the placement persists.',
    changes: [
      'lane-warroom.jsx: new JOURNEY phase "car" (Client Accountability Review, PS lead, every quarter).',
      'lane-warroom.jsx: JOURNEY_COLUMNS regrouped to [prep] · [configure/launch/live] · [rollout/review] · [embed/car] · [offrails/graveyard].',
    ],
    files: ['src/bd/lane-warroom.jsx', 'src/bd/changelog.js', 'VERSION', 'package.json'],
    gitTag: 'v1.39.2',
  },
  {
    version: '1.39.1',
    date: '2026-06-10T10:00:00Z',
    author: 'Olivier Arnolds (via Claude / Cowork)',
    type: 'fix',
    title: 'Security follow-up: webhook-secret guard op unipile-webhook',
    summary:
      'v1.39.0 dekte alle /api endpoints af behalve unipile-webhook - die '
      + 'bleef open omdat Unipile dashboard geen custom headers toestaat. '
      + 'Toegevoegd: requireWebhookSecret helper in api/_lib/guard.js die '
      + 'checkt op een UNIPILE_WEBHOOK_SECRET match in EITHER de '
      + 'x-webhook-secret header OF de ?secret=... query-param. URL-fallback '
      + 'is bewust afgewogen tradeoff voor low-traffic internal endpoints '
      + '(Vercel logt URLs incl. secret). Olivier heeft een nieuwe webhook '
      + 'eclectik-crm-secured in Unipile aangemaakt met de secret in de '
      + 'request URL; de oude eclectik-crm webhook gaat 401 krijgen en moet '
      + 'handmatig worden verwijderd.',
    changes: [
      'api/_lib/guard.js: nieuwe requireWebhookSecret(req, res, envName) - header OR query-param match tegen genoemde env var.',
      'api/unipile-webhook.js: vereist nu UNIPILE_WEBHOOK_SECRET via x-webhook-secret header of ?secret=... in URL.',
      'Vereist in Vercel env: UNIPILE_WEBHOOK_SECRET (random hex). Olivier heeft die gezet.',
      'Vereist in Unipile dashboard: nieuwe webhook met request_url eindigend op ?secret=<hex>. Olivier heeft eclectik-crm-secured aangemaakt.',
      'Cleanup: tijdelijke scripts/unipile-webhook-fix.mjs verwijderd (was helper voor het uitzoeken van Unipile-API-toegang, niet meer nodig).',
    ],
    files: [
      'api/_lib/guard.js',
      'api/unipile-webhook.js',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.39.1',
  },
  {
    version: '1.39.0',
    date: '2026-06-09T22:13:29Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'fix',
    title: 'Security: auth guard on all serverless API endpoints',
    summary:
      'Closes the highest-risk audit finding: 17 of the 19 /api endpoints ran with the Supabase service key (bypasses RLS) and accepted requests from anyone who knew the URL - including marketing-send (mass email), lusha (paid lookups), unipile (LinkedIn write actions), glint-sync (overwrites glint_delivery) and account-summary (client data + Anthropic spend). New shared guard in api/_lib/guard.js: requireUser verifies the caller\'s Supabase session JWT via auth.getUser; requireCron verifies Vercel cron invocations (CRON_SECRET if set, else the platform x-vercel-cron header); requireQueueSecret supports Claude\'s feature-request automation. Every frontend /api call (34 call sites across 22 files) now goes through src/lib/apiFetch.js, which attaches the session token. Webhooks keep their own validation (marketing-webhook: Svix signature; unipile-webhook: unchanged). Recommended follow-up in Vercel env: set CRON_SECRET (Vercel then signs cron calls automatically) and optionally FEATURE_QUEUE_SECRET for the Claude feature-pull workflow - without the latter, next-feature-request now requires a logged-in user (Claude can use the Supabase MCP instead).',
    changes: [
      'api/_lib/guard.js: requireUser (Supabase JWT), requireCron (CRON_SECRET / x-vercel-cron), requireQueueSecret.',
      '12 user-facing endpoints guarded with requireUser; 3 cron endpoints with requireCron; admin-weekly-export dual (cron path vs manual Run-now); next-feature-request accepts queue secret OR user JWT.',
      'src/lib/apiFetch.js: fetch wrapper that attaches the session access token; all 34 frontend /api call sites migrated (incl. multi-line fetches in useLinkedInMessages/useLinkedInPosts).',
      'CLAUDE.md §5: documents the guard + recommended CRON_SECRET / FEATURE_QUEUE_SECRET env vars.',
    ],
    files: ['api/_lib/guard.js', 'src/lib/apiFetch.js', 'api/*.js (17 endpoints)', 'src (22 files, 34 call sites)', 'CLAUDE.md', 'src/bd/changelog.js', 'VERSION', 'package.json'],
    gitTag: 'v1.39.0',
  },
  {
    version: '1.38.0',
    date: '2026-06-09T22:02:16Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'fix',
    title: 'Clickthrough round 2: no more stale cross-view context + predictable search dismiss',
    summary:
      'Two navigation-predictability fixes from the live clickthrough. (1) Switching views now resets the cross-view selection state (right-pane context, selected deal/comm, and the account scope). Previously a deal picked in Funnel kept the Account 360 pinned to that account across War room, Tasks, Meetings AND quietly left a "Filtered by account" scope on Comms - if you missed the banner, your inbox looked nearly empty. The initial mount is skipped so a restored session keeps its state. (2) Search: Esc now clears the whole search (text + panel) instead of leaving orphaned text that looked active but showed no results, and focusing the search field reopens the results panel when there is still a query (e.g. after dismissing with the ✕ button, which keeps the text).',
    changes: [
      'BDApp.jsx: view-switch effect resets rightContext / accountScope / selectedDeal / selectedComm (skips initial mount); passes onSearchFocus to Topbar.',
      'search-results-panel.jsx: Esc calls onClearSearch (text + panel) instead of onClose (panel only).',
      'topbar.jsx: search input onFocus reopens the results panel via onSearchFocus.',
    ],
    files: ['src/bd/BDApp.jsx', 'src/bd/search-results-panel.jsx', 'src/bd/topbar.jsx', 'src/bd/changelog.js', 'VERSION', 'package.json'],
    gitTag: 'v1.38.0',
  },
  {
    version: '1.37.0',
    date: '2026-06-09T21:55:53Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'fix',
    title: 'Live-clickthrough fix round: Open deal button, Esc closes modals, calendar MS notice, column totals, contact row cleanup',
    summary:
      'Five fixes from the first interactive clickthrough of the live app (driven via the Chrome connection). (1) The "Open deal" button in the Account 360 deal card was a silent no-op when the deal\'s account was visible - it now always opens the deal modal; explicit click = explicit intent. (2) Esc now closes the topmost open modal, app-wide, via one global listener that clicks the top .modal-backdrop (every modal already closes on backdrop click, so behavior-equivalent and future-proof). (3) The Calendar shows a "Microsoft is not connected" notice + Connect button when the Graph token is missing - previously the week just rendered empty as if you had no meetings (Comms already had this empty-state; Calendar now matches). (4) Funnel column totals under €1k display as "€<1k" instead of e.g. "€168", which read as 168k next to the other columns\' k-format. (5) The per-contact "former?" button read as a data-quality question on every row - renamed to "mark former" and only revealed on row hover (.hover-action); "↻ restore" stays visible on struck-through former contacts.',
    changes: [
      'BDApp.jsx: dedicated onOpenDeal handler for Account 360 (always opens modal) + global Esc-closes-topmost-modal listener.',
      'lane-calendar.jsx: "Microsoft is not connected" notice + Connect button in the lane header when hasGraphToken is false.',
      'lane-funnel.jsx: swimlane totals under €1k render as "€<1k".',
      'lane-accounts.jsx + styles.css: "former?" → "mark former", hover-revealed via .contact-card .hover-action.',
    ],
    files: ['src/bd/BDApp.jsx', 'src/bd/lane-calendar.jsx', 'src/bd/lane-funnel.jsx', 'src/bd/lane-accounts.jsx', 'src/bd/styles.css', 'src/bd/changelog.js', 'VERSION', 'package.json'],
    gitTag: 'v1.37.0',
  },
  {
    version: '1.36.0',
    date: '2026-06-09T21:28:01Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'feat',
    title: 'Data safety: atomic lead→opp promotion + fetch-limit warning banner',
    summary:
      'Two data-integrity fixes from the UX/architecture audit. (1) Lead→opportunity promotion is now ONE transactional Postgres function (promote_lead_to_opportunity, applied as migration promote_lead_to_opportunity_atomic) instead of four sequential best-effort writes - a failure halfway can no longer orphan child rows or delete a lead without its opportunity existing. Bonus: the lead\'s D-#### deal_no now carries over, so a deal keeps its number across promotion. Round-trip tested against production with throwaway data (insert lead + task → promote → verify opp/reparent/delete → clean up). (2) usePipelineData now reports when a table returns exactly its fetch cap (FETCH_LIMITS), and BDApp shows a dismissible warning banner naming the truncated tables - previously rows beyond the cap (e.g. >500 leads) silently vanished from the UI.',
    changes: [
      'sql/schema_promote_lead_atomic_2026-06-09.sql: new promote_lead_to_opportunity(p_lead_id, p_updates) function - atomic insert+reparent+delete, deal_no carry-over, safe text→uuid cast for parent_contact.',
      'src/bd/lead-promote.js: now a single supabase.rpc() call; stageUpdates stays the single source of truth for stage fields.',
      'src/hooks/usePipelineData.js: FETCH_LIMITS constant + truncation detection exposed as `truncated`.',
      'src/bd/useBDData.js: passes `truncated` through.',
      'src/bd/BDApp.jsx: dismissible warning banner when a fetch cap is hit.',
      'CLAUDE.md: §8 transactions-gotcha updated - multi-table writes go through rpc now.',
    ],
    files: ['sql/schema_promote_lead_atomic_2026-06-09.sql', 'src/bd/lead-promote.js', 'src/hooks/usePipelineData.js', 'src/bd/useBDData.js', 'src/bd/BDApp.jsx', 'CLAUDE.md', 'src/bd/changelog.js', 'VERSION', 'package.json'],
    gitTag: 'v1.36.0',
  },
  {
    version: '1.35.0',
    date: '2026-06-09T20:55:18Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'feat',
    title: 'First automated test suite: vitest over the adapter business logic',
    summary:
      'Adds vitest (dev-only, no runtime impact) and an 18-test suite over src/bd/adapters.js - the layer where stage encoding, owner mapping and drag-drop DB writes live, and where past bugs (first-name owner rows hiding tasks, sleeping-stage deals disappearing) originated. Covers ownerIdFromName (full names, first-name legacy rows, initials fallback), adaptDeal\'s 7-column stage derivation (past+Won → sleeping, past+Lost → close, sub_status fallback, leads/opportunities table mapping), stageUpdates for all 7 drop targets on both tables (incl. the "leads have no stage column" contract), and the stage-model invariants (column order, win probabilities). Run with `npm test`. Also corrects a stale CLAUDE.md §3 note: the per-view Topbar/modal duplication was already collapsed into one shell back in v1.2.0.',
    changes: [
      'package.json: vitest devDependency + `npm test` script (vitest run).',
      'src/bd/adapters.test.js: 18 tests over ownerIdFromName, adaptDeal stage derivation, stageUpdates, STAGES/STAGE_PROBABILITY invariants.',
      'CLAUDE.md: §3 note about per-view Topbar/modal duplication updated to reflect the unified shell (since v1.2.0).',
    ],
    files: ['package.json', 'package-lock.json', 'src/bd/adapters.test.js', 'CLAUDE.md', 'src/bd/changelog.js', 'VERSION'],
    gitTag: 'v1.35.0',
  },
  {
    version: '1.34.6',
    date: '2026-06-09T17:30:00Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'fix',
    title: 'QA round 2: error boundary, no-hang data load, drag rollback + full-app audit',
    summary:
      'Second audit pass over the modules round 1 skipped (War room, Calendar, Playbooks, app shell, auth, all /api endpoints, responsive, accessibility, performance). Fixes: a top-level ErrorBoundary so one crash no longer blanks the whole app; usePipelineData no longer hangs on "Loading…" if a query fails; journey drag now rolls back if the DB save fails; calendar task drag surfaces errors instead of failing silently; journey search shows a clear no-results message. Bigger items (unauthenticated /api endpoints, no mobile/responsive support, O(N²) adapters, accessibility) are documented in docs/ux-audit-2026-06-09.md for scheduling - they are projects, not quick wins.',
    changes: [
      'main.jsx: top-level ErrorBoundary with reload fallback.',
      'usePipelineData.js: try/finally so loading always clears on fetch failure.',
      'lane-warroom.jsx: moveJourney rolls back the card on a failed save; journey search empty-state.',
      'lane-calendar.jsx: moveTaskToDate surfaces save errors.',
      'docs/ux-audit-2026-06-09.md: expanded to full-coverage findings + prioritized roadmap.',
    ],
    files: ['src/main.jsx', 'src/hooks/usePipelineData.js', 'src/bd/lane-warroom.jsx', 'src/bd/lane-calendar.jsx', 'docs/ux-audit-2026-06-09.md', 'src/bd/changelog.js', 'VERSION', 'package.json'],
    gitTag: 'v1.34.6',
  },
  {
    version: '1.34.5',
    date: '2026-06-09T16:40:00Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'feat',
    title: 'Reporting: Industries breakdown now split by market tier (SMB / Mid-Market / Enterprise)',
    summary:
      'Each Industries · clients vs prospects bar is now segmented by the classic three-tier market division: SMB (1-100 employees / <$50M), Mid-Market (100-1,000 / $50M-$1B) and Enterprise (1,000+ / >$1B). Tier is derived from company headcount (primary, cleanest data) with annual revenue as a fallback (handles both band strings like "50-100M" and raw dollar figures). Segment widths show the count per tier; the expanded account list tags each company with its tier. Added a tier legend.',
    changes: [
      'industry-breakdown.jsx: tierOf() classifier (headcount, revenue fallback); bars rendered as stacked tier segments; tier legend; tier tag on each account chip.',
      'lane-reporting.jsx: companies query now also selects employee_count + annual_revenue.',
    ],
    files: ['src/bd/industry-breakdown.jsx', 'src/bd/lane-reporting.jsx', 'src/bd/changelog.js', 'VERSION', 'package.json'],
    gitTag: 'v1.34.5',
  },
  {
    version: '1.34.4',
    date: '2026-06-09T16:05:00Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'fix',
    title: 'UX/QA pass: SEER tagging inline, account scroll, Microsoft auto-load + edge-state fixes',
    summary:
      'Static audit of the whole front-end plus fixes for the three reported issues. (1) The inline deal panel now has a Product line picker (Glint/ROI/Seer/Insights/Other) - previously Seer could only be set in the rarely-opened modal. (2) The account core-details block (incl. industry dropdown) moved out of the fixed hero into the scroll area, so company detail scrolls properly. (3) Graph data now auto-loads the moment the Microsoft token arrives (re-runs on hasGraphToken), removing the many-clicks-after-connect friction. Also: Tasks tab no longer hangs on a failed load (added .catch), and failed Teams/LinkedIn threads now show a clear error instead of a silent empty state. Full findings + recommended next steps in docs/ux-audit-2026-06-09.md.',
    changes: [
      'inline-details.jsx: Product line dropdown added to InlineDealDetail (preserves non-standard existing values).',
      'lane-accounts.jsx: moved expandable account core-details from the clipped hero into .acc-scroll.',
      'BDApp.jsx: fetchGraphData re-runs when hasGraphToken flips true (auto-load after connect).',
      'tasks-view.jsx: added .catch so a failed tasks fetch always clears the loading state.',
      'lane-comms.jsx: visible error state for failed Teams/LinkedIn thread fetches (was a silent empty).',
      'docs/ux-audit-2026-06-09.md: full prioritized audit report.',
    ],
    files: [
      'src/bd/inline-details.jsx',
      'src/bd/lane-accounts.jsx',
      'src/bd/BDApp.jsx',
      'src/bd/tasks-view.jsx',
      'src/bd/lane-comms.jsx',
      'docs/ux-audit-2026-06-09.md',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.34.4',
  },
  {
    version: '1.34.3',
    date: '2026-06-09T15:10:00Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'feat',
    title: 'Customer journey: contractor first names on the cards + search box',
    summary:
      'Each journey card now shows the first names of the contractors on the assignment, de-duplicated, under the P-#### · D-#### line and alongside the People Science dot. Sheet projects use their CS/PS owners; the Graveyard/owner-less cards fall back to the Eclektik account team (account_links, @eclectik.co only, so client/Microsoft contacts are never shown). 39 of 40 cards now carry names - only Eppendorf has no Eclektik consultant linked to its account. Added a live search box that filters cards by client name OR contractor (and project/deal number) - e.g. "paul" shows every card Paul is on, "war" shows Warburtons.',
    changes: [
      'lane-warroom.jsx: firstNameOf() helper; cards render de-duplicated contractor first names from cs_owner / ps_owner / other_contractors.',
      'lane-warroom.jsx: live search box filtering on client name, contractors, project_name, P-#### and D-####; lane counts follow the filter.',
      'glint_delivery: backfilled other_contractors for 13 owner-less cards from the Eclektik account team (backup _dq_backup_glint_delivery_20260609f).',
    ],
    files: ['src/bd/lane-warroom.jsx', 'sql/data_glint_delivery_contractor_fallback_2026-06-09.sql', 'src/bd/changelog.js', 'VERSION', 'package.json'],
    gitTag: 'v1.34.3',
  },
  {
    version: '1.34.2',
    date: '2026-06-09T14:30:00Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'feat',
    title: 'Journey board: 7-column layout + project id (P-####) linked to funnel deal (D-####)',
    summary:
      'Reflowed the journey lanes into 7 columns (Launch stacked under Configure & QA, Graveyard under Off Rails) so the board fills the screen width instead of scrolling sideways. Every project now carries its own unique project id (P-####, like A-#### / D-####) plus its linked funnel deal number (D-####) for consistency with the sales funnel; cards show client name + project name + P-#### · D-#### + the People Science dot, and the sheet-derived milestone and contractor initials were removed. Also fixed 3 PIMCO Prime Real Estate projects that were mislinked to IMC company record.',
    changes: [
      'glint_delivery: new project_no (P-#### sequence + before-insert trigger) and deal_no (linked funnel deal), backfilled for all 40 rows (backups _dq_backup_glint_delivery_20260609d / _e).',
      'glint_delivery: repointed 3 PIMCO Prime Real Estate rows from IMC company to the correct company.',
      'lane-warroom.jsx: JOURNEY_COLUMNS groups Configure+Launch and OffRails+Graveyard; cards show P-#### · D-####, keep the PS dot, drop initials + milestone.',
    ],
    files: [
      'src/bd/lane-warroom.jsx',
      'sql/schema_glint_delivery_project_no_2026-06-09.sql',
      'sql/data_glint_delivery_deal_link_2026-06-09.sql',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.34.2',
  },
  {
    version: '1.34.1',
    date: '2026-06-09T13:45:00Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'feat',
    title: 'Journey board: Graveyard lane for Won-but-untracked Glint engagements',
    summary:
      'Added a Graveyard lane (after Off Rails) and seeded it with 13 Won/active Glint deals that had no delivery-project row (Boston Red Sox, Chugai, Eppendorf, EFTA, Liberty Global ×2, M&C Saatchi ×2, PEPKOR, TDIndustries, Westfalen ×2, PIMCO Prime). Added a glint_delivery.manual flag so these (and any future manual cards) survive the Graph sync cleanup.',
    changes: [
      'glint_delivery: new manual flag; 13 graveyard rows seeded from the opportunities (backup _dq_backup_glint_delivery_20260609c).',
      'glint-sync.js: cleanup delete now skips manual=true rows.',
      'lane-warroom.jsx: Graveyard lane (grey) after Off Rails.',
    ],
    files: [
      'api/glint-sync.js',
      'src/bd/lane-warroom.jsx',
      'sql/data_glint_delivery_graveyard_2026-06-09.sql',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.34.1',
  },
  {
    version: '1.34.0',
    date: '2026-06-09T13:10:00Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'feat',
    title: 'Journey board: PS-analysis dot + contractor initials; remove Insights tab & flag badges',
    summary:
      'Each journey card now shows a green dot if the client has a People Science analysis on record, red if not (live from the PS database via /api/journey-analyses), plus the CS·PS·support contractor initials. Removed the noisy flag badges (Multi-cycle / Expansion / Churn) from cards and removed the separate "Insights review" tab.',
    changes: [
      'api/journey-analyses.js: new endpoint returning PS client names with ≥1 analysis (reads the People Science Supabase).',
      'lane-warroom.jsx: per-card green/red PS-analysis dot (name-matched) + contractor initials; removed flag badges; removed the Insights review tab.',
    ],
    files: [
      'api/journey-analyses.js',
      'src/bd/lane-warroom.jsx',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.34.0',
  },
  {
    version: '1.33.1',
    date: '2026-06-09T12:05:00Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'fix',
    title: 'Journey board: restore Configure & QA + Launch lanes; project name as ID (not account no.)',
    summary:
      'Restored the two lanes that got folded into "Preparing for Launch" - the board is now the full journey: Preparing for Launch → Configure & QA → Launch → Survey live → Close & results rollout → Insights review & action → Enablement & embedding → Off Rails. Cards now show the project name (mono) as the identifier instead of the account number, so account vs project numbering isn\'t mixed.',
    changes: [
      'lane-warroom.jsx: JOURNEY_PHASES back to 8 lanes (Configure & QA + Launch restored); removed account number from cards, project_name shown as the project id; legend trimmed.',
      'Added a "Source: CRM database" note at the top of the board (single source of truth; sheet is just an input view).',
      'Data: seeded journey_stage for all 27 projects from their notes/dates/milestones so every lane is populated; drag to fine-tune.',
    ],
    files: [
      'src/bd/lane-warroom.jsx',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.33.1',
  },
  {
    version: '1.33.0',
    date: '2026-06-09T11:30:00Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'feat',
    title: 'Customer journey reframed as a project-stage board',
    summary:
      'Reframed the Customer-journey board around projects (operational), not the commercial funnel. Now 6 lanes: Preparing for Launch (first) → Survey live → Close & results rollout → Insights review & action → Enablement & embedding → Off Rails (last). All projects are listed (no completed filter); churn/platform-risk projects auto-land in Off Rails; cards are bigger and more readable. Drag still persists to journey_stage.',
    changes: [
      'lane-warroom.jsx: 6-stage project board with Preparing for Launch + Off Rails; inference includes off-rails (Qualtrics/Workday) and prep; all projects shown (removed include-completed toggle); larger cards + wider lanes for readability.',
    ],
    files: [
      'src/bd/lane-warroom.jsx',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.33.0',
  },
  {
    version: '1.32.1',
    date: '2026-06-09T10:55:00Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'fix',
    title: 'Gantt: contractor initials inline in brackets behind the client name',
    summary:
      'In the War room Projects Gantt, the CS·PS·support initials now sit in brackets behind the client name on one line (e.g. "Trane Technologies (HM·PM)") instead of a second line; rows tightened.',
    changes: [
      'lane-warroom.jsx ProjectsGantt: initials as an inline tspan after the name; single-line rows (rowH 21 → 17).',
    ],
    files: [
      'src/bd/lane-warroom.jsx',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.32.1',
  },
  {
    version: '1.32.0',
    date: '2026-06-09T10:30:00Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'feat',
    title: 'Customer journey board: 7 phases, CS/PS lanes, drag-to-move, equal cards',
    summary:
      'Reworked the War room Customer-journey board to the 7-phase Viva Glint loop (Strategy & design → Configure & QA → Launch → Survey live → Close & results rollout → Insights review & action → Enablement & embedding), colour-coded by who leads (CS technical / PS advisory). Cards are now uniform size and can be dragged between lanes; the placement persists in glint_delivery.journey_stage (overrides the inferred stage). Playbook doc refreshed with the exact MS cadence + dormancy argument.',
    changes: [
      'lane-warroom.jsx: 7-phase JOURNEY_PHASES with lead split + LEAD_COLOR; phaseOfProject honours journey_stage; equal-height draggable cards; lanes are drop targets; moveJourney persists to glint_delivery.',
      'glint_delivery: new journey_stage column (backup _dq_backup_glint_delivery_20260609); not written by the sync, so it survives re-syncs.',
      'docs + public glint-customer-journey-playbook refreshed (MS staged-comms cadence, CS/PS streams, between-cycle/dormancy strategy).',
    ],
    files: [
      'src/bd/lane-warroom.jsx',
      'public/glint-customer-journey-playbook-2026-06-07.md',
      'docs/glint-customer-journey-playbook-2026-06-07.md',
      'sql/schema_glint_delivery_journey_stage_2026-06-09.sql',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.32.0',
  },
  {
    version: '1.31.0',
    date: '2026-06-09T12:00:00Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'feature',
    title: 'War room: Customer journey playbook (planning board)',
    summary:
      'New War room tab "Customer journey" - a planning board that places each operational Glint ' +
      'client into the Viva Glint listening loop (Vision & Design → Launch → Insight Review → ' +
      'Manager enablement → Action → Sustain/Pulse), with the next best action and cross-sell SKU ' +
      'per phase, plus churn/expansion flags from the project notes. (Re-applied on top of v1.30.1 ' +
      'after the original v1.23.0 was superseded by concurrent work.)',
    changes: [
      'lane-warroom.jsx: JourneyBoard component + "Customer journey" tab; stage inferred from project status/milestone; "include completed (between-cycle)" toggle.',
      'Cards link to the Account 360, show the account number, milestone, and risk/expansion badges (e.g. Qualtrics/Workday = churn risk, bucket/optimisation = expansion).',
      'Empty Sustain column intentionally highlights the retainer gap.',
      'Links to the grounding doc, served at /glint-customer-journey-playbook-2026-06-07.md (also in docs/).',
    ],
    files: ['src/bd/lane-warroom.jsx', 'public/glint-customer-journey-playbook-2026-06-07.md', 'docs/glint-customer-journey-playbook-2026-06-07.md', 'src/bd/changelog.js', 'VERSION', 'package.json'],
    gitTag: 'v1.31.0',
  },
  {
    version: '1.30.1',
    date: '2026-06-09T09:10:00Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'feat',
    title: 'Waterfall: editable minimum, aligned axis + matching size',
    summary:
      'The minimum-per-quarter is now editable (input in the panel header, default €120k). The waterfall uses the same axis and dimensions as the charts above, so quarters line up column-for-column and the size matches.',
    changes: [
      'lane-reporting.jsx: minQ state + Min €k/q input; MinWaterfallChart uses the shared axis/CHART dims and takes a min prop.',
    ],
    files: [
      'src/bd/lane-reporting.jsx',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.30.1',
  },
  {
    version: '1.30.0',
    date: '2026-06-09T08:30:00Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'feat',
    title: 'Reporting: cumulative waterfall vs €120k/quarter minimum',
    summary:
      'Removed the flat €120k min line from the won-revenue chart and added a proper waterfall chart below it: the running balance steps by (won − €120k) each quarter (Q1 82k → −38k, then −72k, … turning green once cumulatively ahead of the floor). Red = behind the minimum, green = ahead; the dashed line is "on minimum".',
    changes: [
      'lane-reporting.jsx: removed min line/points from WonByQuarterChart; added MinWaterfallChart + its panel.',
    ],
    files: [
      'src/bd/lane-reporting.jsx',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.30.0',
  },
  {
    version: '1.29.4',
    date: '2026-06-09T07:55:00Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'feat',
    title: 'Won revenue chart: €120k/quarter minimum line',
    summary:
      'Added a red dotted minimum line at €120k/quarter on the Won-revenue-by-quarter chart. Quarters whose total falls below the minimum get a red point (with a tooltip), so you can see at a glance which quarters are under the floor.',
    changes: [
      'lane-reporting.jsx: MIN_Q = 120000; red dotted min line + below-minimum red points + legend entry.',
    ],
    files: [
      'src/bd/lane-reporting.jsx',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.29.4',
  },
  {
    version: '1.29.3',
    date: '2026-06-09T07:30:00Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'fix',
    title: 'Gantt: smaller text',
    summary:
      'Further reduced the Gantt text and widened the viewBox so labels render smaller and in line with the rest of the lane (client 8, initials 6.5, months 7).',
    changes: [
      'lane-warroom.jsx ProjectsGantt: smaller fonts, wider viewBox, tighter rows.',
    ],
    files: [
      'src/bd/lane-warroom.jsx',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.29.3',
  },
  {
    version: '1.29.2',
    date: '2026-06-08T23:45:00Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'fix',
    title: 'Gantt: smaller fonts in line with the rest of the lane',
    summary:
      'Reduced the Gantt font sizes and tightened the rows so it matches the surrounding War room typography (client 9.5, initials 7.5, month labels 8).',
    changes: [
      'lane-warroom.jsx ProjectsGantt: smaller fonts, tighter rowH/barH.',
    ],
    files: [
      'src/bd/lane-warroom.jsx',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.29.2',
  },
  {
    version: '1.29.1',
    date: '2026-06-08T23:30:00Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'fix',
    title: 'New vs recurring chart: stack the Q3 forecast + YoY indicators',
    summary:
      'The next-quarter (Q3 26) forecast in the New-vs-recurring chart is now a single stacked outlined bar (Glint + ROI) matching the historical bars, instead of two side-by-side bars. Added ▲/▼ YoY % above each quarter vs the same quarter last year.',
    changes: [
      'lane-reporting.jsx NewRecurringChart: stacked outlined proposal bar; per-quarter YoY % indicator.',
    ],
    files: [
      'src/bd/lane-reporting.jsx',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.29.1',
  },
  {
    version: '1.29.0',
    date: '2026-06-08T23:05:00Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'feat',
    title: 'War room Projects: in-progress Gantt timeline',
    summary:
      'Added a Gantt chart at the top of the Projects tab showing the in-progress projects on a month axis: a delivery-window bar per project, a KO marker, a today line, the client name (click to open the 360) and the CS · PS · support initials.',
    changes: [
      'lane-warroom.jsx: ProjectsGantt (SVG) over the in-progress rows; parseAnyDate() shared with the week labels.',
    ],
    files: [
      'src/bd/lane-warroom.jsx',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.29.0',
  },
  {
    version: '1.28.9',
    date: '2026-06-08T22:40:00Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'fix',
    title: 'War room dates: handle Excel serial numbers (KO/Start/End were showing 46235 etc.)',
    summary:
      'The Graph sync was storing date cells as raw Excel serial numbers (e.g. Trane Start = 46235 = 2026-08-01), which the week parser could not read. glint-sync now converts Excel serials to ISO dates, the week display also decodes serials defensively, and the existing serial values in glint_delivery were converted in place (backup _dq_backup_glint_delivery_20260608b).',
    changes: [
      'glint-sync.js: convert Excel serial date numbers to ISO on read.',
      'lane-warroom.jsx: dateLabel() decodes Excel serials too.',
      'Data: converted serial KO/Start/End/Survey/Insight-review values to ISO dates.',
    ],
    files: [
      'api/glint-sync.js',
      'src/bd/lane-warroom.jsx',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.28.9',
  },
  {
    version: '1.28.8',
    date: '2026-06-08T22:10:00Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'feat',
    title: 'War room Projects: Milestone → Delivery; fuzzy dates → weeks/months',
    summary:
      'Renamed the Milestone column to Delivery. The Delivery/KO/Start/End columns now show a week number or a month for fuzzy entries too - "End of Feb 2026", "beginning of march", "Mid June-26", "First week of June", "w/c 13 July", "3rd June" all resolve to a week; bare months show as e.g. "May ’26".',
    changes: [
      'lane-warroom.jsx: dateLabel() parses fuzzy month phrases to ISO weeks (or a month label); Milestone column renamed Delivery.',
    ],
    files: [
      'src/bd/lane-warroom.jsx',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.28.8',
  },
  {
    version: '1.28.7',
    date: '2026-06-08T21:45:00Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'feat',
    title: 'War room Projects: KO / Start / End / survey shown as week numbers',
    summary:
      'The KO, Start and End columns (and the survey/milestone date) now display as ISO week numbers, e.g. "wk 32 ’26", instead of raw dates. Real dates are converted; vague free-text values ("Mid June-26") are left as-is.',
    changes: [
      'lane-warroom.jsx: weekLabel()/weekifyLabel() convert KO, delivery start/end and the next-milestone date to ISO week numbers.',
    ],
    files: [
      'src/bd/lane-warroom.jsx',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.28.7',
  },
  {
    version: '1.28.6',
    date: '2026-06-08T21:20:00Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'feat',
    title: 'FX correction note: show source + rate date',
    summary:
      'The Q-forecast FX correction note now states the source and the rate date, e.g. "source ECB via frankfurter.dev (rate date 2026-06-08)".',
    changes: [
      'lane-reporting.jsx: fx state + proposal.fx carry the ECB rate date; appended source + rate date to the chart note.',
    ],
    files: [
      'src/bd/lane-reporting.jsx',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.28.6',
  },
  {
    version: '1.28.5',
    date: '2026-06-08T21:05:00Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'fix',
    title: 'FX rates: fetch server-side (rates were stuck at 1:1)',
    summary:
      'The live FX lookup failed because api.frankfurter.app now redirects to api.frankfurter.dev, which the browser fetch could not follow - so rates fell back to 1:1 (USD 1.00 / GBP 1.00, +€0). Added a server-side /api/fx-rates route (frankfurter.dev / ECB) that the Reporting lane calls same-origin, so conversion actually applies.',
    changes: [
      'api/fx-rates.js: new server-side endpoint returning EUR-per-USD/GBP (cached 1h), 1:1 fallback on failure.',
      'lane-reporting.jsx: fetch /api/fx-rates instead of the third-party URL directly.',
    ],
    files: [
      'api/fx-rates.js',
      'src/bd/lane-reporting.jsx',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.28.5',
  },
  {
    version: '1.28.4',
    date: '2026-06-08T20:45:00Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'fix',
    title: 'Account 360: industry dropdown on the actual (inline) account panel',
    summary:
      'The industry sector dropdown was added to the wrong account component in 1.28.0. Added it to the inline Account 360 panel (InlineAccountDetails) that the workspace actually uses, replacing the free-text Industry field. The current value is preserved as an option.',
    changes: [
      'inline-details.jsx (InlineAccountDetails): Industry is now a sector dropdown (shared SECTOR_OPTIONS), keeping any current raw value as an option.',
    ],
    files: [
      'src/bd/inline-details.jsx',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.28.4',
  },
  {
    version: '1.28.3',
    date: '2026-06-08T20:25:00Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'feat',
    title: 'Won-revenue chart: note the FX correction applied to the Q3 forecast',
    summary:
      'The won-revenue panel hint now states the currency correction applied to the next-quarter weighted forecast: how many USD/GBP deals were converted to EUR, the rates used, and the net euro shift vs treating the raw numbers as euros.',
    changes: [
      'lane-reporting.jsx: proposal.fx (count, deltaEur, rates); chart hint shows the FX correction for the forecast quarter.',
    ],
    files: [
      'src/bd/lane-reporting.jsx',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.28.3',
  },
  {
    version: '1.28.2',
    date: '2026-06-08T20:05:00Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'fix',
    title: 'Currency picker also on the inline deal detail',
    summary:
      'The EUR/USD/GBP currency picker was only on the full DealDetailModal; added it to the inline deal detail (the expand used in the workspace and Account 360) under the Value/Probability/Close grid, so it is actually reachable.',
    changes: [
      'inline-details.jsx (InlineDealDetail): added a Currency select writing opportunities.currency.',
    ],
    files: [
      'src/bd/inline-details.jsx',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.28.2',
  },
  {
    version: '1.28.1',
    date: '2026-06-08T19:45:00Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'fix',
    title: 'Reporting: revert to single total revenue line',
    summary:
      'Reverted the won-revenue chart back to the single total (actual) line; the separate Glint/ROI lines added in 1.28.0 were not useful. Currency conversion and the industry dropdown from 1.28.0 are unchanged.',
    changes: [
      'lane-reporting.jsx: restored the single black total line + points; removed the per-line Glint/ROI lines.',
    ],
    files: [
      'src/bd/lane-reporting.jsx',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.28.1',
  },
  {
    version: '1.28.0',
    date: '2026-06-08T19:20:00Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'feat',
    title: 'Deal currency + live FX in weighted forecast, Glint/ROI lines, industry dropdown',
    summary:
      'Deals can be set to EUR (default), USD or GBP (currency picker in the deal detail). In the weighted next-quarter forecast, USD/GBP amounts are converted to EUR at the live ECB rate before weighting. The won-revenue chart now shows two thin lines (Glint and ROI) instead of a single total. The Account 360 Industry field is now a dropdown of the broad sectors, with extra logical sectors added.',
    changes: [
      'Deal currency: EUR/USD/GBP picker (deal detail), threaded through the adapter chain (usePipelineData + adapters).',
      'Reporting: weighted proposal forecast + Pipeline-weighted KPI convert USD/GBP to EUR via live frankfurter.app (ECB) rates.',
      'Reporting chart: single total line replaced by thin Glint and ROI lines.',
      'Account 360: Industry is a sector dropdown (shared SECTOR_OPTIONS); added Media & Entertainment, Telecommunications, Transport & Logistics, Automotive, Construction & Engineering.',
      'Industry breakdown honours any sector chosen directly on an account.',
    ],
    files: [
      'src/bd/lane-reporting.jsx',
      'src/bd/deal-detail-modal.jsx',
      'src/bd/adapters.js',
      'src/hooks/usePipelineData.js',
      'src/bd/industry-breakdown.jsx',
      'src/components/accounts/AccountDetail.jsx',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.28.0',
  },
  {
    version: '1.27.4',
    date: '2026-06-08T18:45:00Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'fix',
    title: 'Reporting: honour sector set directly on an account',
    summary:
      'If an account\'s industry is set to a broad sector name in the Account 360 (e.g. Douglas → "Consumer & Retail"), the industry breakdown now groups it under that sector instead of "Other". The section reads company industry live from the database.',
    changes: [
      'industry-breakdown.jsx: sectorOf() recognises when industry already holds a sector name.',
    ],
    files: [
      'src/bd/industry-breakdown.jsx',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.27.4',
  },
  {
    version: '1.27.3',
    date: '2026-06-08T18:25:00Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'fix',
    title: 'Reporting: sort industry breakdown by client count',
    summary:
      'The "Industries · clients vs prospects" section now orders sectors by number of clients (descending), with prospects as the tiebreaker, instead of by combined total.',
    changes: [
      'industry-breakdown.jsx: sort sectors by clients desc, then prospects desc.',
    ],
    files: [
      'src/bd/industry-breakdown.jsx',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.27.3',
  },
  {
    version: '1.27.2',
    date: '2026-06-08T18:05:00Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'feat',
    title: 'War room Projects: KO/Start/End columns, details on a second line, all clients clickable',
    summary:
      'Split the Timeline into separate KO, Start and End columns. Long project notes now render on their own full-width line under each project row (the top line keeps the markers). Also linked every delivery row to its CRM account so each client name opens its Account 360 (fixed a fuzzy-match that linked PIMCO Prima Real Estate to IMC).',
    changes: [
      'lane-warroom.jsx: separate KO / Start / End date columns (replacing the combined Timeline column).',
      'lane-warroom.jsx: removed the inline Details column; notes shown on a second full-width line beneath each row.',
      'Data: all 26 glint_delivery rows linked to CRM accounts; PIMCO Prima Real Estate corrected from IMC to PIMCO Prime Real Estate.',
    ],
    files: [
      'src/bd/lane-warroom.jsx',
      'sql/data_glint_delivery_rebuild_2026-06-08.sql',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.27.2',
  },
  {
    version: '1.27.1',
    date: '2026-06-08T17:40:00Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'fix',
    title: 'War room Projects: order by status (Not started → running → Completed)',
    summary:
      'The Projects table now sorts by project status - Not started first, In progress (running) next, Completed last - then by next milestone within each group.',
    changes: [
      'lane-warroom.jsx: 3-tier status ranking for the delivery table sort.',
    ],
    files: [
      'src/bd/lane-warroom.jsx',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.27.1',
  },
  {
    version: '1.27.0',
    date: '2026-06-08T17:15:00Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'feat',
    title: 'War room sync reads MASTER + Old Projects tabs',
    summary:
      'Rewired glint-sync to read the actual workbook tabs - "MASTER – Project Overview" (current) and "Old Projects" (previous, shown Completed) - instead of a non-existent "Sheet1". Captures Expected delivery start, combines project + service type, and does a full refresh. Also rebuilt glint_delivery from the current master sheet (26 projects: 16 current + 10 previous).',
    changes: [
      'glint-sync.js: discovers worksheets and reads MASTER + Old Projects (ignores Contract durations); maps all five fields incl. delivery start; full-refresh upsert that drops rows no longer in the sheet.',
      'Data: glint_delivery rebuilt from Master_Project_Overview.xlsx (backup _dq_backup_glint_delivery_20260608).',
      'Note: the in-app Update button pulls live only once GRAPH_* credentials are set in Vercel.',
    ],
    files: [
      'api/glint-sync.js',
      'sql/data_glint_delivery_rebuild_2026-06-08.sql',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.27.0',
  },
  {
    version: '1.26.0',
    date: '2026-06-08T16:30:00Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'feat',
    title: 'War room Projects: KO date + delivery window from the master sheet',
    summary:
      'Added Expected delivery start to the glint_delivery schema + sync, and surfaced KO date, delivery start and delivery end as a new Timeline column in the War room Projects tab (project name and notes were already shown). Field guide updated.',
    changes: [
      'glint_delivery: new delivery_start column (backup _dq_backup_glint_delivery_20260608).',
      'glint-sync.js: now maps the sheet Expected delivery start column.',
      'War room Projects: new Timeline column showing KO date and the delivery start to end window.',
      'Field guide: documented Expected delivery start and the Timeline column.',
    ],
    files: [
      'api/glint-sync.js',
      'src/bd/lane-warroom.jsx',
      'public/warroom-projects-field-guide.md',
      'sql/schema_glint_delivery_delivery_start_2026-06-08.sql',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.26.0',
  },
  {
    version: '1.25.0',
    date: '2026-06-08T15:30:00Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'feat',
    title: 'Product line: add Seer, rename ROE to Insights',
    summary:
      'Added Seer as a product-line classification and renamed ROE to Insights across every deal/lead/account picker and filter, plus the Reporting Win/loss-by-line table. Behaves like Glint and ROI; the two quarterly charts stay Glint vs ROI.',
    changes: [
      'Product-line tag set is now Glint, ROI, Seer, Insights, Other - updated in the deal-detail picker, new-deal modal, convert/disqualify modal, lead modal, account new-opp form, item detail (multiselect + convert), funnel filter and swimlane filter.',
      'Reporting: lineOf() recognises Seer and Insights; both appear in the Win/loss-by-line table; the new-vs-recurring chart is guarded to stay Glint/ROI only.',
    ],
    files: [
      'src/bd/lane-reporting.jsx',
      'src/bd/deal-detail-modal.jsx',
      'src/bd/new-deal-modal.jsx',
      'src/bd/convert-disqualify-modal.jsx',
      'src/bd/lane-funnel.jsx',
      'src/bd/lane-accounts.jsx',
      'src/components/detail/ItemDetail.jsx',
      'src/components/accounts/AccountDetail.jsx',
      'src/components/forms/AddLeadModal.jsx',
      'src/components/views/SwimlaneView.jsx',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.25.0',
  },
  {
    version: '1.24.0',
    date: '2026-06-08T14:30:00Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'feat',
    title: 'Reporting: expandable industry sectors',
    summary:
      'Industry breakdown sectors are now clickable - expanding a sector lists the client and prospect account names underneath, alphabetically.',
    changes: [
      'Reporting: click a sector row in the industry breakdown to reveal its client + prospect account names.',
    ],
    files: [
      'src/bd/industry-breakdown.jsx',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.24.0',
  },

  {
    version: '1.23.0',
    date: '2026-06-08T13:30:00Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'feat',
    title: 'Reporting: industries of clients vs prospects',
    summary:
      'New Reporting section breaking down accounts by broad industry sector, split into clients (type = Customer) and prospects (type = Prospect). Backfilled the missing companies.industry values so the breakdown has near-complete coverage (112 to 180 accounts with an industry).',
    changes: [
      'Reporting: added an "Industries - clients vs prospects" section grouped into 10 broad sectors, reading live company type + industry.',
      'Data: backfilled industry for 6 clients, 39 prospects and 24 partners that previously had none; 5 small/unknown partners left blank by design.',
      'Sector mapping kept as a single constant in industry-breakdown.jsx.',
    ],
    files: [
      'src/bd/industry-breakdown.jsx',
      'src/bd/lane-reporting.jsx',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
      'sql/data_fill_company_industries_2026-06-08.sql',
    ],
    gitTag: 'v1.23.0',
  },

  {
    version: '1.22.3',
    date: '2026-06-07T14:00:00Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'docs',
    title: 'README + CLAUDE.md brought fully up to date',
    summary:
      'Documentation refresh: README and CLAUDE.md now cover the War room (Projects/Insights/' +
      'Coverage), Reporting, the AI Account 360 brief, SharePoint document links, the A-####/D-#### ' +
      'numbering, the People Science cross-DB read and the new env vars - plus a "Conventions & ' +
      'learned protocols" section (versioning discipline, Supabase MCP backup-first flow, sandbox ' +
      'build workaround, region-field gotcha).',
    changes: [
      'README.md: refreshed features, API routes, DB/schema, env vars (PS_* + GRAPH_* app-only), project layout, Teams note; new Conventions & learned protocols section.',
      'CLAUDE.md: DB-via-MCP protocol, versioning discipline, region/numbering domain notes, People Science service_role + quarter-math gotchas, updated feature map.',
      '.gitignore: ignore throwaway dist_* / dist_check build dirs.',
    ],
    files: ['README.md', 'CLAUDE.md', '.gitignore', 'src/bd/changelog.js', 'VERSION', 'package.json'],
    gitTag: 'v1.22.3',
  },
  {
    version: '1.22.2',
    date: '2026-06-07T13:30:00Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'improve',
    title: 'Reporting: average deal size in Win / loss by line',
    summary:
      'The Win / loss by line table now has an "Avg deal" column - average won deal size ' +
      '(won value ÷ won count) per product line, placed between Won value and Lost est.',
    changes: [
      'lane-reporting.jsx: Avg deal column added to the Win / loss by line table.',
    ],
    files: ['src/bd/lane-reporting.jsx', 'src/bd/changelog.js', 'VERSION', 'package.json'],
    gitTag: 'v1.22.2',
  },
  {
    version: '1.22.1',
    date: '2026-06-07T13:00:00Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'improve',
    title: 'Numbering: all accounts get an A-#### number',
    summary:
      'Per standard CRM practice, the account number is no longer limited to Customers/Partners - ' +
      'every account is numbered. Existing A-0001..A-0081 unchanged; the remaining 105 accounts ' +
      'were backfilled chronologically as A-0082..A-0186, and the trigger now numbers every new account.',
    changes: [
      'Migration number_all_accounts: trigger condition dropped, remaining accounts backfilled, sequence advanced.',
      'sql/schema_numbering_2026-06-07.sql updated to match.',
      'War room Projects grid: account number (A-####) next to the client name and running deal number(s) (D-####) next to the deal value; same on the "in CRM but not in the sheet" block.',
    ],
    files: ['sql/schema_numbering_2026-06-07.sql', 'src/bd/lane-warroom.jsx', 'src/bd/changelog.js', 'VERSION', 'package.json'],
    gitTag: 'v1.22.1',
  },
  {
    version: '1.22.0',
    date: '2026-06-07T12:30:00Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'feature',
    title: 'Account & deal numbering (A-#### / D-####) + Phase A dedupe + Pepkor deal move',
    summary:
      'Automatic numbering: every deal gets a D-#### number on creation (one sequence across ' +
      'opportunities and leads), and every account that is or becomes Customer/Partner gets an ' +
      'A-#### number - assigned by database triggers, so it works no matter where a row is created. ' +
      'Existing rows backfilled chronologically (A-0001..A-0081, D-0001..D-0175). Also: merged ' +
      'duplicate companies INTWO→Intwo and KMPG→KPMG (data-quality Phase A, with backups), and ' +
      'moved the "Glint | eNPS conversion" deal from Pep core group to PEPKOR.',
    changes: [
      'DB migration account_and_deal_numbering: sequences, unique columns (companies.account_no, opportunities.deal_no, leads.deal_no), triggers on insert/update, chronological backfill - saved as sql/schema_numbering_2026-06-07.sql.',
      'usePipelineData/adapters: dealNo and accountNo threaded through.',
      'UI: deal number on funnel cards, inline deal detail and the deal modal (with account number); account number in the Account 360 hero and the accounts grid.',
      'Phase A dedupe executed with backups (_dq_backup_companies_20260607 / _dq_backup_contacts_20260607): all child tables repointed, losers deleted (188→186 companies), INTWO company_name snapshots fixed.',
      'Pepkor: Glint | eNPS conversion repointed from Pep core group to PEPKOR.',
    ],
    files: ['sql/schema_numbering_2026-06-07.sql', 'src/hooks/usePipelineData.js', 'src/bd/adapters.js', 'src/bd/lane-funnel.jsx', 'src/bd/inline-details.jsx', 'src/bd/deal-detail-modal.jsx', 'src/bd/lane-accounts.jsx', 'src/bd/changelog.js', 'VERSION', 'package.json'],
    gitTag: 'v1.22.0',
  },
  {
    version: '1.21.0',
    date: '2026-06-07T11:00:00Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'feature',
    title: 'War room: Client coverage tab (moved from Reporting) + CS/PS initials in Insights review',
    summary:
      'The "Client coverage · Eclectik team" matrix moved from the Reporting page to its own ' +
      'War room tab (Projects | Insights review | Client coverage). The Insights review matrix ' +
      'gained a CS · PS column right after the client name showing the initials of the CS (green) ' +
      'and PS (purple) contractors covering that account.',
    changes: [
      'lane-reporting.jsx: exported useReportingData, computeMetrics, TeamCoverageMatrix; ROLE_OVERRIDE lifted to module scope and exported (roleOverrideFor / normLinkRole) as the single source of truth for roles; coverage Panel removed from the Reporting page.',
      'lane-warroom.jsx: new Client coverage tab rendering TeamCoverageMatrix via the shared reporting hook/model; click-through to the 360 kept.',
      'lane-warroom.jsx: eclectik_team fetch now also reads the link role and builds teamByAccount (CSM + PSC members, deduped, CS first) using the shared role override.',
      'InsightsMatrix: "CS · PS" initials column after Client (hover shows the full name + role); region header spans adjusted.',
    ],
    files: ['src/bd/lane-reporting.jsx', 'src/bd/lane-warroom.jsx', 'src/bd/changelog.js', 'VERSION', 'package.json'],
    gitTag: 'v1.21.0',
  },
  {
    version: '1.20.0',
    date: '2026-06-06T16:10:00Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'feature',
    title: 'Account 360: SharePoint document links (account-level + per deal)',
    summary:
      'The Account 360 now has a Documents section for SharePoint links (SOWs, proposals, …): ' +
      'add a link with a name + URL, delete it, and click to open the document in a new browser ' +
      'window. Each deal also gets its own Documents block in the inline deal detail.',
    changes: [
      'New document_links table in Supabase (account-level: account_id; per-deal: deal_table + deal_id), RLS for authenticated users - applied as migration create_document_links and saved as sql/schema_document_links.sql.',
      'New doc-links-section.jsx: reusable DocLinksSection (list, add label+URL form, delete with confirm, opens links target=_blank); URLs without a scheme get https:// prefixed.',
      'lane-accounts.jsx: Documents section in the 360 below Eclectik team.',
      'inline-details.jsx: compact "Documents (SOW, proposal, …)" block inside InlineDealDetail.',
    ],
    files: ['sql/schema_document_links.sql', 'src/bd/doc-links-section.jsx', 'src/bd/lane-accounts.jsx', 'src/bd/inline-details.jsx', 'src/bd/changelog.js', 'VERSION', 'package.json'],
    gitTag: 'v1.20.0',
  },
  {
    version: '1.19.4',
    date: '2026-06-06T15:30:00Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'data',
    title: 'Normalize companies.country to full country names',
    summary:
      'One-time data cleanup applied to the CRM: every country value normalized to a consistent ' +
      'full English name. All US variants (US, USA, United States) unified to "United States" (46), ' +
      'and ISO codes (CH, NL, GB, DE, …) collapsed into their full names so Reporting, Insights ' +
      'review and the funnel region stripe all agree. NULL countries (40) left untouched.',
    changes: [
      'Applied UPDATE on companies.country mapping variants → canonical full names.',
      'Saved the migration as sql/data_normalize_country_2026-06-06.sql for the record.',
    ],
    note: 'Data-only change (no app code). 40 companies still have no country and remain EMEA by the binary US/EMEA rule.',
    files: ['sql/data_normalize_country_2026-06-06.sql', 'src/bd/changelog.js', 'VERSION', 'package.json'],
    gitTag: 'v1.19.4',
  },
  {
    version: '1.19.3',
    date: '2026-06-06T15:10:00Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'fix',
    title: 'Region detection: read account.region (country) + include USA',
    summary:
      'US deal cards showed no red stripe because the adapter stores the country string on ' +
      'account.region, not account.country, so every account read as EMEA. Fixed the funnel ' +
      'stripe and the Insights review US/EMEA grouping to read the right field, and added "USA" ' +
      '(1 company) to the US match set alongside "US" / "United States".',
    changes: [
      'lane-funnel.jsx: DealCard region reads account.region (fallback country); US set now US / United States / USA.',
      'lane-warroom.jsx: regionFor() reads account.region (fallback country); same US set - fixes Insights review grouping that previously put everyone under EMEA.',
    ],
    note: 'Verified against the DB: US clients are stored as US (33), United States (12) and USA (1). Companies with no country (40) still fall under EMEA by design.',
    files: ['src/bd/lane-funnel.jsx', 'src/bd/lane-warroom.jsx', 'src/bd/changelog.js', 'VERSION', 'package.json'],
    gitTag: 'v1.19.3',
  },
  {
    version: '1.19.2',
    date: '2026-06-06T14:50:00Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'refactor',
    title: 'Insights review: remove People scientist column',
    summary:
      'Dropped the People scientist column from the Insights review matrix - Client now leads ' +
      'straight into the Previous / quarter columns.',
    changes: [
      'lane-warroom.jsx: removed the PS header and per-row cell, removed the PS sort toggle, and adjusted the region section header to a single leading column.',
    ],
    files: ['src/bd/lane-warroom.jsx', 'src/bd/changelog.js', 'VERSION', 'package.json'],
    gitTag: 'v1.19.2',
  },
  {
    version: '1.19.1',
    date: '2026-06-06T14:30:00Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'feature',
    title: 'Funnel: region stripe on deal cards (red = US, blue = EMEA)',
    summary:
      'Every deal card in the funnel now has a colored left stripe by region - red for US, ' +
      'blue for EMEA - derived from the linked account country (missing country → EMEA), ' +
      'matching the Reporting / Insights review region split.',
    changes: [
      'lane-funnel.jsx: DealCard gets a 3px left border, red (#E24B4A) for US accounts, blue (#3B82F6) for EMEA, with a US/EMEA tooltip.',
    ],
    files: ['src/bd/lane-funnel.jsx', 'src/bd/changelog.js', 'VERSION', 'package.json'],
    gitTag: 'v1.19.1',
  },
  {
    version: '1.19.0',
    date: '2026-06-06T14:10:00Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'feature',
    title: 'Insights review: grouped by region (US / EMEA) like Reporting',
    summary:
      'The Insights review matrix is now grouped by region - US and EMEA sections - the same way ' +
      'the Reporting view splits clients, instead of the People Science cohorts (Deeply analysed / ' +
      'Pre-IR / CLOSED). Region is taken from each client\'s matched CRM account country (US / United ' +
      'States = US, everything else = EMEA, missing country defaults to EMEA).',
    changes: [
      'lane-warroom.jsx: tbody now iterates US then EMEA, each with a count header.',
      'regionFor() derives region from the matched account country, mirroring the Reporting view.',
      'Rows sort alphabetically by name within each region (people-scientist sort still available).',
      'Removed the cohort-based section logic (sectionList/baseSections).',
    ],
    files: ['src/bd/lane-warroom.jsx', 'src/bd/changelog.js', 'VERSION', 'package.json'],
    gitTag: 'v1.19.0',
  },
  {
    version: '1.18.3',
    date: '2026-06-06T13:40:00Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'improve',
    title: 'Insights review forecast: season-aware (same quarter each year)',
    summary:
      'The forecast now locks onto the client\'s dominant survey season (the most common ' +
      'quarter-of-year across their past cycles) and predicts that same quarter annually - ' +
      'twice a year when the cadence is semi-annual - instead of stepping blindly from the ' +
      'last event, which could land a quarter off.',
    changes: [
      'predictFor(): compute the modal survey quarter (Q1–Q4) from past cycles and forecast that season each year within the 4-quarter horizon.',
      'Semi-annual clients get both seasons (the modal quarter and the one two quarters away).',
    ],
    note: 'Still a heuristic - assumes the client keeps surveying on their established annual beat.',
    files: ['src/bd/lane-warroom.jsx', 'src/bd/changelog.js', 'VERSION', 'package.json'],
    gitTag: 'v1.18.3',
  },
  {
    version: '1.18.2',
    date: '2026-06-06T13:20:00Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'improve',
    title: 'Insights review forecast: include CLOSED clients',
    summary:
      'Forecast diamonds are now shown for churned (CLOSED cohort) clients too - useful as ' +
      're-engagement / win-back prompts for when their next survey cycle would normally land.',
    changes: [
      'predictFor(): removed the CLOSED-cohort skip so closed clients also get cadence-based forecast diamonds.',
    ],
    files: ['src/bd/lane-warroom.jsx', 'src/bd/changelog.js', 'VERSION', 'package.json'],
    gitTag: 'v1.18.2',
  },
  {
    version: '1.18.1',
    date: '2026-06-06T13:00:00Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'improve',
    title: 'Insights review forecast: domain-aware engagement-survey cadence',
    summary:
      'The forecast diamonds now model an engagement-survey rhythm rather than raw event gaps. ' +
      'A survey, its readout and the deal signing are clustered into one cycle, the cadence ' +
      'defaults to annual (and drops to semi-annual only when cycles are consistently ~2 quarters ' +
      'apart), and a single readout (e.g. Alex Lee) now forecasts next year in the same season.',
    changes: [
      'predictFor(): cluster events <=1 quarter apart into one survey cycle (stops survey+readout looking like a quarterly cadence).',
      'Cadence snaps to annual (4q) by default, semi-annual (2q) only when cycle gaps are consistently ~2.',
      'Single-cycle clients now forecast (annual) instead of being skipped.',
      'Churned (CLOSED cohort) clients no longer get a forecast.',
    ],
    note: 'Still a heuristic anchored on engagement-survey norms, not a statistical model - verify against the real pipeline.',
    files: ['src/bd/lane-warroom.jsx', 'src/bd/changelog.js', 'VERSION', 'package.json'],
    gitTag: 'v1.18.1',
  },
  {
    version: '1.18.0',
    date: '2026-06-06T12:30:00Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'feature',
    title: 'Insights review: 4-quarter forecast (blue diamonds) + operational = blue square',
    summary:
      'The Insights review matrix now extends 4 quarters into the future and marks, per client, ' +
      'when the next deal or PSC readout is likely - a blue diamond - based on the historical ' +
      'cadence (median gap between past events). The operational marker (was an orange/yellow dot) ' +
      'is now a blue square.',
    changes: [
      'lane-warroom.jsx: added forecast horizon (4 future quarters past the latest actual quarter) shown as italic blue headers behind a dashed divider.',
      'predictFor(): collects each client\'s past events (PSC readouts + signed deals), takes the median quarter-gap, and projects the rhythm forward; needs ≥2 past events.',
      'Predicted quarters render a blue diamond (rotate-45 square).',
      'Operational row marker changed from yellow dot (#EAB308) to blue square.',
      'Legend updated for both new markers.',
    ],
    note: 'The forecast is a naive cadence extrapolation, not a statistical model - a planning prompt, not a probability.',
    files: ['src/bd/lane-warroom.jsx', 'src/bd/changelog.js', 'VERSION', 'package.json'],
    gitTag: 'v1.18.0',
  },
  {
    version: '1.17.6',
    date: '2026-06-06T12:00:00Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'feature',
    title: 'Insights review: "Previous" column for pre-2024-Q4 history',
    summary:
      'Added a "Previous" column to the Insights review matrix that collapses all ' +
      'PSC history from before 2024-Q4 into a single dot (plus deal-signed marker). ' +
      'It only appears when at least one client actually has pre-2024-Q4 data.',
    changes: [
      'lane-warroom.jsx: new prevFor()/hasPrevious logic aggregates pre-2024-Q4 cells.',
      'Renders a "Previous" column (header, section labels, per-client dot) left of the dated quarters, separated by a divider.',
      'Green/red dot follows the same rule as quarter cells; ❊ shown if a deal was signed before 2024-Q4.',
    ],
    files: ['src/bd/lane-warroom.jsx', 'src/bd/changelog.js', 'VERSION', 'package.json'],
    gitTag: 'v1.17.6',
  },
  {
    version: '1.17.5',
    date: '2026-06-07T09:50:00Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'refactor',
    title: 'Insights review: matrix uses full available width',
    summary:
      'The Insights review matrix table now stretches to the full available width ' +
      'like the other pages, instead of sizing to its content.',
    changes: [
      'lane-warroom.jsx: matrix table set to width 100%.',
    ],
    files: ['src/bd/lane-warroom.jsx', 'src/bd/changelog.js', 'VERSION', 'package.json'],
    gitTag: 'v1.17.5',
  },
  {
    version: '1.17.4',
    date: '2026-06-07T09:30:00Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'refactor',
    title: 'Insights review: remove the Note column',
    summary:
      'Removed the per-line Note column from the Insights review matrix (added no ' +
      'value there) and reclaimed the width. The account note is still editable in ' +
      'the Account 360 ("Notes (account)").',
    changes: [
      'lane-warroom.jsx: dropped the Note column (header, cells, section placeholder) and its load/save code from the matrix.',
    ],
    files: ['src/bd/lane-warroom.jsx', 'src/bd/changelog.js', 'VERSION', 'package.json'],
    gitTag: 'v1.17.4',
  },
  {
    version: '1.17.3',
    date: '2026-06-07T09:00:00Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'refactor',
    title: 'Insights review: drop duplicate quarter labels in top header',
    summary:
      'Removed the year-Qx labels from the top header row (now that each section ' +
      'header repeats them) to avoid the doubling. Client / People scientist / ' +
      'Note labels stay in the top row.',
    changes: [
      'lane-warroom.jsx: top header quarter cells are now blank.',
    ],
    files: ['src/bd/lane-warroom.jsx', 'src/bd/changelog.js', 'VERSION', 'package.json'],
    gitTag: 'v1.17.3',
  },
  {
    version: '1.17.2',
    date: '2026-06-07T08:30:00Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'refactor',
    title: 'Insights review: repeat quarter labels on each section header',
    summary:
      'The cohort section header rows (Deeply analysed, Pre-IR / pre-contract, ' +
      'CLOSED) now repeat the year-Qx quarter labels across their columns, so you ' +
      'can read which column is which quarter without scrolling back to the top.',
    changes: [
      'lane-warroom.jsx: section header row shows the quarter labels per column (label spans the Client + People-scientist columns).',
    ],
    files: ['src/bd/lane-warroom.jsx', 'src/bd/changelog.js', 'VERSION', 'package.json'],
    gitTag: 'v1.17.2',
  },
  {
    version: '1.17.1',
    date: '2026-06-07T08:00:00Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'refactor',
    title: 'Insights review: matrix starts at 2024-Q4',
    summary:
      'The Insights review matrix now starts its quarter columns at 2024-Q4 - the ' +
      'old 2022/2023 baseline quarters are hidden to keep it readable. Data is ' +
      'unchanged; just the visible column range.',
    changes: [
      'lane-warroom.jsx: filter matrix quarter columns to 2024-Q4 onward.',
    ],
    files: ['src/bd/lane-warroom.jsx', 'src/bd/changelog.js', 'VERSION', 'package.json'],
    gitTag: 'v1.17.1',
  },
  {
    version: '1.17.0',
    date: '2026-06-06T23:40:00Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'feature',
    title: 'Insights review: ★ marks the quarter a deal was signed',
    summary:
      'The Insights review matrix now shows a ❊ (black, white in dark mode) in the ' +
      'quarter a deal was signed (from the CRM funnel, by close date) - alongside ' +
      'the analysis dots. ' +
      'Quarter columns are extended to include any quarter a deal was signed, even ' +
      'if there was no survey that quarter, so the star always has a column.',
    changes: [
      'lane-warroom.jsx: signedByAccount map (won opps → signed quarters per account); ★ rendered per client × quarter; columns = PS quarters ∪ signed quarters; legend updated.',
    ],
    files: ['src/bd/lane-warroom.jsx', 'src/bd/changelog.js', 'VERSION', 'package.json'],
    gitTag: 'v1.17.0',
  },
  {
    version: '1.16.3',
    date: '2026-06-06T23:00:00Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'refactor',
    title: 'Insights review: operational marker is now a yellow dot',
    summary:
      'The "still operational in projects" dot in front of a client name in ' +
      'Insights review is now yellow instead of green, so it does not clash with ' +
      'the green analysis dots in the quarter cells.',
    changes: [
      'lane-warroom.jsx: operational dot colour green → yellow (#EAB308).',
    ],
    files: ['src/bd/lane-warroom.jsx', 'src/bd/changelog.js', 'VERSION', 'package.json'],
    gitTag: 'v1.16.3',
  },
  {
    version: '1.16.2',
    date: '2026-06-06T22:45:00Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'feature',
    title: 'Reporting: YoY split per region (US, EMEA) + total',
    summary:
      'The YoY row in the All clients · US & EMEA table is now split - a YoY line ' +
      'under the US subtotal and under the EMEA subtotal (each vs its own same-' +
      'quarter-last-year), plus the overall one under All clients.',
    changes: [
      'lane-reporting.jsx: reusable yoyRow helper; YoY line under US subtotal, EMEA subtotal, and the grand total.',
    ],
    files: ['src/bd/lane-reporting.jsx', 'src/bd/changelog.js', 'VERSION', 'package.json'],
    gitTag: 'v1.16.2',
  },
  {
    version: '1.16.1',
    date: '2026-06-06T22:20:00Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'feature',
    title: 'Reporting: YoY row under the All-clients subtotal',
    summary:
      'Added a year-over-year row beneath the "All clients" subtotal in the All ' +
      'clients · US & EMEA table - each quarter vs the same quarter last year ' +
      '(green ▲ / red ▼ %), matching the Won-revenue-by-quarter chart.',
    changes: [
      'lane-reporting.jsx: YoY % row under the grand-total row in the clients table (from colTotals).',
    ],
    files: ['src/bd/lane-reporting.jsx', 'src/bd/changelog.js', 'VERSION', 'package.json'],
    gitTag: 'v1.16.1',
  },
  {
    version: '1.16.0',
    date: '2026-06-06T22:00:00Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'feature',
    title: 'Insights review: operational green dot + Projects field-guide link',
    summary:
      'In Insights review, a green dot now sits in front of any client that is ' +
      'still operational (has a delivery project that is not Completed). And the ' +
      'Projects tab header has a "📄 Field guide" link to the usage instructions ' +
      'for the project sheet (served at /warroom-projects-field-guide.md).',
    changes: [
      'lane-warroom.jsx: green dot before operational clients (operationalAccIds from non-Completed glint_delivery projects).',
      'lane-warroom.jsx: Projects header link to the field guide; guide copied to public/ so it is served.',
    ],
    files: ['src/bd/lane-warroom.jsx', 'public/warroom-projects-field-guide.md', 'src/bd/changelog.js', 'VERSION', 'package.json'],
    gitTag: 'v1.16.0',
  },
  {
    version: '1.15.2',
    date: '2026-06-06T21:35:00Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'refactor',
    title: 'Meetings: remove the "synced from" initials (the M) from rows',
    summary:
      'The leading "M" on Account 360 meeting rows was the "synced from" owner-' +
      'initials badge (e.g. Marco = M on every Boskalis meeting). Removed it so ' +
      'meeting rows are just title · green dot (if note/transcript) · date.',
    changes: [
      'lane-accounts.jsx: removed the owner-initials "synced from" badge from meeting rows.',
    ],
    files: ['src/bd/lane-accounts.jsx', 'src/bd/changelog.js', 'VERSION', 'package.json'],
    gitTag: 'v1.15.2',
  },
  {
    version: '1.15.1',
    date: '2026-06-06T21:15:00Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'refactor',
    title: 'YoY below the quarter labels + drop meeting icon on the calendar',
    summary:
      'Moved the YoY delta to a row below the Qx-yy labels on the Won-revenue-by-' +
      'quarter chart (clearer to read). Also removed the Teams channel icon from ' +
      'the Meetings calendar agenda rows (same redundant marker as in the 360).',
    changes: [
      'lane-reporting.jsx: YoY % now sits below the quarter labels (added a bottom band; plot area unchanged).',
      'lane-calendar.jsx: removed the channel icon from calendar agenda event rows.',
    ],
    files: ['src/bd/lane-reporting.jsx', 'src/bd/lane-calendar.jsx', 'src/bd/changelog.js', 'VERSION', 'package.json'],
    gitTag: 'v1.15.1',
  },
  {
    version: '1.15.0',
    date: '2026-06-06T20:55:00Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'feature',
    title: 'Reporting: YoY delta on won revenue by quarter',
    summary:
      'The "Won revenue by quarter" chart now shows a year-over-year delta above ' +
      'each quarter\'s total point - comparing it to the same quarter the previous ' +
      'year (Q1 2026 vs Q1 2025, Q4 2025 vs Q4 2024, …). Green ▲ up / red ▼ down ' +
      'with the % change. Shown only where the prior-year quarter is in range.',
    changes: [
      'lane-reporting.jsx QuarterBars: YoY % label per quarter (vs same quarter last year); panel hint updated.',
    ],
    files: ['src/bd/lane-reporting.jsx', 'src/bd/changelog.js', 'VERSION', 'package.json'],
    gitTag: 'v1.15.0',
  },
  {
    version: '1.14.3',
    date: '2026-06-06T20:35:00Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'refactor',
    title: 'Meetings list: drop the redundant channel icon',
    summary:
      'Removed the per-row channel icon (the Teams "M") from the Account 360 ' +
      'Meetings list - redundant, since everything in that section is a meeting.',
    changes: [
      'lane-accounts.jsx: removed ChannelIcon from meeting rows.',
    ],
    files: ['src/bd/lane-accounts.jsx', 'src/bd/changelog.js', 'VERSION', 'package.json'],
    gitTag: 'v1.14.3',
  },
  {
    version: '1.14.2',
    date: '2026-06-06T20:20:00Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'refactor',
    title: 'Meetings: green dot instead of 📝 for stored notes/transcript',
    summary:
      'In the Account 360 Meetings list, a meeting that has a note/transcript ' +
      'stored now shows a small green dot instead of the 📝 emoji (count kept ' +
      'when more than one).',
    changes: [
      'lane-accounts.jsx: replaced the 📝 meeting-note indicator with a green dot.',
    ],
    files: ['src/bd/lane-accounts.jsx', 'src/bd/changelog.js', 'VERSION', 'package.json'],
    gitTag: 'v1.14.2',
  },
  {
    version: '1.14.1',
    date: '2026-06-06T20:00:00Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'feature',
    title: 'Deal notes: delete a note from the history',
    summary:
      'Each note in a deal\'s Notes history now has a × to delete it (e.g. a ' +
      'duplicate added twice). It rebuilds the deal notes field without that ' +
      'entry. Asks for confirmation first.',
    changes: [
      'inline-details.jsx InlineDealDetail: per-entry delete (×) - removes the entry and writes back the remaining dated notes.',
    ],
    files: ['src/bd/inline-details.jsx', 'src/bd/changelog.js', 'VERSION', 'package.json'],
    gitTag: 'v1.14.1',
  },
  {
    version: '1.14.0',
    date: '2026-06-06T19:30:00Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'feature',
    title: 'Account-level notes - editable in Insights review + the 360',
    summary:
      'Added an editable, persisted account-level note (stored on companies.notes). ' +
      'In the War room → Insights review there is now a "Note" column on every ' +
      'line you can type into; the same note shows and edits in the Account 360 ' +
      '("Notes (account)"). One note per client, visible in both the portfolio ' +
      'overview and on the client side.',
    changes: [
      'lane-warroom.jsx InsightsMatrix: editable Note column per row, auto-saves (debounced while typing + immediately on blur / moving to the next) to companies.notes for the matched account; loads existing notes on open.',
      'inline-details.jsx: "Notes (account)" field added to the Account 360 detail panel (same companies.notes field).',
      'Reuses existing companies.notes column - no schema change.',
    ],
    files: ['src/bd/lane-warroom.jsx', 'src/bd/inline-details.jsx', 'src/bd/changelog.js', 'VERSION', 'package.json'],
    gitTag: 'v1.14.0',
  },
  {
    version: '1.13.3',
    date: '2026-06-06T18:45:00Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'feature',
    title: 'Insights: CRM customers not yet in People Science + Reporting tab first',
    summary:
      'Insights review now appends CRM customers (type Customer, Adecco excluded) ' +
      'that are not yet in the People Science database under the "Pre-IR / ' +
      'pre-contract" section, marked "· CRM" with no analysis dots and clickable ' +
      'to their 360 - so the gap between served clients and analysed clients is ' +
      'visible. Also moved the Reporting tab to first (before Funnel).',
    changes: [
      'lane-warroom.jsx InsightsMatrix: append CRM customers missing from People Science to the Pre-IR cohort (count includes them); "· CRM" tag; 360 click + PS column still resolve.',
      'topbar.jsx + BDApp.jsx: Reporting moved to the first tab.',
    ],
    files: ['src/bd/lane-warroom.jsx', 'src/bd/topbar.jsx', 'src/bd/BDApp.jsx', 'src/bd/changelog.js', 'VERSION', 'package.json'],
    gitTag: 'v1.13.3',
  },
  {
    version: '1.13.2',
    date: '2026-06-06T18:00:00Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'fix',
    title: 'Insights review: people scientist from the 360 Eclectik team',
    summary:
      'The "People scientist" column now resolves from each account\'s 360 ' +
      'Eclectik-team links (the team member whose name is a PSC role - Avneeta, ' +
      'Kirsty, Pablo, Paul Mastrangelo, Kate Feeney), instead of the delivery ' +
      'sheet PS owner. So it reflects who covers the client per the 360.',
    changes: [
      'lane-warroom.jsx: fetch eclectik_team links, pick the PSC member per account (PSC_NAMES, mirroring reporting ROLE_OVERRIDE); matrix resolves PS via matched account → 360 team.',
      'Name matching keeps parenthetical acronyms so e.g. "ETF" matches "European Training Foundation (ETF)" (client now links to its 360).',
    ],
    files: ['src/bd/lane-warroom.jsx', 'src/bd/changelog.js', 'VERSION', 'package.json'],
    gitTag: 'v1.13.2',
  },
  {
    version: '1.13.1',
    date: '2026-06-06T17:30:00Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'feature',
    title: 'Insights review: People scientist column (sortable)',
    summary:
      'Added a "People scientist" column next to Client in the Insights review ' +
      'matrix, resolved from the delivery sheet PS owner (matched by client name). ' +
      'Both the Client and People scientist column headers are clickable to sort ' +
      'rows (within each cohort section); click again to clear back to section order.',
    changes: [
      'lane-warroom.jsx: psByName map (client → PS owner) passed into InsightsMatrix; new People scientist column; click-to-sort on Client / People scientist headers.',
    ],
    files: ['src/bd/lane-warroom.jsx', 'src/bd/changelog.js', 'VERSION', 'package.json'],
    gitTag: 'v1.13.1',
  },
  {
    version: '1.13.0',
    date: '2026-06-06T16:45:00Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'feature',
    title: 'Insights review: meta-page cohorts + click client → 360',
    summary:
      'Matched the Insights-review matrix to the People Science meta page: clients ' +
      'are grouped under the same three section headers - "Deeply analysed - IR ' +
      'read end-to-end", "Pre-IR / pre-contract - predictive framing", and ' +
      '"CLOSED - relationship-closed clients" - in the same order/names (cohort ' +
      'from client status; the meta pseudo-client excluded). Clicking a client ' +
      'name opens that account\'s 360 on the right.',
    changes: [
      'api/insights-review.js: returns three cohort sections with counts - deep (active), pre (pre-ir/pre-contract), closed (status closed); excludes the meta pseudo-client.',
      'lane-warroom.jsx InsightsMatrix: renders section headers + counts; client name matched to the CRM account and clickable → opens Account 360.',
    ],
    files: ['api/insights-review.js', 'src/bd/lane-warroom.jsx', 'src/bd/changelog.js', 'VERSION', 'package.json'],
    gitTag: 'v1.13.0',
  },
  {
    version: '1.12.1',
    date: '2026-06-06T16:00:00Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'fix',
    title: 'insights-review: stop crashing, report config errors clearly',
    summary:
      'The /api/insights-review function 500-crashed (FUNCTION_INVOCATION_FAILED) ' +
      'when PS_SUPABASE_URL/KEY were malformed, because the Supabase client was ' +
      'created outside the try block. Now it validates the URL, trims the values, ' +
      'and returns a clear JSON error instead of crashing.',
    changes: [
      'api/insights-review.js: createClient moved inside try; URL format validated + values trimmed; clearer error messages.',
    ],
    files: ['api/insights-review.js', 'src/bd/changelog.js', 'VERSION', 'package.json'],
    gitTag: 'v1.12.1',
  },
  {
    version: '1.12.0',
    date: '2026-06-06T15:00:00Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'feature',
    title: 'War room: Insights review matrix (clients × quarters)',
    summary:
      'Added an "Insights review" sub-tab to the War room (beside Projects): a ' +
      'matrix of clients × quarters with a green dot where an analysis is on record ' +
      'in the People Science meta and red where a survey cycle exists but has no ' +
      'analysis yet. Sub-clients (e.g. Sage Product / GTM) are nested under their ' +
      'parent. Data comes from the People Science project via /api/insights-review.',
    changes: [
      'War room split into Projects | Insights review sub-tabs (lane-warroom.jsx).',
      'New /api/insights-review.js reads the People Science Supabase (clients/cycles/analyses) and returns the client × quarter matrix. GATED on PS_SUPABASE_URL / PS_SUPABASE_KEY env (returns 503 until set).',
      'Added docs/warroom-projects-field-guide.md - the field reference for Yarmilla (incl. how to mark a project finished).',
    ],
    files: ['src/bd/lane-warroom.jsx', 'api/insights-review.js', 'docs/warroom-projects-field-guide.md', 'src/bd/changelog.js', 'VERSION', 'package.json'],
    gitTag: 'v1.12.0',
  },
  {
    version: '1.11.4',
    date: '2026-06-06T14:00:00Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'refactor',
    title: 'Reorder tabs: Funnel · War room · Tasks · Reporting first',
    summary:
      'Reordered the top navigation to Funnel, War room, Tasks, Reporting, then ' +
      'the rest (Meetings, Comms, Marketing, Playbooks, Admin, Log).',
    changes: [
      'topbar.jsx: nav button order updated.',
      'BDApp.jsx: NAV_VIEWS reordered to match.',
    ],
    files: ['src/bd/topbar.jsx', 'src/bd/BDApp.jsx', 'src/bd/changelog.js', 'VERSION', 'package.json'],
    gitTag: 'v1.11.4',
  },
  {
    version: '1.11.3',
    date: '2026-06-06T13:30:00Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'refactor',
    title: 'Status bar: world clock inline (flat) instead of a block',
    summary:
      'Changed the status-bar world clock from a bordered block to inline ' +
      'dot-separated segments, matching the "Eclectik BD · <user> · <date>" style ' +
      '- e.g. "… · Amsterdam 08:02 ±0 · New York 02:02 -6h · …". Amsterdam is ' +
      'emphasised as home.',
    changes: [
      'statusbar.jsx: render each location as a flat "City HH:MM offset" segment separated by ·, instead of the tz-strip cell block.',
    ],
    files: ['src/bd/statusbar.jsx', 'src/bd/changelog.js', 'VERSION', 'package.json'],
    gitTag: 'v1.11.3',
  },
  {
    version: '1.11.2',
    date: '2026-06-06T13:00:00Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'refactor',
    title: 'Status bar: show date + world clock (moved from meetings page)',
    summary:
      'Replaced the "unread / open / pipeline value" stats in the bottom status ' +
      'bar (shown on every page) with the current date and the time-zone world ' +
      'clock (Los Angeles → Sydney). The clock was removed from the meetings page ' +
      'since it now lives globally in the status bar.',
    changes: [
      'statusbar.jsx: now renders "Eclectik BD · <user> · <date>" + the 8-city live world clock (updates every 30s).',
      'lane-calendar.jsx: removed the TimezoneFooter (and getOffset) - relocated to the status bar.',
    ],
    files: ['src/bd/statusbar.jsx', 'src/bd/lane-calendar.jsx', 'src/bd/changelog.js', 'VERSION', 'package.json'],
    gitTag: 'v1.11.2',
  },
  {
    version: '1.11.1',
    date: '2026-06-06T12:00:00Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'fix',
    title: 'Tasks "With" picker: dedupe roster + drop email-as-name junk',
    summary:
      'The "With (Eclectik)" dropdown showed duplicate and malformed entries (e.g. ' +
      '"Heidi@eclectik.co" alongside "Heidi Muhle", a duplicate Kirsty). It now ' +
      'dedupes people by name and skips entries whose name is blank or just an ' +
      'email address. Applied in all three task forms (detail modal, inline panel, ' +
      'quick-add). NOTE: Olivier still won\'t appear until he is tagged as an ' +
      'Eclectik-team contact (he currently has no eclectik_team link).',
    changes: [
      'Roster build dedupes by normalized name and filters out email-as-name / blank entries (task-detail-modal.jsx, inline-details.jsx, lane-accounts.jsx).',
    ],
    files: ['src/bd/task-detail-modal.jsx', 'src/bd/inline-details.jsx', 'src/bd/lane-accounts.jsx', 'src/bd/changelog.js', 'VERSION', 'package.json'],
    gitTag: 'v1.11.1',
  },
  {
    version: '1.11.0',
    date: '2026-06-06T11:00:00Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'feature',
    title: 'Clients: add State field + backfill US states from location',
    summary:
      'Added a "State" field to clients (companies), editable in the Account 360 ' +
      'detail panel next to City. Backfilled the state for all 46 US clients from ' +
      'their city/address/postal code (schema_companies_state.sql, run in ' +
      'Supabase). Non-US clients left blank.',
    changes: [
      'New companies.state column + one-time backfill of US clients (schema_companies_state.sql).',
      'Editable "State" field in InlineAccountDetails (inline-details.jsx), after City.',
    ],
    files: ['schema_companies_state.sql', 'src/bd/inline-details.jsx', 'src/bd/changelog.js', 'VERSION', 'package.json'],
    gitTag: 'v1.11.0',
  },
  {
    version: '1.10.3',
    date: '2026-06-06T10:00:00Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'fix',
    title: 'Tasks: "With" picker also on the new-task quick-add',
    summary:
      'The "With (Eclectik)" selector was only on the task editors, not the ' +
      'Account 360 quick-add form, so you could not set it when creating a task. ' +
      'Added it there (next to For), saving with_contact_id on insert.',
    changes: [
      'AddTaskInline (lane-accounts.jsx): added the eclectik_team "With" select + with_contact_id on insert; form grid reflowed to 2×2 (Due / For / With / Priority).',
    ],
    files: ['src/bd/lane-accounts.jsx', 'src/bd/changelog.js', 'VERSION', 'package.json'],
    gitTag: 'v1.10.3',
  },
  {
    version: '1.10.2',
    date: '2026-06-05T16:10:00Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'feature',
    title: 'War room: per-column hour totals + used/remaining hour bars',
    summary:
      'Each people column header now shows the total allocated hours across all ' +
      'projects in brackets - CS (Xh) / PS (Yh) / Support (Zh). Under each ' +
      'person, a small hour bar shows used (green) vs remaining (red) of their ' +
      'allocated hours. The "used hours" source is not wired yet (placeholder = 0, ' +
      'so bars read all-remaining for now) - to be pointed at the right field later.',
    changes: [
      'Column headers sum allocated hours: CS / PS / Support (Xh).',
      'HourBar under each name: green blocks = used, red = remaining (~10h per block).',
      'Reads cs_used_hours / ps_used_hours / other_used_hours - currently undefined (0) pending the chosen used-hours field.',
      'Deal value shown after the project name, from the company\'s RUNNING (active/onboarding) CRM deal(s) only - fixes inflated values (e.g. IMC) caused by counting past/lost deals.',
      'Deal value followed by an effective rate in brackets: (€deal-value / total allocated hours per hour).',
      'Top banner lists CRM "active"/onboarding deals whose company has no row in the delivery sheet - the missing projects.',
    ],
    files: ['src/bd/lane-warroom.jsx', 'src/bd/changelog.js', 'VERSION', 'package.json'],
    gitTag: 'v1.10.2',
  },
  {
    version: '1.10.1',
    date: '2026-06-05T15:45:00Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'refactor',
    title: 'War room: delivery-focused grid with split people + details',
    summary:
      'Reworked the War room to focus on running Glint delivery. Removed the ' +
      'commercial-pipeline section and the Service and Health columns. People are ' +
      'now split into their own columns - CS · PS · Support (Eclectik owners + ' +
      'hours from the sheet) - and the operational detail (survey-live dates, ' +
      'dependencies) shows in a Details column. Columns: Client · project · CS · ' +
      'PS · Support · Milestone · Details · Status. Rows still order by urgency ' +
      '(Not started first, then soonest milestone).',
    changes: [
      'Removed the Commercial pipeline table (and deals dependency) from lane-warroom.jsx.',
      'Split "Who\'s on it" into CS / PS / Support columns; removed Service and Health columns.',
      'Added a Details column showing the project notes (e.g. survey-live / close dates).',
      'Kept urgency ordering: Not started pinned, then soonest next-milestone date.',
    ],
    files: ['src/bd/lane-warroom.jsx', 'src/bd/changelog.js', 'VERSION', 'package.json'],
    gitTag: 'v1.10.1',
  },
  {
    version: '1.10.0',
    date: '2026-06-05T15:20:00Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'feature',
    title: 'War room - pipeline + running Glint projects on one screen',
    summary:
      'New "War room" tab: the commercial pipeline (from the CRM) and the running ' +
      'Glint delivery projects on one grid. Delivery rows are synced from ' +
      'Yarmilla\'s Master Project Overview into glint_delivery (CS/PS owner + hours, ' +
      'status, priority, milestone dates, notes, follow-up). Health is auto-derived ' +
      '(status + priority + milestone proximity + follow-up/blocked signals) and ' +
      'rows sort by urgency. Header shows the source file, when the sheet was last ' +
      'edited, when we last synced, and an Update button. Delivery rows link to the ' +
      'Account 360 by company match.',
    changes: [
      'New War-room tab (src/bd/lane-warroom.jsx) wired into BDApp NAV_VIEWS + Topbar; reads glint_delivery + open pipeline deals.',
      'New table public.glint_delivery (schema_glint_delivery.sql) + one-time seed of current rows (seed_glint_delivery.sql). RUN BOTH in Supabase.',
      'New /api/glint-sync.js: reads the Master Project Overview workbook via Microsoft Graph (app-only) and upserts rows; the Update button triggers it. GATED on Graph Files.Read.All consent + GRAPH_TENANT_ID/CLIENT_ID/CLIENT_SECRET env - returns 503 until configured, seeded data shows meanwhile.',
      'Auto-health + soonest-of-three milestone (survey / insight-review / delivery-end) logic.',
    ],
    files: [
      'src/bd/lane-warroom.jsx', 'src/bd/BDApp.jsx', 'src/bd/topbar.jsx',
      'api/glint-sync.js', 'schema_glint_delivery.sql', 'seed_glint_delivery.sql',
      'src/bd/changelog.js', 'VERSION', 'package.json',
    ],
    gitTag: 'v1.10.0',
  },
  {
    version: '1.9.0',
    date: '2026-06-05T14:45:00Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'feature',
    title: 'Funnel: moving a deal to active/onboarding records it as Won',
    summary:
      'Dragging a deal to active or onboarding (an existing-customer / new-project ' +
      'win) now also marks it status=Won with a close (won) date of today, instead ' +
      'of leaving status empty. This makes new-project wins appear in the quarterly ' +
      'Won + new/recurring reporting - previously they fell into an "unstatused-' +
      'active" bucket excluded from the quarter breakdown, so a win like Alex Lee\'s ' +
      'July 2026 project never scored. The deal still sits in the active/onboarding ' +
      'funnel column (the funnel keys off stage, not status); the close date is ' +
      'editable afterwards if the win belongs in a different quarter.',
    changes: [
      'stageUpdates() in adapters.js: for active/onboarding, set status=Won + close_date/actual_close_date=today (opportunities only) instead of clearing status.',
      'No funnel change - display column still derives from stage, so won-active deals stay in the active column (matches existing active+Won deals).',
      'Data: existing Alex Lee 2026 deal patched separately via SQL (db_revert_alexlee_active_won_2026-06-05.sql for rollback).',
    ],
    files: [
      'src/bd/adapters.js',
      'src/bd/changelog.js', 'VERSION', 'package.json',
    ],
    gitTag: 'v1.9.0',
  },
  {
    version: '1.8.1',
    date: '2026-06-04T18:07:19Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'fix',
    title: 'Tasks: make "With" editable in the inline task panel too',
    summary:
      'v1.8.0 added the "With" field to the task modal, but the inline task panel ' +
      '(opened when you click a task in the all-tasks list or calendar) had no ' +
      '"With" selector. Added an editable single-select "With" there as well, next ' +
      'to "For", so the field can be set wherever a task opens.',
    changes: [
      'inline-details.jsx (InlineTaskDetail): added the eclectik_team roster fetch and an editable "With" single-select next to "For"; widened the field grid to 5 columns.',
    ],
    files: [
      'src/bd/inline-details.jsx',
      'src/bd/changelog.js', 'VERSION', 'package.json',
    ],
    gitTag: 'v1.8.1',
  },
  {
    version: '1.8.0',
    date: '2026-06-04T18:07:19Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'feature',
    title: 'Tasks: "With" field - an Eclectik member on the task',
    summary:
      'Tasks now have a "With" field: a single Eclectik team member who joins or ' +
      'collaborates on the task, separate from the owner (the "For" person). The ' +
      'picker lists contacts tagged as Eclectik team (account_links link_type=' +
      'eclectik_team). In the all-tasks list the "With" column sits next to "For" ' +
      'and is sortable. Stored as a contact reference so names stay consistent.',
    changes: [
      'Added with_contact_id column to tasks (FK to contacts) - see schema_tasks_with_member.sql (run in Supabase).',
      'task-detail-modal.jsx: new single-select "With (Eclectik)" dropdown, roster = distinct eclectik_team contacts; writes with_contact_id.',
      'tasks-view.jsx: new sortable "With" column placed right after "For" (owner), resolving with_contact_id to the contact name.',
      'Threaded withContactId through both task adapters (usePipelineData + adapters.js) for app-wide use.',
    ],
    files: [
      'schema_tasks_with_member.sql',
      'src/bd/task-detail-modal.jsx',
      'src/bd/tasks-view.jsx',
      'src/hooks/usePipelineData.js',
      'src/bd/adapters.js',
      'src/bd/changelog.js', 'VERSION', 'package.json',
    ],
    gitTag: 'v1.8.0',
  },
  {
    version: '1.7.0',
    date: '2026-06-04T18:07:19Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'feature',
    title: 'Account 360 - AI Summary brief + internal Teams channel stream',
    summary:
      'New "Summary" section at the top of every Account 360, above Meetings: ' +
      'stat pills (last touch, interaction count, team-channel-linked, items ' +
      'needing attention), an AI-written brief of what has happened across every ' +
      'channel, and a "Needs attention" list. Merges meetings, email, LinkedIn, ' +
      'notes, tasks and deal-stage changes, plus - per client - a linked internal ' +
      'Teams channel (IMC Trading seeded). Generated on demand via the new ' +
      '/api/account-summary endpoint (Claude Sonnet), optional caching to account_briefs.',
    changes: [
      'Collapsible "Summary" Section above Meetings in AccountDetail with the AccountBrief component (stat pills, brief paragraphs, Needs-attention list, Generate/Refresh).',
      'New /api/account-summary.js endpoint: assembles the normalized interaction list and returns a structured JSON brief via Claude Sonnet; best-effort persistence to an optional account_briefs table (ephemeral fallback).',
      'Per-client internal Teams channel via ACCOUNT_TEAMS_CHANNELS (seeded with IMC Trading) using getChannelMessages(); guarded - silently skipped until Graph channel scopes are admin-consented, so login is unaffected.',
      'Added schema_account_briefs.sql (optional caching table).',
    ],
    files: [
      'api/account-summary.js', 'schema_account_briefs.sql',
      'src/bd/lane-accounts.jsx', 'src/bd/changelog.js', 'VERSION', 'package.json',
    ],
    gitTag: 'v1.7.0',
  },
  {
    version: '1.6.2',
    date: '2026-06-03T18:00:00Z',
    author: 'Olivier Arnolds (via Claude / Cowork)',
    type: 'feature',
    title: 'Marketing-tab UX: sticky panels, opt-out toggle, + tag/status',
    summary:
      'Marketing-tab krijgt meerdere kwaliteits-aanpassingen voor lange ' +
      'contact-lijsten en beter segmenteren. Sticky linker filter-panel + ' +
      'sticky top-toolbar blijven in beeld bij scrollen. Per contact een ' +
      'klik-toggle "wel mailen / niet mailen" (groen envelope / rood circled-' +
      'slash), persistent in DB. Plus + knoppen om direct nieuwe tags of ' +
      'account-statussen toe te voegen vanuit de filter-sidebar.',
    changes: [
      'Sticky filter-sidebar (TAGS / DEALS / ACCOUNT STATUS / STATUS) blijft in beeld tijdens scroll. maxHeight 100vh-80px met eigen overflow-y voor lange filter-lijsten.',
      'Sticky top-toolbar (search-input + select-all + bulk-acties) blijft bovenaan tijdens scrollen door contact-lijst.',
      'Per-contact opt-out toggle: groen envelope (✉) = wel mailen, rood circled-slash (⊘) = niet mailen. Tekst-Unicode i.p.v. emoji zodat CSS-color werkt. Optimistic local-state voor directe visuele feedback; async DB-write met rollback bij error.',
      'Visuele indicator: email-tekst strikethrough + opacity 0.5 wanneer opt-out actief.',
      'Send-campaign filtert do_not_email=true contacten automatisch uit recipients. Confirm-dialog ("X contacten op opt-out - door met overige Y?") als er geskipped worden.',
      '+ knop naast TAGS-header: inline input voor nieuwe tag-naam, persist in tags-tabel met random pastel-kleur.',
      '+ knop naast ACCOUNT STATUS-header: inline input voor nieuwe status, lokaal opgeslagen in localStorage (marketing_extra_statuses) zodat filter-optie zichtbaar wordt. Persistent in DB pas wanneer toegewezen aan een account via account-detail.',
      'Vereist eenmalige SQL: ALTER TABLE contacts ADD COLUMN do_not_email boolean NOT NULL DEFAULT false (door Olivier handmatig).',
    ],
    files: [
      'src/bd/marketing-contacts.jsx',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.6.2',
  },
  {
    version: '1.6.1',
    date: '2026-06-03T16:00:00Z',
    author: 'Olivier Arnolds (via Claude / Cowork)',
    type: 'fix',
    title: 'Playbooks v2 - last-mile fixes voor signals + suggesties + cron',
    summary:
      'Zes opvolg-fixes na productie-deploy van 1.6.0. Volledige eind-tot-eind ' +
      'loop bewezen: signaal-poll detecteert LinkedIn-posts, Claude scoort, ' +
      'auto-suggesties verschijnen, gebruiker start, cron genereert tasks. ' +
      'Plus seed van een Warm Company Outreach playbook (internal task ' +
      'voor account-eigenaar bij score >= 0.6 op company-posts).',
    changes: [
      'Unipile 422 fix: signals-poll resolvet eerst de LinkedIn-slug naar internal provider_id (persons) of numeric company-id (via /linkedin/company/{slug}) voordat /users/{id}/posts wordt aangeroepen. Volgt zelfde patroon als api/unipile.js get-posts.',
      'Relative timestamp parsing: Unipile levert posted_at als "5h"/"1d"/"1w"/"1mo" strings. parsePostedAt converteert naar absolute ISO-strings (anders weigert Postgres timestamptz).',
      'Trigger-type prefix mismatch: signalSuggestionRules matchte signal.source naar "trigger_<source>" maar playbooks.trigger_type is unprefixed. Convention nu expliciet: playbook_nodes.node_type prefixed, playbooks.trigger_type unprefixed.',
      'Cron FK-join fix: playbook-execute.js JOIN op opportunities faalde omdat playbook_enrollments geen opportunity_id heeft. Vervangen door contacts(*, companies(*)) join + best-effort deal-lookup via company_id.',
      'SuggestionsTab FK-join fix: PostgREST kon opportunities-relatie niet auto-inferren via deal_id-kolom. Join verwijderd. Fallback-tekst toont nu signal_topics i.p.v. "Onbekend doelwit".',
      'playbook_enrollments.source_context kolom toegevoegd (was vergeten in Plan 1 schema) zodat suggestion-Start enrollment-creatie niet meer silently faalt.',
      'Warm Company Outreach playbook geseed: trigger_linkedin_company_post -> action_internal_task -> end. Genereert task "Reageer op company-nieuws: {{signal_context}}" voor account-eigenaar met due-date +3d.',
    ],
    files: [
      'api/signals-poll.js',
      'api/playbook-execute.js',
      'src/components/playbooks/lib/signalSuggestionRules.js',
      'src/components/playbooks/tabs/SuggestionsTab.jsx',
      'schema_playbooks_v2_warm_company_outreach_seed.sql (ad-hoc, niet in repo)',
      'ALTER playbook_enrollments ADD COLUMN source_context jsonb (ad-hoc, niet in repo)',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.6.1',
  },
  {
    version: '1.6.0',
    date: '2026-06-03T10:00:00Z',
    author: 'Olivier Arnolds (via Claude / Cowork)',
    type: 'feature',
    title: 'Playbooks v2 - visual workflow builder + execution engine + AI + signals',
    summary:
      'Compleet nieuwe Playbooks-feature: graph-gebaseerd ontwerp met drag-drop ' +
      'visuele builder (React Flow), conditional branching, AI-gegenereerde drafts ' +
      'via Claude Haiku, en automatische suggesties op basis van stage-changes en ' +
      'LinkedIn-post signalen. Oude lineaire playbook-systeem volledig vervangen. ' +
      'Nu beschikbaar via Playbooks-tab in topbar.',
    changes: [
      'Datamodel: 7 nieuwe tabellen (playbook_versions/nodes/edges, signals, signal_subjects, playbook_suggestions, playbook_drafts) + RLS-policies. Oude playbook_steps tabel gemigreerd naar nieuwe graph-structuur en gedropt na 24u stable.',
      'Visual builder (PlaybookFlowBuilder): React Flow canvas met drag-drop palette van 14 node-types (4 triggers, 6 actions, 4 logic), dynamic property panel per node-type, edge-creation + branch-labels, real-time validatie (6 regels), save-draft + publish-met-versionering (snapshots in playbook_versions).',
      'Execution engine (api/playbook-execute.js): graph-traversal cron die enrollments door playbook-graph laat lopen. Genereert drafts (email/LinkedIn/WhatsApp/Instagram), creëert internal tasks, update stages. Per draft-action: manual body OR AI-gegenereerde tekst via Claude Haiku met merge-fields ({{first_name}}, {{signal_context}}, etc.). System-prompt voorkomt em-dashes en andere AI-tells.',
      'Drafts hub (Playbooks → Drafts): two-pane preview + inline-edit + verzend via MS Graph (email) of Unipile (LinkedIn/WA/IG). Reply-detection voor LI/WA/IG via Unipile-webhook (markeert enrollment.replied_at).',
      'Test-run mode in builder: simulate playbook met test-contact, toont AI-output via /api/anthropic-generate endpoint.',
      'Signals (api/signals-poll.js): dagelijkse cron pollt Unipile voor LinkedIn-posts per signal_subject (auto-tracked: contacten + companies van active/sleeping deals). Two-step ID-resolution (slug → provider_id → posts). Claude Haiku scoort relevance 0-1 met JSON-output. Score > 0.6 → automatische suggestion.',
      'Suggesties UI: SuggestionsTab (filter pending/started/dismissed/expired + Start/Niet-nu acties), TopbarSuggestions badge met dropdown van top-5 (Supabase Realtime), pink card-pills op funnel-deal-cards, bell-icon (🔔) signal-follow toggle op contact panels.',
      'Stage-change suggesties: PL/pgSQL DB-trigger op opportunities.stage UPDATE → automatic playbook_suggestions insert voor matching playbooks. Instant (zelfde transactie).',
      'Warm Outreach seed-playbook: 3-node graph (trigger_linkedin_user_post → AI LinkedIn-draft → end) geseed via SQL, klaar voor signal-driven outreach.',
      'Content rules (CLAUDE.md §2b + system-prompt in cron): geen em-dashes, geen markdown-headers, geen bullet lists, geen filler-openingen in client-facing AI-gegenereerde tekst.',
      'Twee nieuwe Vercel cron-entries: signals-poll dagelijks 7u werkdagen, suggestions-expire weekly maandag 6u.',
    ],
    files: [
      'schema_playbooks_v2.sql',
      'schema_playbooks_v2_verify.sql',
      'schema_playbooks_v2_cleanup.sql',
      'schema_playbooks_v2_rollback.sql',
      'schema_playbooks_v2_stage_trigger.sql',
      'schema_playbooks_v2_signal_subjects_backfill.sql',
      'schema_playbooks_v2_warm_outreach_seed.sql',
      'api/playbook-execute.js',
      'api/signals-poll.js',
      'api/suggestions-expire.js',
      'api/anthropic-generate.js',
      'api/unipile-webhook.js',
      'src/components/playbooks/PlaybooksHub.jsx',
      'src/components/playbooks/PlaybookFlowBuilder.jsx',
      'src/components/playbooks/nodes/NodeTypes.js',
      'src/components/playbooks/nodes/NodeCard.jsx',
      'src/components/playbooks/panels/NodePalette.jsx',
      'src/components/playbooks/panels/PropertyPanel.jsx',
      'src/components/playbooks/panels/BuilderToolbar.jsx',
      'src/components/playbooks/builder/TestRunModal.jsx',
      'src/components/playbooks/tabs/DraftsTab.jsx',
      'src/components/playbooks/tabs/RunningTab.jsx',
      'src/components/playbooks/tabs/CompletedTab.jsx',
      'src/components/playbooks/tabs/SuggestionsTab.jsx',
      'src/components/playbooks/lib/playbookGraphIO.js',
      'src/components/playbooks/lib/playbookValidation.js',
      'src/components/playbooks/lib/playbookVersioning.js',
      'src/components/playbooks/lib/playbookGraphTraversal.js',
      'src/components/playbooks/lib/draftGeneration.js',
      'src/components/playbooks/lib/sendChannels.js',
      'src/components/playbooks/lib/signalScoring.js',
      'src/components/playbooks/lib/signalSuggestionRules.js',
      'src/bd/topbar-suggestions.jsx',
      'src/bd/signal-follow-toggle.jsx',
      'src/bd/topbar.jsx',
      'src/bd/lane-funnel.jsx',
      'src/bd/inline-details.jsx',
      'src/bd/BDApp.jsx',
      'src/bd/changelog.js',
      'CLAUDE.md',
      'vercel.json',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.6.0',
  },
  {
    version: '1.5.4',
    date: '2026-06-01T21:20:00Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'fix',
    title: 'Coverage matrix - Kate Feeney mapped to PSC',
    summary:
      'Kate Feeney (no role in the CRM, was showing under leadership/other) is a ' +
      'people scientist, grouped under PSC in the coverage matrix.',
    changes: [
      'Added "kate feeney": "PSC" to ROLE_OVERRIDE in src/bd/lane-reporting.jsx.',
    ],
    files: [
      'src/bd/lane-reporting.jsx',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.5.4',
  },
  {
    version: '1.5.3',
    date: '2026-06-01T21:05:00Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'fix',
    title: 'Reporting: only flag won deals with no revenue at all',
    summary:
      'The "won with no/zero actual revenue" data warning was misleading - it fired ' +
      'for deals that are won on an estimate (real revenue), e.g. Breitling and ' +
      'BioMarin. It now fires only when a won deal has no revenue at all (no actual ' +
      'AND no estimate), so estimate-based wins no longer raise a flag.',
    changes: [
      'Changed the warning rule in src/bd/lane-reporting.jsx from "actual_revenue is null/0" to "revenue (COALESCE actual, est, 0) = 0".',
      'Reworded the warning to "won deal(s) with no revenue at all (no actual or estimate)".',
      'Effect: Breitling (€14,700 est) and BioMarin (€33,250 est) no longer appear in the warnings panel.',
    ],
    files: [
      'src/bd/lane-reporting.jsx',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.5.3',
  },
  {
    version: '1.5.2',
    date: '2026-06-01T20:55:00Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'fix',
    title: 'Coverage matrix - authoritative team role mapping',
    summary:
      'The Reporting coverage matrix now uses an explicit role map for the Eclectik ' +
      'team instead of inferring purely from account_links. Eric Quintane and Manish ' +
      'Goel are now ROI (were "leadership/other"); everyone else is unchanged. The ROI ' +
      'group now appears in the column order (CSM → PSC → ROI → rest) and the legend.',
    changes: [
      'Added ROLE_OVERRIDE map (by name) in src/bd/lane-reporting.jsx; falls back to account_links.role for anyone not listed.',
      'Eric Quintane → ROI, Manish Goel → ROI. Angela/Ezra/Heidi/Ivan/Steph = CSM; Avneeta/Kirsty/Pablo/Paul = PSC; Simon/Yarmilla = leadership/other.',
      'ROI added to the matrix legend.',
    ],
    files: [
      'src/bd/lane-reporting.jsx',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.5.2',
  },
  {
    version: '1.5.1',
    date: '2026-06-01T20:40:00Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'data',
    title: 'CRM data-quality corrections surfaced by the Reporting tab',
    summary:
      'Cleaned up the data-quality flags the new Reporting tab exposed. Two ' +
      'in-delivery deals that were never marked Won are now Won; two prospects ' +
      'that had actually bought are now Customers; and a customer with no country ' +
      'was placed in the US. Applied live to the database (with a snapshot + revert ' +
      'script); no code logic changed.',
    changes: [
      'Breitling: active deal marked Won (€14,700 estimate).',
      'BioMarin Pharmaceutical Inc: active deal marked Won; the €0 actual was cleared so the €33,250 estimate counts; account reclassified Prospect → Customer.',
      'European Training Foundation (ETF) and PIMCO Prime Real Estate: reclassified Prospect → Customer (they carry won revenue). Microsoft Corp intentionally left as Partner.',
      'BMC Software: country set to US (was blank, previously defaulting to EMEA).',
      'Effect: won revenue €1,113,770 → €1,161,720, won deals 44 → 46, customers (excl. Adecco) 32 → 35. Breitling & BioMarin now appear under the (informational) "won on estimate, no actual booked" flag - actuals were deliberately not faked.',
      'Snapshots: public._dq_backup_opps_20260601 and public._dq_backup_companies_20260601.',
    ],
    files: [
      'db_revert_dataquality_2026-06-01.sql (new)',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    rollback: 'Data: run db_revert_dataquality_2026-06-01.sql in the Supabase SQL Editor (restores from the _dq_backup_*_20260601 snapshots). This was a DB-only change - git checkout does not undo it.',
    gitTag: 'v1.5.1',
  },
  {
    version: '1.5.0',
    date: '2026-06-01T20:10:00Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'feature',
    title: 'Reporting tab - BD revenue & pipeline dashboard',
    summary:
      'New Reporting tab (after Comms) that reads live from Supabase and derives ' +
      'every figure from queries at load time - no hardcoded numbers. Won revenue ' +
      'by quarter with target + linear trend, new vs recurring by line, win/loss by ' +
      'line, and an all-clients US/EMEA matrix. Clicking a client name opens that ' +
      "account's 360 in the right pane. Follows the app's light/dark theme.",
    changes: [
      'Added the "Reporting" view to NAV_VIEWS (after Comms) + a topbar nav button; registered in SCROLL_VIEWS.',
      'New src/bd/lane-reporting.jsx: fetches opportunities + companies via the existing supabase client and computes all metrics in one place (revenue = COALESCE(actual, est, 0); quarter = quarter of actual/expected close; Won/Lost/Open; weighted = Σ(est × probability); Customer excl. Adecco; region US vs EMEA; new vs recurring by close-date rank).',
      'KPI row (won revenue, win rate, open + weighted pipeline, active/dormant clients), data-quality warnings panel, and a methodology footer.',
      'Charts are hand-rolled inline SVG (no new dependency) and theme via CSS variables; trend line shows R² and the illustrative target-crossing quarter.',
      'All-clients table groups US/EMEA with per-quarter columns, subtotals and a grand total that reconciles to total won; client-name click calls the existing pickAccount() so the persistent right pane shows the Account 360.',
      'Client-coverage matrix: clients (rows) × Eclectik team members (columns, grouped CSM → PSC → ROI → leadership/other from account_links), a colored dot marks each covered client; client name opens the 360.',
      'Config toggles: count unstatused-active deals as won (off by default) and new-vs-recurring at relationship vs product-line level.',
      'Read-only feature - no database change, so no snapshot/revert required.',
    ],
    files: [
      'src/bd/lane-reporting.jsx (new)',
      'src/bd/BDApp.jsx',
      'src/bd/topbar.jsx',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.5.0',
  },
  {
    version: '1.4.1',
    date: '2026-06-01T20:05:00Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'chore',
    title: 'Add change & release procedure (PROCEDURE.md)',
    summary:
      'Documented the full workflow for this project: how to version a change, ' +
      'write a changelog entry, run the GitHub push, handle database changes safely, ' +
      'and roll back. Includes a reusable prompt for Cowork/Claude sessions.',
    changes: [
      'Added PROCEDURE.md at the repo root covering: the working model, semver rules (keep VERSION + package.json + changelog.js + git tag in sync), the changelog entry shape, a pre-push checklist, database-change rules (snapshot → apply → verify → revert script), the exact push command, git/macOS gotchas, and rollback.',
      'Included a copy-paste prompt to drive future change sessions.',
    ],
    files: [
      'PROCEDURE.md (new)',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    gitTag: 'v1.4.1',
  },
  {
    version: '1.4.0',
    date: '2026-06-01T17:40:00Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'feature',
    title: 'Stage-driven win probability on the funnel',
    summary:
      'Each funnel stage now carries a fixed win probability. The app sets it ' +
      'automatically whenever a deal moves stage (including lead→opportunity ' +
      'promotion), and existing deals were backfilled to match. Percentages are ' +
      'configurable in one place (STAGE_PROBABILITY in src/bd/adapters.js).',
    changes: [
      'Probabilities: qualify 20% · develop 40% · proposal 60% · close 0% · onboarding 80% · active 100% · sleeping 100%.',
      'Added STAGE_PROBABILITY map (src/bd/adapters.js) as the single source of truth.',
      'Wired it into stageUpdates so every stage move (and the lead→opp promote path) writes the right probability automatically.',
      'Backfilled probability on all 52 leads and 122 opportunities to match their current stage (DATABASE change, already applied live).',
      'Snapshot taken first (public._probability_backup_20260601) for reversibility.',
    ],
    files: [
      'src/bd/adapters.js',
      'db_revert_probability_2026-06-01.sql (new)',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    rollback: 'Data: run db_revert_probability_2026-06-01.sql in the Supabase SQL Editor (restores from the _probability_backup_20260601 snapshot). Code: git checkout v1.4.0 (or revert) to stop auto-setting probability on stage moves.',
    gitTag: 'v1.4.0',
  },
  {
    version: '1.3.0',
    date: '2026-06-01T17:20:00Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'data',
    title: 'Owner field normalized to canonical full names (data migration)',
    summary:
      'Cleaned up the free-text `owner` field, which stored the same person under ' +
      'several spellings. Every owner in companies, contacts, leads, opportunities ' +
      'and tasks is now one of three canonical full names. This was a DATABASE change ' +
      '(already applied live) - to undo it, run the revert SQL, not git.',
    changes: [
      'Normalized owner to: Marco van Gelder / Olivier Arnolds / Yarmilla Koenders across companies, contacts, leads, opportunities, tasks.',
      'Collapsed spelling variants: "MVG"/"Marco" → Marco van Gelder; "Olivier" → Olivier Arnolds; "Yarmilla" → Yarmilla Koenders.',
      'Reassigned legacy Dynamics owners (Jonathan Khongwir - 54 opps + 63 contacts, Desiree Cisneros) to Marco van Gelder.',
      'Filled empty owners (3 companies, 10 contacts, 3 leads, 5 opps, 9 tasks) with Marco van Gelder.',
      'Left comms.owner untouched - it stores the external counterparty name, not a team owner.',
      'Took a full snapshot first (public._owner_backup_20260601) for reversibility.',
    ],
    files: [
      'db_revert_owner_normalization_2026-06-01.sql (new)',
      'src/bd/changelog.js',
      'VERSION',
      'package.json',
    ],
    rollback: 'Run db_revert_owner_normalization_2026-06-01.sql in the Supabase SQL Editor (restores from the _owner_backup_20260601 snapshot). git checkout will NOT undo a database change.',
    gitTag: 'v1.3.0',
  },
  {
    version: '1.2.0',
    date: '2026-06-01T16:56:00Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'refactor',
    title: 'New layout: persistent Account 360 on the right, single view-switcher on the left',
    summary:
      'Reworked the app shell into a consistent two-pane model. The Account 360 ' +
      '"database" pane now stays on the right in every view, and the left pane ' +
      'switches between Funnel, Meetings, Tasks, Comms, Marketing, Playbooks and Admin. ' +
      'Also removed the "BabyDee 1.0" badge from the top-left. No Supabase data touched.',
    changes: [
      'Removed the "BabyDee 1.0" badge next to the Eclectik BD wordmark (top-left).',
      'Top nav is now a single flat view-switcher: Funnel · Meetings · Tasks · Comms · Marketing · Playbooks · Admin (+ Log). Replaced the old Workspace/Funnel split that toggled the left lane.',
      'Account 360 is now rendered as a persistent right-hand pane across ALL views (previously Marketing, Playbooks and Admin took the full width and hid it).',
      'Each view now occupies the left pane: Funnel (pipeline), Meetings (calendar/agenda), Tasks, Comms (email/Teams/LinkedIn), Marketing, Playbooks, Admin, Log.',
      'Collapsed the duplicated per-view render blocks in BDApp.jsx into one unified shell (single Topbar / Statusbar / modal set).',
      'Repurposed the lane "expand" toggle: expanding the left pane now hides the 360 for full-width focus (Funnel, Meetings, Tasks).',
      'Added migration for the old persisted "workspace" view so existing users land on Meetings (or Funnel) instead of a blank screen.',
    ],
    files: [
      'src/bd/BDApp.jsx',
      'src/bd/topbar.jsx',
      'VERSION',
      'package.json',
      'src/bd/changelog.js',
    ],
    gitTag: 'v1.2.0',
  },
  {
    version: '1.1.0',
    date: '2026-06-01T16:43:00Z',
    author: 'Marco van Gelder (via Claude / Cowork)',
    type: 'feature',
    title: 'In-app Log / version-history tab + project metadata cleanup',
    summary:
      'Added a Log tab so the team can see, in the app, exactly what changed and when - ' +
      'with date-time stamps, per-version detail, and git-based rollback instructions. ' +
      'Also corrected stale project metadata. No Supabase data was touched.',
    changes: [
      'New "Log" tab in the top navigation (between Marketing and Admin).',
      'Added src/bd/changelog.js as the single source of truth for version history.',
      'Added src/bd/log-view.jsx - renders the changelog as a timeline (newest first) with version badge, UTC + local date-time stamp, author, detailed change list, files touched, and the exact rollback command per version.',
      'Added a "history" icon to the shared icon set (src/bd/atoms.jsx).',
      'Wired the Log view into BDApp.jsx (view === "log") and the Topbar nav button.',
      'package.json: removed "type": "commonjs" (this is an ESM Vite app) and the stray "main": "index.js"; bumped version 1.0.0 → 1.1.0 to match this entry.',
      'Added a VERSION file (1.1.0) so the deployed build can report its version.',
    ],
    files: [
      'VERSION (new)',
      'src/bd/changelog.js (new)',
      'src/bd/log-view.jsx (new)',
      'src/bd/atoms.jsx',
      'src/bd/topbar.jsx',
      'src/bd/BDApp.jsx',
      'package.json',
    ],
    gitTag: 'v1.1.0',
  },
];
