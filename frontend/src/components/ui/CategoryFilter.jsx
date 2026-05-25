import clsx from 'clsx';

export default function CategoryFilter({ categories, active, onChange }) {
  return (
    <div className="flex flex-wrap gap-2">
      <button
        onClick={() => onChange(null)}
        className={clsx('px-3 py-1.5 rounded-full text-sm font-medium transition-colors',
          !active ? 'bg-uplift-600 text-white' : 'bg-white text-slate-600 border border-slate-200 hover:border-uplift-300')}
      >
        All
      </button>
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => onChange(cat)}
          className={clsx('px-3 py-1.5 rounded-full text-sm font-medium capitalize transition-colors',
            active === cat ? 'bg-uplift-600 text-white' : 'bg-white text-slate-600 border border-slate-200 hover:border-uplift-300')}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}
