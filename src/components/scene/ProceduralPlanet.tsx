import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { Planet } from '../../types/schema';

interface Props {
  planet: Planet;
  scale?: number;
  rotateSpeed?: number;
  showAtmosphere?: boolean;
}

function createPlanetTexture(
  baseColor: string,
  secondaryColor: string,
  surfaceType: Planet['visuals']['surfaceType']
) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = baseColor;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  for (let i = 0; i < 420; i++) {
    const x = Math.random() * canvas.width;
    const y = Math.random() * canvas.height;
    const w = 18 + Math.random() * (surfaceType === 'desert' ? 95 : 55);
    const h = 2 + Math.random() * (surfaceType === 'oceanic' ? 18 : 8);

    ctx.fillStyle = secondaryColor;
    ctx.globalAlpha = 0.08 + Math.random() * 0.16;
    ctx.beginPath();
    ctx.ellipse(x, y, w, h, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  return texture;
}

export function ProceduralPlanet({
  planet,
  scale = 1,
  rotateSpeed = 0.08,
  showAtmosphere = true
}: Props) {
  const meshRef = useRef<THREE.Mesh>(null);
  const texture = useMemo(
    () =>
      createPlanetTexture(
        planet.visuals.baseColor,
        planet.visuals.secondaryColor,
        planet.visuals.surfaceType
      ),
    [planet]
  );

  useFrame((_, delta) => {
    if (meshRef.current && rotateSpeed > 0) {
      meshRef.current.rotation.y += delta * rotateSpeed;
    }
  });

  const radius = planet.visuals.radius * scale;

  return (
    <group>
      <mesh ref={meshRef} castShadow receiveShadow>
        <sphereGeometry args={[radius, 64, 64]} />
        <meshStandardMaterial
          map={texture}
          roughness={planet.visuals.surfaceType === 'oceanic' ? 0.35 : 0.88}
          metalness={planet.visuals.surfaceType === 'industrial' ? 0.28 : 0.05}
        />
      </mesh>
      {showAtmosphere && (
        <mesh>
          <sphereGeometry args={[radius * 1.045, 48, 48]} />
          <meshBasicMaterial
            color={planet.visuals.atmosphereColor}
            transparent
            opacity={0.14}
            side={THREE.BackSide}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      )}
      {planet.visuals.hasRings && (
        <mesh rotation={[Math.PI / 2.2, 0.2, 0]}>
          <ringGeometry args={[radius * 1.4, radius * 2.0, 64]} />
          <meshBasicMaterial color="#c8a97e" transparent opacity={0.28} side={THREE.DoubleSide} />
        </mesh>
      )}
    </group>
  );
}
