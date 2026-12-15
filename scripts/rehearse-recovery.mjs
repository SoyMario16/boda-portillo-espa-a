import { execFileSync } from 'node:child_process'
import { readFileSync, readdirSync } from 'node:fs'

// Only the local Supabase Auth schema is read. No application or Auth rows leave the stack.
const container = 'supabase_db_boda-portillo-espa-a'
const docker = (args, input) => execFileSync('docker', args, {
  input, encoding: 'utf8', stdio: ['pipe', 'pipe', 'pipe'], timeout: 120000,
})
const image = docker(['inspect', '--format', '{{.Image}}', container]).trim()
const auth = docker(['exec', container, 'pg_dump', '-U', 'postgres', '-d', 'postgres',
  '--schema-only', '--schema=auth', '--no-owner', '--no-privileges'])
const files = readdirSync('supabase/migrations').filter(name => name.endsWith('.sql')).sort()
const schema = files.map(name => readFileSync('supabase/migrations/' + name, 'utf8')).join('\n')
const seed = readFileSync('supabase/seed.sql', 'utf8')
const drill = `
set -eu
export PGHOST=/work PGUSER=postgres
initdb -D /work/db -A trust --locale=C -E UTF8 >/dev/null
pg_ctl -D /work/db -o "-k /work -c listen_addresses='' " -l /work/log -w start >/dev/null
createdb source_db
createdb restored_db
psql -Xq -v ON_ERROR_STOP=1 -d source_db <<'SOURCE'
create role anon;
create role authenticated;
create role service_role bypassrls;
${auth}
${schema}
${seed}
update public.events set web_rsvp_policy='editable', rsvp_deadline_at=now()+interval '1 day',
  starts_at=now()+interval '2 days', invitation_expires_at=now()+interval '3 days';
set role service_role;
select public.submit_web_rsvp('00000000-0000-4000-8000-000000000001',repeat('1',64),'confirmed',2,0);
SOURCE
pg_dump -Fc -f /work/synthetic.dump source_db
pg_restore --exit-on-error --single-transaction -d restored_db /work/synthetic.dump
psql -Xq -v ON_ERROR_STOP=1 -d restored_db <<'VERIFY'
do $$
begin
  if (select count(*) from public.events) <> 1 or (select count(*) from public.invitations) <> 2
    or (select sum(reserved_passes) from public.invitations) <> 6
    or (select count(*) from public.rsvps where attendee_count=2 and version=1) <> 1
    or (select count(*) from public.rsvp_history where new_count=2) <> 1
    or exists (select from pg_tables where schemaname in ('public','wedding_private') and not rowsecurity)
    or has_table_privilege('anon','public.invitations','SELECT')
    or has_column_privilege('authenticated','public.invitations','token_hash','SELECT')
    then raise exception 'restored state mismatch'; end if;
end $$;
set role service_role;
do $$
begin
  if public.submit_web_rsvp('00000000-0000-4000-8000-000000000001',repeat('1',64),'confirmed',3,1)
    is distinct from '"capacity"'::jsonb then raise exception 'capacity mismatch'; end if;
  if (public.submit_web_rsvp('00000000-0000-4000-8000-000000000001',repeat('1',64),'confirmed',1,1)->>'version')
    is distinct from '2' then raise exception 'write failed'; end if;
end $$;
reset role;
-- Separate volume exercise, bounded to 150 synthetic one-pass groups.
insert into public.events (id,slug,couple_display_name,rsvp_deadline_at,invitation_expires_at,web_rsvp_policy)
values ('00000000-0000-4000-8000-000000000002','volume','Piloto',now()+interval '1 day',now()+interval '2 days','editable');
insert into public.invitations (event_id,display_name,reserved_passes,token_hash)
select '00000000-0000-4000-8000-000000000002','Grupo '||n,1,encode(sha256(('synthetic-'||n)::bytea),'hex')
from generate_series(1,150) n;
set role service_role;
do $$
declare
  target uuid := '00000000-0000-4000-8000-000000000002';
  item record;
begin
  for item in select token_hash from public.invitations where event_id=target loop
    perform public.submit_web_rsvp(target,item.token_hash,'confirmed',1,0);
    perform public.submit_web_rsvp(target,item.token_hash,'confirmed',1,0);
  end loop;
  if (select count(*) from public.invitations i join public.rsvps r on i.id=r.invitation_id
      where i.event_id=target and r.attendee_count=1 and r.version=1) <> 150
    or (select count(*) from public.invitations i join public.rsvp_history h on i.id=h.invitation_id
      where i.event_id=target) <> 150 then raise exception 'volume mismatch'; end if;
end $$;
VERIFY
`
try {
  docker(['run', '--rm', '-i', '--network', 'none', '--user', 'postgres',
    '--tmpfs', '/work:rw,mode=1777', '--entrypoint', 'sh', image, '-s'], drill.replaceAll('\r\n','\n'))
  console.log('OK · migraciones', files.length, '· pg_dump / pg_restore · cupos, historial, RLS y 150 RSVP con reintentos')
} catch (error) {
  console.error(error.stderr?.slice(-600) || 'Falló el ensayo aislado.')
  process.exitCode = 1
}
