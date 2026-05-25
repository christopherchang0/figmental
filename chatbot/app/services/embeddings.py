from app.config import settings


async def embed_text(text: str) -> list[float]:
    """Return a 1536-dim embedding for the given text."""
    if settings.embedding_provider == "openai":
        from openai import AsyncOpenAI
        client = AsyncOpenAI(api_key=settings.openai_api_key)
        resp = await client.embeddings.create(
            model="text-embedding-3-small",
            input=text,
        )
        return resp.data[0].embedding
    elif settings.embedding_provider == "cohere":
        import cohere
        co = cohere.AsyncClient(settings.cohere_api_key)
        resp = await co.embed(texts=[text], model="embed-english-v3.0", input_type="search_query")
        return resp.embeddings[0]
    else:
        raise ValueError(f"Unknown embedding provider: {settings.embedding_provider}")
