-- Chạy toàn bộ tệp này trong Supabase Dashboard > SQL Editor.
-- Bảng lưu sự nghiệp sử dụng Supabase Auth; không lưu mật khẩu trong bảng ứng dụng.

create extension if not exists pgcrypto;

create table if not exists public.transferhub_saves (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  save_name text not null default 'Sự nghiệp mới' check (char_length(save_name) between 1 and 80),
  state jsonb not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists transferhub_saves_user_updated_idx
  on public.transferhub_saves (user_id, updated_at desc);

create or replace function public.transferhub_set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists transferhub_saves_updated_at on public.transferhub_saves;
create trigger transferhub_saves_updated_at
before update on public.transferhub_saves
for each row execute function public.transferhub_set_updated_at();

alter table public.transferhub_saves enable row level security;

drop policy if exists "Người chơi xem bản lưu của mình" on public.transferhub_saves;
create policy "Người chơi xem bản lưu của mình"
  on public.transferhub_saves for select to authenticated
  using (auth.uid() = user_id);

drop policy if exists "Người chơi tạo bản lưu của mình" on public.transferhub_saves;
create policy "Người chơi tạo bản lưu của mình"
  on public.transferhub_saves for insert to authenticated
  with check (auth.uid() = user_id);

drop policy if exists "Người chơi cập nhật bản lưu của mình" on public.transferhub_saves;
create policy "Người chơi cập nhật bản lưu của mình"
  on public.transferhub_saves for update to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "Người chơi xóa bản lưu của mình" on public.transferhub_saves;
create policy "Người chơi xóa bản lưu của mình"
  on public.transferhub_saves for delete to authenticated
  using (auth.uid() = user_id);


-- Giới hạn tối đa 10 ô sự nghiệp cho mỗi tài khoản, kể cả khi có nhiều yêu cầu đồng thời.
create or replace function public.transferhub_enforce_save_limit()
returns trigger
language plpgsql
as $$
declare
  save_count integer;
begin
  -- Khi cập nhật bản đã có, không tính là tạo thêm ô mới.
  if exists (select 1 from public.transferhub_saves where id = new.id) then
    return new;
  end if;

  -- Tuần tự hóa thao tác tạo ô lưu theo từng tài khoản để tránh vượt giới hạn đồng thời.
  perform pg_advisory_xact_lock(hashtextextended(new.user_id::text, 731904));
  select count(*) into save_count
    from public.transferhub_saves
    where user_id = new.user_id;

  if save_count >= 10 then
    raise exception 'Bạn đã dùng hết 10 ô lưu. Hãy xóa một ô cũ trước khi tạo ô mới.';
  end if;
  return new;
end;
$$;

drop trigger if exists transferhub_saves_limit on public.transferhub_saves;
create trigger transferhub_saves_limit
before insert on public.transferhub_saves
for each row execute function public.transferhub_enforce_save_limit();

grant usage on schema public to authenticated;
grant select, insert, update, delete on public.transferhub_saves to authenticated;
