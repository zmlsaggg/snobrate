-- Snobrate community ratings (Supabase Postgres)
-- Run this entire file in Supabase SQL Editor.
-- Uses Supabase anonymous auth. The browser only needs the publishable/anon key.
-- NEVER expose a service_role or secret key in the frontend.

create extension if not exists pgcrypto;

create table if not exists public.snobrate_votes (
  id uuid primary key default gen_random_uuid(),
  album_id text not null,
  user_id uuid not null references auth.users(id) on delete cascade,
  score numeric(2,1) not null
    check (score >= 0.5 and score <= 5.0 and mod(score * 2, 1) = 0),
  review text null check (review is null or char_length(review) <= 1200),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint snobrate_one_vote_per_user unique (album_id, user_id)
);

create index if not exists snobrate_votes_album_idx
  on public.snobrate_votes (album_id, created_at desc);

alter table public.snobrate_votes enable row level security;

grant select on public.snobrate_votes to anon, authenticated;
grant insert, update on public.snobrate_votes to authenticated;

drop policy if exists "Snobrate votes are public" on public.snobrate_votes;
create policy "Snobrate votes are public"
  on public.snobrate_votes for select
  to anon, authenticated
  using (true);

drop policy if exists "Users can create their own vote" on public.snobrate_votes;
create policy "Users can create their own vote"
  on public.snobrate_votes for insert
  to authenticated
  with check (auth.uid() = user_id);

drop policy if exists "Users can update their own vote" on public.snobrate_votes;
create policy "Users can update their own vote"
  on public.snobrate_votes for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create or replace function public.snobrate_album_stats(p_album_ids text[])
returns table (
  album_id text,
  average numeric,
  rating_count bigint,
  review_count bigint
)
language sql
stable
security definer
set search_path = public, pg_temp
as $$
  select
    v.album_id,
    round(avg(v.score), 2) as average,
    count(*) as rating_count,
    count(*) filter (where v.review is not null and length(trim(v.review)) > 0) as review_count
  from public.snobrate_votes v
  where v.album_id = any(p_album_ids)
  group by v.album_id;
$$;

revoke all on function public.snobrate_album_stats(text[]) from public;
grant execute on function public.snobrate_album_stats(text[]) to anon, authenticated;
