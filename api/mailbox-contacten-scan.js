// TIJDELIJK (december 2026): wie had in 2026 mailcontact met Marco, en daarna
// met Yarmilla en Olivier (gevraagd 21-12-2026)?
//
// Doel: de kerstlijst. Klanten krijgen de tag Christmas_2026, partners
// Christmas_2026_relations. Dit bestand leest daarvoor Marco's mailbox EEN keer
// en schrijft per bericht alleen afzender of ontvangers, richting en datum weg
// in _tmp_mailbox_scan. Geen onderwerp, geen inhoud.
//
// Wordt na het taggen weer verwijderd, net als de cron in vercel.json en de
// tabel. Besluit Olivier, 21-12-2026.
//
// Draait via een cron, omdat de Graph-sleutel alleen in Vercel staat. Een
// tweede aanroep doet niets: de scan schrijft na afloop een merkteken in
// outreach_sync_state, en zonder dat merkteken begint hij schoon opnieuw.
import { createClient } from '@supabase/supabase-js';
import { requireCron } from './_lib/guard.js';
import { appToken } from './_lib/graph-app.js';

export const config = { maxDuration: 300 };

// Een mailbox per ronde, in deze volgorde; een afgeronde wordt overgeslagen.
const MAILBOXES = ['marco@eclectik.co', 'yarmilla@eclectik.co', 'olivier@eclectik.co'];
const SINDS = '2026-01-01T00:00:00Z';
const merkVoor = (mb) => `mailbox-scan:${mb}`;
const GRAPH = 'https://graph.microsoft.com/v1.0';
const MAX_PAGINAS = 80;

const supabase = (process.env.VITE_SUPABASE_URL && process.env.SUPABASE_SERVICE_KEY)
  ? createClient(process.env.VITE_SUPABASE_URL, process.env.SUPABASE_SERVICE_KEY)
  : null;

async function lees(url, token) {
  for (let poging = 0; poging < 3; poging++) {
    const r = await fetch(url.startsWith('http') ? url : GRAPH + url, {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (r.status === 429 || r.status === 503) {
      const wacht = Math.min(30, Number(r.headers.get('retry-after')) || 5);
      await new Promise(res => setTimeout(res, wacht * 1000));
      continue;
    }
    if (!r.ok) throw new Error(`Graph ${r.status}: ${(await r.text()).slice(0, 200)}`);
    return r.json();
  }
  throw new Error('Graph blijft afknijpen');
}

const adresVan = (r) => String(r?.emailAddress?.address || '').trim().toLowerCase();
const naamVan = (r) => String(r?.emailAddress?.name || '').trim() || null;

export default async function handler(req, res) {
  if (!requireCron(req, res)) return;
  if (!supabase) return res.status(500).json({ error: 'Supabase not configured' });

  const { data: klaar } = await supabase.from('outreach_sync_state')
    .select('id').in('id', MAILBOXES.map(merkVoor));
  const gedaan = new Set((klaar || []).map(r => r.id));
  const MAILBOX = MAILBOXES.find(mb => !gedaan.has(merkVoor(mb)));
  if (!MAILBOX) return res.status(200).json({ ok: true, al_gedaan: MAILBOXES });
  const MERK = merkVoor(MAILBOX);

  const token = await appToken();
  if (!token) return res.status(500).json({ error: 'Graph-sleutels ontbreken' });

  const who = `/users/${encodeURIComponent(MAILBOX)}`;
  try {
    // Mappen die niet meetellen: spam, prullenbak, concepten, postvak uit.
    const overslaan = new Set();
    const namen = {};
    for (const m of ['junkemail', 'deleteditems', 'drafts', 'outbox', 'sentitems', 'inbox']) {
      try {
        const f = await lees(`${who}/mailFolders/${m}?$select=id`, token);
        if (['junkemail', 'deleteditems', 'drafts', 'outbox'].includes(m)) overslaan.add(f.id);
        namen[f.id] = m;
      } catch { /* map bestaat niet: niets over te slaan */ }
    }

    // Schoon beginnen: een eerder afgebroken run laat anders dubbele rijen achter.
    await supabase.from('_tmp_mailbox_scan').delete().eq('mailbox', MAILBOX);

    // Alle mappen tegelijk, niet alleen inbox en verzonden: Marco archiveert,
    // en een gearchiveerd antwoord van een klant is net zo goed contact.
    let url = `${who}/messages?$top=999&$filter=receivedDateTime ge ${SINDS}`
      + '&$select=from,toRecipients,ccRecipients,receivedDateTime,internetMessageId,parentFolderId';
    let paginas = 0, berichten = 0, rijen = 0;
    while (url && paginas < MAX_PAGINAS) {
      const data = await lees(url, token);
      paginas++;
      const buffer = [];
      for (const m of data.value || []) {
        if (overslaan.has(m.parentFolderId)) continue;
        berichten++;
        const van = adresVan(m.from);
        const basis = {
          mailbox: MAILBOX,
          datum: m.receivedDateTime || null,
          internet_message_id: m.internetMessageId || null,
          map: namen[m.parentFolderId] || 'overig',
        };
        if (van === MAILBOX) {
          for (const r of [...(m.toRecipients || []), ...(m.ccRecipients || [])]) {
            const a = adresVan(r);
            if (a && a !== MAILBOX) buffer.push({ ...basis, richting: 'uit', adres: a, naam: naamVan(r) });
          }
        } else if (van) {
          buffer.push({ ...basis, richting: 'in', adres: van, naam: naamVan(m.from) });
        }
      }
      for (let i = 0; i < buffer.length; i += 500) {
        const { error } = await supabase.from('_tmp_mailbox_scan').insert(buffer.slice(i, i + 500));
        if (error) throw new Error('wegschrijven: ' + error.message);
      }
      rijen += buffer.length;
      url = data['@odata.nextLink'] || null;
    }

    const volledig = !url;
    if (volledig) {
      const nu = new Date().toISOString();
      await supabase.from('outreach_sync_state').upsert({ id: MERK, last_synced_at: nu, updated_at: nu });
    }
    console.log('[mailbox-scan]', JSON.stringify({ mailbox: MAILBOX, paginas, berichten, rijen, volledig }));
    return res.status(200).json({ ok: true, mailbox: MAILBOX, paginas, berichten, rijen, volledig });
  } catch (e) {
    console.error('[mailbox-scan]', e.message);
    return res.status(500).json({ error: e.message });
  }
}
