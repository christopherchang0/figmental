import { Router } from 'express';
import { z } from 'zod';
import { supabase } from '../lib/supabase.js';
import { requireAdmin } from '../middleware/auth.js';

const router = Router();
router.use(requireAdmin);

// ─── Quotes ──────────────────────────────────────────────────────────────────
const quoteSchema = z.object({
  text: z.string().min(1),
  author: z.string().optional(),
  category: z.string().optional(),
  active: z.boolean().optional(),
});

router.get('/quotes', async (_req, res, next) => {
  try {
    const { data, error } = await supabase.from('quotes').select('*').order('created_at', { ascending: false });
    if (error) throw error;
    res.json(data);
  } catch (err) { next(err); }
});

router.post('/quotes', async (req, res, next) => {
  try {
    const body = quoteSchema.parse(req.body);
    const { data, error } = await supabase.from('quotes').insert(body).select().single();
    if (error) throw error;
    res.status(201).json(data);
  } catch (err) {
    if (err.name === 'ZodError') return res.status(400).json({ error: err.errors });
    next(err);
  }
});

router.patch('/quotes/:id', async (req, res, next) => {
  try {
    const body = quoteSchema.partial().parse(req.body);
    const { data, error } = await supabase.from('quotes').update(body).eq('id', req.params.id).select().single();
    if (error) throw error;
    res.json(data);
  } catch (err) {
    if (err.name === 'ZodError') return res.status(400).json({ error: err.errors });
    next(err);
  }
});

router.delete('/quotes/:id', async (req, res, next) => {
  try {
    const { error } = await supabase.from('quotes').delete().eq('id', req.params.id);
    if (error) throw error;
    res.status(204).end();
  } catch (err) { next(err); }
});

// ─── Videos ──────────────────────────────────────────────────────────────────
const videoSchema = z.object({
  title: z.string().min(1),
  description: z.string().optional(),
  url: z.string().url(),
  thumbnail_url: z.string().url().optional().nullable(),
  category: z.string().optional(),
  active: z.boolean().optional(),
});

router.get('/videos', async (_req, res, next) => {
  try {
    const { data, error } = await supabase.from('videos').select('*').order('created_at', { ascending: false });
    if (error) throw error;
    res.json(data);
  } catch (err) { next(err); }
});

router.post('/videos', async (req, res, next) => {
  try {
    const body = videoSchema.parse(req.body);
    const { data, error } = await supabase.from('videos').insert(body).select().single();
    if (error) throw error;
    res.status(201).json(data);
  } catch (err) {
    if (err.name === 'ZodError') return res.status(400).json({ error: err.errors });
    next(err);
  }
});

router.patch('/videos/:id', async (req, res, next) => {
  try {
    const body = videoSchema.partial().parse(req.body);
    const { data, error } = await supabase.from('videos').update(body).eq('id', req.params.id).select().single();
    if (error) throw error;
    res.json(data);
  } catch (err) {
    if (err.name === 'ZodError') return res.status(400).json({ error: err.errors });
    next(err);
  }
});

router.delete('/videos/:id', async (req, res, next) => {
  try {
    const { error } = await supabase.from('videos').delete().eq('id', req.params.id);
    if (error) throw error;
    res.status(204).end();
  } catch (err) { next(err); }
});

// ─── Stories ─────────────────────────────────────────────────────────────────
const storySchema = z.object({
  title: z.string().min(1),
  body: z.string().min(1),
  author_name: z.string().optional(),
  category: z.string().optional(),
  active: z.boolean().optional(),
});

router.get('/stories', async (_req, res, next) => {
  try {
    const { data, error } = await supabase.from('stories').select('*').order('created_at', { ascending: false });
    if (error) throw error;
    res.json(data);
  } catch (err) { next(err); }
});

router.post('/stories', async (req, res, next) => {
  try {
    const body = storySchema.parse(req.body);
    const { data, error } = await supabase.from('stories').insert(body).select().single();
    if (error) throw error;
    res.status(201).json(data);
  } catch (err) {
    if (err.name === 'ZodError') return res.status(400).json({ error: err.errors });
    next(err);
  }
});

router.patch('/stories/:id', async (req, res, next) => {
  try {
    const body = storySchema.partial().parse(req.body);
    const { data, error } = await supabase.from('stories').update(body).eq('id', req.params.id).select().single();
    if (error) throw error;
    res.json(data);
  } catch (err) {
    if (err.name === 'ZodError') return res.status(400).json({ error: err.errors });
    next(err);
  }
});

router.delete('/stories/:id', async (req, res, next) => {
  try {
    const { error } = await supabase.from('stories').delete().eq('id', req.params.id);
    if (error) throw error;
    res.status(204).end();
  } catch (err) { next(err); }
});

export default router;
