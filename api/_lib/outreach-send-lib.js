// Pure helpers voor api/outreach-send.js - apart bestand zodat vitest de
// selectieregels zonder Resend- of Supabase-verbinding kan testen.
// Ontwerp: docs/outreach-handover.md §5 (job A) en §6 (veiligheidskleppen).
//
// Hier zit de logica die bepaalt WIE er nu een mail krijgt. Dat is het stuk waar
// een fout duur is (dubbel sturen, sturen na de stop, sturen op verouderde
// reply-data), dus het staat los van de I/O en is volledig getest.

// Rendering leeft in src/lib zodat de preview in de tab exact hetzelfde
// oplevert als wat hier verstuurd wordt.
import { outreachTextToHtml, subjectForStep } from '../../src/lib/outreach-html.js';
export { outreachTextToHtml, subjectForStep };

// Bericht 2 mag niet uit als de inboxscan ouder is dan dit. De scan draait in de
// browser (geen cron), dus zonder deze rem zou een opvolgmail naar iemand kunnen
// gaan die inmiddels al ja of nee heeft gezegd.
export const STALE_HOURS = 12;

const TIER_RANK = { top: 0, good: 1, medium: 2 };

// Bedrijfsnaam naar een sleutel om op te tellen. Leestekens en rechtsvorm eraf,
// zodat 'KPN', 'K.P.N.' en 'KPN B.V.' dezelfde emmer zijn en de spreidingsregel
// niet lekt op een schrijfwijze. Verder gaan (fuzzy matching) doen we bewust
// niet: twee echt verschillende bedrijven op een hoop gooien is erger dan een
// gemiste spreiding, want dan blijft er iemand onterecht liggen.
const LEGAL_SUFFIX = /(bv|nv|sa|ag|plc|ltd|inc|gmbh|holding|holdings)$/;
export function companyKey(name) {
  let k = String(name || '').toLowerCase().replace(/[^a-z0-9]+/g, '');
  for (;;) {
    const stripped = k.replace(LEGAL_SUFFIX, '');
    if (stripped === k || !stripped) break;
    k = stripped;
  }
  return k || null;
}

export function bodyForStep(c, step) {
  if (step === 1) return c?.msg1_body || null;
  if (step === 3) return c?.msg3_body || null;
  return c?.msg2_body || null;
}

// WAAR STAAT DEZE PROSPECT IN DE REEKS, EN WELK BERICHT IS DUS AAN DE BEURT
//
// Een campagne zonder derde bericht loopt hier niet op vast: msg2_sent levert
// wel stap 3 op, maar bodyForStep geeft dan niets terug en de selectie slaat de
// prospect over met de reden 'tekst ontbreekt'. Er gaat dus nooit een lege mail
// uit; het staat alleen in de overgeslagen-redenen.
// De statussen waarin iemand nog een bericht kan krijgen. De runner selecteert
// hierop; stepForStatus vertaalt ze naar een stap. Die twee hoorden altijd al
// bij elkaar, maar stonden los: bij het toevoegen van bericht 3 (v1.166.0) kreeg
// stepForStatus 'msg2_sent' erbij en de selectie in de runner niet. Bericht 3
// ging daardoor nooit uit, en dat viel niemand op omdat overslaan geen fout is.
export const STATUSSEN_IN_REEKS = ['queued', 'msg1_sent', 'msg2_sent'];

export function stepForStatus(status) {
  if (status === 'queued') return 1;
  if (status === 'msg1_sent') return 2;
  if (status === 'msg2_sent') return 3;
  return null;
}

/**
 * Kiest wie er nu een mail krijgt. Puur: alle stand van zaken komt via opts.
 *
 * @param {Array} candidates rijen uit outreach_contact (met teksten)
 * @param {object} opts
 *   now                    Date
 *   dailyCap               int  campagne-dagcap
 *   sentToday              int  al vandaag verstuurd (outbound van vandaag)
 *   weeklyCap              int of null: bovengrens over een rollende week
 *   sentThisWeek           int  al verstuurd in de afgelopen 7 dagen
 *   batchLimit             int of null: bovengrens voor DEZE aanroep. Los van de
 *                          dagcap gehouden, want anders krijgt "de batch was vol"
 *                          de misleidende reden "dagcap bereikt".
 *   maxPerCompanyPerWeek   int
 *   domainCounts           { [email_domain]: aantal in de afgelopen 7 dagen }  (e-mail)
 *   companyCounts          { [companyKey]:   aantal in de afgelopen 7 dagen }  (LinkedIn)
 *   hardStopAt             ISO of null  na deze datum geen bericht 2 meer
 *   lastScanISO            ISO of null  laatste inboxscan
 *   staleHours             int
 *   onlyStep               1 | 2 | null  optioneel beperken tot een stap
 *   allowLinkedInStep2     bool (standaard false): mag bericht 2 via LinkedIn
 *                          uit? Wordt per AANROEPER gegeven, niet per campagne.
 *   channel                'email' | 'linkedin'
 * @returns {{ batch: Array, skipped: object, remainingCap: number }}
 */
