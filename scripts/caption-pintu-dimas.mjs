import fs from 'node:fs';
import path from 'node:path';
const dir=process.argv[2];
const p='src/episodes/pintu-dimas-paced.json';
const e=JSON.parse(fs.readFileSync(p,'utf8'));
const parts={
 '01':['Bayangin kalau pintu kamarmu','nyambung ke tempat terakhir','namamu disebut.','Aku ngalamin itu.'],
 '02':['Kunci es stik Fikri','ada di sakuku.','Gampang, tinggal buka pintu lagi.'],
 '03':['Aku malah sampai','di teras sendiri.','Terus HP Bu Rini','bunyi lagi.'],
 '04':['Aku baru paham.','Nama dari rekaman','juga dihitung!'],
 '05':['Kalau Fikri manggil','dari lapak,','aku bisa langsung','antar kuncinya.'],
 '06':['Pak Dedi keduluan lagi!','Aku balik ke panggung!'],
 '07':['Aku cuma butuh','mikrofonnya diam dua detik.','Fikri, coba lagi.'],
 '08':['Kali ini,','aku tunggu sampai hening.'],
 '09':['Akhirnya aku lihat Fikri.','Kuncinya sampai juga.'],
 '10':['Aku kirim satu pesan.','Tolong jangan sebut namaku.'],
 '11':['Loh, aku lihat','jendela kamarku sendiri!'],
 '12':['Di HP Bu Rini,','Pak Dedi nyebut namaku.'],
 '13':['Aku denger Fikri manggil.','Eh, mikrofon Pak Dedi','nyala lagi.'],
 '14':['Aku dipanggil Fikri lagi.'],
 '15':['Aku lepas kuncinya.'],
 '16':['Aku lihat anak','minta es stroberi.'],
 '17':['Eh, namaku','malah dibacain!'],
 '18':['Aku mau sikat gigi.','Eh, siapa yang manggil?'],
};
const norm=s=>s.toLowerCase().replace(/[^a-z0-9]/g,'');
function alignment(x,y){
 const m=x.length,n=y.length,d=Array.from({length:m+1},()=>Array(n+1).fill(0));
 for(let i=0;i<=m;i++)d[i][0]=i;
 for(let j=0;j<=n;j++)d[0][j]=j;
 for(let i=1;i<=m;i++)for(let j=1;j<=n;j++)d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(x[i-1]===y[j-1]?0:1));
 const map=Array(m).fill(-1);let i=m,j=n;
 while(i>0||j>0){
  if(i>0&&j>0&&d[i][j]===d[i-1][j-1]+(x[i-1]===y[j-1]?0:1)){map[--i]=--j;}
  else if(i>0&&d[i][j]===d[i-1][j]+1){map[--i]=Math.max(0,Math.min(n-1,j));}
  else j--;
 }
 return {map,score:1-d[m][n]/Math.max(m,n)};
}
const captions=[];
for(let i=0;i<e.audio.vo.length;i++){
 const v=e.audio.vo[i],n=e.narration[i],id=path.basename(v.src,'.wav'),chunks=parts[id];
 if(norm(chunks.join(' '))!==norm(n.text))throw Error('Text changed '+id+': '+n.text);
 const j=JSON.parse(fs.readFileSync(path.join(dir,id+'.json'),'utf8'));
 let observed='',times=[];
 for(const token of j.transcription.flatMap(s=>s.tokens??[])){
  if(token.text.startsWith('['))continue;
  const chars=norm(token.text),a=token.offsets.from/1000,b=token.offsets.to/1000;
  for(let k=0;k<chars.length;k++){observed+=chars[k];times.push(a+(b-a)*k/chars.length)}
 }
 const expected=norm(n.text);
 const {map,score}=alignment(expected,observed);
 if(score<.60)throw Error('VO mismatch '+id+' score '+score.toFixed(2)+' '+observed);
 let c=0,last=Math.round(v.start*e.fps)-1;
 const starts=chunks.map((part,index)=>{
  const source=times[map[c]]??0;c+=norm(part).length;
  const frame=Math.max(last+1,Math.min(Math.round(v.end*e.fps)-1,Math.round((v.start+source)*e.fps)));last=frame;return frame;
 });
 const end=Math.max(starts.at(-1)+1,Math.min(Math.round(v.end*e.fps),Math.round(n.end*e.fps)));
 for(let k=0;k<chunks.length;k++)captions.push({start:starts[k]/e.fps,end:(starts[k+1]??end)/e.fps,text:chunks[k]});
 console.log(id,'match',score.toFixed(2),'captions',chunks.length);
}
e.captions=captions;fs.writeFileSync(p,JSON.stringify(e,null,2)+'\n');
console.log('CAPTIONS',captions.length);