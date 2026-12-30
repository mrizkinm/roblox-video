import {useEffect,useMemo} from 'react';
import {ThreeCanvas} from '@remotion/three';
import {AbsoluteFill,Audio,Sequence,staticFile,useCurrentFrame,useVideoConfig} from 'remotion';
import {CameraRig} from '../../components/CameraRig';
import {VideoFonts} from '../../components/VideoFonts';
import {createBazaarFaces} from '../../components/BazaarPeople';
import {pulse,ramp} from '../BrotherDrama/Motion';
import {Faces} from './Cast';
import {Lighting} from './Sets';
import {Appeal,AtHome,OnStage} from './Action';
import {fps,stateAt,type SceneTime} from './Timing';
import {Edit} from './Edit';

function Film({time}:{time:SceneTime}){
 const {t,n,s,p}=time;
 const faces=useMemo(()=>createBazaarFaces(true),[]);
 useEffect(()=>()=>Object.values(faces).forEach(a=>{a.eyes.dispose();a.mouth.dispose();a.talkMouth?.dispose();}),[faces]);
 // Brief cutaways inside the same beats keep dialogue and foley on their original clock.
 let camera=s;
 if(n===4&&t>10.94||n===28&&t>100.05||n===35&&t<125.74){
  camera={...s,from:[-3.52,1.62,1.03],to:[-3.56,1.49,.72],lookAt:[-3.75,1.16,4.81],fov:53};
 }else if(n===20){
  // Hold on the warning before following Bima's hand to the edge of the table.
  camera={...s,start:70.8,end:72.86};
 }else if(n===5&&p<.32){
  camera={...s,from:[.86,1.89,.72],to:[.91,1.83,.94],lookAt:[0,1.387,3.91],fov:45};
 }else if(n===36&&t<129.75){
  camera={...s,from:[1.94,2.14,1.45],to:[1.79,2.13,1.45],lookAt:[.68,1.45,4.2],fov:55};
 }else if(n===37&&t>=134.26){
  camera={...s,from:[-.1,2.56,4.71],to:[-.12,2.52,4.64],lookAt:[.808,1.731,.51],fov:51};
 }
 const zoom=n===1?1+.092*pulse(p,.21,.32,.57,.89):n===2||n===37?1+.067*ramp(p,.17,.32):1;
 return <Faces.Provider value={faces}>
  <CameraRig shot={camera} frameOverride={Math.round(t*fps)} zoom={zoom}/>
  <Lighting time={time}/>
  {n===27||n>=6&&n<=12?<AtHome time={time}/>:n>=13&&n<=18?<Appeal time={time}/>:<OnStage time={time}/>}
 </Faces.Provider>;
}
const bed=staticFile('audio/father-drama/score.wav');
const score=(f:number)=>{
 const t=f/fps;
 return .52*pulse(t,3,4.3,6,6.47)+.53*pulse(t,15,16,29.85,30.5)+.54*pulse(t,35,36,60.94,61.57)+.51*pulse(t,66,67,75.35,75.94)+.33*pulse(t,89,90,92.5,93);
};
export function LombaComposition(){
 const frame=useCurrentFrame(),{width,height}=useVideoConfig(),t=frame/fps;
 const time=stateAt(frame);
 const recall=t>=117.97&&t<118.235;
 const scene=recall?stateAt(1207+frame-3539):time;
 const freeze=ramp(t,139.27,141.87);
 return <VideoFonts><AbsoluteFill style={{background:'#18223c',fontFamily:'Nunito, sans-serif'}}>
  <AbsoluteFill style={{transform:'scale('+(1-.03*freeze)+')'}}>
   <ThreeCanvas camera={{near:.05,far:65,fov:48}} shadows width={width} height={height} dpr={1}>
    <Film time={scene}/>
   </ThreeCanvas>
   <Edit time={time} seconds={t} recall={recall}/>
  </AbsoluteFill>
  <Audio src={bed} volume={score}/>
  <Sequence from={112*fps} durationInFrames={10*fps} layout="none">
   <Audio src={bed} trimBefore={94*fps} volume={f=>.44*pulse(f/fps,0,1.1,9,10)}/>
  </Sequence>
  <Sequence from={132*fps} durationInFrames={10*fps} layout="none">
   <Audio src={bed} trimBefore={94*fps} volume={f=>.62*pulse(f/fps,0,.76,9.36,9.97)}/>
  </Sequence>
  <Audio src={staticFile('audio/lomba/foley.wav')} volume={.94}/>
  {t>141.59&&<AbsoluteFill style={{background:'#12192e',opacity:ramp(t,141.59,141.96)}}/>}
 </AbsoluteFill></VideoFonts>;
}
