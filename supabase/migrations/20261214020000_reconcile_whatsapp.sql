-- A proposal is not attendance. Only rsvps contributes to totals.
create table public.rsvp_reviews (
  invitation_id uuid not null references public.invitations(id) on delete cascade,
  proposed_count integer not null check (proposed_count >= 0),
  expected_version integer not null check (expected_version > 0),
  requested_by uuid references auth.users(id) on delete set null,
  requested_at timestamptz not null default now(),
  primary key (invitation_id, proposed_count)
);
alter table public.rsvp_reviews enable row level security;
revoke all on public.rsvp_reviews from public, anon, authenticated, service_role;
grant select, insert, update, delete on public.rsvp_reviews to service_role;

create function public.apply_rsvp(
  p_event_id uuid, p_token_hash text, p_status public.rsvp_status,
  p_attendee_count integer, p_expected_version integer,
  p_invitation_id uuid, p_actor_id uuid, p_action text
)
returns jsonb language plpgsql security invoker set search_path = ''
as $$
declare
  event_row public.events%rowtype;
  invitation public.invitations%rowtype;
  prior public.rsvps%rowtype;
  saved public.rsvps%rowtype;
  checked_at timestamptz;
  manual boolean := p_invitation_id is not null;
  channel public.rsvp_source := case when manual then 'whatsapp' else 'web' end;
begin
  select * into event_row from public.events where id = p_event_id for share;
  if not found then return '"invalid"'::jsonb; end if;

  if manual then
    if p_token_hash is not null or p_action is null or p_action not in ('record','keep','verified_replace')
       or not exists (select from public.event_admins where event_id = p_event_id
                      and user_id = p_actor_id and role in ('operator','admin')) then
      return '"invalid"'::jsonb;
    end if;
  elsif p_actor_id is not null or p_action is not null then
    return '"invalid"'::jsonb;
  end if;

  select * into invitation from public.invitations
    where event_id = p_event_id and active
      and case when manual then id = p_invitation_id else token_hash = p_token_hash end
    for update;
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

  -- A duplicate from either channel preserves the original source and version.
  if (manual or prior.source = 'web') and prior.status = p_status and prior.attendee_count = p_attendee_count
     and p_expected_version in (prior.version, prior.version - 1) then
    saved := prior;
  else
    if p_expected_version <> coalesce(prior.version, 0) then return '"conflict"'::jsonb; end if;

    if manual and prior.status <> 'pending' then
      if p_action = 'record' then
        insert into public.rsvp_reviews (invitation_id, proposed_count, expected_version, requested_by)
          values (invitation.id, p_attendee_count, prior.version, p_actor_id)
          on conflict (invitation_id, proposed_count) do update
            set expected_version = excluded.expected_version, requested_by = excluded.requested_by,
                requested_at = checked_at
            where rsvp_reviews.expected_version <> excluded.expected_version;
        return '"review_required"'::jsonb;
      end if;
      -- An explicit decision must refer to the exact proposal and the current version.
      delete from public.rsvp_reviews
        where invitation_id = invitation.id and expected_version = prior.version
          and proposed_count = p_attendee_count;
      if not found then return '"conflict"'::jsonb; end if;
      if p_action = 'keep' then return '"kept"'::jsonb; end if;
    elsif manual and p_action <> 'record' then
      return '"conflict"'::jsonb;
    elsif not manual and prior.status <> 'pending'
          and (prior.source <> 'web' or event_row.web_rsvp_policy <> 'editable') then
      return '"conflict"'::jsonb;
    end if;

    insert into public.rsvps (invitation_id, status, attendee_count, source, updated_at, version)
      values (invitation.id, p_status, p_attendee_count, channel, checked_at, p_expected_version + 1)
      on conflict (invitation_id) do update set
        status = excluded.status, attendee_count = excluded.attendee_count, source = excluded.source,
        updated_at = excluded.updated_at, version = excluded.version
      where rsvps.version = p_expected_version
      returning * into saved;
    if not found then return '"conflict"'::jsonb; end if;

    insert into public.rsvp_history (invitation_id, old_status, old_count, new_status, new_count, source, actor_id, created_at)
      values (invitation.id, prior.status, prior.attendee_count, saved.status, saved.attendee_count, channel, p_actor_id, checked_at);
  end if;

  -- A newer web reply may itself satisfy a pending proposal.
  delete from public.rsvp_reviews where invitation_id = invitation.id and proposed_count = saved.attendee_count;
  return jsonb_build_object('status', saved.status, 'attendeeCount', saved.attendee_count,
                            'version', saved.version, 'updatedAt', saved.updated_at);
end;
$$;


revoke all on function public.apply_rsvp(uuid,text,public.rsvp_status,integer,integer,uuid,uuid,text)
  from public, anon, authenticated;
grant execute on function public.apply_rsvp(uuid,text,public.rsvp_status,integer,integer,uuid,uuid,text)
  to service_role;

create or replace function public.submit_web_rsvp(
  p_event_id uuid, p_token_hash text, p_status public.rsvp_status,
  p_attendee_count integer, p_expected_version integer
)
returns jsonb language sql security invoker set search_path = ''
as $$
  select public.apply_rsvp(p_event_id,p_token_hash,p_status,p_attendee_count,p_expected_version,null,null,null);
$$;

create function public.record_whatsapp_rsvp(
  p_event_id uuid, p_invitation_id uuid, p_actor_id uuid, p_status public.rsvp_status,
  p_attendee_count integer, p_expected_version integer, p_action text
)
returns jsonb language sql security invoker set search_path = ''
as $$
  select public.apply_rsvp(p_event_id,null,p_status,p_attendee_count,p_expected_version,
                           p_invitation_id,p_actor_id,p_action);
$$;

revoke all on function public.record_whatsapp_rsvp(uuid,uuid,uuid,public.rsvp_status,integer,integer,text)
  from public, anon, authenticated;
grant execute on function public.record_whatsapp_rsvp(uuid,uuid,uuid,public.rsvp_status,integer,integer,text)
  to service_role;
