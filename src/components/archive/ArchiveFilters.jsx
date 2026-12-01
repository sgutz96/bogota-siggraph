import { Search } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const CATEGORIES = [
  { id: 'all', es: 'Todo', en: 'All' },
  { id: 'conf', es: 'Conferencia anual', en: 'Annual conference' },
  { id: 'caf', es: 'Festival (CAF)', en: 'Festival (CAF)' },
  { id: 'tour', es: 'Regiones', en: 'Regions' },
  { id: 'online', es: 'Virtual', en: 'Online' },
];

export default function ArchiveFilters({ kind, onKindChange, query, onQueryChange }) {
  const { lang } = useApp();

  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => onKindChange(f.id)}
            className={`px-4 py-2 rounded-full text-sm font-medium border transition-colors ${
              kind === f.id
                ? 'bg-ink text-bg border-ink'
                : 'bg-surface border-line hover:border-accent'
            }`}
          >
            {f[lang]}
          </button>
        ))}
      </div>

      <label className="relative flex items-center w-full md:w-80">
        <Search className="w-4 h-4 text-muted absolute left-4 pointer-events-none" />
        <input
          type="search"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder="Pixar, Encanto, Laika…"
          className="w-full pl-11 pr-4 py-2.5 rounded-full bg-surface border border-line text-sm focus:outline-none focus:border-accent"
        />
      </label>
    </div>
  );
}
