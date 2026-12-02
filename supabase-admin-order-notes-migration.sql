-- Apply to the current business project bjlimqtrkdokmjpdcraa.
begin;

create table if not exists public.admin_order_notes (
  order_id uuid primary key references public.orders(id) on delete cascade,
  note text not null default '' check (char_length(note) <= 1000),
  revision uuid not null default gen_random_uuid()
);

alter table public.admin_order_notes enable row level security;
revoke all on public.admin_order_notes from public, anon, authenticated, service_role;
grant select, insert, update on public.admin_order_notes to authenticated;

do $migration$
begin
  if not exists (
    select 1 from pg_policies
    where schemaname = 'public' and tablename = 'admin_order_notes' and policyname = 'admins access order notes'
  ) then
    create policy "admins access order notes" on public.admin_order_notes
    for all to authenticated
    using ((select public.current_user_role()) = 'admin')
    with check ((select public.current_user_role()) = 'admin');
  end if;
end;
$migration$;

notify pgrst, 'reload schema';
commit;
