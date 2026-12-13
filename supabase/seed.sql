-- Synthetic fixtures for local development and automated tests.
insert into public.events (id, slug, couple_display_name, starts_at, rsvp_deadline_at, invitation_expires_at)
values (
  '00000000-0000-4000-8000-000000000001', 'evento-demo', 'Pareja ficticia',
  '2030-02-02T23:00:00Z', '2030-01-28T06:00:00Z', '2030-02-03T06:00:00Z'
);

insert into public.invitations (id, event_id, display_name, reserved_passes, token_hash)
values
  ('00000000-0000-4000-8000-000000000011', '00000000-0000-4000-8000-000000000001',
   'Familia ficticia A', 2, repeat('1', 64)),
  ('00000000-0000-4000-8000-000000000012', '00000000-0000-4000-8000-000000000001',
   'Familia ficticia B', 4, repeat('2', 64));
