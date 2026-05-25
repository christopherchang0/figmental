import { Router } from 'express';
import { z } from 'zod';
import { supabase } from '../lib/supabase.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();
router.use(requireAuth);

// GET /user/saved
router.get('/saved', async (req, res, next) => {
  try {
    const { data, error } = await supabase
      .from('saved_items')
      .select('*')
      .eq('user_id', req.user.id)
      .order('created_at', { ascending: false });
    if (error) throw error;
    res.json(data);
  } catch (err) {
    next(err);
  }
});

// POST /user/saved
const saveSchema = z.object({
  content_type: z.enum(['quote', 'video', 'story']),
  content_id: z.string().uuid(),
});

router.post('/saved', async (req, res, next) => {
  try {
    const body = saveSchema.parse(req.body);
    const { data, error } = await supabase
      .from('saved_items')
      .insert({ user_id: req.user.id, ...body })
      .select()
      .single();
    if (error) {
      if (error.code === '23505') return res.status(409).json({ error: 'Already saved' });
      throw error;
    }
    res.status(201).json(data);
  } catch (err) {
    if (err.name === 'ZodError') return res.status(400).json({ error: err.errors });
    next(err);
  }
});

// DELETE /user/saved/:id
router.delete('/saved/:id', async (req, res, next) => {
  try {
    const { error } = await supabase
      .from('saved_items')
      .delete()
      .eq('id', req.params.id)
      .eq('user_id', req.user.id);
    if (error) throw error;
    res.status(204).end();
  } catch (err) {
    next(err);
  }
});

// GET /user/chat-history
router.get('/chat-history', async (req, res, next) => {
  try {
    const { limit = 50 } = req.query;
    const { data, error } = await supabase
      .from('chat_messages')
      .select('*')
      .eq('user_id', req.user.id)
      .order('created_at', { ascending: true })
      .limit(Number(limit));
    if (error) throw error;
    res.json(data);
  } catch (err) {
    next(err);
  }
});

// GET /user/profile
router.get('/profile', async (req, res, next) => {
  try {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', req.user.id)
      .single();
    if (error) throw error;
    res.json(data);
  } catch (err) {
    next(err);
  }
});

export default router;
