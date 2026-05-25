import { useEffect, useRef, useState } from 'react';
import { Send, Loader2 } from 'lucide-react';
import { api } from '../lib/api.js';
import ChatBubble from '../components/chat/ChatBubble.jsx';

const STARTERS = [
  "I'm feeling anxious and don't know why.",
  "I've been really hard on myself lately.",
  "I need some motivation today.",
  "I'm struggling to get out of bed.",
];

export default function Chat() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const [historyLoaded, setHistoryLoaded] = useState(false);
  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    api.getChatHistory().then((history) => {
      if (history?.length) setMessages(history);
      setHistoryLoaded(true);
    });
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const send = async (text) => {
    const msg = text.trim();
    if (!msg || sending) return;
    setInput('');
    setMessages((prev) => [...prev, { role: 'user', content: msg }]);
    setSending(true);
    try {
      const { reply } = await api.sendMessage(msg);
      setMessages((prev) => [...prev, { role: 'assistant', content: reply }]);
    } catch {
      setMessages((prev) => [...prev, {
        role: 'assistant',
        content: "I'm having a little trouble connecting right now. Please try again in a moment.",
      }]);
    } finally {
      setSending(false);
      inputRef.current?.focus();
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    send(input);
  };

  const empty = historyLoaded && messages.length === 0;

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)] sm:h-[calc(100vh-6rem)] max-w-2xl mx-auto pb-16 sm:pb-0">
      {/* Header */}
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-uplift-500 to-teal-500 flex items-center justify-center text-white font-bold">
          L
        </div>
        <div>
          <h1 className="font-bold text-uplift-800">Lumi</h1>
          <p className="text-xs text-slate-400">Your motivational support companion</p>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto space-y-4 py-2 pr-1">
        {empty && (
          <div className="text-center py-8">
            <div className="w-16 h-16 rounded-3xl bg-gradient-to-br from-uplift-100 to-teal-100 flex items-center justify-center mx-auto mb-4 text-2xl font-bold text-uplift-600">
              L
            </div>
            <p className="text-slate-600 font-medium mb-1">Hi, I&apos;m Lumi.</p>
            <p className="text-sm text-slate-400 max-w-xs mx-auto mb-6">
              I&apos;m here to listen and offer support. What&apos;s on your mind today?
            </p>
            <div className="flex flex-wrap gap-2 justify-center">
              {STARTERS.map((s) => (
                <button
                  key={s}
                  onClick={() => send(s)}
                  className="text-xs px-3 py-2 rounded-xl bg-uplift-50 border border-uplift-200 text-uplift-700 hover:bg-uplift-100 transition-colors text-left"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((m, i) => <ChatBubble key={i} role={m.role} content={m.content} />)}

        {sending && (
          <div className="flex items-center gap-2 text-slate-400">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-uplift-500 to-teal-500 flex items-center justify-center text-white text-xs font-bold mr-0 flex-shrink-0">
              L
            </div>
            <div className="bg-white shadow-card rounded-2xl rounded-bl-sm px-4 py-3 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-uplift-300 animate-bounce [animation-delay:0ms]" />
              <span className="w-2 h-2 rounded-full bg-uplift-300 animate-bounce [animation-delay:150ms]" />
              <span className="w-2 h-2 rounded-full bg-uplift-300 animate-bounce [animation-delay:300ms]" />
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <form onSubmit={handleSubmit} className="mt-3 flex gap-2">
        <input
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Share what's on your mind…"
          className="input flex-1"
          disabled={sending}
          maxLength={2000}
        />
        <button
          type="submit"
          disabled={!input.trim() || sending}
          className="btn-primary px-4"
          aria-label="Send"
        >
          {sending ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
        </button>
      </form>

      <p className="mt-2 text-xs text-center text-slate-400">
        Lumi is not a therapist. If you&apos;re in crisis, please call or text 988.
      </p>
    </div>
  );
}
