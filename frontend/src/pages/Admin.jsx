import { useEffect, useState } from 'react';
import { api } from '../lib/api.js';
import { Plus, Trash2, Pencil, Check, X, Loader2 } from 'lucide-react';

function useAdminResource(getter, creator, updater, deleter) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const refresh = () => {
    setLoading(true);
    getter().then(setItems).finally(() => setLoading(false));
  };

  useEffect(() => { refresh(); }, []);

  const create = async (body) => { await creator(body); refresh(); };
  const update = async (id, body) => { await updater(id, body); refresh(); };
  const remove = async (id) => { await deleter(id); refresh(); };

  return { items, loading, create, update, remove, refresh };
}

// ─── Generic row editor ───────────────────────────────────────────────────────
function InlineEditor({ fields, initialValues = {}, onSave, onCancel }) {
  const [values, setValues] = useState(initialValues);
  const set = (key, val) => setValues((v) => ({ ...v, [key]: val }));

  return (
    <div className="flex flex-col gap-2 p-3 bg-uplift-50 rounded-xl">
      {fields.map(({ key, label, multiline }) => (
        multiline ? (
          <textarea
            key={key}
            placeholder={label}
            value={values[key] || ''}
            onChange={(e) => set(key, e.target.value)}
            className="input text-sm resize-none h-20"
          />
        ) : (
          <input
            key={key}
            type="text"
            placeholder={label}
            value={values[key] || ''}
            onChange={(e) => set(key, e.target.value)}
            className="input text-sm"
          />
        )
      ))}
      <div className="flex gap-2 justify-end">
        <button onClick={onCancel} className="btn-ghost text-xs py-1.5 px-3"><X size={13} /> Cancel</button>
        <button onClick={() => onSave(values)} className="btn-primary text-xs py-1.5 px-3"><Check size={13} /> Save</button>
      </div>
    </div>
  );
}

// ─── Tabs ─────────────────────────────────────────────────────────────────────
const TABS = ['quotes', 'videos', 'stories'];

export default function Admin() {
  const [tab, setTab] = useState('quotes');
  const [adding, setAdding] = useState(false);
  const [editing, setEditing] = useState(null);

  const quotes = useAdminResource(
    api.admin.getQuotes, api.admin.createQuote, api.admin.updateQuote, api.admin.deleteQuote
  );
  const videos = useAdminResource(
    api.admin.getVideos, api.admin.createVideo, api.admin.updateVideo, api.admin.deleteVideo
  );
  const stories = useAdminResource(
    api.admin.getStories, api.admin.createStory, api.admin.updateStory, api.admin.deleteStory
  );

  const resources = { quotes, videos, stories };
  const current = resources[tab];

  const FIELDS = {
    quotes: [
      { key: 'text', label: 'Quote text', multiline: true },
      { key: 'author', label: 'Author (optional)' },
      { key: 'category', label: 'Category (e.g. anxiety, hope)' },
    ],
    videos: [
      { key: 'title', label: 'Title' },
      { key: 'url', label: 'YouTube / TikTok URL' },
      { key: 'description', label: 'Short description' },
      { key: 'thumbnail_url', label: 'Thumbnail URL (optional)' },
      { key: 'category', label: 'Category' },
    ],
    stories: [
      { key: 'title', label: 'Story title' },
      { key: 'body', label: 'Story body', multiline: true },
      { key: 'author_name', label: 'Author display name' },
      { key: 'category', label: 'Category' },
    ],
  };

  const handleCreate = async (values) => {
    await current.create(values);
    setAdding(false);
  };

  const handleUpdate = async (values) => {
    await current.update(editing.id, values);
    setEditing(null);
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this item?')) return;
    await current.remove(id);
  };

  const getPreview = (item) => {
    if (tab === 'quotes') return item.text?.slice(0, 80) + '…';
    if (tab === 'videos') return item.title;
    return item.title;
  };

  return (
    <div className="space-y-6 pb-16">
      <div>
        <h1 className="text-2xl font-bold text-uplift-800">Admin Panel</h1>
        <p className="text-slate-500 text-sm mt-1">Manage quotes, videos, and stories.</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-uplift-100 rounded-xl p-1 w-fit">
        {TABS.map((t) => (
          <button
            key={t}
            onClick={() => { setTab(t); setAdding(false); setEditing(null); }}
            className={`px-4 py-1.5 rounded-lg text-sm font-medium capitalize transition-colors
              ${tab === t ? 'bg-white text-uplift-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Add button */}
      <div className="flex justify-end">
        <button onClick={() => { setAdding(true); setEditing(null); }} className="btn-primary text-sm">
          <Plus size={15} /> Add {tab.slice(0, -1)}
        </button>
      </div>

      {/* Add form */}
      {adding && (
        <InlineEditor
          fields={FIELDS[tab]}
          onSave={handleCreate}
          onCancel={() => setAdding(false)}
        />
      )}

      {/* List */}
      {current.loading ? (
        <div className="flex justify-center py-12"><Loader2 size={24} className="animate-spin text-uplift-400" /></div>
      ) : current.items.length === 0 ? (
        <div className="card text-center py-10 text-slate-400">No {tab} yet.</div>
      ) : (
        <div className="space-y-2">
          {current.items.map((item) => (
            <div key={item.id} className="card p-4">
              {editing?.id === item.id ? (
                <InlineEditor
                  fields={FIELDS[tab]}
                  initialValues={item}
                  onSave={handleUpdate}
                  onCancel={() => setEditing(null)}
                />
              ) : (
                <div className="flex items-start gap-3">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-slate-700 line-clamp-2">{getPreview(item)}</p>
                    <div className="flex items-center gap-2 mt-1.5 flex-wrap">
                      {item.category && <span className="badge capitalize">{item.category}</span>}
                      {item.active === false && <span className="badge bg-red-100 text-red-600">Inactive</span>}
                    </div>
                  </div>
                  <div className="flex gap-1 flex-shrink-0">
                    <button onClick={() => { setEditing(item); setAdding(false); }} className="btn-ghost p-2">
                      <Pencil size={14} />
                    </button>
                    <button onClick={() => handleDelete(item.id)} className="btn-ghost p-2 text-red-400 hover:text-red-600 hover:bg-red-50">
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
