begin;
create extension if not exists pgtap with schema extensions;
set local search_path = public, extensions;
select plan(11);
select ok(not has_function_privilege(r,'public.attendance_snapshot(uuid,uuid,boolean)','EXECUTE'),r || ' denied')
  from unnest(array['anon','authenticated']) r;

-- Synthetic data only.
insert into auth.users(id) values ('63000000-0000-4000-8000-000000000002'),('63000000-0000-4000-8000-000000000003');
insert into events(id,slug,couple_display_name,rsvp_deadline_at,invitation_expires_at,web_rsvp_policy)
values ('63000000-0000-4000-8000-000000000001','attendance-demo','Ejemplo',now()+interval '1 hour',now()+interval '2 hours','editable');
insert into event_admins(event_id,user_id,role) values
('63000000-0000-4000-8000-000000000001','63000000-0000-4000-8000-000000000002','admin'),('63000000-0000-4000-8000-000000000001','63000000-0000-4000-8000-000000000003','operator');
insert into invitations(id,event_id,display_name,reserved_passes,token_hash) values
('63000000-0000-4000-8000-000000000004','63000000-0000-4000-8000-000000000001','A',4,repeat('a1',32)),
('63000000-0000-4000-8000-000000000005','63000000-0000-4000-8000-000000000001','B',2,repeat('b1',32));
set local role service_role;
select is(attendance_snapshot('63000000-0000-4000-8000-000000000001','63000000-0000-4000-8000-000000000003',true),null::jsonb,'operator cannot export');
select is(attendance_snapshot('63000000-0000-4000-8000-000000000005','63000000-0000-4000-8000-000000000002',false),null::jsonb,'no other event');
select is(submit_web_rsvp('63000000-0000-4000-8000-000000000001',repeat('a1',32),'confirmed',2,0)->>'version','1','web');
select is(record_whatsapp_rsvp('63000000-0000-4000-8000-000000000001','63000000-0000-4000-8000-000000000004','63000000-0000-4000-8000-000000000003','confirmed',3,1,'record'),'"invalid"'::jsonb,'legacy operator cannot record');
select is(record_whatsapp_rsvp('63000000-0000-4000-8000-000000000001','63000000-0000-4000-8000-000000000004','63000000-0000-4000-8000-000000000002','confirmed',3,1,'record'),'"review_required"'::jsonb,'pending proposal');
select is(attendance_snapshot('63000000-0000-4000-8000-000000000001','63000000-0000-4000-8000-000000000003',false),null::jsonb,'operator cannot read report');
select is(jsonb_array_length(attendance_snapshot('63000000-0000-4000-8000-000000000001','63000000-0000-4000-8000-000000000002',false)->'groups'),2,'one row per group');
select is((select sum((item->>'count')::integer) from jsonb_array_elements(attendance_snapshot('63000000-0000-4000-8000-000000000001','63000000-0000-4000-8000-000000000002',true)->'groups') item),
  (select sum(attendee_count) from rsvps where invitation_id in ('63000000-0000-4000-8000-000000000004','63000000-0000-4000-8000-000000000005')),'people match current RSVP');
select is((select sum((item->>'passes')::integer) from jsonb_array_elements(attendance_snapshot('63000000-0000-4000-8000-000000000001','63000000-0000-4000-8000-000000000002',true)->'groups') item),
  (select sum(reserved_passes) from invitations where event_id='63000000-0000-4000-8000-000000000001'),'passes match invitations');
select * from finish();
rollback;
