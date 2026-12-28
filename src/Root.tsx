import {Composition, type CalculateMetadataFunction} from 'remotion';
import {RobloxShortsScene} from './RobloxShortsScene';
import {atFrame, episodeDuration, type Episode} from './episode';
import ep01 from './episodes/ep01.json';
import wrongDoor from './episodes/pintu-dimas.json';

const defaultEpisode = ep01 as unknown as Episode;
const calculateMetadata: CalculateMetadataFunction<Episode> = ({props}) => ({
  fps: props.fps,
  durationInFrames: episodeDuration(props),
});

export const Root = () => (
  <>
  <Composition
    id="RobloxShortsEpisode"
    component={RobloxShortsScene}
    width={1080}
    height={1920}
    fps={defaultEpisode.fps}
    durationInFrames={atFrame(defaultEpisode.durationInSeconds, defaultEpisode.fps)}
    defaultProps={defaultEpisode}
    calculateMetadata={calculateMetadata}
  />
  <Composition
    id="PintuDimasSalahTujuan"
    component={RobloxShortsScene}
    width={1080}
    height={1920}
    fps={wrongDoor.fps}
    durationInFrames={atFrame(wrongDoor.durationInSeconds, wrongDoor.fps)}
    defaultProps={wrongDoor as unknown as Episode}
    calculateMetadata={calculateMetadata}
  />
  </>
);
