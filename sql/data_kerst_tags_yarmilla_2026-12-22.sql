-- Kersttags uit de kerstlijst van Yarmilla (22-12-2026).
--
-- Bron: kerstlijst-yarmilla-2026.xlsx, gemaakt uit een eenmalige scan van haar
-- mailbox over 2026 (alleen afzender, ontvanger en datum; zie v1.172.2 t/m
-- v1.172.5). Yarmilla markeerde in rood wie GEEN kerstgroet krijgt.
--
-- Getagd: alle NIET rode regels op de tabbladen Klanten (Christmas_2026) en
-- Partners en relaties (Christmas_2026_relations). Koppeling op e-mailadres
-- aan het contact, zelfde keuze als de lijst (contact met bedrijf eerst, dan
-- het oudste). tagged_by = 'kerstlijst Yarmilla 2026', zodat het terug te
-- vinden en terug te draaien is.
--
-- De contact-id's staan niet in dit bestand: persoonsgegevens horen in de
-- database, niet in git. De gebruikte query had deze vorm:

create table if not exists _dq_backup_contact_tags_20261222 as select * from contact_tags;
-- Vooraf: 1843 koppelingen; Christmas_2026 2, Christmas_2026_relations 7.

-- insert into contact_tags (contact_id, tag_id, tagged_at, tagged_by)
-- select c.id, t.id, now(), 'kerstlijst Yarmilla 2026'
--   from contacts c cross join tags t
--  where t.name = '<tag>' and c.id in (<id's uit de lijst>)
--    and not exists (select 1 from contact_tags x where x.contact_id = c.id and x.tag_id = t.id);

-- Achteraf: Christmas_2026 88 (86 nieuw), Christmas_2026_relations 67 (60 nieuw;
-- 1 stond er al).
-- Terugdraaien: delete from contact_tags where tagged_by = 'kerstlijst Yarmilla 2026';

-- STAP 2 (zelfde dag). Olivier verduidelijkte: rood = niet taggen (en niet
-- aanmaken); alles wat NIET rood is gaat erin, op elk tabblad.
--   Bestaande contacten op Prospects en Zonder bedrijf: getagd.
--   Niet in CRM: eerst aangemaakt (source 'Kerstlijst 2026', owner 'YK',
--   bedrijf via het maildomein), daarna getagd.
--   Tag: Christmas_2026 als het bedrijf een klant is, anders
--   Christmas_2026_relations (ook voor prospects en onbekende domeinen).
--   Niet aangemaakt: 3 functieadressen (geen persoon), 4 adressen zonder naam,
--   en 2 tweede adressen van iemand die al op de lijst stond.
--   Uitzondering: een kpmg.com-adres gekoppeld aan KPMG (partner) in plaats
--   van KPMG Nigeria, waar het domein standaard naar wees.
create table if not exists _dq_backup_contacts_20261222 as select * from contacts;
-- Uitkomst: 33 contacten aangemaakt, 58 tags gezet.
-- Eindstand: Christmas_2026 100 (98 via Yarmilla), Christmas_2026_relations 113 (106 via Yarmilla).
-- Terugdraaien: tags zoals hierboven; contacten met
--   delete from contacts where source = 'Kerstlijst 2026';  (eerst hun tags)
