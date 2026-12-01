-- 63 taken met status 'completed' naar 'done'.
--
-- De app kent alleen 'done' als afgerond (usePipelineData.js: done =
-- status === 'done'). Taken op 'completed' stonden daardoor als open taak in
-- beeld, 59 ervan ook als verlopen. Alle 63 hadden een completed_at; een groot
-- deel is tegelijk bijgewerkt op 28-11-2026 14:08 UTC, vermoedelijk een
-- bulkactie buiten de app om. Geen code in de repo schrijft 'completed'.
-- Besluit Olivier, 01-12-2026.

create table if not exists _dq_backup_tasks_20261201 as select * from tasks;
-- Vooraf: 500 rijen; done 387, completed 63 (alle met completed_at), pending 50.

update tasks set status = 'done'
 where status = 'completed' and completed_at is not null;
-- Achteraf: done 450, pending 50.
