begin;
create extension if not exists pgtap with schema extensions;
set local search_path = public, extensions;
select plan(9);

select ok(not has_function_privilege(r,'public.manage_invitations(uuid,uuid,text,jsonb)','EXECUTE')
  and not has_table_privilege(r,'public.invitation_operations','SELECT,INSERT,UPDATE,DELETE'),r || ' denied')
from unnest(array['anon','authenticated']) r;

insert into auth.users(id) values ('62000000-0000-4000-8000-000000000002');
insert into events(id,slug,couple_display_name,invitation_expires_at) values
('62000000-0000-4000-8000-000000000001','demo-import','Sintético',now()+interval '2 hours'),
('62000000-0000-4000-8000-000000000003','demo-import-other','Otro',now()+interval '2 hours');
insert into event_admins(event_id,user_id,role) values
('62000000-0000-4000-8000-000000000001','62000000-0000-4000-8000-000000000002','admin'),('62000000-0000-4000-8000-000000000003','62000000-0000-4000-8000-000000000002','operator');
create function pg_temp.issue_test(digest text) returns jsonb language sql as $$
  select public.manage_invitations('62000000-0000-4000-8000-000000000001','62000000-0000-4000-8000-000000000002','issue',
    jsonb_build_object('revision',0,'batch','synthetic','rows',jsonb_build_array(
      jsonb_build_object('name','A','passes',1,'sealed',repeat('x',95),'digest',repeat('6',64)),
      jsonb_build_object('name','B','passes',2,'sealed',repeat('y',95),'digest',digest))));
$$;
set local role service_role;
select is(manage_invitations('62000000-0000-4000-8000-000000000003','62000000-0000-4000-8000-000000000002','list','{}'),'"denied"'::jsonb,'operator denied');
select is(pg_temp.issue_test(repeat('6',64)),'"collision"'::jsonb,'collision detected');
select is((select count(*) from invitations where event_id='62000000-0000-4000-8000-000000000001'),0::bigint,'no partial writes');
select is(pg_temp.issue_test(repeat('7',64)),'"saved"'::jsonb,'authorized batch');
select is(pg_temp.issue_test(repeat('8',64)),'"stale"'::jsonb,'stale preview rejected');
reset role;
select is((select count(*) from invitation_operations where event_id='62000000-0000-4000-8000-000000000001'),1::bigint,'one audit record');
update event_admins set role='admin' where event_id='62000000-0000-4000-8000-000000000003';
select is(manage_invitations('62000000-0000-4000-8000-000000000003','62000000-0000-4000-8000-000000000002','revoke',
  jsonb_build_object('revision',0,'id',(select id from invitations where event_id='62000000-0000-4000-8000-000000000001' limit 1))),
  '"denied"'::jsonb,'invitation must belong to authorized event');
select * from finish();
rollback;
