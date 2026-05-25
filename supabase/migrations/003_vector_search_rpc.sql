-- RPC used by the FastAPI chatbot to do similarity search
create or replace function public.match_content_embeddings(
  query_embedding vector(1536),
  match_count      int default 5
)
returns table (
  id           uuid,
  content_type text,
  content_id   uuid,
  content_text text,
  similarity   float
)
language sql stable as $$
  select
    id,
    content_type,
    content_id,
    content_text,
    1 - (embedding <=> query_embedding) as similarity
  from public.content_embeddings
  order by embedding <=> query_embedding
  limit match_count;
$$;
