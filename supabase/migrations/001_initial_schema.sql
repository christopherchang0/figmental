-- Enable pgvector for RAG embeddings
create extension if not exists vector;

-- ─── Profiles ────────────────────────────────────────────────────────────────
create table public.profiles (
  id          uuid primary key references auth.users on delete cascade,
  display_name text,
  avatar_url  text,
  created_at  timestamptz default now()
);

alter table public.profiles enable row level security;
create policy "Users can read their own profile"
  on public.profiles for select using (auth.uid() = id);
create policy "Users can update their own profile"
  on public.profiles for update using (auth.uid() = id);

-- Auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, display_name, avatar_url)
  values (new.id, new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'avatar_url');
  return new;
end;
$$;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- ─── Content: Quotes ─────────────────────────────────────────────────────────
create table public.quotes (
  id          uuid primary key default gen_random_uuid(),
  text        text not null,
  author      text,
  category    text,                       -- 'anxiety', 'grief', 'motivation', etc.
  active      boolean default true,
  created_at  timestamptz default now()
);

alter table public.quotes enable row level security;
create policy "Anyone can read active quotes"
  on public.quotes for select using (active = true);
create policy "Service role can manage quotes"
  on public.quotes for all using (auth.role() = 'service_role');

-- ─── Content: Videos ─────────────────────────────────────────────────────────
create table public.videos (
  id            uuid primary key default gen_random_uuid(),
  title         text not null,
  description   text,
  url           text not null,            -- YouTube / TikTok external URL
  thumbnail_url text,                     -- S3 or direct URL
  category      text,
  active        boolean default true,
  created_at    timestamptz default now()
);

alter table public.videos enable row level security;
create policy "Anyone can read active videos"
  on public.videos for select using (active = true);
create policy "Service role can manage videos"
  on public.videos for all using (auth.role() = 'service_role');

-- ─── Content: Stories ────────────────────────────────────────────────────────
create table public.stories (
  id          uuid primary key default gen_random_uuid(),
  title       text not null,
  body        text not null,
  author_name text,                        -- display name, not linked to profiles
  category    text,
  active      boolean default true,
  created_at  timestamptz default now()
);

alter table public.stories enable row level security;
create policy "Anyone can read active stories"
  on public.stories for select using (active = true);
create policy "Service role can manage stories"
  on public.stories for all using (auth.role() = 'service_role');

-- ─── Saved Content ───────────────────────────────────────────────────────────
create table public.saved_items (
  id            uuid primary key default gen_random_uuid(),
  user_id       uuid not null references public.profiles on delete cascade,
  content_type  text not null check (content_type in ('quote', 'video', 'story')),
  content_id    uuid not null,
  created_at    timestamptz default now(),
  unique (user_id, content_type, content_id)
);

alter table public.saved_items enable row level security;
create policy "Users manage their own saved items"
  on public.saved_items for all using (auth.uid() = user_id);

-- ─── Chat History ────────────────────────────────────────────────────────────
create table public.chat_messages (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null references public.profiles on delete cascade,
  role        text not null check (role in ('user', 'assistant')),
  content     text not null,
  created_at  timestamptz default now()
);

alter table public.chat_messages enable row level security;
create policy "Users read their own chat history"
  on public.chat_messages for select using (auth.uid() = user_id);
create policy "Service role inserts chat messages"
  on public.chat_messages for insert with check (true);

-- ─── RAG Embeddings ──────────────────────────────────────────────────────────
create table public.content_embeddings (
  id            uuid primary key default gen_random_uuid(),
  content_type  text not null,
  content_id    uuid not null,
  content_text  text not null,
  embedding     vector(1536),             -- OpenAI text-embedding-3-small
  created_at    timestamptz default now()
);

create index on public.content_embeddings
  using ivfflat (embedding vector_cosine_ops)
  with (lists = 100);

alter table public.content_embeddings enable row level security;
create policy "Service role manages embeddings"
  on public.content_embeddings for all using (auth.role() = 'service_role');

-- ─── Daily Quote rotation helper ─────────────────────────────────────────────
-- Returns a deterministic quote for today (cycles through all active quotes)
create or replace function public.get_daily_quote()
returns setof public.quotes language sql stable as $$
  select * from public.quotes
  where active = true
  order by id
  limit 1
  offset (extract(epoch from current_date)::int / 86400)
    % (select count(*) from public.quotes where active = true);
$$;
