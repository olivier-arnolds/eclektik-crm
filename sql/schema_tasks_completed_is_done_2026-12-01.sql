-- 'completed' en 'done' betekenen bij taken hetzelfde: alles wordt 'done'.
--
-- WAAROM IN DE DATABASE EN NIET IN DE APP
--   De app kijkt op een stuk of tien plekken naar status = 'done' (takenlijst,
--   taakdetail, inline details, agenda, rechterpaneel, adapter). Die allemaal
--   ook 'completed' laten accepteren is foutgevoelig: een plek vergeten en een
--   taak is half afgerond. En de 'completed' kwam niet uit de app maar van
--   buiten (bulkupdates sinds 17-11-2026, de grootste op 28-11). Een trigger
--   vangt elke schrijver, ook toekomstige scripts en tools.
--
-- Hoofdletters en spaties worden ook meegenomen ('Completed', 'DONE ').
-- Een afrondtijd die ontbreekt wordt ingevuld, zodat 'afgerond op' klopt.
-- Backup van de tabel: _dq_backup_tasks_20261201 (dezelfde dag gemaakt).

create or replace function tasks_status_normaliseren() returns trigger
language plpgsql as $fn$
begin
  if new.status is not null and lower(trim(new.status)) in ('completed', 'complete', 'done') then
    new.status := 'done';
    if new.completed_at is null then
      new.completed_at := now();
    end if;
  end if;
  return new;
end $fn$;

drop trigger if exists tasks_status_normaliseren on tasks;
create trigger tasks_status_normaliseren
  before insert or update of status on tasks
  for each row execute function tasks_status_normaliseren();