export function selectSendable(candidates, opts = {}) {
  const {
    now = new Date(), dailyCap = 0, sentToday = 0, batchLimit = null,
    weeklyCap = null, sentThisWeek = 0,
    maxPerCompanyPerWeek = 2, domainCounts = {}, companyCounts = {}, hardStopAt = null,
    lastScanISO = null, staleHours = STALE_HOURS, onlyStep = null,
    allowLinkedInStep2 = false,
    channel = 'email',
  } = opts;
  const isLinkedIn = channel === 'linkedin';

  // 0 of leeg betekent GEEN limiet, niet 'niemand mag'. Zonder deze omzetting
  // zou `0 >= 0` iedereen blokkeren, en dat is precies wat iemand intikt die de
  // regel wil uitzetten. Een stille campagne die niets meer verstuurt is een
  // dure manier om daarachter te komen.
  const bedrijfsLimiet = Number(maxPerCompanyPerWeek) > 0 ? Number(maxPerCompanyPerWeek) : null;

  const skipped = {};
  const bump = (reason) => { skipped[reason] = (skipped[reason] || 0) + 1; };

  // Drie onafhankelijke bovengrenzen. We onthouden welke ervan bindt, zodat de
  // reden die de gebruiker ziet klopt: "dagcap bereikt" terwijl alleen de batch
  // vol was leest onlogisch en kost tijd bij het uitzoeken.
  //
  // De weekcap is er voor LinkedIn: dat platform rekent per week, en een dagcap
  // alleen beschermt daar niet tegen. 30 per dag lijkt binnen een weeklimiet van
  // 150 te blijven, maar dat geldt alleen als je vijf dagen stuurt; zeven dagen
  // achter elkaar is 210.
  const capRoom = Math.max(0, Number(dailyCap) - Number(sentToday));
  const weekRoom = weeklyCap === null || weeklyCap === undefined
    ? Number.POSITIVE_INFINITY
    : Math.max(0, Number(weeklyCap) - Number(sentThisWeek));
  const batchRoom = batchLimit === null || batchLimit === undefined
    ? Number.POSITIVE_INFINITY
    : Math.max(0, Number(batchLimit));
  // Volgorde bepaalt wie bij gelijkspel de reden levert: dag voor week voor batch.
  const grenzen = [
    [capRoom, 'dagcap bereikt'],
    [weekRoom, 'weekcap bereikt'],
    [batchRoom, 'batchlimiet bereikt'],
  ];
  let remaining = Math.min(capRoom, weekRoom, batchRoom);
  const limitReason = (grenzen.find(([r]) => r === remaining) || grenzen[0])[1];

  const scanAgeH = lastScanISO ? (now.getTime() - new Date(lastScanISO).getTime()) / 3600000 : null;
  const scanStale = scanAgeH === null || !Number.isFinite(scanAgeH) || scanAgeH > staleHours;
  const pastHardStop = hardStopAt ? now.getTime() > new Date(hardStopAt).getTime() : false;

  const ordered = [...(candidates || [])].sort((a, b) => {
    const ta = TIER_RANK[a?.priority_tier] ?? 9;
    const tb = TIER_RANK[b?.priority_tier] ?? 9;
    if (ta !== tb) return ta - tb;
    const pa = a?.outreach_prio ?? Number.MAX_SAFE_INTEGER;
    const pb = b?.outreach_prio ?? Number.MAX_SAFE_INTEGER;
    return pa - pb;
  });

  // Dezelfde regel, andere sleutel per kanaal: bij e-mail het afzenderdomein, bij
  // LinkedIn de bedrijfsnaam. Zonder dit zouden er drie mensen van hetzelfde
  // bedrijf achter elkaar een DM van Marco krijgen.
  const groupUsed = isLinkedIn ? { ...companyCounts } : { ...domainCounts };
  const batch = [];

  for (const c of ordered) {
    const step = stepForStatus(c?.status);
    if (!step) { bump('status komt niet in aanmerking'); continue; }
    if (onlyStep && step !== onlyStep) { bump('andere stap'); continue; }

    if (c?.next_action_at && new Date(c.next_action_at).getTime() > now.getTime()) {
      bump('nog niet aan de beurt'); continue;
    }

    // Er kwam een antwoord binnen en er staat geen vervolgdatum: dat is de
    // 'hold' uit statusAfterClassification, wat betekent dat de classificatie er
    // niet uit kwam en een mens moet kijken.
    //
    // Zonder deze regel leest de controle hierboven een lege next_action_at als
    // "geen wachttijd", dus als "ga je gang", en dat is het tegenovergestelde
    // van wat een hold bedoelt. Op 21 september kreeg iemand daardoor de
    // opvolgmail tweeënhalf uur nadat ze had gemeld afwezig te zijn; in totaal
    // ging het om veertien mensen, van wie drie hadden geschreven dat ze er niet
    // meer werken.
    //
    // Een HERKENDE afwezigheid raakt dit niet: die zet wel een datum
    // (de terugkeerdag), en die loopt gewoon af.
    if (c?.last_inbound_at && !c?.next_action_at) {
      bump('antwoord binnen, wacht op beoordeling'); continue;
    }

    // Via LinkedIn gaat er normaal alleen bericht 1 uit. Een ongevraagd tweede
    // DM aan iemand die niet reageerde is precies het gedrag waar LinkedIn
    // accounts op beperkt, en zo'n beperking is niet terug te draaien.
    //
    // De uitzondering wordt per aanroeper gegeven, niet per campagne, want het
    // verschil dat ertoe doet is of er een mens kijkt: de knop in de tab mag
    // het als je er expliciet om vraagt, de cron alleen als de campagne er
    // apart voor aangezet is.
    if (isLinkedIn && step >= 2 && !allowLinkedInStep2) {
      bump('geen opvolgbericht via LinkedIn'); continue;
    }

    // Elke opvolging heeft twee extra remmen, bericht 3 net zo goed als 2: ook
    // dan wil je niet schrijven naar iemand die inmiddels geantwoord heeft.
    if (step >= 2) {
      if (pastHardStop) { bump('harde stopdatum voorbij'); continue; }
      if (scanStale) { bump('inboxscan verouderd'); continue; }
    }

    // Een DM heeft geen onderwerp, dus dat is daar geen eis.
    const subject = isLinkedIn ? null : subjectForStep(c, step);
    const body = bodyForStep(c, step);
    if (!body || (!isLinkedIn && !subject)) { bump('tekst ontbreekt'); continue; }

    if (isLinkedIn) {
      if (!c?.linkedin_url) { bump('geen LinkedIn-profiel'); continue; }
    } else {
      if (!c?.email) { bump('geen e-mailadres'); continue; }
    }

    // Een lege sleutel betekent 'onbekend', niet 'allemaal hetzelfde bedrijf':
    // zonder deze uitzondering zouden alle rijen zonder bedrijfsnaam samen in
    // een emmer vallen en elkaar blokkeren.
    const groupKey = isLinkedIn ? companyKey(c.company) : (c.email_domain || null);
    if (bedrijfsLimiet !== null && groupKey && (groupUsed[groupKey] || 0) >= bedrijfsLimiet) {
      bump('max per bedrijf deze week'); continue;
    }

    // Dagcap als laatste, zodat wie afvalt door een andere regel niet onnodig
    // een plek in de cap opsnoept.
    if (remaining <= 0) { bump(limitReason); continue; }

    batch.push({ contact: c, step, subject, body });
    if (groupKey) groupUsed[groupKey] = (groupUsed[groupKey] || 0) + 1;
    remaining--;
  }

  return { batch, skipped, remainingCap: remaining, limitReason };
}

