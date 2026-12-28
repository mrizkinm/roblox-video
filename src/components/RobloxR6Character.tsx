import {useEffect, useMemo} from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {LatheGeometry, Vector2} from 'three';
import {type Actor, type Face, type Shot} from '../episode';
import {createFaceTextures} from '../utils/robloxTextures';
import {lerpPosition, useShotTime} from './CameraRig';
import {Box} from './Shapes';

const skin = '#ffc36c';
const shirt = '#ed6546';
const pants = '#3c5687';
const defaultActor = {from: [0, 0, 0], action: 'idle'} satisfies NonNullable<Shot['actor']>;

export const RobloxR6Character = ({shot, face, actor = shot.actor ?? defaultActor, guard = false}: {
  shot: Shot; face: Face; actor?: Actor; guard?: boolean;
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const {seconds, progress} = useShotTime(shot);
  const uniform = guard ? '#41655d' : shirt;
  const position = lerpPosition(actor.from, actor.to ?? actor.from, progress);
  const walking = actor.action === 'walk' || (actor.action === 'reach' && Boolean(actor.to));
  const wave = actor.action === 'wave';
  const reacting = actor.action === 'react';
  const strideLength = actor.to
    ? Math.hypot(actor.to[0] - actor.from[0], actor.to[2] - actor.from[2])
    : 0;
  const cycle = strideLength > 0 ? progress * strideLength * 6.5 : seconds * 8.8;
  const step = walking ? Math.sin(cycle) * 0.53 : 0;
  const recoil = reacting ? Math.sin(Math.min(seconds * 2.8, Math.PI)) : 0;
  const freeGesture = actor.action === undefined || actor.action === 'idle' || reacting;
  const cheer = freeGesture && face === 'happy' ? Math.sin(Math.PI * Math.min(1, seconds / 0.5)) : 0;
  const nerves = freeGesture && face === 'panic' ? Math.sin(seconds * 23) : 0;
  const bob = walking ? (Math.cos(step) - 1) * 0.78 + Math.abs(step) * 0.11 : recoil * 0.115 + cheer * 0.24;
  const age = frame / fps;

  const textures = useMemo(createFaceTextures, []);
  const head = useMemo(() => new LatheGeometry([
    [0, -0.43], [0.32, -0.43], [0.42, -0.41], [0.48, -0.35], [0.51, -0.26],
    [0.51, 0.26], [0.48, 0.35], [0.42, 0.41], [0.32, 0.43], [0, 0.43],
  ].map(([radius, height]) => new Vector2(radius, height)), 40), []);

  useEffect(() => () => {
    head.dispose();
    Object.values(textures).forEach((texture) => texture.dispose());
  }, [head, textures]);

  return (
    <group position={[position[0] + nerves * 0.028, position[1] + bob, position[2]]} rotation={[0, actor.yaw ?? 0, 0]}>
      <Box size={[1.18, 1.1, 0.64]} position={[0, 1.53, 0]} color={uniform} radius={0.065} castShadow />
      <Box size={[0.27, 0.23, 0.026]} position={[-0.29, 1.67, 0.322]} color="#ffad71" />
      <Box size={[0.47, 0.12, 0.028]} position={[0, 2.01, 0.323]} color="#ffd7a5" />
      <group position={[0, 2.5, 0.014]} rotation={[-recoil * 0.15, Math.sin(age * 2) * 0.045, wave ? -0.12 : 0]}>
        {guard && <>
          <Box size={[1.04, 0.19, 0.92]} position={[0, 0.4, 0]} color="#213c43" />
          <Box size={[0.92, 0.07, 0.34]} position={[0, 0.32, 0.5]} color="#213c43" />
        </>}
        <mesh castShadow>
          <primitive object={head} attach="geometry" />
          <meshStandardMaterial color={skin} roughness={0.46} metalness={0.05} />
        </mesh>
        <mesh position={[0, -0.022, 0]}>
          <cylinderGeometry args={[0.514, 0.514, 0.45, 36, 1, true, -0.94, 1.88]} />
          <meshBasicMaterial key={face} map={textures[face]} transparent depthWrite={false} toneMapped={false} />
        </mesh>
      </group>
      {([-1, 1] as const).map((side) => (
        <group key={side}>
          <group
            position={[side * 0.835, 2, 0]}
            rotation={[actor.action === 'reach' ? (side === 1 ? -1.22 : -0.66) : side * step - recoil * 0.9 - 0.24 * Math.abs(nerves), 0, side * (wave && side === 1 ? 2.25 + Math.sin(seconds * 13) * 0.26 : 0.09 + recoil * 0.42 + cheer * 1.68)]}
          >
            <Box size={[0.45, 1.04, 0.56]} position={[0, -0.46, 0]} color={skin} radius={0.052} castShadow />
            <Box size={[0.458, 0.29, 0.568]} position={[0, -0.075, 0]} color={uniform} radius={0.048} />
          </group>
          <group position={[side * 0.3, 1.03, 0]} rotation={[-side * step, 0, 0]}>
            <Box size={[0.565, 1.02, 0.59]} position={[0, -0.52, 0]} color={pants} radius={0.054} castShadow />
            <Box size={[0.57, 0.16, 0.605]} position={[0, -0.94, 0]} color="#273854" />
          </group>
        </group>
      ))}
    </group>
  );
};
