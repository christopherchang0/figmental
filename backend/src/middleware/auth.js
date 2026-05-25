import { getUserFromToken } from '../lib/supabase.js';

export async function requireAuth(req, res, next) {
  const user = await getUserFromToken(req.headers.authorization);
  if (!user) return res.status(401).json({ error: 'Unauthorized' });
  req.user = user;
  next();
}

export async function requireAdmin(req, res, next) {
  const user = await getUserFromToken(req.headers.authorization);
  if (!user) return res.status(401).json({ error: 'Unauthorized' });
  // Admin role stored in Supabase user metadata
  if (user.user_metadata?.role !== 'admin') {
    return res.status(403).json({ error: 'Forbidden' });
  }
  req.user = user;
  next();
}
