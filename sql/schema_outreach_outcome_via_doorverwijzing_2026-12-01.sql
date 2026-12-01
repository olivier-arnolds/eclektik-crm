-- Vierde uitkomst: 'via_doorverwijzing' (label 'Via doorverwezen contact').
--
-- Deze persoon zelf niet, maar hij of zij verwees naar een collega en via die
-- collega loopt het verder. Gevraagd voor Microsoft Account Executives 2026;
-- beschikbaar in elke campagne, want doorverwijzingen komen overal voor.
-- Stopt de reeks zoals de andere uitkomsten, maakt geen lead aan.
--
-- Alleen een check-constraint wordt verruimd; er verandert geen data, dus geen
-- backup nodig. Uitgevoerd voor de deploy van v1.172.0, anders weigert de
-- database de keuze.

alter table outreach_contact drop constraint if exists outreach_contact_outcome_chk;
alter table outreach_contact add constraint outreach_contact_outcome_chk
  check (outcome is null or outcome in ('afspraak', 'aanmelding', 'geen_interesse', 'via_doorverwijzing'));
