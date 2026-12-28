import {Easing, interpolate} from 'remotion';
import {atFrame, type EditBeat} from '../episode';

const styles = {
  punch: {zoom: 0.083, settle: 0.34, shift: 0},
  hit: {zoom: 0.115, settle: 0.32, shift: 0.32},
  whip: {zoom: 0.049, settle: 0.19, shift: -1.15},
} satisfies Record<EditBeat['style'], {zoom: number; settle: number; shift: number}>;

const options = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

export function editAt(beats: readonly EditBeat[], frame: number, fps: number) {
  let current: EditBeat | undefined;
  let age = Infinity;
  for (const beat of beats) {
    const elapsed = frame - atFrame(beat.at, fps);
    if (elapsed >= 0 && elapsed < age) {
      current = beat;
      age = elapsed;
    }
  }

  if (!current) return {zoom: 1, filmOffset: 0, label: undefined, accent: 0, scale: 1, opacity: 0};
  const time = age / fps;
  const {zoom, settle, shift} = styles[current.style];
  const strength = interpolate(time, [0, settle], [1, 0], {...options, easing: Easing.out(Easing.cubic)});
  const jolt = current.style === 'hit' ? Math.cos(time * 74) : 1;
  const accent = current.style === 'punch' ? 0 : interpolate(time, [0, 0.17], [0.78, 0], options);
  return {
    zoom: 1 + zoom * strength,
    filmOffset: shift * strength * jolt,
    label: current.label,
    accent,
    scale: interpolate(time, [0, 0.1, 0.23], [0.8, 1.07, 1], options),
    opacity: interpolate(time, [0, 0.08, 0.64, 0.83], [0.35, 1, 1, 0], options),
  };
}

type EditState = ReturnType<typeof editAt>;

export const ImpactEditing = ({edit}: {edit: EditState}) => (
  <>
    {edit.accent > 0 && (
      <div aria-hidden style={{position: 'absolute', inset: 0, overflow: 'hidden', opacity: edit.accent, pointerEvents: 'none'}}>
        {[-1, 1].flatMap((side) => [0, 1, 2].map((index) => (
          <div key={side + ':' + index} style={{
            position: 'absolute', top: (side < 0 ? 465 : 1065) + index * 67,
            left: side < 0 ? -43 : undefined, right: side > 0 ? -43 : undefined,
            width: 184 - index * 30, height: 9 - index * 2,
            background: 'linear-gradient(90deg, #fff1c9, #ffc263 66%, transparent)', borderRadius: 8,
            transform: `scaleX(${-side}) rotate(${index * 11 - 20}deg)`,
          }} />
        )))}
      </div>
    )}
    {edit.label && edit.opacity > 0 && (
      <div style={{
        position: 'absolute', right: 98, top: 314, pointerEvents: 'none',
        padding: '10px 35px 14px', borderRadius: 19, border: '4px solid #fff2d2',
        background: '#57386c', color: '#ffe394', fontFamily: 'Fredoka, sans-serif',
        fontSize: 74, fontWeight: 650, lineHeight: 1.02, boxShadow: '0 8px 0 #30243d',
        opacity: edit.opacity, transform: `rotate(-5deg) scale(${edit.scale})`,
      }}>{edit.label}</div>
    )}
  </>
);
