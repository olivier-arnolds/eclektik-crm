-- referral_status alleen bij een echte doorverwijzing.
--
-- WAT ER MIS WAS
--   De migratie van 27 november 2026 (outreach_referral_en_ooo_bewaren en het
--   besluit per doorverwijzing) gaf outreach_message.referral_status de
--   standaardwaarde 'open' en maakte de kolom verplicht. Die migratie is toen
--   niet in sql/ opgeslagen; dit bestand legt de stand van de kolommen alsnog
--   vast.
--
--   Gevolg: ELK nieuw bericht kreeg 'open', ook elke verstuurde mail. Op 30
--   november stonden er 88 rijen op 'open', waarvan 24 echt iemand noemden. De
--   werklijst met doorverwijzingen in de Outreach-tab toonde dus 58 uitgaande
--   berichten en 6 gewone antwoorden als doorverwijzing.
--
-- WAT DIT DOET
--   1. Kolom optioneel, standaard null.
--   2. 'open' weghalen bij rijen die niemand noemen.
--   Rijen met een besluit (opgepakt, later, laten) worden niet aangeraakt.
--
-- VOLGORDE
--   Pas uitvoeren NADAT v1.170.2 live staat. Die versie zet 'open' zelf bij een
--   nieuwe doorverwijzing (verwijzingVelden in api/_lib/outreach-classify-apply.js).
--   Eerder uitvoeren laat de oude code doorverwijzingen wegschrijven zonder
--   status, en die verdwijnen dan uit de werklijst. Stap 4 vangt dat alsnog op.
--
-- De kolommen zoals ze nu zijn (ter documentatie, niet opnieuw uitvoeren):
--   referral_name        text null
--   referral_email       text null
--   referral_status      text   ('open' | 'opgepakt' | 'later' | 'laten')
--   referral_decided_at  timestamptz null
--   referral_decided_by  text null
--   referral_contact_id  uuid null

-- 0. Backup (protocol).
create table if not exists _dq_backup_outreach_message_20261130 as
  select * from outreach_message;

-- Telling vooraf. Verwacht op 30-11-2026: open_totaal 88, open_met_iemand 24.
select count(*) filter (where referral_status = 'open') as open_totaal,
       count(*) filter (where referral_status = 'open'
                          and (referral_name is not null or referral_email is not null)) as open_met_iemand
from outreach_message;

-- 1. Optioneel, standaard null.
alter table outreach_message alter column referral_status drop not null;
alter table outreach_message alter column referral_status set default null;

-- 2. 'open' weg waar niemand genoemd wordt.
update outreach_message
   set referral_status = null
 where referral_status = 'open'
   and referral_name is null
   and referral_email is null;

-- 3. Telling achteraf. Verwacht: open_totaal = open_met_iemand (24, plus wat er
--    sinds de telling bij kwam).
select count(*) filter (where referral_status = 'open') as open_totaal,
       count(*) filter (where referral_status = 'open'
                          and (referral_name is not null or referral_email is not null)) as open_met_iemand,
       count(*) filter (where referral_status is null) as zonder_status
from outreach_message;

-- 4. Vangnet: een doorverwijzing zonder status en zonder besluit is open.
update outreach_message
   set referral_status = 'open'
 where referral_status is null
   and referral_decided_at is null
   and (referral_name is not null or referral_email is not null);

-- 5. (Uitgevoerd 30-11-2026, na de telling.) De migratie van 27 november zette
--    alle toen bestaande berichten zonder doorverwijzing op 'laten', als
--    opvulling voor de verplichte kolom. Dat is geen besluit van iemand (er is
--    geen referral_decided_at), en het gaf twee schrijfwijzen voor 'geen
--    doorverwijzing': 'laten' en leeg. 3854 rijen.
update outreach_message
   set referral_status = null
 where referral_status = 'laten'
   and referral_decided_at is null
   and referral_name is null
   and referral_email is null;

-- Eindstand 30-11-2026 (3947 rijen): leeg 3918, open 24, later 4, opgepakt 1.
-- Elke rij met een stand noemt iemand; elke rij zonder doorverwijzing is leeg.
