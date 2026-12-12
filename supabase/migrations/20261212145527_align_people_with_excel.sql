-- Excel `기초` 시트의 담당자 목록을 별도 업무 엔터티로 관리한다.
-- 기존 `staffs`는 행사 일정에 배정되는 행사 인력으로 유지한다.
create table if not exists daesan.internal_coordinators (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  source_sheet text not null default '기초',
  source_row_number integer unique,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

insert into daesan.internal_coordinators (name, source_sheet, source_row_number)
values
  ('심소망', '기초', 9),
  ('김현민', '기초', 10),
  ('박득선', '기초', 11),
  ('김원재', '기초', 12),
  ('김학선', '기초', 13)
on conflict (name) do update
set source_sheet = excluded.source_sheet,
    source_row_number = excluded.source_row_number,
    is_active = true,
    updated_at = now();

alter table daesan.internal_coordinators enable row level security;

revoke all on daesan.internal_coordinators from public, anon, authenticated;

drop policy if exists "admins_manage_internal_coordinators" on daesan.internal_coordinators;
create policy "admins_manage_internal_coordinators"
on daesan.internal_coordinators for all to authenticated
using ((select private.is_admin()))
with check ((select private.is_admin()));

grant select on daesan.internal_coordinators to authenticated;

notify pgrst, 'reload schema';
