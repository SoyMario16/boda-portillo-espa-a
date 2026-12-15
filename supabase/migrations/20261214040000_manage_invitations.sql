-- Metadata only. The sequence per event serializes previews and retries.
create table public.invitation_operations (
  event_id uuid not null references public.events on delete cascade,
  revision bigint not null,
  actor_id uuid references auth.users on delete set null,
  action text not null check (action in ('issue','edit','revoke','reissue')),
  invitation_id uuid,
  batch_key text,
  affected integer not null,
  created_at timestamptz not null default clock_timestamp(),
  primary key (event_id, revision)
);
alter table public.invitation_operations enable row level security;
revoke all on public.invitation_operations from public, anon, authenticated, service_role;

create function public.manage_invitations(p_event uuid, p_actor uuid, p_action text, p_input jsonb)
-- Lock membership without granting the service role permission to update roles.
returns jsonb language plpgsql security definer set search_path = ''
as $$
declare
  expiry timestamptz;
  rev bigint;
  target public.invitations%rowtype;
  n integer := 1;
begin
  select invitation_expires_at into expiry from public.events where id=p_event for update;
  if not found then return '"denied"'::jsonb; end if;
  perform 1 from public.event_admins where event_id=p_event and user_id=p_actor and role='admin' for share;
  if not found then return '"denied"'::jsonb; end if;
  select coalesce(max(revision),0) into rev from public.invitation_operations where event_id=p_event;
  if p_action='list' then
    return jsonb_build_object('revision',rev,
      'repeated',exists(select from public.invitation_operations where event_id=p_event and batch_key=p_input->>'batch'),
      'groups',coalesce((select jsonb_agg(jsonb_build_object(
        'id',i.id,'name',i.display_name,'passes',i.reserved_passes,'active',i.active,
        'confirmed',coalesce(r.attendee_count,0)) order by i.created_at desc,i.id)
        from public.invitations i left join public.rsvps r on r.invitation_id=i.id
        where i.event_id=p_event),'[]'::jsonb));
  end if;
  if rev is distinct from (p_input->>'revision')::bigint then return '"stale"'::jsonb; end if;
  if p_action in ('issue','reissue') and (expiry is null or expiry <= clock_timestamp()) then
    return '"expired"'::jsonb;
  end if;
  if p_action='issue' then
    n := jsonb_array_length(p_input->'rows');
    if n is null or n not between 1 and 500 or p_input->>'batch' is null then return '"invalid"'::jsonb; end if;
    insert into public.invitations(event_id,display_name,reserved_passes,token_hash)
      select p_event,x.name,x.passes,x.digest from jsonb_to_recordset(p_input->'rows')
        as x(name text, passes integer, digest text);
  elsif p_action in ('edit','revoke','reissue') then
    select * into target from public.invitations
      where id=(p_input->>'id')::uuid and event_id=p_event for update;
    if not found then return '"denied"'::jsonb; end if;
    if p_action='edit' then
      update public.invitations set display_name=p_input->>'name',
        reserved_passes=(p_input->>'passes')::integer, updated_at=clock_timestamp() where id=target.id;
    elsif p_action='revoke' then
      update public.invitations set active=false, updated_at=clock_timestamp() where id=target.id;
    else
      if target.token_hash=p_input->>'digest' then return '"collision"'::jsonb; end if;
      update public.invitations set active=true, token_hash=p_input->>'digest',
        updated_at=clock_timestamp() where id=target.id;
    end if;
  else return '"invalid"'::jsonb;
  end if;
  insert into public.invitation_operations(event_id,revision,actor_id,action,invitation_id,batch_key,affected)
    values(p_event,rev+1,p_actor,p_action,target.id,p_input->>'batch',n);
  return '"saved"'::jsonb;
exception
  when unique_violation then return '"collision"'::jsonb;
  when check_violation then return '"capacity"'::jsonb;
end;
$$;
revoke all on function public.manage_invitations(uuid,uuid,text,jsonb) from public,anon,authenticated;
grant execute on function public.manage_invitations(uuid,uuid,text,jsonb) to service_role;
