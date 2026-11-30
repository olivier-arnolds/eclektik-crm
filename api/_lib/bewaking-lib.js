// De regels van de bewakingstaak: wanneer staat er iets stil?
//
// WAAROM DIT BESTAAT
//   De duurste fouten in deze applicatie geven geen foutmelding. Een opvolgmail
//   die niet uitgaat, is technisch geen fout: de verzender besluit netjes dat
//   hij moet wachten. Op 30 november 2026 bleek zo dat de AE EMEA-campagne al
//   sinds 27 november geen enkele opvolgmail had verstuurd, en dat bericht 3
//   van de AE-campagne nooit zou uitgaan. Niemand had het gemerkt, want er
//   brandde nergens rood licht.
//
//   Deze regels kijken niet naar fouten maar naar UITKOMSTEN: had er iets
//   moeten gebeuren, en is het gebeurd?
//
// PUUR
//   Geen database, geen mail. Alles komt binnen als getallen en datums, zodat
//   de drempels getest zijn. Het ophalen staat in bewaking-data.js, het
//   versturen in api/bewaking-cron.js.
//
// DRIE NIVEAUS
//   rood    er staat iets stil dat vanzelf door had moeten lopen
//   oranje  het loopt, maar het gaat niet halen wat het moet halen
//   info    wacht op een mens; dat is geen storing, dus alleen dit zet geen
//           mail in gang. Wel staat het erbij als er toch een mail gaat.
//           (Drie AE-doorverwijzingen zijn bewust geparkeerd tot 31 december;
//           daar elke ochtend over mailen zou de bewaking leren negeren.)

import { STALE_HOURS } from './outreach-send-lib.js';

const TZ = 'Europe/Amsterdam';
const DAG = 86400000;

/** Kalenderdatum in Amsterdam, 'JJJJ-MM-DD'. */
export function amsDatum(d) {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit',
  }).format(new Date(d));
}

const alsUtc = (datum) => Date.UTC(+datum.slice(0, 4), +datum.slice(5, 7) - 1, +datum.slice(8, 10));
const isWerkdag = (ms) => { const w = new Date(ms).getUTCDay(); return w >= 1 && w <= 5; };

/**
 * Hele werkdagen TUSSEN twee momenten, beide dagen zelf niet meegeteld.
 * Vrijdag verstuurd, maandag niets, dinsdagochtend kijken: 1.
 * Feestdagen telt dit gewoon mee als werkdag; een melding op tweede kerstdag
 * is te verdragen.
 */
export function werkdagenErtussen(vanISO, nu) {
  if (!vanISO) return null;
  const van = alsUtc(amsDatum(vanISO));
  const tot = alsUtc(amsDatum(nu));
  let n = 0;
  for (let t = van + DAG; t < tot; t += DAG) if (isWerkdag(t)) n++;
  return n;
}

/**
 * Werkdagen vanaf vandaag tot en met de laatste dag voor de stop.
 * De stop staat meestal op middernacht ('19 dec 23:00 UTC' = 20 dec 00:00
 * Amsterdam); een milliseconde terug maakt daar 19 december van.
 */
export function werkdagenTot(stopISO, nu) {
  const stop = new Date(stopISO).getTime();
  if (!Number.isFinite(stop) || stop <= new Date(nu).getTime()) return 0;
  const van = alsUtc(amsDatum(nu));
  const tot = alsUtc(amsDatum(stop - 1));
  let n = 0;
  for (let t = van; t <= tot; t += DAG) if (isWerkdag(t)) n++;
  return n;
}

const urenOud = (iso, nu) => (iso ? (new Date(nu).getTime() - new Date(iso).getTime()) / 3600000 : Infinity);

const kortDatum = (iso) => new Intl.DateTimeFormat('nl-NL', {
  timeZone: TZ, weekday: 'long', day: 'numeric', month: 'long',
}).format(new Date(iso));

const meervoud = (n, een, meer) => `${n} ${n === 1 ? een : meer}`;

/**
 * @param {object} c
 *   naam, kanaal ('email'|'linkedin'), autoSend, dailyCap, hardStopAt, aangemaakt
 *   scanISO            laatste inboxscan voor deze campagne
 *   laatsteUitISO      laatste uitgaande bericht
 *   klaarStap1         contacten die nu bericht 1 mogen krijgen
 *   klaarVervolg       contacten die nu bericht 2 of 3 mogen krijgen
 *   openVoorStop       contacten die voor de stop nog een bericht moeten krijgen
 *   wachtOpBeoordeling antwoord binnen, nog door niemand beoordeeld
 *   openVerwijzingen   doorverwijzingen zonder keuze
 * @returns {Array<{ernst, onderwerp, wat, actie}>}
 */
