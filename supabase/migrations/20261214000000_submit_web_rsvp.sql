-- No existing event is enabled by a migration.
alter table public.events add column web_rsvp_policy text not null default 'disabled'
  check (web_rsvp_policy in ('disabled', 'once', 'editable'));

-- The caller cannot supply the transaction clock. Null deadlines fail closed.
create function public.rsvp_open(deadline timestamptz, checked_at timestamptz)
returns boolean language sql immutable set search_path = ''
as $$ select coalesce(checked_at < deadline, false) $$;

revoke all on function public.rsvp_open(timestamptz, timestamptz) from public, anon, authenticated;
grant execute on function public.rsvp_open(timestamptz, timestamptz) to service_role;

create function public.submit_web_rsvp(
  p_event_id uuid, p_token_hash text, p_status public.rsvp_status,
  p_attendee_count integer, p_expected_version integer
)
returns jsonb language plpgsql security invoker set search_path = ''
as $$
declare
  event_row public.events%rowtype;
  invitation public.invitations%rowtype;
  prior public.rsvps%rowtype;
  saved public.rsvps%rowtype;
  checked_at timestamptz;
begin
  select * into event_row from public.events where id = p_event_id for share;
  if not found then return '"invalid"'::jsonb; end if;

  select * into invitation from public.invitations
    where event_id = p_event_id and token_hash = p_token_hash and active for update;
  if not found then return '"invalid"'::jsonb; end if;

  select * into prior from public.rsvps where invitation_id = invitation.id for update;
  checked_at := clock_timestamp();
  if event_row.invitation_expires_at is null or checked_at >= event_row.invitation_expires_at then
    return '"invalid"'::jsonb;
  end if;
  if event_row.web_rsvp_policy = 'disabled' or not public.rsvp_open(event_row.rsvp_deadline_at, checked_at) then
    return '"closed"'::jsonb;
  end if;

  if p_expected_version is null or p_expected_version < 0 or p_attendee_count is null or
     p_status is null or p_status = 'pending' or
     (p_status = 'confirmed' and p_attendee_count not between 1 and invitation.reserved_passes) or
     (p_status = 'declined' and p_attendee_count <> 0) then
    return '"capacity"'::jsonb;
  end if;

  -- A retry can only replay the current result or the immediately preceding write.
  if prior.source = 'web' and prior.status = p_status and prior.attendee_count = p_attendee_count
     and p_expected_version in (prior.version, prior.version - 1) then
    saved := prior;
  else
    if p_expected_version <> coalesce(prior.version, 0)
       or (prior.status <> 'pending' and (prior.source <> 'web' or event_row.web_rsvp_policy <> 'editable')) then
      return '"conflict"'::jsonb;
    end if;

    insert into public.rsvps (invitation_id, status, attendee_count, source, updated_at, version)
      values (invitation.id, p_status, p_attendee_count, 'web', checked_at, p_expected_version + 1)
      on conflict (invitation_id) do update set
        status = excluded.status, attendee_count = excluded.attendee_count, source = excluded.source,
        updated_at = excluded.updated_at, version = excluded.version
      where rsvps.version = p_expected_version
      returning * into saved;
    if not found then return '"conflict"'::jsonb; end if;

    insert into public.rsvp_history (invitation_id, old_status, old_count, new_status, new_count, source, created_at)
      values (invitation.id, prior.status, prior.attendee_count, saved.status, saved.attendee_count, 'web', checked_at);
  end if;

  return jsonb_build_object('status', saved.status, 'attendeeCount', saved.attendee_count,
                            'version', saved.version, 'updatedAt', saved.updated_at);
end;
$$;

revoke all on function public.submit_web_rsvp(uuid, text, public.rsvp_status, integer, integer)
  from public, anon, authenticated;
grant execute on function public.submit_web_rsvp(uuid, text, public.rsvp_status, integer, integer)
  to service_role;
