/** Original, scene-synced foley/ambience for BrotherDrama. No external recordings. */
import fs from 'node:fs';
const SR=48000,duration=104,N=Math.round(SR*duration);
const L=new Float32Array(N),R=new Float32Array(N);
let seed=221903;
const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)*2-1;
const clamp=x=>Math.max(0,Math.min(1,x)),smooth=x=>{x=clamp(x);return x*x*(3-2*x)};
const amp=db=>10**(db/20),tau=2*Math.PI;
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

// Quiet room tone, practical alarm and action noises. No vocals in this visual draft.
let slow=0,mid=0;
for(let i=0;i<N;i++){const t=i/SR,z=rand();slow+=.009*(z-slow);mid+=.04*(z-mid);let hush=(t>=43.5&&t<48)||(t>=57.5&&t<63)?0.25:1;const env=smooth(t/.4)*smooth((duration-t)/1.2);const v=(slow*.015+mid*.008)*hush*env;L[i]+=v;R[i]+=v;}
const beep=(time)=>sound(time,.21,-23,.12,(t)=>Math.sin(tau*880*t)*.7+Math.sin(tau*1320*t)*.2);
beep(.08);beep(.42);beep(.76);
const knock=(time)=>sound(time,.13,-26,.30,(t,z,l,f)=>.72*Math.sin(tau*190*t)*exp(t,37)+.30*(f-l)*exp(t,54));
knock(1.8);knock(2.0);knock(3.54);
cloth(7.22,-30,-.18);cloth(8.05,-28,-.18);step(14.9,-29,.4,true);step(15.32,-30,.4,true);
sound(16.9,.27,-27,-.1,(t,z,l,f)=>(Math.sin(tau*910*t)*.45+Math.sin(tau*1455*t)*.28)*exp(t,34));
// Two restrained, dry coughs: breath noise plus short resonant throat pulses.
const cough=(time)=>sound(time,.37,-19,-.19,(t,z,l,f)=>{const e=smooth(t/.025)*exp(t,7);const throat=(.29*Math.sin(tau*(128*t-67*t*t))+.14*Math.sin(tau*275*t)+.10*Math.sin(tau*510*t))*Math.pow(Math.max(0,Math.sin(tau*7.7*t)),2);return ((f-l)*.68+l*.18+throat)*e;});
cough(21.03);cough(21.97);cloth(20.92,-34,-.2);
for(const t of [24.6,25.1,25.6,26.1,26.7,27.2,28.7,29.2,29.6,30.1,30.7,31.1,39.6,40.1,40.6,41.2,41.7])step(t,-30,.15,true);
// Footfalls follow the new curved clearance route and shorter step length.
cloth(63.22,-30,-.18);for(const t of [64.05,64.37,64.68,64.99,65.30,65.61,67.65,67.97,68.26,68.93,69.39,69.84,70.28])step(t,-29,.13,true);
cloth(44.8,-32,.1);cloth(94.2,-32,-.12);cloth(95.80,-30,-.12);step(96.25,-29,-.13,true);cloth(85.8,-32,.1);
const ui=(t)=>sound(t,.10,-34,.18,(t)=>Math.sin(tau*1060*t)*exp(t,27));ui(73.98);ui(77.15);ui(79.05);ui(82.0);ui(86.8);
let power=0,peak=0;
const out=Buffer.alloc(44+N*4);
out.write('RIFF');out.writeUInt32LE(out.length-8,4);out.write('WAVEfmt ',8);out.writeUInt32LE(16,16);out.writeUInt16LE(1,20);out.writeUInt16LE(2,22);out.writeUInt32LE(SR,24);out.writeUInt32LE(SR*4,28);out.writeUInt16LE(4,32);out.writeUInt16LE(16,34);out.write('data',36);out.writeUInt32LE(N*4,40);
for(let i=0;i<N;i++){
 power+=L[i]*L[i]+R[i]*R[i];peak=Math.max(peak,Math.abs(L[i]),Math.abs(R[i]));
 out.writeInt16LE(Math.round(Math.max(-1,Math.min(1,L[i]))*32767),44+i*4);out.writeInt16LE(Math.round(Math.max(-1,Math.min(1,R[i]))*32767),46+i*4);
}
fs.writeFileSync(new URL('../public/audio/father-drama/foley.wav',import.meta.url),out);
console.log('Foley',duration.toFixed(3),'s; RMS',20*Math.log10(Math.sqrt(power/(2*N))),'dBFS; peak',20*Math.log10(peak),'dBFS');