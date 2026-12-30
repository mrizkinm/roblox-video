import {AbsoluteFill} from 'remotion';
import {ramp,pulse} from '../BrotherDrama/Motion';
import type {SceneTime} from './Timing';
const ink='#182547',gold='#ffda5e',white='#fff8e9';
const locations:Record<number,string>={6:'SEMALAM',13:'JUMAT  •  SEHABIS FOTO',19:'SABTU  •  DEMO JURI',27:'REKAMAN ASLI'};
function Evidence({time}:{time:SceneTime}){
 const {n,p}=time;
 if(![9,10,11,14,16].includes(n)||n===9&&p<.53||n===14&&p<.2)return null;
 const form=n===11||n===14,del=n===14||p>.42;
 return <div style={{position:'absolute',top:n===10?1140:n===11||n===14?220:n===16?1024:951,left:160,width:760,boxSizing:'border-box',borderRadius:31,background:'#fff9eb',boxShadow:'0 13px 26px #17203f55',padding:'23px 37px 30px',color:ink,fontSize:44,fontWeight:850,lineHeight:1.2,transform:'translateY('+(1-ramp(p,n===9?.53:n===14?.2:0,n===9?.63:n===14?.3:.10))*42+'px)'}}>
  <div style={{fontSize:32,letterSpacing:2,color:'#166d72',marginBottom:10}}>
   {n===10?'PESAN DARI AYAH':form?'PENDAFTARAN   /   STAN 07':n===9?'SALINAN UNTUK BIMA':'PERBANDINGAN VIDEO'}
  </div>
  {n===10?'Kali ini kamu bikin apa? Jangan cuma numpang nama lagi.':form?<div style={{display:'flex',alignItems:'center',gap:18}}>
   {!del&&<span style={{background:p>.17?'#ffc0ae':'transparent',textDecoration:p>.32?'line-through':'none'}}>DIMAS</span>}BIMA
   <span style={{marginLeft:'auto',fontSize:32,color:white,background:del&&(n===14||p>.75)?'#12645d':ink,borderRadius:19,padding:'9px 21px'}}>{n===14||p>.75?'✓  Terkirim':'Kirim'}</span>
  </div>:<>
   <div style={{height:55,display:'flex',gap:8,margin:'16px 0'}}>
    <div style={{background:'#dd5444',color:'white',width:'33%',borderRadius:9,textAlign:'center',fontSize:35,lineHeight:'55px',opacity:1}}>5 detik</div>
    <div style={{background:'#136d78',flex:1,borderRadius:9,color:white,textAlign:'center',fontSize:35,lineHeight:'55px'}}>Video lomba</div>
   </div>
   {n===16&&<div style={{fontSize:37}}>Asli 00:15　→　Lomba 00:10</div>}
  </>}
 </div>;
}
export function Edit({time,seconds,recall}:{time:SceneTime;seconds:number;recall:boolean}){
 const {n,p,cue}=time;
 const finder=n===1||n===5&&p>.32||n===27||n===38;
 const flash=Math.max(...[14.91,139.26].map(x=>pulse(seconds,x-.045,x+.016,x+.045,x+.239)));
 const label=locations[n],memory=n>=6&&n<=12||recall;
 return <>
  <AbsoluteFill style={{background:memory?'radial-gradient(ellipse, #ffa43709 40%,#75244f57 115%)':'radial-gradient(ellipse,#16214800 56%,#17224633 100%)'}}/>
  {finder&&<>{[0,1,2,3].map(i=><div key={i} style={{position:'absolute',width:78,height:78,
   top:i<2?288:1510,left:i%2?916:86,borderTop:'7px solid #fff9',borderLeft:'7px solid #fff9',
   transform:'rotate('+[0,90,270,180][i]+'deg)'}}/>)}</>}
  {n===1&&<div style={{position:'absolute',top:196,width:'100%',textAlign:'center',fontFamily:'Fredoka',fontWeight:700,fontSize:69,lineHeight:1.05,color:white,WebkitTextStroke:'14px '+ink,paintOrder:'stroke fill',textShadow:'0px 12px 0px '+ink}}>
   TEMANKU MENGHAPUS<br/><span style={{color:gold}}>NAMAKU DARI LOMBA</span>
  </div>}
  {label&&<div style={{position:'absolute',top:224,left:70,right:70,textAlign:'center',opacity:n===27?1:1-ramp(p,.64,.84)}}>
   <span style={{font:'600 47px Fredoka',background:ink,color:white,borderRadius:22,padding:'13px 27px'}}>{n===27&&<span style={{color:'#ff6158'}}>●　</span>}{label}</span>
  </div>}
  {n===2&&<div style={{position:'absolute',top:208,width:'100%',textAlign:'center'}}>
   <span style={{font:'600 43px Fredoka',background:ink,color:gold,borderRadius:18,padding:'14px 23px'}}>JUMAT  •  PILIHAN PENONTON</span>
  </div>}
  {n===29&&<div style={{position:'absolute',top:203,left:168,right:168,padding:'22px 34px',borderRadius:23,background:'#fff9e8',color:ink,fontSize:42,fontWeight:900,boxShadow:'0 7px 19px #13253b55'}}>
   <div style={{color:'#126562'}}>Sketsa 12/06　·　DIMAS</div>
   <div style={{color:'#ac3727',opacity:ramp(p,.28,.43)}}>Formulir 07　·　BIMA</div>
  </div>}
  <Evidence time={time}/>
  {cue&&<div style={{position:'absolute',bottom:n===2?1435:420,left:179,right:179,textAlign:'center',fontWeight:900,fontSize:52,lineHeight:1.15,color:white,textWrap:'balance'}}>
   <div style={{display:'inline-block',padding:'14px 25px 19px',background:'rgba(20,32,60,.95)',borderRadius:26,boxShadow:'0 7px 15px #14203c27'}}>
    {cue.speaker!=='Dimas VO'&&<div style={{fontSize:31,color:gold,marginBottom:4}}>{cue.speaker}</div>}
    {cue.text}
   </div>
  </div>}
  {n===39&&<AbsoluteFill style={{border:'23px solid '+white,boxSizing:'border-box',opacity:ramp(seconds,139.32,139.55)}}/>}
  {flash>0&&<AbsoluteFill style={{background:'white',opacity:flash}}/>}
 </>;
}
