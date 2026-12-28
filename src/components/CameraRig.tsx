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

export function useShotTime(shot: Shot) {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const start = atFrame(shot.start, fps);
  const last = atFrame(shot.end, fps) - 1;
  return {
    seconds: (frame - start) / fps,
    progress: MathUtils.clamp((frame - start) / Math.max(1, last - start), 0, 1),
  };
}

export const CameraRig = ({shot, zoom = 1, filmOffset = 0}: {shot: Shot; zoom?: number; filmOffset?: number}) => {
  const camera = useThree((state) => state.camera);
  const invalidate = useThree((state) => state.invalidate);
  const {seconds, progress} = useShotTime(shot);

  useLayoutEffect(() => {
    const [x, y, z] = lerpPosition(shot.from, shot.to, progress);
    camera.position.set(x + Math.sin(seconds * 1.3) * 0.024, y + Math.sin(seconds * 2) * 0.032, z);
    camera.lookAt(...lerpPosition(shot.lookAt, shot.lookAtTo ?? shot.lookAt, progress));
    if (camera instanceof PerspectiveCamera) {
      camera.fov = shot.fov ?? 40;
      camera.zoom = zoom;
      camera.filmOffset = filmOffset;
      camera.updateProjectionMatrix();
    }
    camera.updateMatrixWorld();
    invalidate();
  }, [camera, invalidate, shot, seconds, progress, zoom, filmOffset]);

  return null;
};
