// GET /api/bewaking-cron - dagelijkse controle of er iets stilstaat.
//
// Elke werkdag om 07:30 (Amsterdam, wintertijd; 08:30 in de zomer) kijkt dit
// of de outreach-campagnes en de contentkalender doen wat ze zouden moeten
// doen. Staat er iets stil of dreigt het, dan gaat er een mail naar Olivier.
// Loopt alles, dan komt er GEEN mail: een dagelijkse 'alles goed' wordt binnen
// een week niet meer gelezen, en dan mis je ook de dag dat het niet goed is.
//
// De regels zelf staan in api/_lib/bewaking-lib.js, met tests. Dit bestand
// haalt op, beoordeelt, en verstuurt.
//
// ?dry=1 beoordeelt wel maar verstuurt niets, en geeft de mail terug in de
// respons. Ook dan alleen voor de cron (CRON_SECRET), want de respons noemt
// campagnenamen en aantallen.
import { createClient } from '@supabase/supabase-js';
import { requireCron } from './_lib/guard.js';
import { verzamel } from './_lib/bewaking-data.js';
import { beoordeelCampagne, beoordeelContent, mailInhoud } from './_lib/bewaking-lib.js';

const ONTVANGERS = ['olivier@eclectik.co'];

const supabase = (process.env.VITE_SUPABASE_URL && process.env.SUPABASE_SERVICE_KEY)
  ? createClient(process.env.VITE_SUPABASE_URL, process.env.SUPABASE_SERVICE_KEY)
  : null;

export default async function handler(req, res) {
  if (!requireCron(req, res)) return;
  if (!supabase) return res.status(500).json({ error: 'Supabase not configured' });

  const nu = new Date();
  const { campagnes, content, fouten } = await verzamel(supabase, nu);

  const bevindingen = [
    ...campagnes.flatMap(c => beoordeelCampagne(c, nu)),
    ...beoordeelContent(content, nu),
    // Kon de bewaking iets niet bekijken, dan is dat zelf een melding waard:
    // anders betekent 'geen mail' niet meer 'alles liep'.
    ...fouten.map(f => ({
      ernst: 'rood', onderwerp: 'Bewaking',
      wat: `Kon dit niet controleren: ${f}`,
      actie: 'Kijk in de Vercel-logs bij /api/bewaking-cron.',
    })),
  ];

  const mail = mailInhoud(bevindingen, nu);
  const samenvatting = {
    campagnes: campagnes.length,
    rood: bevindingen.filter(b => b.ernst === 'rood').length,
    oranje: bevindingen.filter(b => b.ernst === 'oranje').length,
    info: bevindingen.filter(b => b.ernst === 'info').length,
  };
  // Altijd een regel in de logs, ook als alles goed is. De inboxcron logde
  // niets bij succes, en daardoor was achteraf niet te zien of hij gedraaid had.
  console.log('[bewaking]', JSON.stringify(samenvatting));

  if (req.query?.dry === '1') {
    return res.status(200).json({ ok: true, dry: true, samenvatting, bevindingen, mail });
  }
  if (!mail) return res.status(200).json({ ok: true, samenvatting, gemaild: false });

  const fromEmail = process.env.MARKETING_FROM_EMAIL;
  if (!process.env.RESEND_API_KEY || !fromEmail) {
    console.error('[bewaking] kan niet mailen: RESEND_API_KEY of MARKETING_FROM_EMAIL ontbreekt', samenvatting);
    return res.status(500).json({ error: 'mail niet geconfigureerd', samenvatting, bevindingen });
  }

  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: `Eclectik CRM Bewaking <${fromEmail}>`,
        to: ONTVANGERS,
        subject: mail.subject,
        html: mail.html,
        text: mail.text,
      }),
    });
    const data = await r.json().catch(() => ({}));
    if (!r.ok) {
      console.error('[bewaking] Resend', r.status, JSON.stringify(data).slice(0, 300));
      return res.status(502).json({ error: `Resend ${r.status}`, samenvatting });
    }
    return res.status(200).json({ ok: true, samenvatting, gemaild: true, messageId: data?.id });
  } catch (e) {
    console.error('[bewaking] mailen mislukt', e.message);
    return res.status(502).json({ error: e.message, samenvatting });
  }
}
