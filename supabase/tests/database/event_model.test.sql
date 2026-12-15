begin;
create extension if not exists pgtap with schema extensions;
set local search_path = public, extensions;
select plan(49);

select is(current_setting('TimeZone'), 'UTC', 'the database runs in UTC');
select is((select count(*) from events where slug = 'evento-demo'), 1::bigint, 'seed has one demo event');
select is((select count(*) from invitations where event_id = '00000000-0000-4000-8000-000000000001'), 2::bigint, 'seed has two demo families');
select is((select count(*) from pg_class where oid in (
  'events'::regclass, 'invitations'::regclass, 'rsvps'::regclass,
  'rsvp_history'::regclass, 'event_admins'::regclass
) and relrowsecurity), 5::bigint, 'all five tables enable RLS');

select throws_ok($$
  insert into events (slug, couple_display_name, starts_at, rsvp_deadline_at)
  values ('invalid-demo', 'Pareja ficticia', '2030-02-01T00:00:00Z', '2030-02-02T00:00:00Z')
$$, '23514', null, 'the RSVP deadline cannot follow the event start');
select throws_ok($$
  insert into invitations (event_id, display_name, reserved_passes, token_hash)
  values ('00000000-0000-4000-8000-000000000099', 'Invitación ficticia', 1, repeat('3', 64))
$$, '23503', null, 'an invitation requires a valid event');
select throws_ok($$
  update invitations set reserved_passes = 0 where id = '00000000-0000-4000-8000-000000000011'
$$, '23514', null, 'reserved passes must be positive');
select throws_ok($$
  update invitations set token_hash = 'invalid' where id = '00000000-0000-4000-8000-000000000011'
$$, '23514', null, 'token hashes must have the expected format');
select throws_ok($$
  update invitations set token_hash = repeat('2', 64) where id = '00000000-0000-4000-8000-000000000011'
$$, '23505', null, 'token hashes are unique');
select throws_ok($$
  insert into rsvps (invitation_id, source)
  values ('00000000-0000-4000-8000-000000000099', 'web')
$$, '23503', null, 'an RSVP requires a valid invitation');
select throws_ok($$
  insert into rsvps (invitation_id, status, attendee_count, source)
  values ('00000000-0000-4000-8000-000000000011', 'pending', 1, 'web')
$$, '23514', null, 'a pending RSVP cannot have a count');
select throws_ok($$
  insert into rsvps (invitation_id, status, source)
  values ('00000000-0000-4000-8000-000000000011', 'declined', 'web')
$$, '23514', null, 'a declined RSVP requires zero rather than null');
select throws_ok($$
  insert into rsvps (invitation_id, status, source)
  values ('00000000-0000-4000-8000-000000000011', 'confirmed', 'web')
$$, '23514', null, 'a confirmed RSVP requires a positive count');
select throws_ok($$
  insert into rsvps (invitation_id, status, attendee_count, source)
  values ('00000000-0000-4000-8000-000000000011', 'confirmed', 3, 'web')
$$, '23514', 'Confirmed RSVP exceeds reserved passes', 'confirmation cannot exceed the cap');

set local role service_role;
select lives_ok($$
  insert into rsvps (invitation_id, status, attendee_count, source)
  values ('00000000-0000-4000-8000-000000000011', 'confirmed', 2, 'web')
$$, 'the server can confirm at the cap');
select throws_ok($$
  update rsvps set attendee_count = 3 where invitation_id = '00000000-0000-4000-8000-000000000011'
$$, '23514', 'Confirmed RSVP exceeds reserved passes', 'updates also enforce the cap');
select throws_ok($$
  update invitations set reserved_passes = 1 where id = '00000000-0000-4000-8000-000000000011'
$$, '23514', 'Reserved passes cannot be lower than the confirmed RSVP', 'cannot shrink passes below current count');
select throws_ok($$
  insert into rsvps (invitation_id, source) values ('00000000-0000-4000-8000-000000000011', 'web')
$$, '23505', null, 'an invitation has at most one current RSVP');
select throws_ok($$
  update rsvps set version = 0 where invitation_id = '00000000-0000-4000-8000-000000000011'
$$, '23514', null, 'persisted versions are positive');
select throws_ok($$
  insert into rsvp_history (invitation_id, old_count, new_status, new_count, source)
  values ('00000000-0000-4000-8000-000000000011', 2, 'declined', 0, 'web')
$$, '23514', null, 'history cannot invent a count for an absent previous state');
select lives_ok($$
  insert into rsvp_history (invitation_id, new_status, new_count, source)
  values ('00000000-0000-4000-8000-000000000011', 'confirmed', 2, 'web')
$$, 'the server can append history');
select throws_ok($$
  update rsvp_history set new_count = 1
$$, '42501', null, 'the server cannot rewrite history');
select throws_ok($$
  delete from rsvp_history
$$, '42501', null, 'the server cannot delete history');
reset role;

insert into auth.users (id) values
  ('00000000-0000-4000-8000-000000000021'),
  ('00000000-0000-4000-8000-000000000022'),
  ('00000000-0000-4000-8000-000000000023');

