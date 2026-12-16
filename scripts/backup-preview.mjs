import { createCipheriv, createDecipheriv, randomBytes, pbkdf2Sync, createHmac, createHash, X509Certificate } from 'node:crypto'
import { readFileSync as read, writeFileSync as write, mkdirSync, readdirSync, renameSync, existsSync } from 'node:fs'
import { join } from 'node:path'
import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const production = process.argv[3] === '--production'
const ref = production ? 'ysnrpbwvjanzkuvevaat' : 'bmeleomfeipmhgmwrohv'
const image = 'public.ecr.aws/supabase/postgres:17.12.0.006'
const account = production ? 'boda_backup82' : 'boda_backup81'
const host = production ? 'aws-2-us-east-1.pooler.supabase.com' : 'aws-0-us-west-2.pooler.supabase.com'
const slug = production ? 'mario-dorita-2027' : 'revision-81'
const tables = ['public.events', 'public.invitations', 'public.rsvps', 'public.rsvp_history',
  'public.event_admins', 'public.rsvp_reviews', 'public.invitation_operations',
  'wedding_private.invitation_access_limits', 'wedding_private.delivery_secrets']
const header = Buffer.from('BODA81-GCM-v1:' + ref)
const b64 = bytes => bytes.toString('base64')

export function seal(bytes, key) {
  const nonce = randomBytes(12)
  const cipher = createCipheriv('aes-256-gcm', key, nonce).setAAD(header)
  return Buffer.concat([header, nonce, cipher.update(bytes), cipher.final(), cipher.getAuthTag()])
}

export function openBackup(data, key) {
  const n = header.length
  if (data.length < n + 28 || !data.subarray(0, n).equals(header)) throw Error('Formato de copia incorrecto')
  const cipher = createDecipheriv('aes-256-gcm', key, data.subarray(n, n + 12))
  cipher.setAAD(header).setAuthTag(data.subarray(-16))
  return Buffer.concat([cipher.update(data.subarray(n + 12, -16)), cipher.final()])
}

// Keep both secrets out of command lines, environment variables and Docker metadata.
function run(exe, args, input, stage) {
  const result = spawnSync(exe, args, { input, windowsHide: true, timeout: 150000, maxBuffer: 64 * 1024 * 1024 })
  if (result.status !== 0) {
    const code = result.stderr?.toString().match(/password authentication failed|Tenant or user not found|permission denied for (?:schema|table|relation) \w+|certificate verify failed|connection timed out|role "\w+" does not exist|violates foreign key constraint|could not translate host name|SSL connection has been closed|authentication failed/i)?.[0]
    throw Error(stage + (code ? ' - ' + code : ''))
  }
  return result.stdout
}

function dpapi(bytes, action) {
  const script = `$ErrorActionPreference='Stop'; Add-Type -AssemblyName System.Security
    $raw=[Convert]::FromBase64String([Console]::In.ReadToEnd())
    $data=[Security.Cryptography.ProtectedData]::${action}($raw,$null,'CurrentUser')
    [Console]::Write([Convert]::ToBase64String($data))`
  return Buffer.from(run(join(process.env.SystemRoot,'System32/WindowsPowerShell/v1.0/powershell.exe'),
    ['-NoProfile','-NonInteractive','-Command',script], b64(bytes), 'Error DPAPI').toString(), 'base64')
}

function verifier(password) {
  const salt = randomBytes(16)
  const salted = pbkdf2Sync(password,salt,4096,32,'sha256')
  const mac = s => createHmac('sha256',salted).update(s).digest()
  const stored = createHash('sha256').update(mac('Client Key')).digest()
  return 'SCRAM-SHA-256$4096:' + b64(salt) + '$' + b64(stored) + ':' + b64(mac('Server Key'))
}

function setupSql(password, event) {
  return `begin;
do $$ begin
  if (select count(*) from public.events) <> 1 or not exists
    (select from public.events where id='${event}' and slug='${slug}')
    then raise exception 'wrong event'; end if;
end $$;
create role ${account} login noinherit nosuperuser nocreatedb nocreaterole noreplication nobypassrls
  connection limit 2 password '${verifier(password)}';
alter role ${account} set default_transaction_read_only = on;
grant usage on schema public,wedding_private,supabase_migrations to ${account};
grant select(version) on supabase_migrations.schema_migrations to ${account};
create policy backup81_versions on supabase_migrations.schema_migrations for select to ${account} using (true);
${tables.map(t => `grant select on ${t} to ${account};
create policy backup81_read on ${t} for select to ${account} using (true);`).join('\n')}
commit;`
}

