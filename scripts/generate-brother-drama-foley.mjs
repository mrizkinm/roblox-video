/** Original, scene-synced foley/ambience for BrotherDrama. No external recordings. */
import fs from 'node:fs';
const cue=JSON.parse(fs.readFileSync(new URL('../src/videos/BrotherDrama/VoiceTiming.json',import.meta.url),'utf8'));
const SR=48000,duration=cue['warm-ending'].endFrame/30,N=Math.round(SR*duration);
const L=new Float32Array(N),R=new Float32Array(N);
let seed=221903;
const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)*2-1;
const clamp=x=>Math.max(0,Math.min(1,x)),smooth=x=>{x=clamp(x);return x*x*(3-2*x)};
const amp=db=>10**(db/20),tau=2*Math.PI;
const at=(id,p=0)=>(cue[id].startFrame+(id==='warm-ending'?Math.max(177,(cue[id].endFrame-cue[id].startFrame)-103.5):(cue[id].endFrame-cue[id].startFrame))*p)/30;
const len=id=>(cue[id].endFrame-cue[id].startFrame)/30;
function sound(time,seconds,db,pan,fn){
 const st=Math.round(time*SR),n=Math.round(seconds*SR),a=new Float32Array(n);
 let peak=.000001,low=0,fast=0;
 for(let j=0;j<n;j++){
  const t=j/SR,z=rand();low+=.055*(z-low);fast+=.32*(z-fast);
  const v=fn(t,z,low,fast,j)*smooth(t/.003)*smooth((seconds-t)/.025);a[j]=v;peak=Math.max(peak,Math.abs(v));
 }
 const g=amp(db)/peak,gl=Math.sqrt((1-pan)*.5)*g,gr=Math.sqrt((1+pan)*.5)*g;
 for(let j=0;j<n&&st+j<N;j++)if(st+j>=0){L[st+j]+=a[j]*gl;R[st+j]+=a[j]*gr;}
}
const exp=(t,k)=>Math.exp(-Math.max(0,t)*k);
const step=(time,db,pan,indoor=false)=>sound(time,.175,db,pan,(t,z,l,f)=>{
 const heel=(.8*Math.sin(tau*(85*t-55*t*t))+.22*l+.10*f)*exp(t,31);
 const q=t-.042,toe=q>0?(.32*Math.sin(tau*125*q)+.34*(f-l))*exp(q,34):0;
 return heel+toe+(indoor?.14:.32)*(f-l)*exp(t,16);
});
const coin=(time,db,pan)=>sound(time,.24,db,pan,(t,z,l,f)=>{
 const a=Math.sin(tau*1840*t)*.44+Math.sin(tau*2718*t)*.32+Math.sin(tau*4140*t)*.18;
 return a*exp(t,21)+(f-l)*.30*exp(t,85);
});
const paper=(time,db,pan)=>sound(time,.5,db,pan,(t,z,l,f)=>{
 const waves=.22+.8*Math.pow(Math.max(0,Math.sin(tau*8.1*t)),3);
 return (f-l)*waves*exp(t,2.5)+.18*(z-f)*Math.pow(Math.max(0,Math.sin(tau*29*t)),9);
});
const wrapper=(time,db,pan)=>sound(time,.32,db,pan,(t,z,l,f)=>{
 const crinkle=Math.pow(Math.max(0,Math.sin(tau*23.7*t)),7);
 return (.18*(f-l)+.70*(z-f)*crinkle)*exp(t,7);
});
const cooler=(time,db,pan)=>sound(time,.32,db,pan,(t,z,l,f)=>.7*Math.sin(tau*(105*t-40*t*t))*exp(t,20)+.30*(f-l)*exp(t,13));
const cloth=(time,db,pan)=>sound(time,.24,db,pan,(t,z,l,f)=>(f-l)*Math.sin(Math.PI*t/.24)*(.25+.65*exp(t,2)));
const bell=(time,db)=>sound(time,1.25,db,-.26,(t,z,l,f)=>(Math.sin(tau*812*t)+.5*Math.sin(tau*1388*t)+.25*Math.sin(tau*1957*t))*exp(t,4.4));
const bird=(time,db,pan)=>sound(time,.24,db,pan,(t,z,l,f)=>Math.sin(tau*(2650*t+1250*t*t))*(.22+.1*z)*Math.pow(Math.sin(Math.PI*t/.24),2));

