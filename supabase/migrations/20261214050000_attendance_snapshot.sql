-- One snapshot per event. Proposals and history never multiply attendance rows.
create function public.attendance_snapshot(p_event uuid, p_actor uuid, p_export boolean)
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
        'history', case when a.role = 'admin' and not p_export then coalesce((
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
    and (a.role = 'admin' or (a.role = 'operator' and not p_export));
$$;
revoke all on function public.attendance_snapshot(uuid,uuid,boolean) from public,anon,authenticated;
grant execute on function public.attendance_snapshot(uuid,uuid,boolean) to service_role;
