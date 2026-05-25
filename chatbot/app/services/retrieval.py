from supabase import create_client, Client
from app.config import settings
from app.services.embeddings import embed_text


def _get_client() -> Client:
    return create_client(settings.supabase_url, settings.supabase_service_role_key)


async def retrieve_context(query: str, top_k: int | None = None) -> list[dict]:
    """Embed query and return top-k similar content chunks from pgvector."""
    k = top_k or settings.rag_top_k
    embedding = await embed_text(query)

    client = _get_client()
    # pgvector similarity search via Supabase RPC
    result = client.rpc(
        "match_content_embeddings",
        {"query_embedding": embedding, "match_count": k},
    ).execute()

    return result.data or []


async def embed_and_store(content_type: str, content_id: str, text: str) -> None:
    """Generate and upsert an embedding for a content item."""
    embedding = await embed_text(text)
    client = _get_client()
    client.table("content_embeddings").upsert(
        {
            "content_type": content_type,
            "content_id": content_id,
            "content_text": text,
            "embedding": embedding,
        },
        on_conflict="content_type,content_id",
    ).execute()
