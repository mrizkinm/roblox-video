import {ThreeCanvas} from '@remotion/three';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {CameraRig} from './components/CameraRig';
import {NightEnvironment} from './components/NightEnvironment';
import {RobloxR6Character} from './components/RobloxR6Character';
import {activeInterval, atFrame, expressionAt, type Episode} from './episode';

const camera = {near: 0.1, far: 100, fov: 40} as const;
const audioDefaults = {vo: 1, bgm: 0.22, sfx: 0.7} as const;
const audioTracks = ['bgm', 'vo', 'sfx'] as const;

const EpisodeAudio = ({audio}: Pick<Episode, 'audio'>) => {
  const {fps, durationInFrames} = useVideoConfig();
  return audioTracks.flatMap((track) => (audio?.[track] ?? []).map((cue, index) => {
    const from = Math.max(0, atFrame(cue.start ?? 0, fps));
    const end = Math.min(durationInFrames, atFrame(cue.end ?? durationInFrames / fps, fps));
    if (end <= from) return null;
    return (
      <Sequence key={track + index} name={track.toUpperCase()} from={from} durationInFrames={end - from} layout="none">
        <Audio src={staticFile(cue.src)} volume={cue.volume ?? audioDefaults[track]} loop={cue.loop ?? false} />
      </Sequence>
    );
  }));
};

export const RobloxShortsScene = (episode: Episode) => {
  const frame = useCurrentFrame();
  const {width, height, fps} = useVideoConfig();
  const shot = activeInterval(episode.shots, frame, fps) ?? episode.shots[0];
  const subtitle = activeInterval(episode.subtitles, frame, fps);
  const face = expressionAt(episode, frame, fps);

  return (
    <AbsoluteFill style={{backgroundColor: '#132038', color: '#fff6db', fontFamily: 'Arial, sans-serif'}}>
      <ThreeCanvas width={width} height={height} dpr={1} camera={camera} shadows>
        <CameraRig shot={shot} />
        <NightEnvironment shot={shot} />
        <RobloxR6Character shot={shot} face={face} />
      </ThreeCanvas>
      {shot.timestamp && (
        <div style={{
          position: 'absolute', top: 120, left: 86,
          color: '#ffe382', background: '#192334', border: '2px solid #ffc875',
          borderRadius: 14, padding: '12px 22px', fontFamily: 'monospace',
          fontSize: 48, fontWeight: 800, letterSpacing: 4, lineHeight: 1,
          boxShadow: '0 5px 0 #101927',
        }}>
          {shot.timestamp}
        </div>
      )}
      {subtitle && (
        <div style={{
          position: 'absolute', bottom: 305, left: 88, right: 88, textAlign: 'center',
          fontSize: 104, fontWeight: 900, letterSpacing: -2, lineHeight: 0.98,
          color: '#ffe04d', textTransform: 'uppercase', textWrap: 'balance',
          WebkitTextStroke: '11px #1c1625', paintOrder: 'stroke fill',
          textShadow: '0 9px 0 #271a2b, 0 15px 25px #100c21',
        }}>
          {subtitle.text}{subtitle.accent && <> <span style={{color: '#fff6db'}}>{subtitle.accent}</span></>}
        </div>
      )}
      <EpisodeAudio audio={episode.audio} />
    </AbsoluteFill>
  );
};
