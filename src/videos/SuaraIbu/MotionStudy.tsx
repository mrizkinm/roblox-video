import {AbsoluteFill,useCurrentFrame,useVideoConfig} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {CameraRig} from '../../components/CameraRig';
import {SuaraStory} from './Story';
import {fps,shotAt} from './Timing';

/** Silent, eight-second motion review of two sections in the episode. */
export const MotionStudy=()=>{
 const frame=useCurrentFrame(),{width,height}=useVideoConfig();
 const walk=frame<4*fps,local=walk?frame:frame-4*fps;
 const source=Math.round((walk?17:66)*fps+local*1.25);
 const shot=shotAt(source);
 return <AbsoluteFill style={{background:'#d9d4cc'}}>
  <ThreeCanvas width={width} height={height} dpr={1} camera={{near:.1,far:100,fov:43}} shadows>
   <CameraRig shot={shot} frameOverride={source}/><SuaraStory shot={shot} frameOverride={source}/>
  </ThreeCanvas>
  <div style={{position:'absolute',top:210,left:95,right:95,textAlign:'center',fontFamily:'Nunito, sans-serif',color:'#fff4df',fontSize:38,fontWeight:800,pointerEvents:'none'}}>
   <span style={{display:'inline-block',padding:'12px 22px',background:'rgba(32,43,62,.90)',borderRadius:18}}>
    {walk?'STUDI GERAK · BERJALAN':'STUDI GERAK · SERAH USB'}
   </span>
  </div>
 </AbsoluteFill>;
};
