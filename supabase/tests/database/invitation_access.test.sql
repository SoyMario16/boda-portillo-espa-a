begin;
set local search_path = public, extensions;
create extension if not exists pgtap with schema extensions;
select plan(8);

select ok(not has_schema_privilege('service_role', 'wedding_private', 'USAGE'),
  'the server role cannot access private tables directly');
select ok(not has_function_privilege('anon', 'public.resolve_invitation(uuid, text)', 'EXECUTE'),
  'anon cannot resolve by hash');
select ok(not has_function_privilege('authenticated', 'public.rotate_invitation_token(uuid,uuid,text,text)', 'EXECUTE'),
  'authenticated cannot rotate a token directly');
select ok(not has_function_privilege('anon', 'public.consume_invitation_access(text)', 'EXECUTE'),
  'anon cannot write counters directly');
select ok(not has_function_privilege('authenticated', 'public.consume_invitation_access(text)', 'EXECUTE'),
  'authenticated cannot write counters directly');

insert into wedding_private.invitation_access_limits (client_key, window_start, attempts)
values (repeat('1', 64), date_trunc('minute', statement_timestamp()) - interval '2 hours', 30);

set local role service_role;
select is((
  select count(*) from generate_series(1, 31) where public.consume_invitation_access(repeat('1', 64))
), 30::bigint, 'one client has exactly 30 attempts in a fixed window');
select ok(public.consume_invitation_access(repeat('2', 64)), 'another client has an independent allowance');
reset role;

select is((
  select count(*) from wedding_private.invitation_access_limits
  where window_start < date_trunc('minute', statement_timestamp()) - interval '1 hour'
), 0::bigint, 'requests clean up expired windows');

select * from finish();
rollback;
