import {mkdirSync,writeFileSync} from 'node:fs';
const rate=24000, audio=new Float32Array(rate*142);
let seed=9238;
const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
function sound(start,len,kind,amp=.2){
 let low=0,slower=0;
 for(let j=0;j<len*rate;j++){
  const i=Math.round(start*rate)+j, t=j/rate,p=t/len,x=rand()*2-1;
  low+=.22*(x-low);slower+=.06*(low-slower);
  const sin=f=>Math.sin(2*Math.PI*t*f);
  const env=Math.min(1,t/.004)*(1-p)**2;
  const sustain=Math.min(1,p*15,(1-p)*12);
  const sample=kind==='motor'?(.31*sin(287+1.5*sin(8))+.34*sin(585)+low*.31)*sustain:
   kind==='fan'?(slower+.06*sin(110))*sustain:
   kind==='step'?(sin(94-123*t)*.62+low)*env:
   kind==='water'?(sin(680+2819*t)+x*.14)*env:
   kind==='boom'?(sin(102-72*t)+low*.25)*env:
   kind==='click'?(x*.6+.62*sin(1555))*env:
   kind==='vibrate'?(sin(157)+.3*low)*sustain:
   kind==='paper'?(x-low)*sustain:
   kind==='clap'?(low+.26*x)*env:
   (sin(458)*.33+low)*env;
  if(i<audio.length)audio[i]+=sample*amp;
 }
}
function clicks(t){sound(t,.067,'click',.23);sound(t+.088,.086,'tap',.22);}
function applause(t,len){
 for(let i=0;i<len*81;i++)sound(t+rand()*len,.05+.094*rand(),'clap',.075+rand()*.103);
}
applause(0,.43);applause(123.45,2.53);applause(132.92,5.87);
for(const t of [14.88,139.25]){clicks(t);sound(t+.061,.14,'paper',.06);sound(t+.19,.113,'tap');}
sound(3.62,.49,'boom',.38);
for(const t of [15,93])sound(t,t===15?14.87:4.99,'fan',.048);
for(const t of [19.65,20.74,26.87,29.28,35.67,37.08,51.9,55.24,73.46,77.55,121.02,132.61])sound(t,.135,'click');
for(const t of [23.27,76.52,122.24]){sound(t,.138,'water');sound(t+.108,t===76.52?.76:1.065,'motor',.155);if(t!==76.52)clicks(t+1.18);}
for(const t of [40.42,116.79,118.12,119.54])clicks(t);
for(const t of [30.11,30.43])sound(t,.193,'vibrate',.103);
for(const t of [40.56,70.98,101.36,44.31,58.88,98.45,120.34])sound(t,.225,'paper',.051);
for(const t of [12.88,13.32,13.74,42.32,42.73,43.13,43.57,44.34,44.86,60.22,60.73,61.22,87.58,88.18,112.32,112.67,113.04,113.37,113.72,114.02,114.48,114.85,115.15,115.49,115.77])sound(t,.176,'step',.126);
const peak=audio.reduce((a,x)=>Math.max(a,Math.abs(x)),0);
const wav=Buffer.alloc(44+audio.length*2);
wav.write('RIFF');wav.writeUInt32LE(wav.length-8,4);wav.write('WAVEfmt ',8);wav.writeUInt32LE(16,16);
wav.writeUInt16LE(1,20);wav.writeUInt16LE(1,22);wav.writeUInt32LE(rate,24);wav.writeUInt32LE(rate*2,28);wav.writeUInt16LE(2,32);wav.writeUInt16LE(16,34);
wav.write('data',36);wav.writeUInt32LE(wav.length-44,40);
audio.forEach((x,i)=>wav.writeInt16LE(Math.round(x*21700/peak),44+i*2));
mkdirSync('public/audio/lomba',{recursive:true});writeFileSync('public/audio/lomba/foley.wav',wav);
console.log('Foley',audio.length/rate,'s, peak',21700/32768);
