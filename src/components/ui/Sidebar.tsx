import { useState } from 'react';
import { X, Compass, ArrowRight, BookOpen } from 'lucide-react';
import { useAtlasStore } from '../../store/useAtlasStore';
import { getEntityById } from '../../data';
import { Character, Civilization, Planet, PlanetaryLocation } from '../../types/schema';
import { SocialHierarchy } from './SocialHierarchy';

type Tab = 'overview' | 'society' | 'sources';

export function Sidebar() {
  const { selectedEntityId, sidebarOpen, toggleSidebar, selectEntity, enterPlanetView, viewMode } = useAtlasStore();
  const [tab, setTab] = useState<Tab>('overview');

  if (!sidebarOpen || !selectedEntityId) return null;
  const entity = getEntityById(selectedEntityId);
  if (!entity) return null;

  const planet = entity.type === 'planet' ? (entity as Planet) : undefined;
  const location = entity.type === 'location' ? (entity as PlanetaryLocation) : undefined;
  const civ = entity.type === 'civilization' ? (entity as Civilization) : undefined;
  const char = entity.type === 'character' ? (entity as Character) : undefined;

  const renderLinks = (label: string, ids: string[]) => {
    if (!ids.length) return null;
    return (
      <div className="mt-4">
        <div className="text-[10px] uppercase tracking-widest text-sandstone mb-1.5">{label}</div>
        <div className="flex flex-wrap gap-1.5">
          {ids.map((id) => {
            const target = getEntityById(id);
            if (!target) return null;
            return (
              <button
                key={id}
                onClick={() => selectEntity(id)}
                className="px-2.5 py-1 rounded bg-void/80 border border-sandstone/25 hover:border-gold text-xs text-desert/90 flex items-center gap-1"
              >
                {target.name}
                <ArrowRight className="w-3 h-3 text-sandstone" />
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <aside className="fixed md:relative right-0 bottom-0 md:top-0 w-full md:w-[30%] md:min-w-[340px] md:max-w-[440px] h-[52vh] md:h-full glass-panel border-t md:border-t-0 md:border-l border-sandstone/25 flex flex-col z-30">
      <div className="p-4 border-b border-sandstone/20 flex items-start justify-between gap-2">
        <div>
          <span className="text-[10px] uppercase tracking-[0.22em] text-sandstone">{entity.type}</span>
          <h2 className="font-serif text-xl text-desert tracking-wide mt-0.5">{entity.name}</h2>
          <p className="text-[10px] text-gold/80 mt-0.5">{entity.canonStatus}</p>
        </div>
        <button onClick={() => toggleSidebar(false)} className="p-1.5 rounded hover:bg-sandstone/15 text-desert/70">
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="flex border-b border-sandstone/20 text-[11px] uppercase tracking-widest">
        {(['overview', 'society', 'sources'] as Tab[]).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`flex-1 py-2.5 ${tab === t ? 'text-gold border-b-2 border-gold bg-gold/5' : 'text-desert/60'}`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto scrollbar-thin p-4 space-y-4 text-sm text-desert/85">
        {tab === 'overview' && (
          <>
            <p className="text-desert font-medium">{entity.summary}</p>
            <p className="text-desert/75 text-[13px]">{entity.description}</p>
            {planet && (
              <>
                {viewMode === 'galaxy' && (
                  <button
                    onClick={() => enterPlanetView(planet.id)}
                    className="w-full py-2.5 px-4 rounded bg-gold/15 border border-gold/60 text-gold font-serif text-xs uppercase tracking-[0.18em] flex items-center justify-center gap-2"
                  >
                    <Compass className="w-4 h-4" />
                    Enter {planet.name} Surface View
                  </button>
                )}
                {renderLinks('Major Settlements & Landmarks', planet.locationIds)}
                {renderLinks('Civilisations', planet.civilizationIds)}
                {renderLinks('Resources', planet.resourceIds)}
                {renderLinks('Notable Characters', planet.characterIds)}
              </>
            )}
            {location && (
              <>
                <div className="p-3 rounded bg-void/60 border border-sandstone/15 text-xs">{location.strategicImportance}</div>
                {renderLinks('Associated Civilisations', location.civilizationIds)}
                {renderLinks('Associated Characters', location.characterIds)}
              </>
            )}
            {char && (
              <>
                <div className="text-xs space-y-1">
                  <div><span className="text-sandstone">Titles:</span> {char.titles.join(', ')}</div>
                  <div><span className="text-sandstone">Abilities:</span> {char.abilities.join(' • ')}</div>
                </div>
                {renderLinks('Parents', char.parentIds)}
                {renderLinks('Factions', char.factionIds)}
              </>
            )}
            {civ && (
              <>
                <div className="text-xs space-y-1.5">
                  <div><strong className="text-sandstone">Origins:</strong> {civ.origins}</div>
                  <div><strong className="text-sandstone">Religion:</strong> {civ.religion}</div>
                </div>
                {renderLinks('Key Figures', civ.characterIds)}
              </>
            )}
          </>
        )}

        {tab === 'society' && (civ?.hierarchy ? <SocialHierarchy nodes={civ.hierarchy} /> : <div className="text-xs text-desert/60">Select a civilisation to inspect hierarchy.</div>)}

        {tab === 'sources' && (
          <div className="space-y-3">
            <div className="text-[10px] uppercase tracking-widest text-sandstone flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5" /> Primary Sources
            </div>
            {entity.sources.map((src, i) => (
              <div key={i} className="p-2.5 rounded bg-void/70 border border-sandstone/20 text-xs">
                <div className="font-serif text-desert">{src.title}</div>
                {src.chapterOrScene && <div className="text-desert/60 text-[11px]">{src.chapterOrScene}</div>}
              </div>
            ))}
          </div>
        )}
      </div>
    </aside>
  );
}
