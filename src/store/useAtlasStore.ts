import { create } from 'zustand';
import { ViewMode } from '../types/schema';

interface AtlasState {
  viewMode: ViewMode;
  activePlanetId: string | null;
  selectedEntityId: string | null;
  hoveredPlanetId: string | null;
  sidebarOpen: boolean;
  searchOpen: boolean;
  showOrbits: boolean;
  timelineEra: string;
  cameraResetTrigger: number;

  selectEntity: (id: string) => void;
  enterPlanetView: (planetId: string) => void;
  returnToGalaxy: () => void;
  setHoveredPlanet: (id: string | null) => void;
  toggleSidebar: (open?: boolean) => void;
  toggleSearch: (open?: boolean) => void;
  toggleOrbits: () => void;
  triggerCameraReset: () => void;
}

export const useAtlasStore = create<AtlasState>((set) => ({
  viewMode: 'galaxy',
  activePlanetId: null,
  selectedEntityId: null,
  hoveredPlanetId: null,
  sidebarOpen: false,
  searchOpen: false,
  showOrbits: true,
  timelineEra: '10,191 AG (Arrival on Arrakis)',
  cameraResetTrigger: 0,

  selectEntity: (id) => set({ selectedEntityId: id, sidebarOpen: true }),
  enterPlanetView: (planetId) =>
    set({
      viewMode: 'planet',
      activePlanetId: planetId,
      selectedEntityId: planetId,
      sidebarOpen: true
    }),
  returnToGalaxy: () =>
    set((s) => ({
      viewMode: 'galaxy',
      activePlanetId: null,
      hoveredPlanetId: null,
      cameraResetTrigger: s.cameraResetTrigger + 1
    })),
  setHoveredPlanet: (id) => set({ hoveredPlanetId: id }),
  toggleSidebar: (open) =>
    set((s) => ({ sidebarOpen: open !== undefined ? open : !s.sidebarOpen })),
  toggleSearch: (open) =>
    set((s) => ({ searchOpen: open !== undefined ? open : !s.searchOpen })),
  toggleOrbits: () => set((s) => ({ showOrbits: !s.showOrbits })),
  triggerCameraReset: () =>
    set((s) => ({ cameraResetTrigger: s.cameraResetTrigger + 1 }))
}));
