import {extend, type ThreeElement} from '@react-three/fiber';
import {useEffect, useMemo} from 'react';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {type Vec3} from '../episode';
import {canvasTexture} from '../utils/robloxTextures';

declare module '@react-three/fiber' {
  interface ThreeElements {
    roundedBoxGeometry: ThreeElement<typeof RoundedBoxGeometry>;
  }
}
extend({RoundedBoxGeometry});

type BoxProps = {
  size: Vec3;
  position?: Vec3;
  rotation?: Vec3;
  color: string;
  radius?: number;
  glow?: number;
  castShadow?: boolean;
};

export const Box = ({
  size, position, rotation, color, radius = 0.035, glow = 0, castShadow = false,
}: BoxProps) => (
  <mesh position={position} rotation={rotation} castShadow={castShadow} receiveShadow>
    {radius > 0
      ? <roundedBoxGeometry args={[...size, 2, radius]} />
      : <boxGeometry args={size} />}
    <meshStandardMaterial color={color} emissive={color} emissiveIntensity={glow} roughness={0.46} metalness={0.05} />
  </mesh>
);

export const TextPanel = ({
  text, position, width, height, color, font, glow = 0,
}: {
  text: string; position: Vec3; width: number; height: number; color: string; font: string; glow?: number;
}) => {
  const texture = useMemo(() => canvasTexture(768, 256, (ctx) => {
    ctx.font = font;
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'center';
    ctx.fillStyle = color;
    ctx.fillText(text, 384, 137, 728);
  }), [text, color, font]);

  useEffect(() => () => texture.dispose(), [texture]);

  return (
    <mesh position={position}>
      <planeGeometry args={[width, height]} />
      <meshBasicMaterial map={texture} transparent depthWrite={false} toneMapped={false} />
      {glow > 0 && <pointLight color={color} intensity={glow} distance={2.2} />}
    </mesh>
  );
};
