import {ThreeCanvas} from '@remotion/three';
import {AbsoluteFill,Audio,interpolate,staticFile,useCurrentFrame,useVideoConfig} from 'remotion';
import {CameraRig} from '../../components/CameraRig';
import {VideoFonts} from '../../components/VideoFonts';
import {SuaraStory} from './Story';
import {cueAt,shotAt,type StoryShot} from './Timing';

const insertContent:Record<NonNullable<StoryShot['insert']>,{heading:string;lines:string[];accent:string}>={
 copy:{heading:'SALINAN REKAMAN',lines:['Pesan Ibu','Tersalin ke USB'],'accent':'#579483'},
 delete:{heading:'PENYIMPANAN HP',lines:['Pesan Terakhir Ibu','Dihapus dari HP'],'accent':'#bd7169'},
 bill:{heading:'TAGIHAN LISTRIK',lines:['Tunggakan','Perlu segera dibayar'],'accent':'#a47649'},
 journal:{heading:'CATATAN FIKRI',lines:['Hari ini aku jual HP.','Maaf, Bu. Suara Ibu','sudah kusimpan.'],'accent':'#628877'},
 message:{heading:'CATATAN FIKRI',lines:['Aku juga kangen, Bu.','Aku cuma takut Dimas','ikut cemas.'],'accent':'#628877'},
};

const Insert=({kind,opacity}:{kind:NonNullable<StoryShot['insert']>;opacity:number})=>{
 const data=insertContent[kind],paper=kind==='journal'||kind==='message'||kind==='bill';
 return <div style={{position:'absolute',top:'33%',left:'15%',right:'15%',opacity,pointerEvents:'none',
  borderRadius:paper?16:34,border:paper?'3px solid #d5c09c':'10px solid #424451',
  padding:'28px 26px 32px',background:paper?'#fff0d2':'#dfebe8',color:'#344b50',
  boxShadow:'0 12px 28px rgba(24,29,38,.26)',transform:'rotate('+(paper?'-2':'0')+'deg)',textAlign:'center'}}>
   <div style={{fontFamily:'Fredoka, sans-serif',fontWeight:600,fontSize:32,color:data.accent,letterSpacing:1}}>{data.heading}</div>
   {kind==='copy'&&<div style={{display:'flex',alignItems:'center',justifyContent:'center',margin:'15px auto 4px',height:38}}>
    <div style={{width:70,height:35,borderRadius:10,background:'#e6ae53',border:'2px solid #b77f36',boxSizing:'border-box'}}/>
    <div style={{width:24,height:21,borderRadius:3,background:'#aeb7bf',border:'2px solid #78868d',boxSizing:'border-box'}}/>
   </div>}
   {kind==='delete'&&<div style={{width:44,height:5,borderRadius:9,background:'#78868a',margin:'15px auto'}}/>}
   <div style={{height:3,background:data.accent,opacity:.45,margin:'15px 0 20px'}}/>
   {data.lines.map((line,i)=><div key={line} style={{fontSize:paper?43:40,fontWeight:800,lineHeight:1.24,
     borderBottom:paper?'1px solid #cdbb98':undefined,padding:paper?'5px 0':0,
     color:!paper&&i===data.lines.length-1?data.accent:'#34434a'}}>{line}</div>)}
 </div>;
};

export const SuaraIbuComposition=()=>{
 const frame=useCurrentFrame(),{width,height,fps}=useVideoConfig(),shot=shotAt(frame);
 const t=frame/fps-shot.start,duration=shot.end-shot.start,cue=cueAt(shot,t);
 const labelOpacity=shot.label?interpolate(t,[0,.18,Math.min(2.9,duration-.4),Math.min(3.5,duration)],[1,1,1,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp'}):0;
 const insertOpacity=shot.insert?interpolate(t,[0,.3,duration-.3,duration],[0,1,1,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp'}):0;
 const end=shot.id==='ending';
 const fade=end?interpolate(t,[duration-.65,duration],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'}):0;
 const dim=['delete','protest','journal','message','apology'].includes(shot.id);
 const memory=shot.set==='hospital';
 const memoryFade=memory?interpolate(t,[0,.28,duration-.28,duration],[.45,0,0,.45],{extrapolateLeft:'clamp',extrapolateRight:'clamp'}):0;
 return <VideoFonts><AbsoluteFill style={{background:'#d9d4cc',fontFamily:'Nunito, sans-serif'}}>
  <ThreeCanvas width={width} height={height} dpr={1} camera={{near:.1,far:100,fov:43}} shadows>
   <CameraRig shot={shot}/><SuaraStory shot={shot}/>
  </ThreeCanvas>
  {dim&&<AbsoluteFill style={{pointerEvents:'none',background:'radial-gradient(ellipse at 50% 42%, transparent 53%, rgba(31,36,54,.18) 100%)'}}/>}
  {memory&&<AbsoluteFill style={{pointerEvents:'none',background:'radial-gradient(ellipse at 50% 42%, rgba(255,224,177,.06) 35%, rgba(110,74,54,.28) 100%)',boxShadow:'inset 0 0 90px rgba(124,91,67,.20)'}}/>}
  {memoryFade>0&&<AbsoluteFill style={{pointerEvents:'none',background:'#ead9bc',opacity:memoryFade}}/>}
  <Audio src={staticFile('audio/father-drama/score.wav')} volume={f=>.72*interpolate(f,[0,30,101*fps,104*fps],[0,1,1,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp'})}/>
  <Audio src={staticFile('audio/suara-ibu/foley.wav')} volume={.9}/>
  {shot.label&&<div style={{position:'absolute',top:210,left:95,right:95,textAlign:'center',opacity:labelOpacity,pointerEvents:'none'}}>
   <div style={{display:'inline-block',background:'rgba(26,39,55,.91)',color:'#fff5df',fontFamily:'Fredoka, sans-serif',fontWeight:650,fontSize:52,lineHeight:1.12,padding:'15px 27px 19px',borderRadius:24,textWrap:'balance'}}>{shot.label}</div>
  </div>}
  {shot.insert&&<Insert kind={shot.insert} opacity={insertOpacity}/>}
  {cue&&<div style={{position:'absolute',bottom:height*.219,left:width*.185,right:width*.185,textAlign:'center',
    color:'#fffaf0',fontSize:52,fontWeight:800,lineHeight:1.2,textWrap:'balance',pointerEvents:'none'}}>
    <div style={{display:'inline-block',maxWidth:'100%',boxSizing:'border-box',padding:'14px 24px 17px',borderRadius:24,background:'rgba(32,43,62,.94)',boxShadow:'0 6px 18px rgba(31,31,45,.16)'}}>
     {cue.speaker&&cue.speaker!=='Dimas VO'&&<div style={{fontSize:26,color:'#ffcf79',marginBottom:4}}>{cue.speaker}</div>}{cue.text}
    </div>
  </div>}
  {fade>0&&<AbsoluteFill style={{background:'#292b35',opacity:fade,pointerEvents:'none'}}/>}
 </AbsoluteFill></VideoFonts>;
};
