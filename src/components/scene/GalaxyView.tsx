import { Html, Line } from '@react-three/drei';
import { planets, getEntityById } from '../../data';
import { useAtlasStore } from '../../store/useAtlasStore';
import { ProceduralPlanet } from './ProceduralPlanet';
import { Starfield } from './Starfield';

export function GalaxyView() {
  const {
    hoveredPlanetId,
    selectedEntityId,
    showOrbits,
    setHoveredPlanet,
    selectEntity,
    enterPlanetView
  } = useAtlasStore();

  return (
    <group>
      <Starfield count={3600} />

      {showOrbits &&
        planets.map((planet) =>
          planet.id !== 'arrakis' ? (
            <Line
              key={`route-${planet.id}`}
              points={[[0, 0, 0], planet.galaxyCoords]}
              color="#c8a97e"
              lineWidth={0.7}
              transparent
              opacity={0.18}
              dashed
              dashSize={0.5}
              gapSize={0.4}
            />
          ) : null
        )}

      {planets.map((planet) => {
        const isHovered = hoveredPlanetId === planet.id;
        const isSelected = selectedEntityId === planet.id;
        const house = getEntityById(planet.rulingHouseId);
        const primaryResource =
          planet.resourceIds.length > 0
            ? getEntityById(planet.resourceIds[0])?.name
            : 'Standard planetary goods';

        return (
          <group
            key={planet.id}
            position={planet.galaxyCoords}
            onPointerOver={(e) => {
              e.stopPropagation();
              document.body.style.cursor = 'pointer';
              setHoveredPlanet(planet.id);
            }}
            onPointerOut={() => {
              document.body.style.cursor = 'auto';
              setHoveredPlanet(null);
            }}
            onClick={(e) => {
              e.stopPropagation();
              selectEntity(planet.id);
            }}
            onDoubleClick={(e) => {
              e.stopPropagation();
              enterPlanetView(planet.id);
            }}
          >
            <ProceduralPlanet
              planet={planet}
              scale={isHovered || isSelected ? 1.14 : 1}
              rotateSpeed={0.12}
            />

            <Html position={[0, planet.visuals.radius + 0.65, 0]} center distanceFactor={18} style={{ pointerEvents: 'none' }}>
              <span className={`font-serif tracking-[0.2em] text-xs uppercase ${isHovered || isSelected ? 'text-gold' : 'text-desert/80'}`}>
                {planet.name}
              </span>
            </Html>

            {isHovered && (
              <Html position={[planet.visuals.radius + 1.2, 0.2, 0]} style={{ pointerEvents: 'none' }}>
                <div className="glass-panel rounded-md p-3 w-56 text-left shadow-2xl">
                  <div className="text-[10px] uppercase tracking-widest text-sandstone">{house?.name ?? 'Imperium'}</div>
                  <div className="font-serif text-sm text-desert mt-0.5">{planet.name}</div>
                  <div className="text-[11px] text-desert/75 mt-1">{planet.summary}</div>
                  <div className="mt-2 pt-2 border-t border-sandstone/20 text-[10px] text-sandstone">
                    Resource: {primaryResource}
                  </div>
                </div>
              </Html>
            )}
          </group>
        );
      })}
    </group>
  );
}
