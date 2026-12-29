/** Original underscore for Pintu Dimas. Local procedural music, no external samples. */
import {readFileSync, writeFileSync} from 'node:fs';

const episode = JSON.parse(readFileSync(new URL('../src/episodes/pintu-dimas-paced.json', import.meta.url), 'utf8'));
const rate = 48000;
const duration = episode.durationInSeconds;
const count = Math.round(duration * rate);
const L = new Float32Array(count), R = new Float32Array(count);
const tau = Math.PI * 2;
let seed = 307123;
const rand = () => ((seed = (Math.imul(seed,1664525)+1013904223) >>> 0) / 4294967296);
const hz = n => 440 * 2 ** ((n - 69) / 12);
const clamp = (n, lo, hi) => Math.max(lo, Math.min(hi,n));
const smooth = x => (x=clamp(x,0,1), x*x*(3-2*x));
const add = (start, seconds, pan, gain, synth) => {
  const offset = Math.round(start*rate);
  const steps = Math.min(Math.round(seconds*rate), count-offset);
  const lg = Math.cos((pan+1)*Math.PI/4)*gain, rg = Math.sin((pan+1)*Math.PI/4)*gain;
  for (let i=Math.max(0,-offset); i<steps; i++) {
    const v=synth(i/rate,i);
    L[offset+i] += v*lg; R[offset+i] += v*rg;
  }
};
const attackRelease=(t,d,a=0.004,r=0.035)=>Math.min(1,t/a,(d-t)/r);
function pluck(start,n,d,gain,pan,kind='wood'){
  const f=hz(n), p=tau*f;
  if(kind==='bass'){
    add(start,d,pan,gain,t=>Math.max(0,attackRelease(t,d,0.011,0.07))*(
      0.84*Math.sin(p*t)*Math.exp(-3.1*t)+0.23*Math.sin(p*t*2.002)*Math.exp(-7*t)+
      0.13*Math.sin(p*t*3.01)*Math.exp(-12*t)));
  }else if(kind==='felt'){
    add(start,d,pan,gain,t=>Math.max(0,attackRelease(t,d,0.008,0.075))*(
      Math.sin(p*t)*Math.exp(-3.8*t)+0.25*Math.sin(p*t*2.003)*Math.exp(-8*t)+
      0.12*Math.sin(p*t*3.99)*Math.exp(-17*t)));
  } else{
    add(start,d,pan,gain,t=>Math.max(0,attackRelease(t,d,0.004,0.042))*(
      Math.sin(p*t)*Math.exp(-6.7*t)+0.38*Math.sin(p*t*2.006)*Math.exp(-12.5*t)+
      0.14*Math.sin(p*t*3.015)*Math.exp(-18*t)+0.09*Math.sin(p*t*4.14)*Math.exp(-28*t)));
  }
}
function brush(start,gain,pan){
  let low=0;
  add(start,0.105,pan,gain,(t)=> {
    const raw=rand()*2-1;
    low=0.84*low+0.16*raw;
    return (raw-low)*Math.exp(-36*t)*Math.max(0,attackRelease(t,0.105,0.002,0.02));
  });
}
function click(start,gain,pan){
  add(start,0.12,pan,gain,(t)=> Math.exp(-45*t)*Math.max(0,attackRelease(t,0.12,0.001,0.012))*
    (0.67*Math.sin(tau*570*t)+0.23*Math.sin(tau*1235*t)+0.1*(rand()*2-1)));
}
// Chords expressed as root and playable voicings. Syncopations are original.
const Dm=[38,[62,65,69,72]], Bb=[34,[58,62,65,69]], Gm=[43,[58,62,67,69]],
  A7=[45,[57,61,64,67]], C=[36,[60,64,67,71]], F=[41,[60,65,69,72]],
  Em7b5=[40,[62,64,67,70]], Dm6=[38,[62,65,69,71]];