export function beoordeelCampagne(c, nu = new Date()) {
  const uit = [];
  const onderwerp = c.naam;
  const stopVoorbij = c.hardStopAt ? new Date(c.hardStopAt).getTime() <= new Date(nu).getTime() : false;
  // Na de stop gaan er bewust geen opvolgingen meer uit; die tellen dan niet
  // als 'had moeten gebeuren'.
  const vervolg = stopVoorbij ? 0 : (c.klaarVervolg || 0);

  // 1. Wordt de inbox nog gelezen? Alleen bij e-mail: de LinkedIn-scan heeft
  //    een eigen ritme en schrijft niet onder deze sleutel.
  const scanUren = urenOud(c.scanISO, nu);
  const scanOud = c.kanaal === 'email' && scanUren > STALE_HOURS;
  if (scanOud) {
    const leeftijd = Number.isFinite(scanUren)
      ? `De inbox is voor het laatst gescand op ${kortDatum(c.scanISO)}`
      : 'De inbox is voor deze campagne nog nooit gescand';
    if (vervolg > 0) {
      uit.push({
        ernst: 'rood', onderwerp,
        wat: `${leeftijd}. ${meervoud(vervolg, 'opvolgmail staat', 'opvolgmails staan')} klaar maar gaan niet uit, want de verzender wil eerst zeker weten dat niemand al geantwoord heeft.`,
        actie: 'Kijk in de Vercel-logs bij /api/outreach-inbox-cron, of start de scan met de hand in de Outreach-tab.',
      });
    } else {
      uit.push({
        ernst: 'oranje', onderwerp,
        wat: `${leeftijd}. Nieuwe antwoorden worden niet gelezen, dus een afmelding of een ja blijft liggen.`,
        actie: 'Kijk in de Vercel-logs bij /api/outreach-inbox-cron.',
      });
    }
  }

  // 2. Wordt er nog verstuurd? Een hele werkdag niets terwijl er iemand aan de
  //    beurt is, is stilstand. Opvolgingen die wachten op een verse scan tellen
  //    hier niet: dat meldt regel 1 al, met de echte oorzaak erbij.
  const verzendbaar = (c.klaarStap1 || 0) + (scanOud ? 0 : vervolg);
  if (c.autoSend && verzendbaar > 0) {
    const sinds = c.laatsteUitISO || c.aangemaakt;
    const dagen = werkdagenErtussen(sinds, nu);
    if (dagen !== null && dagen >= 1) {
      uit.push({
        ernst: 'rood', onderwerp,
        wat: c.laatsteUitISO
          ? `Sinds ${kortDatum(c.laatsteUitISO)} is er niets verstuurd, terwijl ${meervoud(verzendbaar, 'contact', 'contacten')} aan de beurt ${verzendbaar === 1 ? 'is' : 'zijn'}.`
          : `Er is nog nooit iets verstuurd, terwijl ${meervoud(verzendbaar, 'contact', 'contacten')} aan de beurt ${verzendbaar === 1 ? 'is' : 'zijn'}.`,
        actie: 'Kijk in de Vercel-logs bij /api/outreach-drip. De overgeslagen-redenen daar zeggen waarom niemand gekozen werd.',
      });
    }
  }

  // 3. Haalt de campagne de stopdatum? Geen storing, wel iets om te beslissen
  //    zolang er nog tijd is.
  if (c.hardStopAt && !stopVoorbij && c.dailyCap > 0 && c.openVoorStop > 0) {
    const dagen = werkdagenTot(c.hardStopAt, nu);
    const ruimte = dagen * c.dailyCap;
    if (c.openVoorStop > ruimte) {
      const tekort = c.openVoorStop - ruimte;
      uit.push({
        ernst: 'oranje', onderwerp,
        wat: `Tot de stopdatum (${kortDatum(new Date(new Date(c.hardStopAt).getTime() - 1))}) zijn er nog ${meervoud(dagen, 'werkdag', 'werkdagen')}, met ruimte voor ongeveer ${ruimte} berichten. Er staan er ${c.openVoorStop} open, dus zo'n ${tekort} mensen krijgen hun volgende bericht niet meer.`,
        actie: 'Verhoog de dagcap of schuif de stopdatum op, als dat de bedoeling is. Anders is dit alleen ter kennisname.',
      });
    }
  }

  // 4. Wacht op een mens. Alleen ter info, zie bovenaan.
  if (c.wachtOpBeoordeling > 0) {
    uit.push({
      ernst: 'info', onderwerp,
      wat: `${meervoud(c.wachtOpBeoordeling, 'antwoord wacht', 'antwoorden wachten')} op beoordeling. Zolang dat zo is, gaat er naar die mensen niets uit.`,
      actie: 'Outreach-tab, filter op te beoordelen.',
    });
  }
  if (c.openVerwijzingen > 0) {
    uit.push({
      ernst: 'info', onderwerp,
      wat: `${meervoud(c.openVerwijzingen, 'doorverwijzing wacht', 'doorverwijzingen wachten')} op een keuze.`,
      actie: 'Outreach-tab, blok doorverwijzingen.',
    });
  }

  return uit;
}

