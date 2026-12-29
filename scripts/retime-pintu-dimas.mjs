import fs from 'node:fs';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
const ffmpeg=process.argv[2];
const ffprobe=process.argv[3]??ffmpeg?.replace(/ffmpeg(\.exe)?$/i,'ffprobe$1');
if(!ffmpeg||!ffprobe)throw Error('Pass paths to FFmpeg and FFprobe');
const run=(bin,args)=>{const r=spawnSync(bin,args,{encoding:'utf8',windowsHide:true});if(r.status!==0)throw Error(r.stderr||r.error?.message);return r.stdout.trim();};
const source=JSON.parse(fs.readFileSync('src/episodes/pintu-dimas.json','utf8'));
const dest='audio/pintu-dimas-vo-paced';
fs.mkdirSync(path.join('public',dest),{recursive:true});
const fps=source.fps;
const rates={antusias:1.095,ironis:1.085,tegang:1.12,lembut:1.045};
const voiced=source.audio.vo;
// Verified Indonesian ASR: original filenames 04–10 were shuffled.
// Key = logical script clip name; value = supplied recording that contains it.
const recordedFile={'04':'06','05':'07','06':'09','07':'04','08':'10','09':'05','10':'08'};
const points=[[0,0]];
const vo=[];
let oldEnd=0, nextFrame=0, lengthSeconds=0;
for(let i=0;i<voiced.length;i++){
 const cue=voiced[i];const n=source.narration[i];
 const rate=rates[n.delivery]??1.085;
 const oldGap=cue.start-oldEnd;
 // Preserve the intentional silence before Fikri calls and the handoff.
 const cap=i===0?.24:[11,12,14].includes(i)?.52:.36;
 const gap=Math.min(oldGap,cap);
 nextFrame+=Math.max(0,Math.round(gap*fps));
 const from=nextFrame;
 const logical=path.basename(cue.src,'.mp3');
 const src=path.join('public',path.dirname(cue.src),(recordedFile[logical]??logical)+'.mp3');
 const rel=dest+'/'+logical+'.wav';
 const out=path.join('public',rel);
 run(ffmpeg,['-hide_banner','-loglevel','error','-y','-i',src,'-af','atempo='+rate,'-ar','48000','-ac','1','-c:a','pcm_s16le',out]);
 const seconds=Number(run(ffprobe,['-v','error','-show_entries','format=duration','-of','csv=p=0',out]));
 if(!(seconds>0))throw new Error('Invalid audio '+rel);
 const frames=Math.ceil(seconds*fps)+1;
 nextFrame+=frames;lengthSeconds+=seconds;
 points.push([cue.start,from],[cue.end,nextFrame]);
 vo.push({...cue,src:rel,start:from/fps,end:nextFrame/fps});
 oldEnd=cue.end;
 console.log(path.basename(src),n.delivery,rate,seconds.toFixed(3),(from/fps).toFixed(3),(nextFrame/fps).toFixed(3));
}
nextFrame+=Math.round(Math.min(source.durationInSeconds-oldEnd,.3)*fps);
points.push([source.durationInSeconds,nextFrame]);
function frame(t){
 const i=points.findIndex(x=>x[0]>=t);
 if(i<=0)return i===0?points[0][1]:points.at(-1)[1];
 const [a,x]=points[i-1], [b,y]=points[i];
 return Math.round(x+(y-x)*(t-a)/(b-a));
}
const t=(sec)=>frame(sec)/fps;
const interval=c=>({...c,start:t(c.start),end:t(c.end)});
const out={...source,episodeId:'pintu-dimas-paced',performance:'expressive-v2',durationInSeconds:nextFrame/fps,
 shots:source.shots.map(interval),
 narration:source.narration.map(interval),
 expressions:source.expressions.map(c=>({...c,at:t(c.at)})),
 subtitles:source.subtitles.map(interval),
 editBeats:source.editBeats?.map(c=>({...c,at:t(c.at)})),
 audio:{...source.audio,vo,sfx:source.audio.sfx.map(c=>({...c,start:t(c.start??0),...(c.end!==undefined?{end:t(c.end)}:{})}))}
};
fs.writeFileSync('src/episodes/pintu-dimas-paced.json',JSON.stringify(out,null,2)+'\n');
console.log('OLD',source.durationInSeconds,'NEW',out.durationInSeconds,'FRAMES',nextFrame,'VOICE',lengthSeconds,'coverage',lengthSeconds/out.durationInSeconds);