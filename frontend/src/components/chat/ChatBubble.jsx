import clsx from 'clsx';

export default function ChatBubble({ role, content }) {
  const isUser = role === 'user';
  return (
    <div className={clsx('flex', isUser ? 'justify-end' : 'justify-start')}>
      {!isUser && (
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-uplift-500 to-teal-500 flex items-center justify-center text-white text-xs font-bold mr-2 flex-shrink-0 mt-1">
          L
        </div>
      )}
      <div
        className={clsx(
          'max-w-[75%] rounded-2xl px-4 py-3 text-sm leading-relaxed',
          isUser
            ? 'bg-uplift-600 text-white rounded-br-sm'
            : 'bg-white shadow-card text-slate-700 rounded-bl-sm'
        )}
      >
        {content}
      </div>
    </div>
  );
}
