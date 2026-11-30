-- Bericht 3 van Microsoft Account Executives 2026 inplannen op 1 december 09:00.
--
-- Bericht 3 ging nooit uit: de runner selecteerde alleen 'queued' en
-- 'msg1_sent', niet 'msg2_sent' (zie STATUSSEN_IN_REEKS in
-- api/_lib/outreach-send-lib.js, v1.171.1). De 18 contacten met een bericht 3
-- stonden op next_action_at = null, dus zouden direct na de reparatie in
-- aanmerking komen. Besluit Olivier (30-11-2026): pas vanaf morgen 09:00, zodat
-- de tekst nog nagelezen kan worden.
--
-- Uitgevoerd VOOR de deploy van v1.171.1, zodat er geen moment was waarop ze
-- vandaag al in aanmerking kwamen.
--
-- Niet aangeraakt: 3 contacten geparkeerd op 31-12 (doorverwijzing, eigen
-- besluit) en 1 contact met een antwoord dat nog beoordeeld moet worden.

create table if not exists _dq_backup_outreach_contact_ae_bericht3_20261130 as
  select o.* from outreach_contact o join outreach_campaign c on c.id = o.campaign_id
  where c.name = 'Microsoft Account Executives 2026';
-- Telling vooraf: 30 rijen in de backup, 18 te plannen.

update outreach_contact o
   set next_action_at = '2026-12-01T08:00:00Z'
  from outreach_campaign c
 where c.id = o.campaign_id
   and c.name = 'Microsoft Account Executives 2026'
   and o.status = 'msg2_sent'
   and o.msg3_body is not null
   and o.next_action_at is null
   and o.last_inbound_at is null
   and o.is_reserve = false;
-- Achteraf: 18 op 2026-12-01 08:00 UTC, 3 op 2026-12-31, 1 zonder datum met antwoord.
