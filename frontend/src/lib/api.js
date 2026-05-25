import { supabase } from './supabase.js';

const BASE = import.meta.env.VITE_API_URL || '/api';

async function authHeaders() {
  const { data } = await supabase.auth.getSession();
  const token = data.session?.access_token;
  return token ? { Authorization: `Bearer ${token}` } : {};
}

async function request(path, options = {}) {
  const headers = {
    'Content-Type': 'application/json',
    ...(await authHeaders()),
    ...options.headers,
  };
  const res = await fetch(`${BASE}${path}`, { ...options, headers });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || `HTTP ${res.status}`);
  }
  if (res.status === 204) return null;
  return res.json();
}

// Content
export const api = {
  getDailyQuote: () => request('/content/quotes/daily'),
  getQuotes: (params = {}) => request(`/content/quotes?${new URLSearchParams(params)}`),
  getVideos: (params = {}) => request(`/content/videos?${new URLSearchParams(params)}`),
  getStories: (params = {}) => request(`/content/stories?${new URLSearchParams(params)}`),

  // User
  getProfile: () => request('/user/profile'),
  getSaved: () => request('/user/saved'),
  saveItem: (content_type, content_id) =>
    request('/user/saved', { method: 'POST', body: JSON.stringify({ content_type, content_id }) }),
  unsaveItem: (id) => request(`/user/saved/${id}`, { method: 'DELETE' }),
  getChatHistory: () => request('/user/chat-history'),

  // Chat
  sendMessage: (message) =>
    request('/chat', { method: 'POST', body: JSON.stringify({ message }) }),

  // Admin
  admin: {
    getQuotes: () => request('/admin/quotes'),
    createQuote: (body) => request('/admin/quotes', { method: 'POST', body: JSON.stringify(body) }),
    updateQuote: (id, body) => request(`/admin/quotes/${id}`, { method: 'PATCH', body: JSON.stringify(body) }),
    deleteQuote: (id) => request(`/admin/quotes/${id}`, { method: 'DELETE' }),

    getVideos: () => request('/admin/videos'),
    createVideo: (body) => request('/admin/videos', { method: 'POST', body: JSON.stringify(body) }),
    updateVideo: (id, body) => request(`/admin/videos/${id}`, { method: 'PATCH', body: JSON.stringify(body) }),
    deleteVideo: (id) => request(`/admin/videos/${id}`, { method: 'DELETE' }),

    getStories: () => request('/admin/stories'),
    createStory: (body) => request('/admin/stories', { method: 'POST', body: JSON.stringify(body) }),
    updateStory: (id, body) => request(`/admin/stories/${id}`, { method: 'PATCH', body: JSON.stringify(body) }),
    deleteStory: (id) => request(`/admin/stories/${id}`, { method: 'DELETE' }),
  },
};
