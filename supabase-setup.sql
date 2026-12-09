-- Hantelfant: einmalig im Supabase-Dashboard unter "SQL Editor" ausführen.
-- Legt die Tabelle für die Trainingsdaten und den privaten Foto-Speicher an.
-- Jeder Nutzer sieht und ändert ausschließlich seine eigenen Daten.

create table if not exists public.hf_data (
  user_id uuid primary key default auth.uid() references auth.users on delete cascade,
  data jsonb not null,
  mt bigint not null,
  updated_at timestamptz not null default now()
);

alter table public.hf_data enable row level security;

drop policy if exists "hf eigene lesen" on public.hf_data;
drop policy if exists "hf eigene anlegen" on public.hf_data;
drop policy if exists "hf eigene aendern" on public.hf_data;
drop policy if exists "hf eigene loeschen" on public.hf_data;
create policy "hf eigene lesen"    on public.hf_data for select to authenticated using (user_id = auth.uid());
create policy "hf eigene anlegen"  on public.hf_data for insert to authenticated with check (user_id = auth.uid());
create policy "hf eigene aendern"  on public.hf_data for update to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "hf eigene loeschen" on public.hf_data for delete to authenticated using (user_id = auth.uid());

-- Privater Speicher für Check-in-Fotos (Ordner = Nutzer-ID)
insert into storage.buckets (id, name, public) values ('hf-photos', 'hf-photos', false)
on conflict (id) do nothing;

drop policy if exists "hf fotos lesen" on storage.objects;
drop policy if exists "hf fotos hochladen" on storage.objects;
drop policy if exists "hf fotos aendern" on storage.objects;
drop policy if exists "hf fotos loeschen" on storage.objects;
create policy "hf fotos lesen"     on storage.objects for select to authenticated using (bucket_id = 'hf-photos' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "hf fotos hochladen" on storage.objects for insert to authenticated with check (bucket_id = 'hf-photos' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "hf fotos aendern"   on storage.objects for update to authenticated using (bucket_id = 'hf-photos' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "hf fotos loeschen"  on storage.objects for delete to authenticated using (bucket_id = 'hf-photos' and (storage.foldername(name))[1] = auth.uid()::text);
