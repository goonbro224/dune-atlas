import planetsData from './planets.json';
import locationsData from './locations.json';
import civilizationsData from './civilizations.json';
import charactersData from './characters.json';
import factionsData from './factions.json';
import resourcesData from './resources.json';
import {
  AnyEntity,
  Character,
  Civilization,
  Faction,
  Planet,
  PlanetaryLocation,
  Resource
} from '../types/schema';

export const planets = planetsData as Planet[];
export const locations = locationsData as PlanetaryLocation[];
export const civilizations = civilizationsData as Civilization[];
export const characters = charactersData as Character[];
export const factions = factionsData as Faction[];
export const resources = resourcesData as Resource[];

export const allEntities: AnyEntity[] = [
  ...planets,
  ...locations,
  ...civilizations,
  ...characters,
  ...factions,
  ...resources
];

export const entityMap = new Map<string, AnyEntity>(
  allEntities.map((e) => [e.id, e])
);

export function getEntityById(id: string | null): AnyEntity | undefined {
  if (!id) return undefined;
  return entityMap.get(id);
}

export function getPlanetLocations(planetId: string): PlanetaryLocation[] {
  return locations.filter((l) => l.planetId === planetId);
}
