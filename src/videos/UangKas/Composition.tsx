import {ThreeCanvas} from '@remotion/three';
import {AbsoluteFill,Audio,Sequence,interpolate,staticFile,useCurrentFrame,useVideoConfig} from 'remotion';
import {CameraRig} from '../../components/CameraRig';
import {VideoFonts} from '../../components/VideoFonts';
import {editAt,ImpactEditing} from '../../components/ImpactEditing';
import {UangKasStory} from './Story';
import {beatAt,cameraFor,captionFor,startOf} from './Timing';

const edits=[{at:0,style:'hit' as const},{at:startOf('discovery'),style:'punch' as const},{at:startOf('tape'),style:'punch' as const}];
const sounds=[{at:0,src:'audio/edit-hit.wav',volume:.54},{at:3.5,src:'audio/edit-swish.wav',volume:.32},
 {at:startOf('return'),src:'audio/edit-swish.wav',volume:.28},{at:startOf('discovery'),src:'audio/edit-hit.wav',volume:.38},
 {at:startOf('tape'),src:'audio/chime.wav',volume:.32},
 {at:startOf('ending')+2.8,src:'audio/chime.wav',volume:.20}];

const flashStart=startOf('flash-home');
const flashEnd=startOf('private-reason');

export const UangKasComposition=()=>{
 const frame=useCurrentFrame();const {width,height,fps}=useVideoConfig();
 const beat=beatAt(frame),shot=cameraFor(beat),local=frame/fps-startOf(beat.id);
 const caption=captionFor(beat,frame);
 const flashTime=frame/fps-flashStart;
 const isFlash=flashTime>=0&&frame/fps<flashEnd;
 const flashLength=flashEnd-flashStart;
 // A short warm light wash marks both cuts. All values are frame-derived.
 const wash=isFlash?interpolate(flashTime,[0,.35,flashLength-.35,flashLength-1/fps],[.56,0,0,.48],
   {extrapolateLeft:'clamp',extrapolateRight:'clamp'}):0;
 const edit=editAt(edits,frame,fps);
 const title=beat.id==='hook'?interpolate(local,[0,.12,2.9,3.3],[1,1,1,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp'}):0;
 const remaining=shot.end-frame/fps;
 const endFade=beat.id==='ending'?interpolate(remaining,[1/fps,.72],[1,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp'}):0;
 const endWarm=beat.id==='ending'?interpolate(remaining,[0,1.8],[.30,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp'}):0;
 return <VideoFonts><AbsoluteFill style={{background:'#b9dded',fontFamily:'Nunito, sans-serif'}}>
   <AbsoluteFill style={{filter:isFlash?'sepia(0.18) saturate(0.84) contrast(0.96) brightness(1.04)':undefined}}>
     <ThreeCanvas width={width} height={height} dpr={1} camera={{near:.1,far:100,fov:44}} shadows>
       <CameraRig shot={shot} zoom={edit.zoom} filmOffset={edit.filmOffset}/>
       <UangKasStory beat={beat}/>
     </ThreeCanvas>
   </AbsoluteFill>
   {isFlash&&<>
     <AbsoluteFill style={{pointerEvents:'none',background:'radial-gradient(ellipse at 50% 42%, transparent 48%, rgba(83, 52, 28, .24) 100%)'}}/>
     <AbsoluteFill style={{pointerEvents:'none',background:'#ffe3ad',opacity:wash}}/>
   </>}
   <ImpactEditing edit={edit}/>
   {title>0&&<div style={{position:'absolute',top:220,left:100,right:100,textAlign:'center',opacity:title,pointerEvents:'none'}}>
     <div style={{display:'inline-block',background:'#54396b',border:'3px solid #ffdfa0',color:'#fff4da',borderRadius:22,
       fontFamily:'Fredoka, sans-serif',fontWeight:650,fontSize:56,lineHeight:1.1,padding:'13px 24px 17px',boxShadow:'0 6px 0 #342844'}}>
       AKU DITUDUH MENCURI!
     </div>
   </div>}
   {beat.id==='before'&&<div style={{position:'absolute',top:220,left:120,right:120,textAlign:'center',
     color:'#fff4da',background:'rgba(40,52,71,.92)',borderRadius:20,padding:'14px 20px',fontFamily:'Fredoka, sans-serif',fontSize:42}}>
     BEBERAPA MENIT SEBELUMNYA
   </div>}
   {beat.id==='sorry'&&<div style={{position:'absolute',top:220,left:120,right:120,textAlign:'center',
     color:'#fff4da',background:'rgba(40,52,71,.92)',borderRadius:20,padding:'14px 20px',fontFamily:'Fredoka, sans-serif',fontSize:42}}>
     SAAT ISTIRAHAT
   </div>}
   {['flash-home','flash-pharmacy'].includes(beat.id)&&<div style={{
     position:'absolute',top:220,left:120,right:120,textAlign:'center',color:'#fff4da',
     background:'rgba(92,63,42,.94)',borderRadius:20,padding:'14px 20px',fontFamily:'Fredoka, sans-serif',fontSize:42}}>
     KILAS BALIK · KEMARIN
   </div>}
   {caption&&endFade===0&&<div style={{position:'absolute',bottom:height*.219,left:width*.185,right:width*.185,textAlign:'center',fontSize:52,
     fontWeight:800,lineHeight:1.2,letterSpacing:-.4,color:'#fffaf0',textWrap:'balance',pointerEvents:'none'}}>
     <div style={{display:'inline-block',maxWidth:'100%',boxSizing:'border-box',padding:'14px 24px 17px',borderRadius:24,
       background:'rgba(32,43,62,.94)',boxShadow:'0 6px 18px rgba(31,31,45,.16)'}}>
       {!['Dimas'].includes(beat.speaker)&&<div style={{fontSize:26,fontWeight:800,color:'#ffcf79',marginBottom:4}}>{beat.speaker}</div>}
       {caption}
     </div>
   </div>}
   {endWarm>0&&<AbsoluteFill style={{pointerEvents:'none',background:`radial-gradient(ellipse at center, transparent 40%, rgba(62,35,20,${endWarm}) 100%)`}}/>}
   {endFade>0&&<AbsoluteFill style={{pointerEvents:'none',background:'#30241f',opacity:endFade}}/>}
   {sounds.map(s=><Sequence key={s.at} from={Math.round(s.at*fps)} durationInFrames={Math.round(fps*.8)} layout="none">
     <Audio src={staticFile(s.src)} volume={s.volume}/>
   </Sequence>)}
 </AbsoluteFill></VideoFonts>;
};
