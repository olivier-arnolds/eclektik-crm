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

-- 22/23-12-2026, nabewerking:
--   Twee foute tags weg: een Microsoft-functieadres (Europe AP Escalations) en
--   Oliviers eigen privéadres.
--   Conflicten: 24 contacten die Marco rood markeerde maar via Yarmilla's lijst
--   een tag kregen. Besluit (Olivier en Marco): alleen de contacten bij de
--   bedrijven 'Microsoft' en 'Microsoft Corp' houden de tag (7). Bij de
--   andere 17 is de tag van Yarmilla's lijst verwijderd.
--   Marco's tabbladen 'Niet in CRM': niets aangemaakt (besluit: de rest niet).
-- Stand daarna: Christmas_2026 187, Christmas_2026_relations 276 (inclusief 75
-- tags die Olivier zelf in de app zette).
