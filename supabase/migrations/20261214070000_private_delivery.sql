-- Only the server has the separate encryption key. Never store plaintext URLs.
create table wedding_private.delivery_secrets (
  invitation_id uuid primary key references public.invitations on delete cascade,
  sealed text not null check (sealed ~ '^[A-Za-z0-9_-]{95}$')
);
alter table wedding_private.delivery_secrets enable row level security;
revoke all on wedding_private.delivery_secrets from public, anon, authenticated, service_role;

create function wedding_private.clear_delivery() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  delete from wedding_private.delivery_secrets where invitation_id = new.id;
  return new;
end;
$$;
revoke all on function wedding_private.clear_delivery() from public, anon, authenticated, service_role;
create trigger invalidate_delivery after update of active,token_hash on public.invitations
for each row when (not new.active or new.token_hash <> old.token_hash)
execute function wedding_private.clear_delivery();

-- Keep 6.2 validation, authorization, locking and audit inside the same transaction.
alter function public.manage_invitations(uuid,uuid,text,jsonb) set schema wedding_private;
revoke all on function wedding_private.manage_invitations(uuid,uuid,text,jsonb) from service_role;

create function public.manage_invitations(p_event uuid, p_actor uuid, p_action text, p_input jsonb)
returns jsonb language plpgsql security definer set search_path = ''
as $$
declare
  result jsonb;
  item jsonb;
  rev bigint;
  missing integer;
begin
  if p_action in ('delivery','initialize') then
    result := wedding_private.manage_invitations(p_event,p_actor,'list','{}');
    if result = '"denied"'::jsonb then return result; end if;
    if not exists (select from public.events where id=p_event and invitation_expires_at > clock_timestamp())
      then return '"expired"'::jsonb; end if;
    rev := (result->>'revision')::bigint;
    if p_action='delivery' then
      return jsonb_build_object('revision',rev,'rows',coalesce((
        select jsonb_agg(jsonb_build_object('id',i.id,'name',i.display_name,'passes',i.reserved_passes,
          'digest',i.token_hash,'sealed',s.sealed) order by i.display_name,i.id)
        from public.invitations i left join wedding_private.delivery_secrets s on s.invitation_id=i.id
        where i.event_id=p_event and i.active
      ),'[]'::jsonb));
    end if;
    if (p_input->>'revision')::bigint is distinct from rev or p_input->'confirmed' is distinct from 'true'::jsonb
      then return '"stale"'::jsonb; end if;
    select count(*) into missing from public.invitations i where i.event_id=p_event and i.active
      and not exists (select from wedding_private.delivery_secrets s where s.invitation_id=i.id);
    if missing=0 or jsonb_array_length(p_input->'rows') is distinct from missing then return '"stale"'::jsonb; end if;
    for item in select value from jsonb_array_elements(p_input->'rows') loop
      perform 1 from public.invitations i where i.event_id=p_event and i.active and i.id=(item->>'id')::uuid
        and i.token_hash=item->>'previous'
        and not exists (select from wedding_private.delivery_secrets s where s.invitation_id=i.id) for update;
      if not found then raise exception using errcode='P0062'; end if;
      result := wedding_private.manage_invitations(p_event,p_actor,'reissue',item || jsonb_build_object('revision',rev));
      if result <> '"saved"'::jsonb then raise exception using errcode='P0062'; end if;
      insert into wedding_private.delivery_secrets values ((item->>'id')::uuid,item->>'sealed');
      rev := rev + 1;
    end loop;
    return '"saved"'::jsonb;
  end if;

  result := wedding_private.manage_invitations(p_event,p_actor,p_action,p_input);
  if result = '"saved"'::jsonb and p_action in ('issue','reissue') then
    insert into wedding_private.delivery_secrets(invitation_id,sealed)
      select i.id,x.sealed from jsonb_to_recordset(
        case when p_action='issue' then p_input->'rows' else jsonb_build_array(p_input) end
      ) as x(digest text,sealed text)
      join public.invitations i on i.token_hash=x.digest and i.event_id=p_event;
  end if;
  return result;
exception when sqlstate 'P0062' then return '"stale"'::jsonb;
end;
$$;
revoke all on function public.manage_invitations(uuid,uuid,text,jsonb) from public,anon,authenticated;
grant execute on function public.manage_invitations(uuid,uuid,text,jsonb) to service_role;
