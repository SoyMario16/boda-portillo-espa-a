create type public.rsvp_status as enum ('pending', 'confirmed', 'declined');
create type public.rsvp_source as enum ('web', 'whatsapp', 'admin');
create type public.event_admin_role as enum ('admin', 'operator');

create table public.events (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (btrim(slug) <> ''),
  couple_display_name text not null check (btrim(couple_display_name) <> ''),
  starts_at timestamptz,
  timezone text not null default 'America/Guatemala' check (btrim(timezone) <> ''),
  rsvp_deadline_at timestamptz,
  invitation_expires_at timestamptz,
  constraint events_deadline_before_start check (rsvp_deadline_at <= starts_at),
  constraint events_deadline_before_expiry check (rsvp_deadline_at <= invitation_expires_at)
);

create table public.invitations (
  id uuid primary key default gen_random_uuid(),
  event_id uuid not null references public.events (id) on delete cascade,
  display_name text not null check (btrim(display_name) <> ''),
  reserved_passes integer not null check (reserved_passes > 0),
  token_hash text not null unique check (token_hash ~ '^[0-9a-f]{64}$'),
  active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index invitations_event_id_idx on public.invitations (event_id);

create table public.rsvps (
  invitation_id uuid primary key references public.invitations (id) on delete cascade,
  status public.rsvp_status not null default 'pending',
  attendee_count integer,
  source public.rsvp_source not null,
  updated_at timestamptz not null default now(),
  version integer not null default 1 check (version > 0),
  constraint rsvps_valid_count check (
    (status = 'pending' and attendee_count is null)
    or (status = 'confirmed' and attendee_count is not null and attendee_count > 0)
    or (status = 'declined' and attendee_count is not distinct from 0)
  )
);

create table public.rsvp_history (
  id uuid primary key default gen_random_uuid(),
  invitation_id uuid not null references public.invitations (id) on delete cascade,
  old_status public.rsvp_status,
  new_status public.rsvp_status not null,
  old_count integer,
  new_count integer,
  source public.rsvp_source not null,
  actor_id uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now(),
  constraint rsvp_history_valid_old_count check (
    case old_status
      when 'pending' then old_count is null
      when 'confirmed' then old_count is not null and old_count > 0
      when 'declined' then old_count is not distinct from 0
      else old_count is null
    end
  ),
  constraint rsvp_history_valid_new_count check (
    (new_status = 'pending' and new_count is null)
    or (new_status = 'confirmed' and new_count is not null and new_count > 0)
    or (new_status = 'declined' and new_count is not distinct from 0)
  )
);

create index rsvp_history_invitation_id_idx on public.rsvp_history (invitation_id);
create index rsvp_history_actor_id_idx on public.rsvp_history (actor_id);

create table public.event_admins (
  event_id uuid not null references public.events (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  role public.event_admin_role not null,
  primary key (event_id, user_id)
);

create index event_admins_user_id_idx on public.event_admins (user_id);

create schema wedding_private;
revoke all on schema wedding_private from public, anon, authenticated, service_role;

create function wedding_private.enforce_rsvp_limit()
returns trigger
language plpgsql
set search_path = ''
as $$
declare
  pass_limit integer;
begin
  if new.status = 'confirmed' then
    -- Serialize both writes on the invitation. A new row version also prevents
    -- a concurrent capacity reduction from committing against an older snapshot.
    update public.invitations
    set updated_at = updated_at
    where id = new.invitation_id
    returning reserved_passes into pass_limit;

    if new.attendee_count > pass_limit then
      raise exception using
        errcode = '23514', constraint = 'rsvps_attendee_limit',
        message = 'Confirmed RSVP exceeds reserved passes';
    end if;
  end if;

  return new;
end;
$$;

create function wedding_private.enforce_invitation_limit()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if exists (
    select from public.rsvps
    where invitation_id = new.id
      and status = 'confirmed'
      and attendee_count > new.reserved_passes
  ) then
    raise exception using
      errcode = '23514', constraint = 'invitations_confirmed_attendee_limit',
      message = 'Reserved passes cannot be lower than the confirmed RSVP';
  end if;

  return new;
end;
$$;

revoke all on all functions in schema wedding_private from public, anon, authenticated, service_role;

create trigger rsvps_enforce_attendee_limit
before insert or update of invitation_id, status, attendee_count on public.rsvps
for each row execute function wedding_private.enforce_rsvp_limit();

create trigger invitations_enforce_confirmed_attendee_limit
before update of reserved_passes on public.invitations
for each row when (new.reserved_passes < old.reserved_passes)
execute function wedding_private.enforce_invitation_limit();
