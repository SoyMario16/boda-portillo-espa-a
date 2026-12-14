begin;
create extension if not exists pgtap with schema extensions;
set local search_path = public, extensions;
select plan(9);
select ok(not has_function_privilege('anon','public.resolve_invitation_with_rsvp(uuid,text)','EXECUTE'), 'anonymous access denied');
select ok(not has_function_privilege('authenticated','public.resolve_invitation_with_rsvp(uuid,text)','EXECUTE'), 'authenticated access denied');
select ok(has_function_privilege('service_role','public.resolve_invitation_with_rsvp(uuid,text)','EXECUTE'), 'server access allowed');

insert into events (slug,couple_display_name,rsvp_deadline_at,invitation_expires_at,web_rsvp_policy)
values ('read-test','Ficticio',now()+interval '1 hour',now()+interval '2 hours','editable');
insert into invitations (event_id,display_name,reserved_passes,token_hash)
select id,'Sintético',4,repeat('b',64) from events where slug='read-test';
create temporary view snapshot_test as
select guest.* from events e cross join lateral resolve_invitation_with_rsvp(e.id,repeat('b',64)) guest
where e.slug='read-test';
select is((select reply->>'status' from snapshot_test),'pending','empty RSVP is pending');
select is((select reply->>'version' from snapshot_test),'0','no row starts at version zero');
insert into rsvps (invitation_id,source,status,attendee_count)
select id,'whatsapp','confirmed',2 from invitations where token_hash=repeat('b',64);
select is((select reply->>'mode' from snapshot_test),'locked','manual reply is protected');
select is((select reply->>'attendeeCount' from snapshot_test),'2','count reflects the manual reply');
update events set rsvp_deadline_at=now()-interval '1 hour' where slug='read-test';
select is((select reply->>'mode' from snapshot_test),'closed','closed RSVP keeps invitation readable');
update invitations set active=false where token_hash=repeat('b',64);
select is((select count(*) from snapshot_test),0::bigint,'revoked invitations reveal nothing');
select * from finish();
rollback;
