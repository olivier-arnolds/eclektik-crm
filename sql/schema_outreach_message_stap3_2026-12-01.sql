-- Stap 3 toestaan bij uitgaande berichten.
--
-- outreach_message_step_chk liet bij outbound alleen sequence_step 1 en 2 toe.
-- Bij het toevoegen van bericht 3 (v1.166.0) is deze regel gemist. Elke claim
-- op bericht 3 werd geweigerd; de runner telde dat als 'al door een andere run
-- gedaan' en sloeg stil over. Gevolg op 1-12-2026: 18 AE-contacten klaar, de
-- scan vers, 0 verstuurd, geen foutregel.
--
-- Alleen een check-constraint verruimd; geen data gewijzigd.

alter table outreach_message drop constraint if exists outreach_message_step_chk;
alter table outreach_message add constraint outreach_message_step_chk
  check ((direction <> 'outbound') or (sequence_step is null) or (sequence_step = any (array[1, 2, 3])));
