-- Preserve legacy memberships for audit without granting them new privileges.
create policy require_admin_membership on public.event_admins
as restrictive for select to authenticated using (role = 'admin');

-- Keep the shared RSVP transaction and its existing grants.
create or replace function public.apply_rsvp(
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
                      and user_id = p_actor_id and role = 'admin') then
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

-- One snapshot per event. Proposals and history never multiply attendance rows.
create or replace function public.attendance_snapshot(p_event uuid, p_actor uuid, p_export boolean)
returns jsonb language sql stable security invoker set search_path = ''
as $$
  select jsonb_build_object(
    'open', coalesce(e.invitation_expires_at > statement_timestamp()
      and e.web_rsvp_policy <> 'disabled'
      and public.rsvp_open(e.rsvp_deadline_at, statement_timestamp()), false),
    'groups', coalesce((
      select jsonb_agg(jsonb_build_object(
        'id', i.id, 'name', i.display_name, 'passes', i.reserved_passes, 'active', i.active,
        'status', coalesce(r.status, 'pending'), 'count', coalesce(r.attendee_count, 0),
        'version', coalesce(r.version, 0), 'source', r.source,
        'reviews', coalesce((
          select jsonb_agg(jsonb_build_object('count', q.proposed_count, 'version', q.expected_version)
            order by q.requested_at)
          from public.rsvp_reviews q where q.invitation_id = i.id
        ), '[]'::jsonb),
        'history', case when not p_export then coalesce((
          select jsonb_agg(jsonb_build_object(
            'at', h.created_at, 'source', h.source, 'actor', left(h.actor_id::text, 8),
            'before', h.old_count, 'after', h.new_count
          ) order by h.created_at desc, h.id)
          from public.rsvp_history h where h.invitation_id = i.id
        ), '[]'::jsonb) end
      ) order by i.display_name, i.id)
      from public.invitations i left join public.rsvps r on r.invitation_id = i.id
      where i.event_id = e.id
    ), '[]'::jsonb)
  )
  from public.events e join public.event_admins a on a.event_id = e.id
  where e.id = p_event and a.user_id = p_actor
    and a.role = 'admin';
$$;
