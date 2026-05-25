from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from mangum import Mangum

from app.services.retrieval import retrieve_context, embed_and_store
from app.services.llm import generate_reply

app = FastAPI(title="Uplift Chatbot (Lumi)", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Node backend is the only caller; tighten in prod
    allow_methods=["POST"],
    allow_headers=["*"],
)


class ChatTurn(BaseModel):
    role: str
    content: str


class ChatRequest(BaseModel):
    message: str
    history: list[ChatTurn] = []
    user_id: str | None = None


class ChatResponse(BaseModel):
    reply: str


@app.post("/chat", response_model=ChatResponse)
async def chat(req: ChatRequest):
    try:
        context = await retrieve_context(req.message)
        history = [t.model_dump() for t in req.history]
        reply = await generate_reply(req.message, history, context)
        return ChatResponse(reply=reply)
    except Exception as exc:
        raise HTTPException(status_code=500, detail=str(exc)) from exc


class EmbedRequest(BaseModel):
    content_type: str
    content_id: str
    text: str


@app.post("/embed", status_code=204)
async def embed(req: EmbedRequest):
    """Admin endpoint: generate and store embedding for a content item."""
    await embed_and_store(req.content_type, req.content_id, req.text)


@app.get("/health")
async def health():
    return {"ok": True}


# AWS Lambda handler
handler = Mangum(app)
