import { Router } from 'express';
import { supabase } from '../lib/supabase.js';

const router = Router();

// GET /content/quotes/daily — deterministic daily quote
router.get('/quotes/daily', async (_req, res, next) => {
  try {
    const { data, error } = await supabase.rpc('get_daily_quote');
    if (error) throw error;
    res.json(data?.[0] ?? null);
  } catch (err) {
    next(err);
  }
});

// GET /content/quotes?category=&limit=
router.get('/quotes', async (req, res, next) => {
  try {
    const { category, limit = 20, offset = 0 } = req.query;
    let q = supabase
      .from('quotes')
      .select('*')
      .eq('active', true)
      .order('created_at', { ascending: false })
      .range(Number(offset), Number(offset) + Number(limit) - 1);
    if (category) q = q.eq('category', category);
    const { data, error } = await q;
    if (error) throw error;
    res.json(data);
  } catch (err) {
    next(err);
  }
});

// GET /content/videos?category=&limit=
router.get('/videos', async (req, res, next) => {
  try {
    const { category, limit = 20, offset = 0 } = req.query;
    let q = supabase
      .from('videos')
      .select('*')
      .eq('active', true)
      .order('created_at', { ascending: false })
      .range(Number(offset), Number(offset) + Number(limit) - 1);
    if (category) q = q.eq('category', category);
    const { data, error } = await q;
    if (error) throw error;
    res.json(data);
  } catch (err) {
    next(err);
  }
});

// GET /content/stories?category=&limit=
router.get('/stories', async (req, res, next) => {
  try {
    const { category, limit = 20, offset = 0 } = req.query;
    let q = supabase
      .from('stories')
      .select('*')
      .eq('active', true)
      .order('created_at', { ascending: false })
      .range(Number(offset), Number(offset) + Number(limit) - 1);
    if (category) q = q.eq('category', category);
    const { data, error } = await q;
    if (error) throw error;
    res.json(data);
  } catch (err) {
    next(err);
  }
});

export default router;
