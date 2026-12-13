create table wedding_private.invitation_access_limits (
  client_key text not null check (client_key ~ '^[0-9a-f]{64}$'),
  window_start timestamptz not null,
  attempts integer not null check (attempts between 1 and 30),
  primary key (client_key, window_start)
);

create index invitation_access_limits_window_idx
on wedding_private.invitation_access_limits (window_start);

alter table wedding_private.invitation_access_limits enable row level security;
revoke all on wedding_private.invitation_access_limits from public, anon, authenticated, service_role;

create function public.consume_invitation_access(p_client_key text)
returns boolean
language plpgsql security definer
set search_path = ''
as $$
declare
  current_window timestamptz := date_trunc('minute', statement_timestamp());
begin
  -- Clean up old windows in bounded batches without locking current counters.
  delete from wedding_private.invitation_access_limits as limits
  where (client_key, window_start) in (
    select expired.client_key, expired.window_start
    from wedding_private.invitation_access_limits as expired
    where expired.window_start < current_window - interval '1 hour'
    order by expired.window_start
    limit 64
    for update skip locked
  );

  insert into wedding_private.invitation_access_limits as limits (client_key, window_start, attempts)
  values (p_client_key, current_window, 1)
  on conflict (client_key, window_start) do update
    set attempts = limits.attempts + 1
    where limits.attempts < 30;

  return found;
end;
$$;

create function public.resolve_invitation(p_event_id uuid, p_token_hash text)
returns table (display_name text, reserved_passes integer)
language sql stable
set search_path = ''
as $$
  select invitation.display_name, invitation.reserved_passes
  from public.invitations as invitation
  join public.events as event on event.id = invitation.event_id
  where invitation.token_hash = p_token_hash
    and invitation.event_id = p_event_id
    and invitation.active
    and event.invitation_expires_at > statement_timestamp();
$$;

create function public.rotate_invitation_token(
  p_event_id uuid,
  p_invitation_id uuid,
  p_expected_hash text,
  p_new_hash text
)
returns boolean
language sql
set search_path = ''
as $$
  with rotated as (
    update public.invitations
    set token_hash = p_new_hash, updated_at = statement_timestamp()
    where event_id = p_event_id
      and id = p_invitation_id
      and active
      and token_hash = p_expected_hash
      and token_hash <> p_new_hash
    returning id
  )
  select exists (select from rotated);
$$;

revoke all on function public.consume_invitation_access(text),
  public.resolve_invitation(uuid, text),
  public.rotate_invitation_token(uuid, uuid, text, text)
from public, anon, authenticated, service_role;

grant execute on function public.consume_invitation_access(text),
  public.resolve_invitation(uuid, text),
  public.rotate_invitation_token(uuid, uuid, text, text)
to service_role;
