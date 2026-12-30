import {useThree} from '@react-three/fiber';
import {useLayoutEffect} from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {MathUtils, PerspectiveCamera} from 'three';
import {atFrame, type Shot, type Vec3} from '../episode';

export function lerpPosition(from: Vec3, to: Vec3, progress: number): Vec3 {
  return [
    MathUtils.lerp(from[0], to[0], progress),
    MathUtils.lerp(from[1], to[1], progress),
    MathUtils.lerp(from[2], to[2], progress),
  ];
}

export function useShotTime(shot: Shot, frameOverride?: number) {
  const currentFrame = useCurrentFrame();
  const frame = frameOverride ?? currentFrame;
  const {fps} = useVideoConfig();
  const start = atFrame(shot.start, fps);
  const last = atFrame(shot.end, fps) - 1;
  return {
    seconds: (frame - start) / fps,
    progress: MathUtils.clamp((frame - start) / Math.max(1, last - start), 0, 1),
  };
}

// Explicit reaction angles keep the actor's face readable without changing shot timing.
function reactionView(shot:Shot,p:number): Pick<Shot,'from'|'to'|'lookAt'|'lookAtTo'|'fov'>|null {
  if(shot.id==='stage-reverse')return {from:[2.72,2.12,.75],to:[2.50,2.08,.70],lookAt:[.66,1.57,1.04],fov:56};
  if((shot.id==='queue-photo'&&p<.47)||(shot.id==='last-message'&&p<=.56)||shot.id==='text-fikri'||shot.id==='wait-for-mic')return {
    from:[-.93,2.15,3.36],to:[-.83,2.08,3.25],lookAt:[.67,1.56,1.04],fov:45};
  if(shot.id==='listen-through-window')return {from:[-2.44,2.02,3.53],to:[-2.34,2.02,3.39],lookAt:[-1.20,1.55,.85],fov:42};
  if(['own-window','bench-reveal','mic-interrupts','toothbrush-mic'].includes(shot.id)&&p>.68)return {
    from:[2.65,2.12,.62],to:[2.52,2.06,.63],lookAt:[.69,1.60,1.04],fov:55};
  if(shot.id==='key-handoff'&&p>.89)return {from:[2.66,2.05,.75],to:[2.54,2.02,.75],lookAt:[.79,1.52,.34],fov:58};
  return null;
}
export const CameraRig = ({shot, zoom = 1, filmOffset = 0, expressive=false, frameOverride}: {shot: Shot; zoom?: number; filmOffset?: number; expressive?:boolean; frameOverride?:number}) => {
  const camera = useThree((state) => state.camera);
  const invalidate = useThree((state) => state.invalidate);
  const {seconds, progress} = useShotTime(shot,frameOverride);

  useLayoutEffect(() => {
    const reaction=expressive?reactionView(shot,progress):null;
    const view=reaction??shot;
    // Dolly back along the existing sight line, preserving each shot's angle and timing.
    // Tight reaction lenses felt cramped in portrait; keep a slightly tighter final reveal.
    const pullback=expressive
      ? reaction
        ? shot.id==='toothbrush-mic' ? 1.11
          : shot.id==='listen-through-window' ? 1.30 : shot.id==='key-handoff' ? 1.22 : 1.18
        : shot.id==='recording' ? MathUtils.lerp(1.49,1.70,progress) : shot.id==='ice-served' ? 1.20 : 1
      : 1;
    const [x, y, z] = lerpPosition(view.from, view.to, progress);
    const target:Vec3=expressive&&shot.id==='recording' ? [.56,1.48,-2.73] : lerpPosition(view.lookAt, view.lookAtTo ?? view.lookAt, progress);
    const [tx,ty,tz]=target;
    camera.position.set(tx+(x-tx)*pullback+Math.sin(seconds*1.3)*0.024,
      ty+(y-ty)*pullback+Math.sin(seconds*2)*0.032,tz+(z-tz)*pullback);
    camera.lookAt(...target);
    if (camera instanceof PerspectiveCamera) {
      camera.fov = view.fov ?? 40;
      camera.zoom = zoom;
      camera.filmOffset = filmOffset;
      camera.updateProjectionMatrix();
    }
    camera.updateMatrixWorld();
    invalidate();
  }, [camera, invalidate, shot, seconds, progress, zoom, filmOffset, expressive]);

  return null;
};
