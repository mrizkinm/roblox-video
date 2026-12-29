import {ThreeCanvas} from '@remotion/three';
import {AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {CameraRig} from './components/CameraRig';
import {NightEnvironment} from './components/NightEnvironment';
import {RobloxR6Character} from './components/RobloxR6Character';
import {BatteryStory} from './components/BatteryStory';
import {BazaarStory} from './components/BazaarStory';
import {BagMixupStory} from './components/BagMixupStory';
import {EggMarketStory} from './components/EggMarketStory';
import {WrongDoorStory, DoorChat} from './components/WrongDoorStory';
import {editAt, ImpactEditing} from './components/ImpactEditing';
import {VideoFonts} from './components/VideoFonts';
import {activeInterval, atFrame, expressionAt, type Episode} from './episode';

const camera = {near: 0.1, far: 100, fov: 40} as const;
const audioDefaults = {vo: 1, bgm: 0.22, sfx: 0.7} as const;
const audioTracks = ['bgm', 'vo', 'sfx'] as const;

const EpisodeAudio = ({audio, narratorName}: Pick<Episode, 'audio'> & {narratorName?: string}) => {
  const {fps, durationInFrames} = useVideoConfig();
  return audioTracks.flatMap((track) => (audio?.[track] ?? []).map((cue, index) => {
    const from = Math.max(0, atFrame(cue.start ?? 0, fps));
    const end = Math.min(durationInFrames, atFrame(cue.end ?? durationInFrames / fps, fps));
    if (end <= from) return null;
    return (
      <Sequence key={track + index} name={track === 'vo' && narratorName ? `VO ${narratorName}` : track.toUpperCase()} from={from} durationInFrames={end - from}
        layout={track === 'vo' ? 'absolute-fill' : 'none'} premountFor={track === 'vo' ? fps : undefined}
        style={track === 'vo' ? {pointerEvents: 'none'} : undefined}>
        <Audio src={staticFile(cue.src)} volume={cue.volume ?? audioDefaults[track]} loop={cue.loop ?? false}
          useWebAudioApi={track === 'vo' ? false : undefined} />
      </Sequence>
    );
  }));
};

export const RobloxShortsScene = (episode: Episode) => {
  const frame = useCurrentFrame();
  const {width, height, fps} = useVideoConfig();
  const shot = activeInterval(episode.shots, frame, fps) ?? episode.shots[0];
  const narration = activeInterval(episode.narration ?? [], frame, fps);
  const dialogue = activeInterval(episode.subtitles, frame, fps);
  const wrongDoor = episode.story === 'wrong-door';
  const expressive = episode.performance === 'expressive-v2';
  const emotionStart = Math.max(0,...(episode.narration??[]).filter(n=>atFrame(n.start,fps)<=frame).map(n=>atFrame(n.start,fps)),...episode.expressions.filter(e=>atFrame(e.at,fps)<=frame).map(e=>atFrame(e.at,fps)));
  const emotionAge = (frame-emotionStart)/fps;
  const shortCaption=activeInterval(episode.captions??[],frame,fps);
  const subtitle = expressive && episode.captions
    ? shortCaption ? {...shortCaption,speaker:undefined,accent:undefined}:undefined
    : narration ? {...narration, speaker: undefined, accent: undefined}
    : wrongDoor ? undefined : dialogue;
  const face = expressionAt(episode, frame, fps);
  const staged = episode.story === 'battery-delivery';
  const mixup = episode.story === 'bag-mixup';
  const eggMarket = episode.story === 'egg-market';
  const subtitleLabel = subtitle?.speaker;
  const atBazaar = wrongDoor || eggMarket || mixup || episode.story === 'bazaar-orders';
  const orderSent = eggMarket && shot.id === 'two-eggs-short' && frame >= atFrame(shot.start + 0.3, fps);
  const orderReminder = eggMarket && shot.id === 'twelve-orders';
  const edit = editAt(episode.editBeats ?? [], frame, fps);
  const orderAge = (frame - atFrame(shot.start + (orderSent ? 0.3 : 0), fps)) / fps;
  const orderScale = interpolate(orderAge, [0, 0.11, 0.21], [0.91, 1.025, 1],
    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  return (
    <VideoFonts>
    <AbsoluteFill style={{backgroundColor: atBazaar ? '#abdfff' : '#132038', color: '#fff6db', fontFamily: 'Nunito, sans-serif'}}>
      <ThreeCanvas width={width} height={height} dpr={1} camera={camera} shadows>
        <CameraRig shot={shot} zoom={edit.zoom} filmOffset={edit.filmOffset} expressive={expressive} />
        {wrongDoor ? <WrongDoorStory shot={shot} subtitle={dialogue} face={face} expressive={expressive} emotionAge={emotionAge} />
          : eggMarket ? <EggMarketStory shot={shot} />
          : mixup ? <BagMixupStory shot={shot} dimasFace={face} subtitle={subtitle} />
          : atBazaar ? <BazaarStory shot={shot} dimasFace={face} subtitle={subtitle} /> : <>
          <NightEnvironment shot={shot} staged={staged} />
          {staged && <BatteryStory shot={shot} />}
          {shot.actor !== null && <RobloxR6Character shot={shot} face={face} />}
        </>}
      </ThreeCanvas>
      <ImpactEditing edit={edit} />
      {wrongDoor && <DoorChat shot={shot} />}
      {(orderSent || orderReminder) && (
        <div style={{
          position: 'absolute', top: 171, left: 116, color: '#233849', background: '#fff6dc',
          borderRadius: 24, padding: '17px 31px', fontWeight: 900, fontSize: 42,
          boxShadow: '0 5px 0 #94b1a2', transform: `scale(${orderScale})`, transformOrigin: 'top left',
        }}>
          <div style={{fontSize: 27, color: '#416e56'}}>{orderSent ? 'Dimas' : 'Bu Rini'} · Grup Bazar RT</div>
          {orderSent ? '12 nasi telur siap jam 9, Bu!' : 'Ibu ambil jam 9 ya, Dim'}
        </div>
      )}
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
      {subtitle && (atBazaar ? (
        <div style={{
          // Portrait caption: symmetric side margins and a lower, visually balanced position.
          // Apply to expressive-v2 (original composition remains a visual reference).
          position: 'absolute', bottom: expressive ? height * 0.219 : 125,
          left: expressive ? width * 0.185 : 105, right: expressive ? width * 0.185 : 105, textAlign: 'center',
          fontSize: expressive ? 52 : 57, fontWeight: 800, lineHeight: 1.2, letterSpacing: -0.4, textWrap: 'balance', color: '#fffaf0',
        }}>
          <div style={{
            display: 'inline-block', maxWidth: '100%', boxSizing: 'border-box',
            padding: expressive ? '14px 24px 17px' : '18px 32px 24px', borderRadius: 24,
            overflowWrap: 'break-word',
            background: 'rgba(32, 43, 62, 0.94)', boxShadow: '0 6px 18px rgba(31, 31, 45, 0.16)',
          }}>
            {subtitleLabel && <div style={{fontSize: 29, fontWeight: 700, color: '#ffcf79', marginBottom: 8, letterSpacing: 0.5}}>{subtitleLabel}</div>}
            {subtitle.text}
          </div>
        </div>
      ) : (
        <div style={{
          position: 'absolute', bottom: 305, left: 88, right: 88, textAlign: 'center',
          fontSize: 104, fontWeight: 900, letterSpacing: -2, lineHeight: 0.98,
          color: '#ffe04d', textTransform: 'uppercase', textWrap: 'balance',
          WebkitTextStroke: '11px #1c1625', paintOrder: 'stroke fill',
          textShadow: '0 9px 0 #271a2b, 0 15px 25px #100c21',
        }}>
          {subtitle.text}{subtitle.accent && <> <span style={{color: '#fff6db'}}>{subtitle.accent}</span></>}
        </div>
      ))}
      <EpisodeAudio audio={episode.audio} narratorName={wrongDoor ? 'Dimas' : undefined} />
    </AbsoluteFill>
    </VideoFonts>
  );
};
