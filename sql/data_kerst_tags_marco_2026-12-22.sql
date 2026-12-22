-- Kersttags uit de kerstlijst van Marco (22-12-2026), alleen de tabbladen met
-- contacten die al in de CRM staan (Klanten, Partners en relaties, Prospects,
-- Zonder bedrijf). De Niet in CRM-tabbladen heeft Marco nog niet doorlopen.
--
-- Regel (zelfde als bij Yarmilla): rood = niet taggen. Rood is een rode
-- achtergrond OF rode letters (bevestigd door Olivier). Alles wat niet rood is
-- wordt getagd: Christmas_2026 als het bedrijf een klant is, anders
-- Christmas_2026_relations.
-- tagged_by = 'kerstlijst Marco 2026'. Geen contact-id's in git.

create table if not exists _dq_backup_contact_tags_20261222_marco as select * from contact_tags;

-- Uitkomst: 331 contacten op de lijst, 195 nieuw getagd (de rest had de tag
-- al via Yarmilla's lijst).
-- Eindstand: Christmas_2026 121, Christmas_2026_relations 287.
-- Terugdraaien: delete from contact_tags where tagged_by = 'kerstlijst Marco 2026';
