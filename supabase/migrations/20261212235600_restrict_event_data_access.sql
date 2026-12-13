alter table public.events enable row level security;
alter table public.invitations enable row level security;
alter table public.rsvps enable row level security;
alter table public.rsvp_history enable row level security;
alter table public.event_admins enable row level security;

revoke all on public.events, public.invitations, public.rsvps, public.rsvp_history, public.event_admins
from public, anon, authenticated, service_role;

grant select on public.events, public.rsvps, public.rsvp_history, public.event_admins to authenticated;
grant select (id, event_id, display_name, reserved_passes, active, created_at, updated_at)
on public.invitations to authenticated;

grant select, insert, update on public.events, public.invitations, public.rsvps to service_role;
grant select, insert on public.rsvp_history to service_role;
grant select on public.event_admins to service_role;

create policy event_admins_read_own_memberships on public.event_admins
for select to authenticated using (user_id = (select auth.uid()));

create policy events_read_assigned on public.events
for select to authenticated using (
  exists (select from public.event_admins where event_id = events.id)
);

create policy invitations_read_assigned on public.invitations
for select to authenticated using (
  exists (select from public.event_admins where event_id = invitations.event_id)
);

create policy rsvps_read_assigned on public.rsvps
for select to authenticated using (
  exists (select from public.invitations where id = rsvps.invitation_id)
);

create policy rsvp_history_read_administered on public.rsvp_history
for select to authenticated using (
  exists (
    select from public.invitations
    join public.event_admins using (event_id)
    where invitations.id = rsvp_history.invitation_id and event_admins.role = 'admin'
  )
);
