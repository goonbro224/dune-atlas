import { Html } from '@react-three/drei';
import { getEntityById, getPlanetLocations } from '../../data';
import { Planet } from '../../types/schema';
import { useAtlasStore } from '../../store/useAtlasStore';
import { ProceduralPlanet } from './ProceduralPlanet';
import { Starfield } from './Starfield';

function latLonToVec3(latDeg: number, lonDeg: number, radius: number): [number, number, number] {
  const phi = ((90 - latDeg) * Math.PI) / 180;
  const theta = ((lonDeg + 180) * Math.PI) / 180;
  return [
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  ];
}

export function PlanetView({ planetId }: { planetId: string }) {
  const planet = getEntityById(planetId) as Planet | undefined;
  const { selectEntity, selectedEntityId } = useAtlasStore();

  if (!planet) return null;

  const surfaceLocations = getPlanetLocations(planet.id);
  const planetScale = 2.6;
  const surfaceRadius = planet.visuals.radius * planetScale;

  return (
    <group>
      <Starfield count={1800} />
      <ProceduralPlanet planet={planet} scale={planetScale} rotateSpeed={0} showAtmosphere />

      {surfaceLocations.map((loc) => {
        const [x, y, z] = latLonToVec3(loc.illustrativeCoords[0], loc.illustrativeCoords[1], surfaceRadius + 0.08);
        const isSelected = selectedEntityId === loc.id;

        return (
          <group key={loc.id} position={[x, y, z]}>
            <mesh onClick={(e) => { e.stopPropagation(); selectEntity(loc.id); }}>
              <sphereGeometry args={[isSelected ? 0.14 : 0.1, 16, 16]} />
              <meshBasicMaterial color={isSelected ? '#d4af37' : '#e0c9a6'} />
            </mesh>
            <Html position={[0, 0.28, 0]} center distanceFactor={14}>
              <button
                onClick={() => selectEntity(loc.id)}
                className={`px-2 py-0.5 rounded text-[10px] font-serif uppercase tracking-wider border ${
                  isSelected ? 'bg-gold/25 border-gold text-gold' : 'bg-obsidian/80 border-sandstone/40 text-desert'
                }`}
              >
                {loc.name}
              </button>
            </Html>
          </group>
        );
      })}
    </group>
  );
}
