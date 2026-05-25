import { Router } from 'express';
import { z } from 'zod';
import fetch from 'node-fetch';
import { supabase } from '../lib/supabase.js';
import { requireAuth } from '../middleware/auth.js';
import rateLimit from 'express-rate-limit';

const router = Router();

// Stricter rate limit for chat (AI calls are expensive)
router.use(rateLimit({ windowMs: 60 * 1000, max: 20, keyGenerator: (req) => req.user?.id ?? req.ip }));
router.use(requireAuth);

const chatSchema = z.object({
  message: z.string().min(1).max(2000),
});

// POST /chat
router.post('/', async (req, res, next) => {
  try {
    const { message } = chatSchema.parse(req.body);
    const userId = req.user.id;

    // Persist user message
    await supabase.from('chat_messages').insert({ user_id: userId, role: 'user', content: message });

    // Fetch recent history for context (last 10 turns)
    const { data: history } = await supabase
      .from('chat_messages')
      .select('role, content')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .limit(10);

    const chatHistory = (history ?? []).reverse();

    // Call FastAPI RAG service
    const ragRes = await fetch(`${process.env.CHATBOT_SERVICE_URL}/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message, history: chatHistory, user_id: userId }),
    });

    if (!ragRes.ok) {
      const text = await ragRes.text();
      throw Object.assign(new Error(`Chatbot service error: ${text}`), { status: 502 });
    }

    const { reply } = await ragRes.json();

    // Persist assistant reply
    await supabase.from('chat_messages').insert({ user_id: userId, role: 'assistant', content: reply });

    res.json({ reply });
  } catch (err) {
    if (err.name === 'ZodError') return res.status(400).json({ error: err.errors });
    next(err);
  }
});

export default router;