const sections=[
  Dm,Dm6,Bb,A7,Dm,Gm, // curious hook
  Em7b5,A7,Dm,Bb,Gm,A7,Dm, // recording and rule reveal
  Dm6,Bb,Gm,A7,Dm,Gm,Em7b5,A7,A7,Dm, // frantic attempt and quiet wait
  F,C,Bb,F,C, // handoff/warm release
  Dm6,Bb,A7,Dm // final twist
];
const patterns=[
  [[.08,1],[.63,2],[1.09,0],[1.66,3]],
  [[.15,0],[.87,2],[1.46,1]],
  [[.12,2],[.63,1],[1.39,3],[1.80,0]],
  [[.09,0],[.57,1],[1.22,2]],
];
for(let b=0;b<32;b++){
  const t=b*2, [root,ch]=sections[b];
  const warm=b>=23&&b<28, quiet=b===21||b===22, twist=b>=28;
  const intensity=quiet?0.47:warm?0.78:twist?0.87:b>=13?0.96:0.76;
  const nudge=()=>((rand()-.5)*.016);
  const bnotes=warm?[[0,root,.68],[1.0,root+7,.52]]:
    [[0,root,.30],[.76,root,.20],[1.5,root+7,.25]];
  for(const [on,n,d] of bnotes) pluck(t+on+nudge(),n,d,.38*intensity,0,'bass');
  if(!quiet){
    for(const [on,ci] of patterns[b%4]){
      const octave=(b%5===2&&ci===3)?12:0;
      pluck(t+on+nudge(),ch[ci]+octave,.25+(warm?.22:0),(.17+rand()*.035)*intensity,-.25,warm?'felt':'wood');
    }
    // Soft answering chord on weak beats; no dense foreground lead.
    for(const on of [.48,1.48]){
      for(const [idx,n] of ch.slice(0,3).entries())
        pluck(t+on+idx*.013,n-12,.24,.052*intensity,.30,'felt');
    }
    for(let step=0;step<8;step++)
      if((warm?step%2===1:step%2===0||step===7)) brush(t+step*.25+nudge(),.045*intensity,step%2===0?.40:-.40);
    if(!warm){click(t+.51,.042*intensity,.30);click(t+1.52,.042*intensity,-.24);}
  }else{
    pluck(t+.13,ch[1],.28,.14,-.20,'wood');
    if(b===21)pluck(t+1.37,ch[3],.30,.10,.24,'felt');
  }
  if(warm&&b%2===1)pluck(t+1.67,ch[2]+12,.42,.10,.30,'felt');
}
// Light room reflections, deterministic and subtle. Avoid adding notes in VO space.
const dl=Math.round(rate*.042), dr=Math.round(rate*.061);
for(let i=count-1;i>=dr;i--){
  L[i]+=R[i-dl]*.072;
  R[i]+=L[i-dr]*.069;
}
// Music eases down beneath the actual narration and fades for the cliffhanger.
const voice=episode.audio.vo.map(c=>[c.start,c.end]);
let energy=0,peak=0;
for(let i=0;i<count;i++){
  const time=i/rate;
  let voiced=0;
  for(const [start,end] of voice){
    if(time>=start-.12&&time<=end+.16){
      voiced=Math.max(voiced,Math.min(smooth((time-start+.12)/.12),smooth((end+.16-time)/.16)));
    }
  }
  let env=(1-.18*voiced)*smooth(time/.10)*smooth((duration-time)/.22);
  // Let the last question breathe, with a final quick unresolved accent.
  if(time>62.9)env*=1-.22*smooth((time-62.9)/.6);
  L[i]*=env;R[i]*=env;
  energy+=(L[i]*L[i]+R[i]*R[i])/2;peak=Math.max(peak,Math.abs(L[i]),Math.abs(R[i]));
}
const scale=Math.min(10**(-17.2/20)/Math.sqrt(energy/count),.84/peak);
const data=Buffer.alloc(44+count*4);
data.write('RIFF');data.writeUInt32LE(data.length-8,4);data.write('WAVEfmt ',8);
data.writeUInt32LE(16,16);data.writeUInt16LE(1,20);data.writeUInt16LE(2,22);data.writeUInt32LE(rate,24);
data.writeUInt32LE(rate*4,28);data.writeUInt16LE(4,32);data.writeUInt16LE(16,34);data.write('data',36);data.writeUInt32LE(count*4,40);
for(let i=0;i<count;i++){
  data.writeInt16LE(Math.round(clamp(L[i]*scale,-1,1)*32767),44+i*4);
  data.writeInt16LE(Math.round(clamp(R[i]*scale,-1,1)*32767),46+i*4);
}
writeFileSync(new URL('../public/audio/pintu-dimas-bgm-original.wav',import.meta.url),data);
console.log('Original BGM',duration.toFixed(3),'s; RMS', (20*Math.log10(Math.sqrt(energy/count)*scale)).toFixed(1),'dBFS; peak',(20*Math.log10(peak*scale)).toFixed(1),'dBFS');