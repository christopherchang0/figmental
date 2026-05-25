import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { api } from '../lib/api.js';
import { useAuth } from './AuthContext.jsx';

const SavedContext = createContext(null);

export function SavedProvider({ children }) {
  const { user } = useAuth();
  const [saved, setSaved] = useState([]);

  const refresh = useCallback(async () => {
    if (!user) { setSaved([]); return; }
    const data = await api.getSaved().catch(() => []);
    setSaved(data);
  }, [user]);

  useEffect(() => { refresh(); }, [refresh]);

  const isSaved = (type, id) =>
    saved.some((s) => s.content_type === type && s.content_id === id);

  const getSavedId = (type, id) =>
    saved.find((s) => s.content_type === type && s.content_id === id)?.id;

  const toggle = async (type, contentId) => {
    const savedId = getSavedId(type, contentId);
    if (savedId) {
      await api.unsaveItem(savedId);
      setSaved((prev) => prev.filter((s) => s.id !== savedId));
    } else {
      const item = await api.saveItem(type, contentId);
      setSaved((prev) => [...prev, item]);
    }
  };

  return (
    <SavedContext.Provider value={{ saved, isSaved, toggle, refresh }}>
      {children}
    </SavedContext.Provider>
  );
}

export const useSaved = () => useContext(SavedContext);
