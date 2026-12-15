import { readFileSync, readdirSync } from 'node:fs'

// Generate SQL only. Review and run exclusively in the synthetic preview SQL editor.
const dir = new URL('../supabase/migrations/', import.meta.url)
const files = readdirSync(dir).filter(file => file.endsWith('.sql')).sort()
if (files.length !== 11 || !files.at(-1).startsWith('20261214070000_')) {
  throw new Error('Revisar el alcance del ensayo antes de cambiar la versión del esquema.')
}
const schema = files.map(file => readFileSync(new URL(file, dir), 'utf8'))
  .join('\n').replaceAll('public.', 'drill81.').replaceAll('wedding_private', 'drill81_private')
const tables = [
  'public.events', 'public.invitations', 'public.rsvps', 'public.rsvp_history',
  'public.event_admins', 'public.rsvp_reviews', 'public.invitation_operations',
  'wedding_private.invitation_access_limits', 'wedding_private.delivery_secrets',
]
const snapshot = table =>
  `(select coalesce(jsonb_agg(to_jsonb(t) order by to_jsonb(t)), '[]'::jsonb) from ${table} t)`
const backup = tables.map(table =>
  `insert into pg_temp.copy81 values ('${table}', ${snapshot(table)});`).join('\n')
const restore = tables.map(table => {
  const target = table.replace('public.', 'drill81.').replace('wedding_private.', 'drill81_private.')
  return `insert into ${target}
    select * from jsonb_populate_recordset(null::${target},
      (select payload from pg_temp.copy81 where source_name = '${table}'));
  update pg_temp.copy81 set verified = payload = ${snapshot(target)} where source_name = '${table}';`
}).join('\n')

console.log(`begin isolation level repeatable read;
set local lock_timeout = '3s';
set local statement_timeout = '45s';
set local search_path = pg_catalog;
do $$ begin
  if (select count(*) from public.events) <> 1 or not exists (
    select from public.events where id='00000000-0000-4000-8000-000000000081' and slug='revision-81'
  ) or (select count(*) from public.invitations) <> 2
    or exists (select from public.invitations where display_name not in ('Familia ficticia A','Familia ficticia B'))
    or (select count(*) from supabase_migrations.schema_migrations) <> 11
    or exists (select from public.event_admins)
    then raise exception 'unexpected preview state'; end if;
end $$;
create temporary table copy81(source_name text primary key, payload jsonb, verified boolean default false);
${backup}
create schema drill81;
grant usage on schema drill81 to service_role, authenticated, anon;
${schema}
${restore}
do $$ begin
  if (select count(*) from pg_temp.copy81 where verified) <> 9
    or (select count(*) from pg_tables where schemaname in ('drill81','drill81_private') and rowsecurity) <> 9
    or has_table_privilege('anon','drill81.invitations','select')
    or has_column_privilege('authenticated','drill81.invitations','token_hash','select')
    or has_function_privilege('anon','drill81.attendance_snapshot(uuid,uuid,boolean)','execute')
    then raise exception 'restore integrity or permissions mismatch'; end if;
end $$;
set local role service_role;
do $$
declare
  guest drill81.invitations%rowtype;
  previous integer;
begin
  select * into strict guest from drill81.invitations where display_name='Familia ficticia A';
  select version into strict previous from drill81.rsvps where invitation_id=guest.id;
  if drill81.submit_web_rsvp(guest.event_id,guest.token_hash,'confirmed',guest.reserved_passes+1,previous)
    is distinct from '"capacity"'::jsonb then raise exception 'capacity check failed'; end if;
  if (drill81.submit_web_rsvp(guest.event_id,guest.token_hash,'confirmed',1,previous)->>'version')::int
    is distinct from previous+1 then raise exception 'edit failed'; end if;
end $$;
reset role;
select (select count(*) from pg_temp.copy81 where verified) as verified_tables,
  (select sum(reserved_passes) from drill81.invitations) as passes,
  (select sum(attendee_count) from public.rsvps) as original_count,
  (select sum(attendee_count) from drill81.rsvps) as restored_after_edit,
  (select count(*) from public.rsvp_history) as original_history,
  (select count(*) from drill81.rsvp_history) as restored_history;
rollback;`)