// Statusupdate na een geslaagde verzending (handover §4).
export function statusAfterSend(step, { now = new Date(), delayMinDays = 5, delayMaxDays = 7, channel = 'email' } = {}) {
  // Via LinkedIn plant bericht 1 geen automatische opvolging: een vervolgdatum
  // zou de prospect over een week vanzelf weer in de selectie laten opduiken,
  // en de herinnering gaat hier met de hand de deur uit.
  //
  // Let op de volgorde. Deze regel stond eerst voor de stapcheck, uit de tijd
  // dat LinkedIn maar een bericht kende. Toen bericht 2 erbij kwam bleef een
  // verstuurde herinnering op msg1_sent staan, en stepForStatus('msg1_sent')
  // is 2. Daarmee stond dezelfde persoon bij de volgende ronde weer klaar voor
  // precies het bericht dat hij net had gekregen.
  // VIA LINKEDIN NOOIT EEN VERVOLGDATUM, BIJ GEEN ENKELE STAP
  //
  // Een vervolgdatum laat de prospect over een week vanzelf weer in de selectie
  // opduiken. Via LinkedIn gaat een herinnering met de hand de deur uit, dus
  // dan staat diezelfde persoon er elke ronde weer bij terwijl er niets mag.
  // De status zet hem wel een plek verder, anders krijgt hij bij de volgende
  // ronde precies het bericht dat hij net gekregen heeft.
  if (channel === 'linkedin') {
    const stand = step === 1 ? 'msg1_sent' : step === 2 ? 'msg2_sent' : 'msg3_sent';
    return { status: stand, next_action_at: null };
  }
  if (step === 3) return { status: 'msg3_sent', next_action_at: null };
  if (step === 1 || step === 2) {
    const span = Math.max(0, delayMaxDays - delayMinDays);
    const days = delayMinDays + Math.floor(Math.random() * (span + 1));
    return {
      status: step === 1 ? 'msg1_sent' : 'msg2_sent',
      next_action_at: new Date(now.getTime() + days * 86400000).toISOString(),
    };
  }
  return { status: 'msg2_sent', next_action_at: null };
}
