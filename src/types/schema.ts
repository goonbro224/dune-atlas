export type EntityType =
  | 'planet'
  | 'location'
  | 'civilization'
  | 'faction'
  | 'character'
  | 'resource'
  | 'event';

export type CanonTag = 'novel' | 'film-2021' | 'film-2024' | 'film-announced';

export interface SourceReference {
  title: string;
  chapterOrScene?: string;
  canon: CanonTag;
  note?: string;
}

export interface BaseEntity {
  id: string;
  name: string;
  type: EntityType;
  summary: string;
  description: string;
  canonStatus: string;
  adaptationNotes?: string;
  sources: SourceReference[];
  aliases?: string[];
}

export interface Planet extends BaseEntity {
  type: 'planet';
  classification: string;
  starSystem: string;
  isIllustrativePosition: boolean;
  galaxyCoords: [number, number, number];
  visuals: {
    baseColor: string;
    secondaryColor: string;
    atmosphereColor: string;
    radius: number;
    hasRings?: boolean;
    surfaceType: 'desert' | 'oceanic' | 'industrial' | 'imperial' | 'volcanic';
  };
  climate: string;
  geography: string;
  population: string;
  rulingHouseId: string;
  resourceIds: string[];
  civilizationIds: string[];
  locationIds: string[];
  characterIds: string[];
  connectedPlanetIds: string[];
}

export interface PlanetaryLocation extends BaseEntity {
  type: 'location';
  planetId: string;
  category: 'settlement' | 'sietch' | 'landmark' | 'spice-field' | 'worm-territory';
  illustrativeCoords: [number, number];
  strategicImportance: string;
  civilizationIds: string[];
  characterIds: string[];
}

export interface HierarchyNode {
  id: string;
  label: string;
  authorityType: 'political' | 'spiritual' | 'military' | 'civic' | 'economic';
  description: string;
  characterId?: string;
  children?: HierarchyNode[];
}

export interface Civilization extends BaseEntity {
  type: 'civilization';
  origins: string;
  population: string;
  religion: string;
  economy: string;
  military: string;
  language: string;
  hierarchy: HierarchyNode[];
  planetIds: string[];
  characterIds: string[];
}

export interface Character extends BaseEntity {
  type: 'character';
  titles: string[];
  species: string;
  homeworldId: string;
  factionIds: string[];
  associatedPlanetIds: string[];
  parentIds: string[];
  abilities: string[];
}

export interface Faction extends BaseEntity {
  type: 'faction';
  leadership: string;
  objectives: string;
  territoryIds: string[];
  memberIds: string[];
  allyIds: string[];
  rivalIds: string[];
}

export interface Resource extends BaseEntity {
  type: 'resource';
  originPlanetId: string;
  valueExplanation: string;
  dependentFactionIds: string[];
}

export type AnyEntity =
  | Planet
  | PlanetaryLocation
  | Civilization
  | Character
  | Faction
  | Resource;

export type ViewMode = 'galaxy' | 'planet';
