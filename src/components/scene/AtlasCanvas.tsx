import { useEffect, useRef } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { useAtlasStore } from '../../store/useAtlasStore';
import { GalaxyView } from './GalaxyView';
import { PlanetView } from './PlanetView';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';

function CameraController() {
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const { camera } = useThree();
  const { viewMode, cameraResetTrigger } = useAtlasStore();

  useEffect(() => {
    if (viewMode === 'galaxy') {
      camera.position.set(0, 12, 24);
    } else {
      camera.position.set(0, 3.2, 9.5);
    }
    controlsRef.current?.target.set(0, 0, 0);
    controlsRef.current?.update();
  }, [viewMode, cameraResetTrigger, camera]);

  return (
    <OrbitControls
      ref={controlsRef}
      enableDamping
      dampingFactor={0.05}
      minDistance={viewMode === 'galaxy' ? 6 : 5.2}
      maxDistance={viewMode === 'galaxy' ? 48 : 18}
    />
  );
}

export function AtlasCanvas() {
  const { viewMode, activePlanetId } = useAtlasStore();

  return (
    <div className="w-full h-full relative bg-void">
      <Canvas camera={{ position: [0, 12, 24], fov: 45 }} shadows>
        <color attach="background" args={['#08090B']} />
        <ambientLight intensity={0.42} />
        <directionalLight position={[18, 12, 14]} intensity={2.1} color="#f5e6cf" castShadow />
        <pointLight position={[-15, -8, -10]} intensity={0.6} color="#5e7382" />
        {viewMode === 'galaxy' ? <GalaxyView /> : activePlanetId && <PlanetView planetId={activePlanetId} />}
        <CameraController />
      </Canvas>
      <div className="absolute top-20 left-4 pointer-events-none text-[10px] uppercase tracking-[0.18em] text-desert/45 bg-void/50 px-2.5 py-1 rounded border border-sandstone/15">
        {viewMode === 'galaxy' ? 'Illustrative Galactic Layout' : 'Illustrative Planetary Markers'}
      </div>
    </div>
  );
}