// Low non-vocal room tone and schoolyard air. Smooth location transitions and an intentional hush.
const schoolRanges=[[0,at('shoe')],[at('school-gate'),at('night-count')],[at('return'),duration]];
let slow=0,mid=0,side=0;
for(let i=0;i<N;i++){
 const t=i/SR,z=rand(),w=rand();slow+=.006*(z-slow);mid+=.045*(z-mid);side+=.019*(w-side);
 let school=0;
 for(const [start,end] of schoolRanges)school=Math.max(school,smooth((t-start+.025)/.24)*smooth((end-t)/.28));
 const hush=1-.88*smooth((t-at('denial')+.15)/.35)*(1-smooth((t-at('brother-reaction')-.85)/.8));
 const ending=1-smooth((t-(duration-5.2))/1.65);
 const base=(school*(slow*.115+mid*.052)*hush + (1-school)*(slow*.013+mid*.005))*ending;
 L[i]+=base+side*.007*school*hush*ending;R[i]+=base-side*.007*school*hush*ending;
}
// Heel strikes are aligned to the same smoothstep distance used by travel() and the gait cycle.
function walk(id,p0,p1,distance,scale,pan,db,indoor=false){
 const d=distance/scale;
 for(let stride=.5;stride<d-.05;stride+=.5){
  let lo=0,hi=1;
  for(let i=0;i<20;i++){const m=(lo+hi)/2;if(smooth(m)<stride/d)lo=m;else hi=m}
  const p=p0+(p1-p0)*(lo+hi)/2;
  step(at(id,p),db+(rand()*1.8),pan+rand()*.09,indoor);
 }
}
walk('school-gate',.04,.63,Math.hypot(.78,2.52),.83,.12,-24);
walk('school-gate',.04,.67,Math.hypot(.76,2.34),.83,.28,-27);
walk('ignored-ice',.23,.91,Math.hypot(2.03,1.02),.83,.32,-25);
walk('ignored-ice',.25,.92,Math.hypot(2.18,1.26),.83,.47,-29);
walk('night-count',0,.42,Math.hypot(.93,.60),.83,.24,-28,true);
walk('return',.08,.67,Math.hypot(.23,2.41),.83,.18,-24);
walk('return',.04,.67,Math.hypot(2.69,2.53),.83,-.1,-27);
walk('return-realize',.20,.52,Math.hypot(1.18,.83),.83,.24,-28);
walk('return-realize',.47,.96,Math.hypot(1.85,.09),.83,.08,-25);
walk('buy-ice',.02,.33,Math.hypot(1.85,.28),.83,-.20,-27);
walk('buy-ice',.62,.99,Math.hypot(1.98,.07),.83,-.12,-27);
walk('friend-returns',.03,.34,Math.hypot(.08,.65),.83,.22,-28);
walk('warm-ending',.37,.64,Math.hypot(2.45,.62),.83,.34,-29);
walk('warm-ending',.38,.59,Math.hypot(.21,.39),1,-.18,-30);
// Practical action cues: shoe, school bell, coins and envelope, ice package exchanges.
cloth(at('shoe',.25),-28,.18);paper(at('shoe',.48),-30,.10);
bell(at('school-gate')+.07,-33);
bird(at('return')+.18,-39,-.65);bird(at('return')+.48,-41,-.60);
wrapper(at('hook',.38),-30,-.25);
cooler(at('brother-reaction',.27),-27,-.35);
cooler(at('ignored-ice',.85),-28,-.35);
wrapper(at('brother-reaction',.77),-28,-.20);
wrapper(at('ignored-ice',.50),-31,-.26);
for(const p of [.45,.56,.77,.90]){
 coin(at('night-count',p),-23+(rand()*1.6),-.23);
 if(p===.56||p===.90)coin(at('night-count',p)+.062,-28,-.20);
}
paper(at('envelope',.39),-24,-.12);coin(at('envelope',.63),-23,-.16);
paper(at('envelope',.65),-28,-.16);
cloth(at('regret',.62),-32,.20);
cooler(at('return-gift',.24),-27,-.35);
wrapper(at('return-gift',.60),-27,-.20);
wrapper(at('return-gift',.96),-25,.04);
cooler(at('return-realize',.18),-28,-.35);
cloth(at('forgive',.47),-28,-.20);
wrapper(at('friend-returns',.66),-24,.21);
cooler(at('buy-ice',.20),-25,-.32);
cooler(at('buy-ice',.85),-27,-.32);
wrapper(at('buy-ice',.55),-27,-.20);
wrapper(at('buy-ice',.69),-27,-.08);
wrapper(at('warm-ending',.20),-25,.14);
cooler(at('warm-ending',.55),-28,-.33);
cloth(at('warm-ending',.79),-29,-.12);
let power=0,peak=0;
const out=Buffer.alloc(44+N*4);
out.write('RIFF');out.writeUInt32LE(out.length-8,4);out.write('WAVEfmt ',8);out.writeUInt32LE(16,16);out.writeUInt16LE(1,20);out.writeUInt16LE(2,22);out.writeUInt32LE(SR,24);out.writeUInt32LE(SR*4,28);out.writeUInt16LE(4,32);out.writeUInt16LE(16,34);out.write('data',36);out.writeUInt32LE(N*4,40);
for(let i=0;i<N;i++){
 power+=L[i]*L[i]+R[i]*R[i];peak=Math.max(peak,Math.abs(L[i]),Math.abs(R[i]));
 out.writeInt16LE(Math.round(Math.max(-1,Math.min(1,L[i]))*32767),44+i*4);out.writeInt16LE(Math.round(Math.max(-1,Math.min(1,R[i]))*32767),46+i*4);
}
fs.writeFileSync(new URL('../public/audio/brother-drama-vo/drama_foley.wav',import.meta.url),out);
console.log('Foley',duration.toFixed(3),'s; RMS',20*Math.log10(Math.sqrt(power/(2*N))),'dBFS; peak',20*Math.log10(peak),'dBFS');