insert into events (id, slug, couple_display_name)
values ('00000000-0000-4000-8000-000000000002', 'otro-evento-demo', 'Otra pareja ficticia');
insert into invitations (id, event_id, display_name, reserved_passes, token_hash)
values ('00000000-0000-4000-8000-000000000013', '00000000-0000-4000-8000-000000000002',
        'Familia ficticia aislada', 1, repeat('3', 64));
insert into rsvps (invitation_id, status, attendee_count, source)
values ('00000000-0000-4000-8000-000000000013', 'declined', 0, 'web');
insert into rsvp_history (invitation_id, new_status, new_count, source)
values ('00000000-0000-4000-8000-000000000013', 'declined', 0, 'web');

select throws_ok($$
  insert into event_admins (event_id, user_id, role)
  values ('00000000-0000-4000-8000-000000000001', '00000000-0000-4000-8000-000000000099', 'admin')
$$, '23503', null, 'memberships require an Auth user');
insert into event_admins (event_id, user_id, role) values
  ('00000000-0000-4000-8000-000000000001', '00000000-0000-4000-8000-000000000021', 'admin'),
  ('00000000-0000-4000-8000-000000000001', '00000000-0000-4000-8000-000000000022', 'operator'),
  ('00000000-0000-4000-8000-000000000002', '00000000-0000-4000-8000-000000000022', 'operator');

select ok(
  not has_any_column_privilege('anon', tablename, 'SELECT, INSERT, UPDATE, REFERENCES')
  and not has_table_privilege('anon', tablename, 'DELETE, TRUNCATE, TRIGGER'),
  'anon lacks table and column privileges on ' || tablename
)
from unnest(array['events', 'invitations', 'rsvps', 'rsvp_history', 'event_admins']) as private_tables (tablename);

set local role anon;
select throws_ok('select id from invitations', '42501', null, 'anon read fails');
select throws_ok('insert into rsvps default values', '42501', null, 'anon write fails');
reset role;

-- Synthetic sessions with matching JWT claims for the restrictive membership policy.
insert into auth.sessions(id,user_id,created_at)
select id,id,now() from auth.users where id in (
  '00000000-0000-4000-8000-000000000021','00000000-0000-4000-8000-000000000022',
  '00000000-0000-4000-8000-000000000023'
);
set local role authenticated;
do $$ begin perform set_config('request.jwt.claim.sub', '00000000-0000-4000-8000-000000000021', true); end $$;
do $$ begin perform set_config('request.jwt.claims',json_build_object('session_id',auth.uid())::text,true); end $$;
select results_eq('select slug from events', array['evento-demo'], 'an admin reads only their own event');
select is((select count(id) from invitations), 2::bigint, 'invitations are limited to the assigned event');
select is((select count(*) from rsvps), 1::bigint, 'RSVPs are limited to the assigned event');
select is((select count(*) from rsvp_history), 1::bigint, 'an admin can read only their event history');
select is((select count(*) from event_admins), 1::bigint, 'memberships are private to each assigned user');
select throws_ok('select token_hash from invitations', '42501', null, 'an admin cannot read hashes as authenticated');
select throws_ok('update invitations set active = false', '42501', null, 'an admin cannot write directly');
reset role;
update auth.sessions set created_at=now()-interval '8 hours' where id='00000000-0000-4000-8000-000000000021';
set local role authenticated;
select is((select count(*) from events),0::bigint,'expired session loses the event');
do $$ begin perform set_config('request.jwt.claims','{}',true); end $$;
select is((select count(*) from event_admins),0::bigint,'no membership without session');

do $$ begin perform set_config('request.jwt.claim.sub', '00000000-0000-4000-8000-000000000022', true); end $$;
do $$ begin perform set_config('request.jwt.claims',json_build_object('session_id',auth.uid())::text,true); end $$;
select is((select count(*) from rsvps), 0::bigint, 'legacy operator cannot read RSVPs');
select is((select count(*) from rsvp_history), 0::bigint, 'an operator cannot read history');
reset role;
update event_admins set role='admin' where user_id='00000000-0000-4000-8000-000000000022';
insert into auth.mfa_factors(id,user_id,factor_type,status,created_at,updated_at)
values (gen_random_uuid(),'00000000-0000-4000-8000-000000000022','totp','verified',now(),now());
set local role authenticated;
select is((select count(*) from events),0::bigint,'a verified second factor requires aal2');
do $$ begin perform set_config('request.jwt.claims',json_build_object('session_id',auth.uid(),'aal','aal2')::text,true); end $$;
select is((select count(*) from events),2::bigint,'aal2 restores assigned event access');

do $$ begin perform set_config('request.jwt.claim.sub', '00000000-0000-4000-8000-000000000023', true); end $$;
do $$ begin perform set_config('request.jwt.claims',json_build_object('session_id',auth.uid())::text,true); end $$;
select is((select count(*) from events), 0::bigint, 'an unassigned user cannot read any event');
select is((select count(id) from invitations), 0::bigint, 'an unassigned user cannot read invitations');
select is((select count(*) from rsvps), 0::bigint, 'an unassigned user cannot read RSVPs');
select is((select count(*) from rsvp_history), 0::bigint, 'an unassigned user cannot read history');
select is((select count(*) from event_admins), 0::bigint, 'an unassigned user cannot read memberships');
reset role;

select * from finish();
rollback;
