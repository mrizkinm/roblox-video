export const zones = ['bedroom', 'street_mart', 'bridge_village', 'recycling_plant', 'guard_post'] as const;
export const propIds = ['bed', 'fridge', 'shoes', 'toyTrain', 'digitalClock'] as const;
export const cartoonFaces = ['happy', 'smug', 'panic', 'angry', 'sad', 'calm'] as const;
export const faceIds = ['neutral', 'surprised', 'worried', ...cartoonFaces] as const;

export type Zone = (typeof zones)[number];
export type PropId = (typeof propIds)[number];
export type Face = (typeof faceIds)[number];
export type CartoonFace = (typeof cartoonFaces)[number];
export type NarrationBeat = {
  start: number;
  end: number;
  text: string;
  phase: 'hook' | 'escalation' | 'reveal' | 'resolution' | 'twist';
  delivery: 'antusias' | 'ironis' | 'tegang' | 'lembut';
  face: CartoonFace;
};
export type Vec3 = [number, number, number];

export type Shot = {
  id: string;
  start: number;
  end: number;
  zone: Zone;
  activeProps: PropId[];
  from: Vec3;
  to: Vec3;
  lookAt: Vec3;
  lookAtTo?: Vec3;
  fov?: number;
  timestamp?: string;
  actor?: Actor | null;
};

export type Actor = {
  from: Vec3;
  to?: Vec3;
  yaw?: number;
  action?: 'idle' | 'walk' | 'react' | 'wave' | 'reach';
};

export type AudioCue = {
  src: string;
  start?: number;
  end?: number;
  volume?: number;
  loop?: boolean;
};

const editStyles = ['punch', 'hit', 'whip'] as const;

export type EditBeat = {
  at: number;
  style: (typeof editStyles)[number];
  label?: string;
};

export type Episode = {
  episodeId: string;
  performance?: 'expressive-v2';
  story?: 'battery-delivery' | 'bazaar-orders' | 'bag-mixup' | 'egg-market' | 'wrong-door';
  fps: number;
  durationInSeconds: number;
  audio?: {vo?: AudioCue[]; bgm?: AudioCue[]; sfx?: AudioCue[]};
  editBeats?: EditBeat[];
  narration?: NarrationBeat[];
  captions?: {start:number;end:number;text:string}[];
  shots: Shot[];
  expressions: {at: number; face: Face}[];
  subtitles: {start: number; end: number; text: string; accent?: string; speaker?: string}[];
};

export const atFrame = (seconds: number, fps: number) => Math.round(seconds * fps);

export const activeInterval = <T extends {start: number; end: number}>(
  intervals: T[], frame: number, fps: number,
) => intervals.find(({start, end}) => atFrame(start, fps) <= frame && frame < atFrame(end, fps));

export const expressionAt = (episode: Episode, frame: number, fps: number): Face => {
  let latest = -Infinity;
  let face: Face = 'neutral';
  for (const cue of episode.expressions) {
    if (cue.at >= latest && atFrame(cue.at, fps) <= frame) {
      latest = cue.at;
      face = cue.face;
    }
  }
  for (const beat of episode.narration ?? []) {
    if (beat.start >= latest && atFrame(beat.start, fps) <= frame) {
      latest = beat.start;
      face = beat.face;
    }
  }
  return face;
};

export function episodeDuration(episode: Episode) {
  const {fps, durationInSeconds, shots, expressions} = episode;
  const duration = atFrame(durationInSeconds, fps);
  if (!Number.isInteger(fps) || fps < 1 || !Number.isSafeInteger(duration) || duration < 1) {
    throw new Error('Episode memerlukan fps bulat dan durasi positif.');
  }

  let nextFrame = 0;
  const ids = new Set<string>();
  for (const shot of shots) {
    const end = atFrame(shot.end, fps);
    if (atFrame(shot.start, fps) !== nextFrame || !Number.isFinite(end) || end <= nextFrame || end > duration) {
      throw new Error(`Shot "${shot.id}" harus memenuhi timeline berurutan tanpa celah.`);
    }
    if (!shot.id || ids.has(shot.id) || !zones.includes(shot.zone) ||
        !shot.activeProps.every((id) => propIds.includes(id))) {
      throw new Error(`ID, zona, atau activeProps shot "${shot.id}" tidak valid.`);
    }
    const vectors = [shot.from, shot.to, shot.lookAt, shot.lookAtTo, shot.actor?.from, shot.actor?.to];
    if (vectors.slice(0, 3).some((vector) => !vector) ||
        vectors.some((vector) => vector && (vector.length !== 3 || !vector.every(Number.isFinite)))) {
      throw new Error(`Shot "${shot.id}" memerlukan koordinat [x, y, z] yang valid.`);
    }
    ids.add(shot.id);
    nextFrame = end;
  }

  if (nextFrame !== duration || expressions.some(({face}) => !faceIds.includes(face))) {
    throw new Error('Shot harus menutup durasi episode dan setiap ekspresi harus memakai nama yang valid.');
  }
  if (episode.editBeats?.some(({at, style}) =>
    !Number.isFinite(at) || at < 0 || atFrame(at, fps) >= duration || !editStyles.includes(style))) {
    throw new Error('Aksen edit harus memakai style yang valid dan dimulai di dalam durasi episode.');
  }
  let narrationEnd = 0;
  for (const beat of episode.narration ?? []) {
    const start = atFrame(beat.start, fps);
    const end = atFrame(beat.end, fps);
    if (!Number.isFinite(start) || !Number.isFinite(end) || start < narrationEnd ||
      end <= start || end > duration || !beat.text.trim() || !cartoonFaces.includes(beat.face)) {
      throw new Error('Cue narasi harus berurutan, tidak tumpang tindih, dan berada di dalam durasi episode.');
    }
    narrationEnd = end;
  }
  return duration;
}
