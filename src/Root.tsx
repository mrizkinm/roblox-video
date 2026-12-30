import {LombaComposition} from './videos/Lomba/Composition';
import {id as lombaId,duration as lombaFrames,fps as lombaFPS} from './videos/Lomba/Timing';
import {SuaraIbuComposition} from './videos/SuaraIbu/Composition';
import {MotionStudy} from './videos/SuaraIbu/MotionStudy';
import {duration as suaraFrames,fps as suaraFPS} from './videos/SuaraIbu/Timing';
import {FatherDramaComposition} from './videos/FatherDrama/Composition';
import {fatherFrames,fatherFPS} from './videos/FatherDrama/Timing';
import {BrotherDramaComposition} from './videos/BrotherDrama/Composition';
import {dramaFrames,dramaFPS} from './videos/BrotherDrama/Timing';
import {Composition, type CalculateMetadataFunction} from 'remotion';
import {RobloxShortsScene} from './RobloxShortsScene';
import {atFrame, episodeDuration, type Episode} from './episode';
import ep01 from './episodes/ep01.json';
import wrongDoorOriginal from './episodes/pintu-dimas.json';
import wrongDoor from './episodes/pintu-dimas-paced.json';
import {UangKasComposition} from './videos/UangKas/Composition';
import {fps as kasFPS,totalFrames as kasFrames} from './videos/UangKas/Timing';

const defaultEpisode = ep01 as unknown as Episode;
const calculateMetadata: CalculateMetadataFunction<Episode> = ({props}) => ({
  fps: props.fps,
  durationInFrames: episodeDuration(props),
});

export const Root = () => (
  <>
  <Composition id={lombaId} component={LombaComposition} width={1080} height={1920} fps={lombaFPS} durationInFrames={lombaFrames} defaultProps={{}} />
  <Composition
    id="AkuDituduhMencuriUangKas"
    component={UangKasComposition}
    width={1080}
    height={1920}
    fps={kasFPS}
    durationInFrames={kasFrames}
    defaultProps={{}}
  />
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
  <Composition
    id="PintuDimasOriginal"
    component={RobloxShortsScene}
    width={1080}
    height={1920}
    fps={wrongDoorOriginal.fps}
    durationInFrames={atFrame(wrongDoorOriginal.durationInSeconds,wrongDoorOriginal.fps)}
    defaultProps={wrongDoorOriginal as unknown as Episode}
    calculateMetadata={calculateMetadata}
  />
  <Composition
    id="AkuPuraPuraNggakKenalKakakku"
    component={BrotherDramaComposition}
    width={1080}
    height={1920}
    fps={dramaFPS}
    durationInFrames={dramaFrames}
    defaultProps={{}}
  />
  <Composition
    id="AkuBenciDibangunkanAyahSetiapPagi"
    component={FatherDramaComposition}
    width={1080}
    height={1920}
    fps={fatherFPS}
    durationInFrames={fatherFrames}
    defaultProps={{}}
  />
  <Composition id="KakakkuMenghapusSuaraTerakhirIbu" component={SuaraIbuComposition} width={1080} height={1920} fps={suaraFPS} durationInFrames={suaraFrames} defaultProps={{}} />
  <Composition id="StudiGerakFikri" component={MotionStudy} width={1080} height={1920} fps={suaraFPS} durationInFrames={8*suaraFPS} defaultProps={{}} />
  </>
);
