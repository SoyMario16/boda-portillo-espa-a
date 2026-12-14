-- Restrict membership reads, including the nested policies on event data.
create function wedding_private.active_admin_session()
returns boolean language sql stable security definer set search_path = ''
as $$
  select exists (
    select from auth.sessions s
    where s.user_id = auth.uid() and s.id = (auth.jwt()->>'session_id')::uuid
      and s.created_at > now() - interval '8 hours'
      and (s.not_after is null or s.not_after > now())
      and (auth.jwt()->>'aal' = 'aal2' or not exists (
        select from auth.mfa_factors f where f.user_id = s.user_id and f.status = 'verified'
      ))
  );
$$;
revoke all on function wedding_private.active_admin_session() from public, anon;
grant execute on function wedding_private.active_admin_session() to authenticated;

create policy require_current_session on public.event_admins
as restrictive for select to authenticated
using ((select wedding_private.active_admin_session()));
