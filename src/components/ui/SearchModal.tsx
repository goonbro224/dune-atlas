import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { allEntities } from '../../data';
import { useAtlasStore } from '../../store/useAtlasStore';

export function SearchModal() {
  const { searchOpen, toggleSearch, selectEntity, enterPlanetView } = useAtlasStore();
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allEntities.slice(0, 8);
    return allEntities.filter(
      (e) =>
        e.name.toLowerCase().includes(q) ||
        e.summary.toLowerCase().includes(q) ||
        e.aliases?.some((a) => a.toLowerCase().includes(q))
    );
  }, [query]);

  if (!searchOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-void/80 backdrop-blur-sm flex items-start justify-center pt-20 p-4" onClick={() => toggleSearch(false)}>
      <div className="w-full max-w-xl glass-panel rounded-lg border border-sandstone/30 overflow-hidden shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center gap-2.5 px-4 py-3 border-b border-sandstone/20">
          <Search className="w-4 h-4 text-sandstone" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search planets, characters, civilisations, locations..."
            className="flex-1 bg-transparent outline-none text-sm text-desert placeholder:text-desert/40"
          />
          <button onClick={() => toggleSearch(false)} className="text-desert/60 hover:text-desert">
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="max-h-80 overflow-y-auto scrollbar-thin divide-y divide-sandstone/10">
          {results.map((entity) => (
            <button
              key={entity.id}
              onClick={() => {
                if (entity.type === 'planet') enterPlanetView(entity.id);
                else selectEntity(entity.id);
                toggleSearch(false);
                setQuery('');
              }}
              className="w-full px-4 py-3 text-left hover:bg-gold/10 flex items-center justify-between gap-3"
            >
              <div>
                <div className="font-serif text-sm text-desert">{entity.name}</div>
                <div className="text-xs text-desert/60 line-clamp-1">{entity.summary}</div>
              </div>
              <span className="text-[9px] uppercase tracking-widest px-2 py-0.5 rounded bg-sandstone/15 text-sandstone shrink-0">{entity.type}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
