begin;
create extension if not exists pgtap with schema extensions;
set local search_path = public, extensions;
select no_plan();

select ok(not has_function_privilege(r,'public.record_whatsapp_rsvp(uuid,uuid,uuid,public.rsvp_status,integer,integer,text)','EXECUTE')
  and not has_function_privilege(r,'public.apply_rsvp(uuid,text,public.rsvp_status,integer,integer,uuid,uuid,text)','EXECUTE')
  and not has_table_privilege(r,'public.rsvp_reviews','SELECT,INSERT,UPDATE,DELETE'), r || ' cannot reconcile')
from unnest(array['anon','authenticated']) r;

-- Synthetic event, administrator and groups, rolled back below.
insert into auth.users(id) values ('53000000-0000-4000-8000-000000000003');
insert into events(id,slug,couple_display_name,rsvp_deadline_at,invitation_expires_at,web_rsvp_policy)
values ('53000000-0000-4000-8000-000000000001','synthetic-chat','Sintético',now()+interval '1 hour',now()+interval '2 hours','editable');
insert into event_admins(event_id,user_id,role) values ('53000000-0000-4000-8000-000000000001','53000000-0000-4000-8000-000000000003','admin');
insert into invitations(id,event_id,display_name,reserved_passes,token_hash) values
('53000000-0000-4000-8000-000000000002','53000000-0000-4000-8000-000000000001','Uno',4,repeat('d',64)),
('53000000-0000-4000-8000-000000000004','53000000-0000-4000-8000-000000000001','Dos',1,repeat('e',64));

create function pg_temp.manual(n integer,v integer,a text default 'record',
  inv uuid default '53000000-0000-4000-8000-000000000002', actor uuid default '53000000-0000-4000-8000-000000000003')
returns jsonb language sql as $$
  select public.record_whatsapp_rsvp('53000000-0000-4000-8000-000000000001',inv,actor,
    (case when n=0 then 'declined' else 'confirmed' end)::public.rsvp_status,n,v,a);
$$;
create function pg_temp.web(n integer,v integer) returns jsonb language sql as $$
  select public.submit_web_rsvp('53000000-0000-4000-8000-000000000001',repeat('d',64),'confirmed',n,v);
$$;
set local role service_role;
select is(pg_temp.manual(1,0,'record','53000000-0000-4000-8000-000000000002',null),'"invalid"'::jsonb,'missing membership');
select is(pg_temp.manual(5,0),'"capacity"'::jsonb,'over capacity');
select is(pg_temp.manual(0,0,'record','53000000-0000-4000-8000-000000000004')->>'status','declined','first answer by chat');
select is(pg_temp.web(2,0)->>'version','1','web starts version one');
select is(pg_temp.manual(2,1)->>'version','1','duplicate preserved');
select is((select source::text from rsvps where invitation_id='53000000-0000-4000-8000-000000000002'),'web','source unchanged');
select is(pg_temp.manual(3,0),'"conflict"'::jsonb,'stale');
select is(pg_temp.manual(3,1,'verified_replace'),'"conflict"'::jsonb,'requires proposal');
select is(pg_temp.manual(3,1),'"review_required"'::jsonb,'different count');
select is(pg_temp.manual(3,1),'"review_required"'::jsonb,'repeat proposal');
select is((select count(*) from rsvp_reviews where invitation_id='53000000-0000-4000-8000-000000000002'),1::bigint,'one proposal');
select is(pg_temp.manual(0,1,'verified_replace'),'"conflict"'::jsonb,'wrong proposal');
select is(pg_temp.manual(3,1,'keep'),'"kept"'::jsonb,'keep current answer');
select is(pg_temp.manual(3,1),'"review_required"'::jsonb,'new review');
select is(pg_temp.web(1,1)->>'version','2','web changes during review');
select is(pg_temp.manual(3,2,'verified_replace'),'"conflict"'::jsonb,'proposal invalidated');
select is(pg_temp.manual(3,2),'"review_required"'::jsonb,'refresh');
select is(pg_temp.manual(3,2,'verified_replace')->>'version','3','explicit replacement');
select is(pg_temp.web(2,3),'"conflict"'::jsonb,'web cannot overwrite chat');
select is((select sum(attendee_count) from rsvps where invitation_id='53000000-0000-4000-8000-000000000002'),3::bigint,'one total');
select is((select count(*) from rsvp_history where invitation_id='53000000-0000-4000-8000-000000000002'),3::bigint,'only actual changes');
select ok(exists(select from rsvp_history where invitation_id='53000000-0000-4000-8000-000000000002'
  and actor_id='53000000-0000-4000-8000-000000000003' and source='whatsapp' and new_count=3),'actor and channel');
select is(pg_temp.manual(0,3),'"review_required"'::jsonb,'decline requires review');
reset role;
update events set rsvp_deadline_at=now()-interval '1 hour' where id='53000000-0000-4000-8000-000000000001';
select is(pg_temp.manual(0,3,'verified_replace'),'"closed"'::jsonb,'no late override');
select * from finish();
rollback;
