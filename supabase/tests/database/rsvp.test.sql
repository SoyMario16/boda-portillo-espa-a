begin;
create extension if not exists pgtap with schema extensions;
set local search_path = public, extensions;
select plan(10);
select ok(not has_function_privilege('anon','public.submit_web_rsvp(uuid,text,public.rsvp_status,integer,integer)','EXECUTE'), 'anon denied');
select ok(not has_function_privilege('authenticated','public.submit_web_rsvp(uuid,text,public.rsvp_status,integer,integer)','EXECUTE'), 'authenticated denied');
select ok(has_function_privilege('service_role','public.submit_web_rsvp(uuid,text,public.rsvp_status,integer,integer)','EXECUTE'), 'server permitted');
select ok(rsvp_open('2027-01-06 00:00 America/Guatemala','2027-01-06 05:59:59.999999Z'), 'last microsecond');
select ok(not rsvp_open('2027-01-06 00:00 America/Guatemala','2027-01-06 06:00Z'), 'exclusive cutoff');
select ok(not rsvp_open('2027-01-06 00:00 America/Guatemala','2027-01-06 06:00:00.000001Z'), 'after cutoff');
select ok(not rsvp_open(null,now()), 'missing deadline');

-- Force a history failure inside the test transaction and verify rollback of the RSVP.
insert into events (slug,couple_display_name,rsvp_deadline_at,invitation_expires_at,web_rsvp_policy)
values ('rsvp-rollback-test','Ficticio',now()+interval '1 hour',now()+interval '2 hours','editable');
insert into invitations (event_id,display_name,reserved_passes,token_hash)
select id,'Sintético',4,repeat('a',64) from events where slug='rsvp-rollback-test';
alter table rsvp_history add constraint test_history_error check (false) not valid;
select throws_ok($$
  select submit_web_rsvp((select id from events where slug='rsvp-rollback-test'),repeat('a',64),'confirmed',4,0)
$$, '23514', null, 'a history error aborts the write');
select is((select count(*) from rsvps r join invitations i on i.id=r.invitation_id where i.token_hash=repeat('a',64)),0::bigint,'no partial RSVP');
select is((select count(*) from rsvp_history h join invitations i on i.id=h.invitation_id where i.token_hash=repeat('a',64)),0::bigint,'no partial history');
select * from finish();
rollback;
