// De cijfers waar de bewaking op oordeelt, uit de database.
//
// Bewust TELLINGEN (count, head) in plaats van rijen ophalen: een campagne kan
// 1800 contacten hebben, en PostgREST kapt een gewone select stil af op 1000.
// Een bewaking die zelf te weinig ziet, meldt precies niets.
//
// De voorwaarden volgen api/_lib/outreach-runner.js en selectSendable in
// outreach-send-lib.js. Wijken ze daarvan af, dan meldt de bewaking stilstand
// bij mensen die de verzender terecht overslaat, of mist ze juist iemand.
// Wat de verzender overslaat en de bewaking dus ook niet meetelt:
//   reservecontacten (is_reserve), iemand met een antwoord dat nog niet
//   beoordeeld is (last_inbound_at gezet, geen vervolgdatum), en een vervolgstap
//   waarvoor geen tekst bestaat.

const WACHTEND = ['queued', 'msg1_sent', 'msg2_sent'];

async function tel(query) {
  const { count, error } = await query;
  if (error) throw new Error(error.message);
  return count || 0;
}

/**
 * @returns {Promise<{campagnes: Array, content: Array, fouten: Array<string>}>}
 */
export async function verzamel(supabase, nu = new Date()) {
  const nuISO = nu.toISOString();
  const fouten = [];
  const contacten = () => supabase.from('outreach_contact').select('id', { count: 'exact', head: true });

  const { data: rijen, error } = await supabase
    .from('outreach_campaign')
    .select('id,name,channel,status,auto_send,daily_cap,hard_stop_at,created_at,linkedin_followup')
    .eq('status', 'active');
  if (error) return { campagnes: [], content: [], fouten: ['campagnes ophalen: ' + error.message] };

  const campagnes = [];
  for (const r of rijen || []) {
    try {
      const vanCampagne = () => contacten().eq('campaign_id', r.id).eq('is_reserve', false);
      const nuAanDeBeurt = `next_action_at.is.null,next_action_at.lte.${nuISO}`;

      const klaarStap1 = await tel(vanCampagne().eq('status', 'queued').or(nuAanDeBeurt));

      // Bij LinkedIn stuurt de cron alleen bericht 1, tenzij opvolgen per
      // campagne aan staat. Dan is een klaarstaande opvolging geen gemiste.
      const volgtOp = r.channel !== 'linkedin' || r.linkedin_followup === true;
      let klaarVervolg = 0;
      if (volgtOp) {
        klaarVervolg += await tel(vanCampagne().eq('status', 'msg1_sent')
          .not('msg2_body', 'is', null).is('last_inbound_at', null).or(nuAanDeBeurt));
        klaarVervolg += await tel(vanCampagne().eq('status', 'msg2_sent')
          .not('msg3_body', 'is', null).is('last_inbound_at', null).or(nuAanDeBeurt));
      }

      let openVoorStop = 0;
      if (r.hard_stop_at && new Date(r.hard_stop_at) > nu) {
        const voorStop = `next_action_at.is.null,next_action_at.lt.${new Date(r.hard_stop_at).toISOString()}`;
        openVoorStop += await tel(vanCampagne().eq('status', 'queued').or(voorStop));
        if (volgtOp) {
          openVoorStop += await tel(vanCampagne().eq('status', 'msg1_sent')
            .not('msg2_body', 'is', null).is('last_inbound_at', null).or(voorStop));
          openVoorStop += await tel(vanCampagne().eq('status', 'msg2_sent')
            .not('msg3_body', 'is', null).is('last_inbound_at', null).or(voorStop));
        }
      }

      const wachtOpBeoordeling = await tel(contacten().eq('campaign_id', r.id)
        .in('status', WACHTEND).not('last_inbound_at', 'is', null).is('next_action_at', null));

      const openVerwijzingen = await tel(supabase.from('outreach_message')
        .select('id', { count: 'exact', head: true })
        .eq('campaign_id', r.id).eq('referral_status', 'open')
        .or('referral_name.not.is.null,referral_email.not.is.null'));

      const { data: scan, error: sErr } = await supabase.from('outreach_sync_state')
        .select('last_synced_at').eq('id', `inbox:${r.id}`).maybeSingle();
      if (sErr) throw new Error('scantijd: ' + sErr.message);

      const { data: uit, error: uErr } = await supabase.from('outreach_message')
        .select('sent_or_received_at').eq('campaign_id', r.id).eq('direction', 'outbound')
        .order('sent_or_received_at', { ascending: false }).limit(1);
      if (uErr) throw new Error('laatste verzending: ' + uErr.message);

      campagnes.push({
        naam: r.name,
        kanaal: r.channel || 'email',
        autoSend: r.auto_send === true,
        dailyCap: r.daily_cap || 0,
        hardStopAt: r.hard_stop_at,
        aangemaakt: r.created_at,
        scanISO: scan?.last_synced_at || null,
        laatsteUitISO: uit?.[0]?.sent_or_received_at || null,
        klaarStap1, klaarVervolg, openVoorStop, wachtOpBeoordeling, openVerwijzingen,
      });
    } catch (e) {
      fouten.push(`${r.name}: ${e.message}`);
    }
  }

  const { data: content, error: cErr } = await supabase
    .from('content_calendar_items')
    .select('id,status,scheduled_at,subject,channel,type')
    .eq('status', 'scheduled');
  if (cErr) fouten.push('contentkalender: ' + cErr.message);

  return { campagnes, content: content || [], fouten };
}
