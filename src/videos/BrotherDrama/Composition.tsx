import {ThreeCanvas} from '@remotion/three';
import {AbsoluteFill,Audio,staticFile,interpolate,useCurrentFrame,useVideoConfig} from 'remotion';
import {CameraRig} from '../../components/CameraRig';
import {VideoFonts} from '../../components/VideoFonts';
import {BrotherDramaStory} from './Story';
import {captionAt,shotAt,endingActionDuration} from './Timing';
import type {Shot} from '../../episode';

const camera={near:.10,far:100,fov:43} as const;
export const BrotherDramaComposition=()=>{
 const frame=useCurrentFrame();const {width,height,fps}=useVideoConfig();
 const shot=shotAt(frame),local=frame/fps-shot.start;
 // A deliberate detail-to-reaction cut during the regret beat, without changing narration timing.
 const cameraView:Shot=shot.id==='denial' ? {...shot,from:[.10,2.48,4.75],to:[.10,2.42,4.16],lookAt:[.20,1.48,.24],fov:47} : shot.id==='return-realize' ? {...shot,lookAtTo:[-.28,1.39,-.25]} : shot.id==='warm-ending'&&local>endingActionDuration(shot)*.344 ? {...shot,from:[-.69,2.52,4.85],to:[-.78,2.44,4.62],lookAt:[-.72,1.52,-.20],fov:50} : shot.id==='brother-reaction' ? {...shot,from:[-1.62,2.60,4.20],to:[-1.62,2.50,3.83],lookAt:[-1.36,1.76,-.60],fov:45} : shot.id==='regret'&&local>(shot.end-shot.start)*.467
   ? {...shot,from:[.89,2.50,4.40],to:[.90,2.39,4.17],lookAt:[.93,1.38,.23],fov:48}
   : shot.id==='hook'&&local>(shot.end-shot.start)*.482 ? {...shot,from:[.55,2.45,4.65],to:[.50,2.38,4.45],lookAt:[.35,1.43,.28],fov:50} : shot;
 const actionView:Shot=shot.id==='brother-reaction'?{...cameraView,from:[-.35,3.35,3.90],to:[-.50,3.20,3.75],lookAt:[-1.88,1.46,-.58],fov:51}
   :shot.id==='return-gift'?{...cameraView,from:[-.05,3.15,4.35],to:[-.20,3.00,4.15],lookAt:[-1.18,1.46,-.32],fov:54}
   :shot.id==='buy-ice'?{...cameraView,from:[-.70,3.4,5.7],to:[-.40,3.25,5.4],lookAt:[-1.0,1.36,0],fov:56}:cameraView;
 const cameraShot:Shot=shot.id==='warm-ending'?{...actionView,end:shot.start+endingActionDuration(shot)}:actionView;
 const caption=captionAt(shot,frame);
 const closingStart=shot.end-shot.start-3.55;
 const closingOpacity=shot.id==='warm-ending'&&local>=closingStart
   ?interpolate(local,[closingStart,closingStart+.42,shot.end-shot.start-.32,shot.end-shot.start],[0,1,1,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp'}):0;
 const melancholy=['denial','brother-reaction','ignored-ice','night-count','envelope','regret'].includes(shot.id);
 const endFade=shot.id==='warm-ending'?interpolate(local,[shot.end-shot.start-.55,shot.end-shot.start],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'}):0;
 const labelOpacity=shot.label?interpolate(local,[0,.15,Math.min(2.4,shot.end-shot.start-.4),Math.min(2.9,shot.end-shot.start)], [1,1,1,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp'}):0;
 return <VideoFonts><AbsoluteFill style={{background:'#b9e0f5',fontFamily:'Nunito, sans-serif'}}>
  <ThreeCanvas width={width} height={height} dpr={1} camera={camera} shadows>
   <CameraRig shot={cameraShot}/>
   <BrotherDramaStory shot={shot}/>
  </ThreeCanvas>
  {melancholy&&<AbsoluteFill style={{pointerEvents:'none',background:'radial-gradient(ellipse at 50% 42%,transparent 50%,rgba(25,32,53,.20) 100%)'}}/>}
  <Audio src={staticFile("audio/brother-drama-vo/drama_voiceover.wav")} volume={1} />
  <Audio src={staticFile("audio/brother-drama-vo/senyum-yang-sama.wav")} volume={.90} />
  <Audio src={staticFile("audio/brother-drama-vo/drama_foley.wav")} volume={1.22} />
  {shot.label&&labelOpacity>0&&<div style={{position:'absolute',top:236,left:100,right:100,display:'flex',justifyContent:'center',pointerEvents:'none',opacity:labelOpacity}}>
    <div style={{maxWidth:850,background:'rgba(26,39,55,.91)',color:'#fff5df',fontFamily:'Fredoka, sans-serif',fontWeight:650,fontSize:shot.id==='hook'?56:40,letterSpacing:.2,lineHeight:1.12,padding:'15px 27px 19px',borderRadius:24,textAlign:'center',textWrap:'balance',boxShadow:'0 6px 13px rgba(21,32,46,.18)'}}>{shot.label}</div>
  </div>}
  {caption&&<div style={{position:'absolute',bottom:height*.219,left:width*.185,right:width*.185,textAlign:'center',fontSize:52,fontWeight:800,lineHeight:1.2,letterSpacing:-.4,color:'#fffaf0',textWrap:'balance',pointerEvents:'none'}}>
    <div style={{display:'inline-block',maxWidth:'100%',boxSizing:'border-box',padding:'14px 24px 17px',borderRadius:24,background:'rgba(32,43,62,.94)',boxShadow:'0 6px 18px rgba(31,31,45,.16)'}}>
      {shot.speaker&&shot.speaker!=='Dimas'&&<div style={{fontSize:26,fontWeight:800,color:'#ffcf79',marginBottom:4}}>{shot.speaker}</div>}
      {caption}
    </div>
  </div>}
  {closingOpacity>0&&<>
    <AbsoluteFill style={{opacity:closingOpacity,pointerEvents:'none',background:'linear-gradient(180deg,transparent 45%,rgba(23,25,34,.05) 58%,rgba(23,25,34,.77) 82%,rgba(23,25,34,.86) 100%)'}}/>
    <div style={{position:'absolute',bottom:height*.215,left:width*.185,right:width*.185,textAlign:'center',opacity:closingOpacity,pointerEvents:'none',color:'#fff6e5',fontWeight:800,fontSize:54,lineHeight:1.20,letterSpacing:-.65,textShadow:'0 3px 8px rgba(20,23,32,.5)'}}>
      <div style={{width:65,height:4,borderRadius:4,background:'#e9bc70',margin:'0 auto 22px'}}/>
      Jangan malu pada orang<br/>yang <span style={{color:'#ffda93'}}>diam-diam berjuang</span><br/>untukmu.
    </div>
  </>}
  {endFade>0&&<AbsoluteFill style={{background:"#201f25",opacity:endFade,pointerEvents:"none"}}/>}
 </AbsoluteFill></VideoFonts>;
};