const docker = (args, input, stage) => run(join(process.env.ProgramFiles,'Docker/Docker/resources/bin/docker.exe'),args,input,stage)
const containerArgs = ['run','--rm','--pull=never','-i','--user','postgres','--tmpfs','/work:rw,mode=1777']
function snapshot(password, ca, event) {
  if (new X509Certificate(ca).fingerprint256 !== '80:70:25:AD:50:D4:ED:21:9D:2C:9C:7D:29:9C:00:4F:82:4E:B0:0C:F7:F6:5A:FE:F6:07:D0:7B:72:E6:CA:FA') throw Error('CA inesperada')
  const sql = `begin isolation level repeatable read read only;
set local statement_timeout='40s';
select jsonb_build_object('role',current_user,'readonly',current_setting('transaction_read_only'),
  'versions',(select jsonb_agg(version order by version) from supabase_migrations.schema_migrations),
  'safe',not exists (select from pg_roles where rolname=current_user and (rolsuper or rolbypassrls or rolcreaterole))
    and (select not has_table_privilege(c.oid,'select') from pg_class c
      join pg_namespace n on n.oid=c.relnamespace where n.nspname='auth' and c.relname='users')
    and not has_function_privilege('public.manage_invitations(uuid,uuid,text,jsonb)','execute')
    and ${tables.map(t => `(not has_table_privilege('${t}','insert,update,delete,truncate') and row_security_active('${t}'::regclass))`).join(' and ')},
  'rows',jsonb_build_object(${tables.map(t => `'${t}',(select coalesce(jsonb_agg(to_jsonb(x)),'[]'::jsonb) from ${t} x)`).join(',')}));
commit;`
  const cmd = `set -eu; umask 077
read -r cert; printf %s "$cert" | base64 -d >/work/ca
read -r pass; printf %s "$pass" >/work/pgpass; unset pass
export PGPASSFILE=/work/pgpass PGSSLMODE=verify-full PGSSLROOTCERT=/work/ca PGCONNECT_TIMEOUT=12
exec psql -XqAtw -v ON_ERROR_STOP=1 -h ${host} -p 5432 -U ${account}.${ref} -d postgres`
  const input = b64(ca) + '\n' + host + ':5432:postgres:' + account + '.' + ref + ':' + password + '\n' + sql
  const raw = docker([...containerArgs,'--entrypoint','sh',image,'-c',cmd], input, 'No se pudo leer la base de datos')
  const data = JSON.parse(raw)
  const events = data.rows['public.events']
  if (!data.safe || data.role !== account || data.readonly !== 'on' || events.length !== 1 ||
      events[0].id !== event || events[0].slug !== slug) throw Error('Destino o privilegios inesperados')
  return data
}

function restore(archive) {
  if (archive.ref !== ref || !archive.schema || !archive.auth) throw Error('Origen de copia incorrecto')
  const rows = archive.data.rows
  const ids = [['public.event_admins','user_id'],['public.rsvp_history','actor_id'],
    ['public.rsvp_reviews','requested_by'],['public.invitation_operations','actor_id']]
    .flatMap(([t,k]) => rows[t].map(row => row[k]).filter(Boolean))
  const literal = value => "convert_from(decode('" + b64(Buffer.from(JSON.stringify(value))) + "','base64'),'UTF8')::jsonb"
  const sql = `create role anon;
create role authenticated;
create role service_role bypassrls;
${archive.auth}
${archive.schema}
insert into auth.users(id) select distinct value::uuid from jsonb_array_elements_text(${literal(ids)});
${tables.map(t => `insert into ${t} select * from jsonb_populate_recordset(null::${t},${literal(rows[t])});`).join('\n')}
do $$ begin
  ${tables.map(t => `if (select coalesce(jsonb_agg(to_jsonb(x) order by to_jsonb(x)),'[]') from ${t} x)
    is distinct from (select coalesce(jsonb_agg(value order by value),'[]') from jsonb_array_elements(${literal(rows[t])}))
    then raise exception 'mismatch'; end if;`).join('\n')}
  if (select count(*) from pg_tables where schemaname in ('public','wedding_private') and rowsecurity) <> 9
    or has_table_privilege('anon','public.invitations','select')
    or has_column_privilege('authenticated','public.invitations','token_hash','select')
    or exists(select from auth.sessions) then raise exception 'security mismatch'; end if;
end $$;
select json_build_object('tables',9,'groups',(select count(*) from public.invitations),
'passes',(select sum(reserved_passes) from public.invitations),
'attendees',(select sum(attendee_count) from public.rsvps),'history',(select count(*) from public.rsvp_history));`
  const cmd = `set -eu
export PGHOST=/work PGUSER=postgres
initdb -D /work/db -A trust --locale=C -E UTF8 >/dev/null
pg_ctl -D /work/db -o "-k /work -c listen_addresses='' " -l /work/log -w start >/dev/null
exec psql -XqAt -v ON_ERROR_STOP=1 -d postgres`
  const out = docker([...containerArgs,'--network','none','--entrypoint','sh',image,'-c',cmd],
    sql.replaceAll('\r\n','\n'),'Falló la restauración aislada')
  return JSON.parse(out.toString().trim().split('\n').at(-1))
}

