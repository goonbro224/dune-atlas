import { RotateCcw } from 'lucide-react';
import { useAtlasStore } from '../../store/useAtlasStore';
import { getEntityById } from '../../data';

export function BottomBar() {
  const { activePlanetId, selectedEntityId, timelineEra, returnToGalaxy, triggerCameraReset } = useAtlasStore();
  const activePlanet = getEntityById(activePlanetId);
  const selectedEntity = getEntityById(selectedEntityId);

  return (
    <footer className="h-9 glass-panel border-t border-sandstone/20 px-4 flex items-center justify-between text-[11px] text-desert/70 shrink-0 z-40">
      <div className="flex items-center gap-2 truncate">
        <button onClick={returnToGalaxy} className="hover:text-gold uppercase tracking-wider">Imperium</button>
        {activePlanet && <><span>/</span><span className="text-sandstone uppercase tracking-wider">{activePlanet.name}</span></>}
        {selectedEntity && selectedEntity.id !== activePlanet?.id && <><span>/</span><span className="text-desert truncate">{selectedEntity.name}</span></>}
      </div>
      <div className="flex items-center gap-4">
        <span className="hidden md:inline text-[10px] tracking-widest uppercase text-sandstone">Era: {timelineEra}</span>
        <button onClick={triggerCameraReset} className="flex items-center gap-1 hover:text-gold uppercase text-[10px] tracking-wider">
          <RotateCcw className="w-3 h-3" />
          Reset Camera
        </button>
      </div>
    </footer>
  );
}
