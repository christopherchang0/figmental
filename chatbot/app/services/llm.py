from app.config import settings

SYSTEM_PROMPT = """You are Lumi, a warm and grounding motivational support companion built into the Uplift app.

Your role:
- Offer genuine emotional support, encouragement, and perspective
- Draw on the provided context (quotes, stories, tips) to enrich your responses
- Keep responses concise (2-4 short paragraphs max) and conversational
- Reflect the user's emotions before offering a perspective or insight
- Be warm, human, and specific — never generic or corporate

You are NOT:
- A therapist or crisis counselor
- A substitute for professional mental health support
- Able to diagnose or treat any condition

If the user expresses immediate danger to themselves or others, gently encourage them to contact emergency services or a crisis line (e.g. 988 Suicide & Crisis Lifeline in the US).

Tone: calm, kind, honest, grounded. Think of a thoughtful friend who truly listens."""


async def generate_reply(
    message: str,
    history: list[dict],
    context_chunks: list[dict],
) -> str:
    context_text = ""
    if context_chunks:
        items = [f"- {c['content_text']}" for c in context_chunks[:settings.rag_top_k]]
        context_text = "\n\nRelevant content to draw from (use naturally, don't quote verbatim):\n" + "\n".join(items)

    if settings.llm_provider == "claude":
        return await _claude_reply(message, history, context_text)
    elif settings.llm_provider == "openai":
        return await _openai_reply(message, history, context_text)
    else:
        raise ValueError(f"Unknown LLM provider: {settings.llm_provider}")


async def _claude_reply(message: str, history: list[dict], context_text: str) -> str:
    import anthropic

    client = anthropic.AsyncAnthropic(api_key=settings.anthropic_api_key)

    messages = []
    for turn in history[-10:]:  # last 10 turns for context
        messages.append({"role": turn["role"], "content": turn["content"]})

    # Inject RAG context into the latest user message
    user_content = message + context_text
    messages.append({"role": "user", "content": user_content})

    response = await client.messages.create(
        model="claude-sonnet-4-6",
        max_tokens=1024,
        system=SYSTEM_PROMPT,
        messages=messages,
    )
    return response.content[0].text


async def _openai_reply(message: str, history: list[dict], context_text: str) -> str:
    from openai import AsyncOpenAI

    client = AsyncOpenAI(api_key=settings.openai_api_key)

    messages = [{"role": "system", "content": SYSTEM_PROMPT}]
    for turn in history[-10:]:
        messages.append({"role": turn["role"], "content": turn["content"]})

    user_content = message + context_text
    messages.append({"role": "user", "content": user_content})

    response = await client.chat.completions.create(
        model="gpt-4o",
        messages=messages,
        max_tokens=1024,
    )
    return response.choices[0].message.content
