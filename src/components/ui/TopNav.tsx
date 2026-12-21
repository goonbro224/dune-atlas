import { Search, Orbit, RotateCcw } from 'lucide-react';
import { useAtlasStore } from '../../store/useAtlasStore';

export function TopNav() {
  const { returnToGalaxy, toggleSearch, toggleOrbits, showOrbits, viewMode } = useAtlasStore();

  return (
    <header className="h-14 glass-panel border-b border-sandstone/20 px-4 flex items-center justify-between z-40 shrink-0">
      <button onClick={returnToGalaxy} className="flex items-center gap-2.5 text-left">
        <div className="w-7 h-7 rounded-full border border-gold/60 flex items-center justify-center bg-gold/10">
          <div className="w-2.5 h-2.5 rounded-full bg-gold" />
        </div>
        <div>
          <div className="font-serif text-sm tracking-[0.22em] text-desert leading-none">DUNE</div>
          <div className="text-[9px] tracking-[0.24em] text-sandstone uppercase mt-0.5">The Imperium Atlas</div>
        </div>
      </button>

      <div className="flex items-center gap-2">
        {viewMode === 'galaxy' && (
          <button onClick={toggleOrbits} className={`hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded text-[11px] uppercase tracking-wider border ${showOrbits ? 'border-gold/50 text-gold bg-gold/10' : 'border-sandstone/20 text-desert/60'}`}>
            <Orbit className="w-3.5 h-3.5" />
            Routes
          </button>
        )}
        {viewMode === 'planet' && (
          <button onClick={returnToGalaxy} className="flex items-center gap-1.5 px-2.5 py-1.5 rounded text-[11px] uppercase tracking-wider border border-sandstone/30 text-desert">
            <RotateCcw className="w-3.5 h-3.5" />
            Galaxy
          </button>
        )}
        <button onClick={() => toggleSearch(true)} className="flex items-center gap-2 px-3 py-1.5 rounded bg-void/70 border border-sandstone/25 text-xs text-desert/75">
          <Search className="w-3.5 h-3.5 text-sandstone" />
          <span className="hidden sm:inline">Search Archive...</span>
        </button>
      </div>
    </header>
  );
}
