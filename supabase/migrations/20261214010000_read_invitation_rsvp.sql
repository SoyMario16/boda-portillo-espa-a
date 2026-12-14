-- One statement snapshot for the guest and their current reply. Keep the original
-- token, event, revocation and expiration checks in resolve_invitation.
create function public.resolve_invitation_with_rsvp(p_event_id uuid, p_token_hash text)
returns table (display_name text, reserved_passes integer, reply jsonb)
language sql stable security invoker set search_path = ''
as $$
  select guest.display_name, guest.reserved_passes,
    case when e.web_rsvp_policy <> 'disabled' then jsonb_build_object(
      'status', coalesce(r.status, 'pending'),
      'attendeeCount', r.attendee_count,
      'version', coalesce(r.version, 0),
      'deadline', e.rsvp_deadline_at,
      'mode', case
        when not public.rsvp_open(e.rsvp_deadline_at, statement_timestamp()) then 'closed'
        when r.status is null or r.status = 'pending' then 'open'
        when r.source = 'web' and e.web_rsvp_policy = 'editable' then 'open'
        else 'locked'
      end
    ) end
  from public.resolve_invitation(p_event_id, p_token_hash) guest
  join public.invitations i on i.event_id = p_event_id and i.token_hash = p_token_hash
  join public.events e on e.id = i.event_id
  left join public.rsvps r on r.invitation_id = i.id;
$$;

revoke all on function public.resolve_invitation_with_rsvp(uuid, text) from public, anon, authenticated;
grant execute on function public.resolve_invitation_with_rsvp(uuid, text) to service_role;
