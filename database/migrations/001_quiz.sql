create table if not exists public.quiz_scores (
 id bigint generated always as identity primary key,
 nickname text not null check (char_length(nickname) between 1 and 24),
 score integer not null check (score between 0 and 5),
 created_at timestamptz not null default now()
);
alter table public.quiz_scores enable row level security;
revoke all on public.quiz_scores from anon, authenticated;
-- Access only through a validated server-side service; no direct public writes.
