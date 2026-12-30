import {mkdirSync,writeFileSync} from 'node:fs';
const rate=24000,seconds=104,signal=new Float32Array(rate*seconds);
let seed=74129;
const random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2147483648-1};
function event(at,duration,kind,level=1){
 const start=Math.round(at*rate),n=Math.round(duration*rate);let low=0;
 for(let i=0;i<n&&start+i<signal.length;i++){
  const t=i/rate,u=i/n,noise=random();low+=.10*(noise-low);
  const envelope=Math.min(1,t/.008)*Math.pow(1-u,kind==='paper'?1.8:3);
  let v=0;
  if(kind==='tap')v=.14*Math.sin(2*Math.PI*(760*t-900*t*t))*Math.exp(-t*26)+.08*(noise-low);
  if(kind==='step')v=.17*Math.sin(2*Math.PI*(94*t-38*t*t))+.12*low;
  if(kind==='paper')v=.20*(noise-low)*(.65+.35*Math.sin(t*83));
  if(kind==='plug')v=.12*Math.sin(2*Math.PI*460*t)+.11*(noise-low);
  if(kind==='coin')v=.11*Math.sin(2*Math.PI*1780*t)+.065*Math.sin(2*Math.PI*2430*t);
  signal[start+i]+=v*envelope*level;
 }
}
for(const t of [.6,1.15,2.1,2.7,4.7,5.5,6.6,8.4,9.1])event(t,.12,'tap',.72);
event(10.9,.16,'plug');event(12.6,.13,'plug');event(14.2,.7,'paper',.7);
for(const t of [17.4,18,18.6,19.2,19.8,20.4,21,21.6,22.1,22.7,23.3,23.9,24.5,25.1,25.7,26.3,27.3,27.9,28.5,29.1,29.7,30.3,43,43.6,44.2])event(t,.22,'step',.8);
event(30.6,.18,'tap');event(33,.16,'tap');event(46.5,.14,'plug');
event(49.3,.18,'tap',.5);event(57.6,.48,'paper');
for(const t of [58.0,58.15,58.32,62.2,62.4,62.6])event(t,.24,'paper',.8);
event(64.1,.5,'paper');event(67.2,.5,'paper',.6);event(69.1,.18,'tap',.7);event(79.3,.18,'plug',.7);
for(const t of [79.5,80.1,80.7,81.3,82.0])event(t,.20,'step',.65);
event(82.5,.65,'paper');event(83.4,.7,'paper');event(88.7,.65,'paper');event(98.8,.16,'tap');event(99.2,.16,'tap');
let peak=0;for(const v of signal)peak=Math.max(peak,Math.abs(v));
const gain=peak>.65?.65/peak:1,buf=Buffer.alloc(44+signal.length*2);
buf.write('RIFF',0);buf.writeUInt32LE(buf.length-8,4);buf.write('WAVEfmt ',8);buf.writeUInt32LE(16,16);buf.writeUInt16LE(1,20);buf.writeUInt16LE(1,22);buf.writeUInt32LE(rate,24);buf.writeUInt32LE(rate*2,28);buf.writeUInt16LE(2,32);buf.writeUInt16LE(16,34);buf.write('data',36);buf.writeUInt32LE(signal.length*2,40);
for(let i=0;i<signal.length;i++)buf.writeInt16LE(Math.round(Math.max(-1,Math.min(1,signal[i]*gain))*32767),44+i*2);
mkdirSync('public/audio/suara-ibu',{recursive:true});writeFileSync('public/audio/suara-ibu/foley.wav',buf);
console.log('Foley',seconds+'s','peak',peak*gain);
