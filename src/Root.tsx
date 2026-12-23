import {Composition, type CalculateMetadataFunction} from 'remotion';
import {RobloxShortsScene} from './RobloxShortsScene';
import {atFrame, episodeDuration, type Episode} from './episode';
import ep01 from './episodes/ep01.json';

const defaultEpisode = ep01 as unknown as Episode;
const calculateMetadata: CalculateMetadataFunction<Episode> = ({props}) => ({
  fps: props.fps,
  durationInFrames: episodeDuration(props),
});

export const Root = () => (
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
);