// Een kwartier speling bovenop het ritme van de publicatiecron (elk kwartier),
// zodat een item dat precies tussen twee rondes valt niet als stil telt.
const CONTENT_SPELING_MIN = 30;

/**
 * Ingeplande content die had moeten verschijnen. De publicatiecron laat een
 * item bij een fout bewust op 'scheduled' staan om het opnieuw te proberen;
 * blijft het daar hangen, dan mislukt het dus elke ronde opnieuw.
 */
export function beoordeelContent(items, nu = new Date()) {
  const grens = new Date(nu).getTime() - CONTENT_SPELING_MIN * 60000;
  return (items || [])
    .filter(i => i?.status === 'scheduled' && i.scheduled_at && new Date(i.scheduled_at).getTime() < grens)
    .map(i => ({
      ernst: 'rood',
      onderwerp: 'Contentkalender',
      wat: `"${i.subject || 'zonder titel'}" (${i.channel || 'onbekend kanaal'}, ${i.type || 'onbekend type'}) stond gepland voor ${kortDatum(i.scheduled_at)} en is niet gepubliceerd.`,
      actie: 'Kijk in de Vercel-logs bij /api/content-calendar-execute. Het item blijft elk kwartier opnieuw proberen.',
    }));
}

/** Moet er gemaild worden? Alleen als er iets stilstaat of dreigt. */
export function moetMelden(bevindingen) {
  return (bevindingen || []).some(b => b.ernst === 'rood' || b.ernst === 'oranje');
}

const esc = (s) => String(s ?? '')
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const KLEUR = { rood: '#b42318', oranje: '#b54708', info: '#475467' };
const LABEL = { rood: 'Staat stil', oranje: 'Let op', info: 'Wacht op jou' };

/** Onderwerp en inhoud van de melding, of null als er niets te melden is. */
export function mailInhoud(bevindingen, nu = new Date()) {
  if (!moetMelden(bevindingen)) return null;
  const rood = bevindingen.filter(b => b.ernst === 'rood').length;
  const oranje = bevindingen.filter(b => b.ernst === 'oranje').length;
  const subject = rood
    ? `CRM-bewaking: ${meervoud(rood, 'ding staat', 'dingen staan')} stil`
    : `CRM-bewaking: ${meervoud(oranje, 'aandachtspunt', 'aandachtspunten')}`;

  const blok = (ernst) => {
    const rijen = bevindingen.filter(b => b.ernst === ernst);
    if (!rijen.length) return '';
    return `<h3 style="margin:20px 0 6px;font-size:15px;color:${KLEUR[ernst]}">${LABEL[ernst]}</h3>`
      + rijen.map(b => `<p style="margin:0 0 12px"><b>${esc(b.onderwerp)}</b><br/>${esc(b.wat)}<br/>`
        + `<span style="color:#475467">${esc(b.actie)}</span></p>`).join('');
  };

  const html = `<div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;font-size:14px;color:#1a1a1a;line-height:1.5">`
    + `<p>De dagelijkse controle van ${esc(kortDatum(nu))} vond het volgende.</p>`
    + blok('rood') + blok('oranje') + blok('info')
    + `<p style="margin-top:20px;font-size:12px;color:#667085">Deze mail komt alleen als er iets stilstaat of dreigt. Geen mail betekent dat alles liep.<br/>`
    + `<a href="https://crm.eclectik-insights.co/" style="color:#0a66c2">Open de CRM</a></p></div>`;

  const text = bevindingen.map(b => `[${LABEL[b.ernst]}] ${b.onderwerp}: ${b.wat} ${b.actie}`).join('\n\n');
  return { subject, html, text };
}