function main(mode) {
  if (process.argv.length > 3 && (!production || process.argv.length !== 4)) throw Error('Destino desconocido')
  const dir = join(process.env.LOCALAPPDATA, production ? 'Boda82-Produccion' : 'Boda81-Pruebas')
  const event = production ? read(join(dir,'evento.txt'),'utf8').trim() : '00000000-0000-4000-8000-000000000081'
  if (!/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/.test(event)) throw Error('Identificador de evento incorrecto')
  const vault = join(dir,'custodia.dpapi')
  const copies = join(dir,'copias')
  const config = join(dir,'estructura.json')
  mkdirSync(copies,{recursive:true})
  if (mode === 'prepare') {
    if (existsSync(vault)) throw Error('Ya existe custodia. No se reemplazará.')
    const path = new URL('../supabase/migrations/',import.meta.url)
    const files = readdirSync(path).filter(f=>f.endsWith('.sql')).sort()
    if (files.length !== 11) throw Error('Revisar migraciones')
    const auth = docker(['exec','supabase_db_boda-portillo-espa-a','pg_dump','-U','postgres','-d','postgres',
      '--schema-only','--schema=auth','--no-owner','--no-privileges'],null,'Falta esquema Auth local').toString()
    const schema = files.map(f=>read(new URL(f,path),'utf8')).join('\n')
    const versions = files.map(f=>f.split('_')[0])
    write(config,JSON.stringify({auth,schema,versions}),{flag:'wx'})
    const secrets = {password:randomBytes(36).toString('base64url'),key:b64(randomBytes(32))}
    write(vault,dpapi(Buffer.from(JSON.stringify(secrets)),'Protect'),{flag:'wx'})
    return
  }
  const {password,key} = JSON.parse(dpapi(read(vault),'Unprotect'))
  if (mode === 'provision') return process.stdout.write(setupSql(password,event))
  const secret = Buffer.from(key,'base64')
  const verify = file => restore(JSON.parse(openBackup(read(file),secret)))
  if (mode === 'verify') {
    const file = readdirSync(copies).filter(f=>f.endsWith('.gcm')).sort().at(-1)
    if (!file) throw Error('No hay copias')
    return console.log(file,verify(join(copies,file)))
  }
  if (mode !== 'backup') throw Error('Use prepare, provision, backup o verify')
  const structure = JSON.parse(read(config))
  const data = snapshot(password,read(join(dir,'root.crt')),event)
  if (JSON.stringify(data.versions) !== JSON.stringify(structure.versions)) throw Error('Migraciones distintas. Revisar estructura.')
  const date = new Date().toISOString()
  const dest = join(copies,date.replaceAll(':','-') + '.gcm')
  const payload = Buffer.from(JSON.stringify({ref,date,...structure,data}))
  write(dest+'.partial',seal(payload,secret),{flag:'wx'})
  const stats = verify(dest+'.partial')
  renameSync(dest+'.partial',dest)
  console.log(date,stats)
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  try { main(process.argv[2]) } catch (error) {
    console.error(error instanceof SyntaxError ? 'Respuesta de copia no válida' : error.message.slice(0,150))
    process.exitCode = 1
  }
}
