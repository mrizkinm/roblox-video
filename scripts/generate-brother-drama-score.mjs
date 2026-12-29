/** Original reflective drama underscore using local Windows GM instrument samples. */
import fs from 'node:fs';
import path from 'node:path';
const dls=fs.readFileSync(path.join(process.env.WINDIR||'C:/Windows','System32/drivers/gm.dls'));
const id=p=>dls.toString('ascii',p,p+4);
function chunks(start,end){const a=[];for(let p=start;p+8<=end;){const len=dls.readUInt32LE(p+4);if(p+8+len>end)break;a.push({id:id(p),start:p+8,len});p+=8+len+(len&1);}return a;}
const children=c=>chunks(c.start+4,c.start+c.len);
const list=(l,t)=>l.find(c=>c.id==='LIST'&&id(c.start)===t);
const one=(l,t)=>l.find(c=>c.id===t);
const top=chunks(12,dls.length),pool=list(top,'wvpl'),pt=one(top,'ptbl');
const wavesByOffset=new Map(children(pool).map(w=>[w.start-8-(pool.start+4),w]));
const waveOffsets=Array.from({length:dls.readUInt32LE(pt.start+4)},(_,i)=>dls.readUInt32LE(pt.start+8+i*4));
const samples=new Map();
function ws(c){if(!c)return null;const p=c.start,size=dls.readUInt32LE(p);return {root:dls.readUInt16LE(p+4),tune:dls.readInt16LE(p+6),loop:dls.readUInt32LE(p+16)>0&&c.len>=size+16?[dls.readUInt32LE(p+size+8),dls.readUInt32LE(p+size+12)]:null};}
function sample(idx){
 if(samples.has(idx))return samples.get(idx);
 const chunk=wavesByOffset.get(waveOffsets[idx]);if(!chunk)throw Error('Missing wave '+idx);
 const c=children(chunk),f=one(c,'fmt '),data=one(c,'data'),ch=dls.readUInt16LE(f.start+2),sr=dls.readUInt32LE(f.start+4);
 if(dls.readUInt16LE(f.start+14)!==16||dls.readUInt16LE(f.start)!==1)throw Error('Unsupported format');
 const n=Math.floor(data.len/(ch*2)),pcm=new Float32Array(n);let peak=.0001;
 for(let i=0;i<n;i++){for(let j=0;j<ch;j++)pcm[i]+=dls.readInt16LE(data.start+(i*ch+j)*2)/(32768*ch);peak=Math.max(peak,Math.abs(pcm[i]));}
 for(let i=0;i<n;i++)pcm[i]*=.85/peak;
 const s={pcm,sr,ws:ws(one(c,'wsmp'))};samples.set(idx,s);return s;
}
const instruments=new Map();
for(const ins of children(list(top,'lins'))){
 const c=children(ins),h=one(c,'insh'),bank=dls.readUInt32LE(h.start+4),program=dls.readUInt32LE(h.start+8);
 if(bank!==0&&bank!==0x80000000)continue;
 instruments.set(bank===0x80000000?'drum'+program:program,children(list(c,'lrgn')).map(r=>{
  const cc=children(r),k=one(cc,'rgnh'),link=one(cc,'wlnk');
  return {lo:dls.readUInt16LE(k.start),hi:dls.readUInt16LE(k.start+2),vlo:dls.readUInt16LE(k.start+4),vhi:dls.readUInt16LE(k.start+6),wave:dls.readUInt32LE(link.start+8),ws:ws(one(cc,'wsmp'))};
 }));
}
const timeline=JSON.parse(fs.readFileSync(new URL('../src/videos/BrotherDrama/VoiceTiming.json',import.meta.url),'utf8'));
const seconds=id=>timeline[id].startFrame/30;
const duration=timeline['warm-ending'].endFrame/30;
const rate=48000,n=Math.round(duration*rate);
const L=new Float32Array(n),R=new Float32Array(n);
const smooth=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)};
function note(program,pitch,start,length,gain,pan,vel=58){
 const reg=instruments.get(program)?.find(r=>pitch>=r.lo&&pitch<=r.hi&&vel>=r.vlo&&vel<=r.vhi);
 if(!reg)throw Error('No region '+program+':'+pitch);
 const s=sample(reg.wave),p=reg.ws||s.ws||{root:pitch,tune:0};
 const speed=s.sr/rate*Math.pow(2,(pitch-p.root+p.tune/100)/12);
 const tail=program===0?.72:.55,total=Math.round((length+tail)*rate),st=Math.round(start*rate);
 const gl=Math.cos((pan+1)*Math.PI/4)*gain,gr=Math.sin((pan+1)*Math.PI/4)*gain;
 const loop=p.loop&&p.loop[1]>3&&p.loop[0]+p.loop[1]<s.pcm.length?p.loop:null;
 for(let j=Math.max(0,-st);j<total&&st+j<n;j++){
  const t=j/rate;let q=j*speed;
  if(loop&&q>=loop[0]+loop[1])q=loop[0]+(q-loop[0])%loop[1];
  if(q>=s.pcm.length-1)break;
  const i=Math.floor(q),f=q-i;
  const env=smooth(t/(program===0?.006:.12))*(t<length?1:smooth((length+tail-t)/tail))*Math.exp(-t*(program===0?.78:.34));
  const v=(s.pcm[i]*(1-f)+s.pcm[i+1]*f)*env;L[st+j]+=v*gl;R[st+j]+=v*gr;
 }
}
// Original sparse score. Harmonic color follows the scene, not a repeating foreground hook.
const bars=[
 [0.00, [38,57,62,65],.55],
 [seconds('shoe'),[46,57,60,65],.64],
 [seconds('promise'),[43,55,62,69],.48],
 [seconds('school-gate'),[41,57,60,64],.57],
 [seconds('friend-question'),[45,57,62,64],.45],
 [seconds('brother-reaction')+.5,[38,53,57,64],.69],
 [seconds('ignored-ice')+.2,[46,53,57,60],.66],
 [seconds('night-count')+.3,[43,50,58,62],.71],
 [seconds('envelope')+.1,[38,57,60,65],.83],
 [seconds('regret')+.1,[46,53,57,62],.91],
 [seconds('regret')+(seconds('return')-seconds('regret'))*.53,[45,52,55,62],.66],
 [seconds('return')+.2,[38,57,62,65],.73],
 [seconds('return-chat')+.15,[43,55,58,62],.62],
 [seconds('return-gift')+.24,[46,53,57,64],.80],
 [seconds('return-realize')+.25,[38,53,57,65],.76],
 [seconds('apology')+.4,[43,50,55,65],.65],
 [seconds('forgive')+.25,[46,53,60,65],.77],
 [seconds('friend-returns')+.2,[41,53,57,64],.57],
 [seconds('introduce')+.35,[46,53,57,65],.73],
 [seconds('buy-ice')+.25,[48,55,60,62],.64],
 [seconds('warm-ending')+.18,[41,53,57,64],.86],
 [seconds('warm-ending')+Math.max(5.9,duration-seconds('warm-ending')-3.45)*.61,[46,53,57,64],.59],
 [duration-3.3,[41,57,60,65],.74],
].filter(x=>x[0]<duration-.4).sort((a,b)=>a[0]-b[0]);
for(let j=0;j<bars.length;j++){
 const [t,ch,g]=bars[j],next=bars[j+1]?.[0]??duration,span=Math.min(4.2,Math.max(.8,next-t));
 if(j===4)continue; // space for the moment of denial
 note(0,ch[0]+12,t+.025,Math.max(.40,span*.65),.225*g,-.25,52);
 note(0,ch[1],t+.24,Math.max(.36,span*.56),.105*g,-.12,51);
 note(0,ch[2],t+.68,Math.max(.45,span*.47),.142*g,.10,56);
 if(span>2.25)note(0,ch[3],t+span*.54,Math.max(.36,span*.30),.12*g,.22,54);
 if(j>=5&&j!==10){note(4,ch[1],t+.18,span*.70,.063*g,-.44,48);note(4,ch[3],t+.28,span*.65,.057*g,.40,48);}
}
// Tiny reflections give the piano a room, without dense percussion or a loud lead theme.
const DL=new Float32Array(L),DR=new Float32Array(R);
for(const [delay,amp] of [[.061,.10],[.127,.075],[.223,.06],[.37,.045]]){
 const k=Math.round(delay*rate);for(let i=k;i<n;i++){L[i]+=DR[i-k]*amp;R[i]+=DL[i-k]*amp;}
}
const denial=seconds('denial'),reaction=seconds('brother-reaction');
let power=0,peak=0;
for(let i=0;i<n;i++){
 const t=i/rate;
 const hush=1-.81*smooth((t-denial+.35)/.55)*(1-smooth((t-reaction-.16)/.9));
 const f=smooth(t/.55)*smooth((duration-t)/1.25)*hush;
 L[i]*=f;R[i]*=f;power+=L[i]*L[i]+R[i]*R[i];peak=Math.max(peak,Math.abs(L[i]),Math.abs(R[i]));
}
const rms=Math.sqrt(power/(n*2)),gain=Math.min(10**(-30/20)/rms,.19/peak);
const out=Buffer.alloc(44+n*4);out.write('RIFF');out.writeUInt32LE(out.length-8,4);out.write('WAVEfmt ',8);out.writeUInt32LE(16,16);out.writeUInt16LE(1,20);out.writeUInt16LE(2,22);out.writeUInt32LE(rate,24);out.writeUInt32LE(rate*4,28);out.writeUInt16LE(4,32);out.writeUInt16LE(16,34);out.write('data',36);out.writeUInt32LE(n*4,40);
for(let i=0;i<n;i++){out.writeInt16LE(Math.round(Math.max(-1,Math.min(1,L[i]*gain))*32767),44+i*4);out.writeInt16LE(Math.round(Math.max(-1,Math.min(1,R[i]*gain))*32767),46+i*4);}
fs.writeFileSync(new URL('../public/audio/brother-drama-vo/senyum-yang-sama.wav',import.meta.url),out);
console.log('Original score',duration,'sec RMS',20*Math.log10(rms*gain),'peak',20*Math.log10(peak*gain));