-- =====================================================================
-- Lock down consultant claim requests.
--
-- Safe to run more than once. Paste this whole file into the Supabase
-- SQL Editor and run it. It does not depend on the language-study files.
--
-- Before this file, public.consultant_claims had row level security
-- turned off, and anon/authenticated could read, change, and delete
-- every claim (name, email, phone, and message). An old insert policy
-- ("Allow public claim submissions") also allowed any insert.
--
-- After this file:
--   * A signed-in consultant or admin can submit a pending claim only
--     for themselves (claimant_id must be their user id).
--   * That person can read only their own claims. The claim form needs
--     this so it can show their status and read the new row back.
--   * Visitors cannot read, update, or delete claims.
--   * Approving, rejecting, and listing every claim is done by the
--     website server with the service role, which bypasses these rules.
--     The same server reads only the consultant id of approved claims
--     so claimed profiles stay hidden. There is no public select.
-- =====================================================================

do $preflight$
begin
  if to_regclass('public.consultant_claims') is null then
    raise exception 'public.consultant_claims does not exist.';
  end if;

  if to_regprocedure('auth.uid()') is null then
    raise exception 'auth.uid() does not exist.';
  end if;

  if to_regclass('public.profiles') is null then
    raise exception 'public.profiles does not exist.';
  end if;

  if not exists (
    select 1
    from information_schema.columns
    where table_schema = 'public'
      and table_name = 'consultant_claims'
      and column_name = 'claimant_id'
      and udt_name = 'uuid'
  ) then
    raise exception 'public.consultant_claims.claimant_id must be a uuid column.';
  end if;

  if not exists (
    select 1
    from information_schema.columns
    where table_schema = 'public'
      and table_name = 'consultant_claims'
      and column_name = 'status'
  ) then
    raise exception 'public.consultant_claims.status does not exist.';
  end if;

  if not exists (
    select 1
    from information_schema.columns
    where table_schema = 'public'
      and table_name = 'profiles'
      and column_name = 'role'
  ) then
    raise exception 'public.profiles.role does not exist.';
  end if;
end
$preflight$;

alter table public.consultant_claims enable row level security;

comment on table public.consultant_claims is
  'Claim requests for consultant profiles. Consultants and admins may insert a pending claim for themselves and read their own rows. No public read, update, or delete.';

-- Remove every existing policy, including "Allow public claim submissions"
-- (WITH CHECK true for every role). Then recreate only the two below.
do $drop_policies$
declare
  policy_name text;
begin
  for policy_name in
    select pol.polname
    from pg_policy pol
    join pg_class cls on cls.oid = pol.polrelid
    join pg_namespace nsp on nsp.oid = cls.relnamespace
    where nsp.nspname = 'public'
      and cls.relname = 'consultant_claims'
  loop
    execute format(
      'drop policy if exists %I on public.consultant_claims',
      policy_name
    );
  end loop;
end
$drop_policies$;

-- (select auth.uid()) is evaluated once per query, not once per row.
create policy consultant_claims_select_own
  on public.consultant_claims
  for select
  to authenticated
  using (claimant_id = (select auth.uid()));

create policy consultant_claims_insert_own
  on public.consultant_claims
  for insert
  to authenticated
  with check (
    claimant_id = (select auth.uid())
    and status = 'pending'
    and exists (
      select 1
      from public.profiles
      where id = (select auth.uid())
        and role in ('consultant', 'admin')
    )
  );

create index if not exists consultant_claims_claimant_id_idx
  on public.consultant_claims (claimant_id);

grant usage on schema public to anon, authenticated, service_role;

revoke all on table public.consultant_claims from public;
revoke all on table public.consultant_claims from anon;
revoke all on table public.consultant_claims from authenticated;

-- SELECT is required so the claim form can read its own new row back.
grant select, insert on table public.consultant_claims to authenticated;
grant all on table public.consultant_claims to service_role;

notify pgrst, 'reload schema';
