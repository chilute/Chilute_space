-- ============================================================
-- 0003 — Тэмдэглэлийн үзэлтийн тоологч (note view counter)
-- Supabase Dashboard → SQL Editor дотор бүхэлд нь ажиллуулна.
-- 0002-той ижил бүтэц, зөвхөн notes хүснэгт дээр.
-- ============================================================

-- 1) views багана нэмнэ
alter table public.notes
  add column if not exists views integer not null default 0;

-- 2) updated_at trigger-г зөвхөн views өөрчлөгдөхөд хөдлөхгүй болгоно.
--    (Үзэлт нэмэгдэхэд "сүүлд зассан" огноо өөрчлөгдөхгүй.)
create or replace function public.notes_set_updated_at()
returns trigger
language plpgsql
as $$
begin
  if to_jsonb(new) - 'views' - 'updated_at'
       is distinct from
     to_jsonb(old) - 'views' - 'updated_at' then
    new.updated_at = now();
  end if;
  return new;
end;
$$;

drop trigger if exists notes_set_updated_at on public.notes;
create trigger notes_set_updated_at
  before update on public.notes
  for each row execute function public.notes_set_updated_at();

-- 3) Нийтийн зочид үзэлтийг нэмэгдүүлэх RPC.
--    SECURITY DEFINER тул RLS-ийг тойрч, зөвхөн published тэмдэглэлд +1 хийнэ.
create or replace function public.increment_note_views(note_id uuid)
returns void
language sql
security definer
set search_path = public
as $$
  update public.notes
     set views = views + 1
   where id = note_id
     and published = true;
$$;

grant execute on function public.increment_note_views(uuid) to anon, authenticated;
