/** Original acoustic/funky underscore using local Windows GM instrument samples. */
import fs from 'node:fs';
import path from 'node:path';
const ep=JSON.parse(fs.readFileSync(new URL('../src/episodes/pintu-dimas-paced.json',import.meta.url),'utf8'));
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
const rate=48000,n=Math.round(ep.durationInSeconds*rate),duration=ep.durationInSeconds;
const smooth=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)};
function make(style){
 const A=style==='acoustic',minimal=style==='minimal',L=new Float32Array(n),R=new Float32Array(n);
 let seed=A?177063:949251;const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 const human=()=> (rand()-.5)*.020;
 function note(program,pitch,start,length,gain,pan,vel=78){
  const reg=instruments.get(program)?.find(r=>pitch>=r.lo&&pitch<=r.hi&&vel>=r.vlo&&vel<=r.vhi);
  if(!reg)throw Error('No region '+program+':'+pitch);
  const s=sample(reg.wave),p=reg.ws||s.ws||{root:pitch,tune:0},drum=typeof program==='string';
  const speed=s.sr/rate*Math.pow(2,(pitch-p.root+p.tune/100)/12);
  const release=drum?.025:minimal?.26:program===11?.18:program===32||program===33?.075:.065;
  const total=Math.round((length+release)*rate),st=Math.round(start*rate),gl=Math.cos((pan+1)*Math.PI/4)*gain,gr=Math.sin((pan+1)*Math.PI/4)*gain;
  const loop=p.loop&&p.loop[1]>3&&p.loop[0]+p.loop[1]<s.pcm.length?p.loop:null;
  for(let j=Math.max(0,-st);j<total&&st+j<n;j++){
   const t=j/rate;let q=j*speed;
   if(loop&&q>=loop[0]+loop[1])q=loop[0]+(q-loop[0])%loop[1];
   if(q>=s.pcm.length-1)break;
   const i=Math.floor(q),f=q-i;
   const env=smooth(t/(drum?.0015:minimal?.028:.004))*(t<length?1:smooth((length+release-t)/release))*Math.exp(-t*(drum?1.4:minimal?.42:program===24||program===28?2.7:program===32||program===33?.8:1.05));
   const v=(s.pcm[i]*(1-f)+s.pcm[i+1]*f)*env;L[st+j]+=v*gl;R[st+j]+=v*gr;
  }
 }
 const C=[36,[55,60,64,69]],Am=[45,[57,60,64,67]],Em=[40,[55,59,62,67]],F=[41,[57,60,64,69]],Dm=[38,[53,57,60,64]],G7=[43,[53,59,62,65]],E7=[40,[56,59,62,64]],C6=[36,[55,60,64,67]];
 const chordsA=[C6,Am,Dm,G7,C6,F,Dm,G7,Am,Em,F,G7,C6,Am,F,G7,Em,Am,Dm,G7,Am,Dm,G7,C6,F,C6,Dm,G7,C6,Am,Dm,G7];
 const chordsB=[C6,F,C6,G7,Am,F,C6,G7,Dm,Em,F,G7,C6,Am,Dm,G7,Am,Em,Dm,G7,Am,F,G7,C6,Am,F,C6,G7,C6,Dm,G7,E7];
 const chords=A?chordsA:chordsB;
 const motA=[[.12,2],[.88,3],[1.42,1]],motB=[[.28,2],[.83,1],[1.58,3]];
 if(minimal){
  // Half-density harmony, no foreground lead, no kick/snare. The scene VO is the rhythm.
  const bed=[C6,F,Am,G7,C6,Dm,F,G7,Am,Em,Dm,G7,C6,F,C6,G7];
  for(let b=0;b<bed.length;b++){
   const t=b*4,[root,voicing]=bed[b],gain=b>=10&&b<12?.60:.92;
   for(const [j,pitch] of voicing.slice(0,3).entries()){
    note(4,pitch,t+.13+j*.034+human(),2.85,.15*gain,j===0?-.28:.22,54);
   }
   note(32,root+12,t+.08+human(),.85,.11*gain,0,54);
   if(b%2===0)note(24,voicing[2]-12,t+2.20+human(),.40,.075*gain,-.25,48);
   // Soft, infrequent shaker texture (not a beat over the dialogue).
   if(b%2===1&&b!==11)note('drum0',82,t+2.68,.11,.022*gain,.20,45);
  }
 }else for(let b=0;b<32;b++){
  const t=b*2,[root,voicing]=chords[b],warm=b>=23&&b<28,quiet=b===21||b===22,twist=b>=28;
  const dyn=quiet?.53:warm?1:b>=13?.94:.88;
  const bass=A?32:33,keys=A?24:4;
  const bassPattern=A?[[0,root,.37],[.73,root+7,.25],[1,root+12,.32],[1.73,root+7,.23]]:[[0,root,.34],[.48,root,.19],[.79,root+12,.24],[1.28,root+7,.24],[1.77,root+12,.16]];
  for(const [on,pitch,d] of bassPattern)note(bass,pitch,t+on+human(),d,.47*dyn*(.88+rand()*.16),0,82);
  if(!quiet){
   const attacks=A?[.27,.78,1.27,1.77]:[.25,.62,1,1.50];
   for(const [ci,on] of attacks.entries()){
    const notes=ci%2===1?[...voicing].reverse():voicing;
    for(const [j,pitch] of notes.entries())note(keys,pitch,t+on+human()+j*(A?.010:.004),A?.15:.24,(A?.105:.088)*dyn*(ci===2?1.12:.92),A?-.36:-.30,72);
   }
   if(A){
    if(b%2===0||warm&&b%3===1)for(const [on,idx] of motA)note(b%4===0?0:11,voicing[idx]+12,t+on+human(),.22,.13*dyn,.28,71);
   }else{
    for(const on of [.09,1.09])note(28,voicing[1],t+on+human(),.16,.21*dyn,.34,74);
    if(b%2===0)for(const [on,idx] of motB)note(11,voicing[idx]+12,t+on+human(),.18,.12*dyn,.22,70);
   }
   for(let beat=0;beat<4;beat++){
    const k=t+beat*.5;
    note('drum0',A?82:42,k+.22+human(),.13,(A?.085:.070)*dyn,beat%2?.35:-.30,70);
    if(beat===1||beat===3)note('drum0',37,k+human(),.11,(A?.14:.19)*dyn,.08,71);
    if(beat===0||beat===2)note('drum0',36,k+human(),.18,(A?.14:.23)*dyn,0,73);
   }
   if(!A)note('drum0',36,t+1.5+human(),.14,.12*dyn,0,71);
  }else{note(keys,voicing[1],t+.22,.25,.085,.1,60);note('drum0',82,t+.75,.11,.05,.2,60);}
  if(twist&&b%2===1)note(A?11:4,voicing[1]+12,t+1.61,.19,.11,.25,72);
 }
 for(let i=n-1;i>=Math.round(rate*.047);i--){L[i]+=R[i-Math.round(rate*.033)]*.055;R[i]+=L[i-Math.round(rate*.047)]*.052;}
 if(minimal){
  // Reduce piano attack and high-frequency masking of speech.
  const a=1-Math.exp(-2*Math.PI*1750/rate);let zl=0,zr=0;
  for(let i=0;i<n;i++){zl+=a*(L[i]-zl);zr+=a*(R[i]-zr);L[i]=zl;R[i]=zr;}
 }
 let energy=0,peak=0;
 for(let i=0;i<n;i++){
  const t=i/rate,wait=smooth((t-41.2)/.45)*smooth((44.45-t)/.45),g=smooth(t/.13)*smooth((duration-t)/.26)*(1-.41*wait);
  L[i]*=g;R[i]*=g;energy+=(L[i]*L[i]+R[i]*R[i])/2;peak=Math.max(peak,Math.abs(L[i]),Math.abs(R[i]));
 }
 const scale=Math.min(10**((minimal?-20:-17)/20)/Math.sqrt(energy/n),.84/peak);
 const wav=Buffer.alloc(44+n*4);wav.write('RIFF');wav.writeUInt32LE(wav.length-8,4);wav.write('WAVEfmt ',8);wav.writeUInt32LE(16,16);wav.writeUInt16LE(1,20);wav.writeUInt16LE(2,22);wav.writeUInt32LE(rate,24);wav.writeUInt32LE(rate*4,28);wav.writeUInt16LE(4,32);wav.writeUInt16LE(16,34);wav.write('data',36);wav.writeUInt32LE(n*4,40);
 for(let i=0;i<n;i++){wav.writeInt16LE(Math.round(Math.max(-1,Math.min(1,L[i]*scale))*32767),44+4*i);wav.writeInt16LE(Math.round(Math.max(-1,Math.min(1,R[i]*scale))*32767),46+4*i);}
 fs.writeFileSync(new URL('../public/audio/pintu-dimas-bgm-'+style+'.wav',import.meta.url),wav);
 console.log(style,'RMS',(20*Math.log10(Math.sqrt(energy/n)*scale)).toFixed(1),'dBFS; peak',(20*Math.log10(peak*scale)).toFixed(1),'dBFS');
}
if(process.argv[2])make(process.argv[2]);else {make('acoustic');make('funky');}