import type {Shot, Vec3} from '../../episode';
import voiceTiming from './VoiceTiming.json';

export type DramaShot = Shot & {
  scene: 'school' | 'morning' | 'night';
  captions: string[];
  speaker?: 'Dimas' | 'Kak Fikri' | 'Rafi';
  label?: string;
};
const shot = (id:string,start:number,end:number,scene:DramaShot['scene'],from:Vec3,to:Vec3,lookAt:Vec3,fov:number,captions:string[],speaker?:DramaShot['speaker'],label?:string):DramaShot =>
  ({id,start,end,scene,from,to,lookAt,fov,captions,speaker,label,zone:'street_mart',activeProps:[]});
const plannedShots:DramaShot[] = [
  shot('hook',0,3,'school',[-.3,2.80,9.75],[-.35,2.72,9.45],[-.46,1.34,-.2],53,['Aku pernah pura-pura','nggak kenal kakakku sendiri.'],undefined,'AKU PURA-PURA NGGAK KENAL KAKAKKU'),
  shot('shoe',3,7,'morning',[1.55,2.42,3.68],[1.42,2.30,3.45],[.58,1.37,.13],44,['Pagi itu,','sepatu futsalku hampir jebol.'],undefined,'PAGI TADI'),
  shot('promise',7,11,'morning',[.16,2.65,5.70],[.08,2.54,5.43],[.06,1.40,-.08],49,['Tenang, Dim.','Kakak usahain penggantinya.'],'Kak Fikri'),
  shot('school-gate',11,15,'school',[-.2,3.0,10.1],[-.3,2.8,9.5],[-.50,1.40,-.65],54,['Pas pulang sekolah,','aku lihat Kak Fikri','jualan es di gerbang.']),
  shot('friend-question',15,18,'school',[1.06,2.45,5.50],[1.0,2.34,5.25],[.78,1.32,.38],49,['Dim, itu kakakmu, ya?'],'Rafi'),
  shot('denial',18,20,'school',[.1,2.48,4.75],[.10,2.38,4.5],[.13,1.40,.22],49,['Bukan. Aku nggak kenal.'],'Dimas'),
  shot('brother-reaction',20,24,'school',[-1.80,2.55,4.5],[-1.83,2.46,4.23],[-1.75,1.41,-.75],47,['Dia dengar.','Tapi tetap tersenyum','ke arahku.']),
  shot('ignored-ice',24,28,'school',[-.40,2.7,9.5],[-.30,2.65,9.2],[-.24,1.37,.20],54,['Kakak masih nyodorin','es favoritku.','Aku malah pergi.']),
  shot('night-count',28,32,'night',[.35,2.65,6.7],[.25,2.57,6.40],[.11,1.30,-.40],51,['Malamnya, aku lihat Kakak','menghitung uang receh.'],undefined,'MALAM HARI'),
  shot('envelope',32,37,'night',[.13,3.65,1.63],[.04,3.55,1.54],[-.56,1.33,-.57],43,['Di amplop itu ada tulisan:','Sepatu futsal Dimas.']),
  shot('regret',37,43,'night',[-1.20,1.84,2.58],[-1.12,1.74,2.43],[-1.07,.08,.56],43,['Padahal sepatunya sendiri','juga sudah rusak.','Aku malah malu mengakuinya.']),
  shot('return',43,47,'school',[-.2,2.85,8.5],[-.30,2.72,8.20],[-.65,1.38,-.2],52,['Besoknya, aku datang','ke gerobaknya.'],undefined,'ESOK HARI'),
  shot('return-chat',47,51,'school',[-.30,2.65,7.60],[-.38,2.60,7.30],[-.05,1.42,-.35],53,['Kak, es stroberinya berapa?'],'Rafi'),
  shot('return-gift',51,57,'school',[-.85,2.50,5.95],[-.84,2.40,5.63],[-.76,1.42,-.34],49,['Dua ribu.','Oh iya, titip satu','buat Dimas, ya.','Dia adik Kakak,','paling suka stroberi.'],'Kak Fikri'),
  shot('return-realize',57,61,'school',[1.80,2.62,5.90],[.25,2.53,6.35],[1.42,1.38,-.30],49,['Aku terdiam.','Es itu masih buatku.']),
  shot('apology',61,66,'school',[-.27,2.70,7.60],[-.30,2.60,7.25],[-.18,1.42,.06],52,['Kak, maaf soal kemarin.','Aku bantu jualan, ya.'],'Dimas'),
  shot('forgive',66,70,'school',[-.35,2.65,7.25],[-.35,2.55,7.02],[-.25,1.42,.02],52,['Udah, Dim.','Sini, bantu Kakak.'],'Kak Fikri'),
  shot('friend-returns',70,75,'school',[-.10,2.75,7.5],[-.13,2.60,7.05],[-.10,1.34,-.13],52,['Dim, ini es titipan','kakakmu.'],'Rafi'),
  shot('introduce',75,78,'school',[-.38,2.62,7.0],[-.45,2.53,6.70],[-.13,1.37,-.18],53,['Raf, maaf.','Kemarin aku bohong.','Dia kakakku.'],'Dimas'),
  shot('buy-ice',78,82,'school',[.64,2.44,5.24],[.65,2.35,5.05],[.45,1.27,.30],51,['Santai, Dim.','Kak, beli tiga, ya.'],'Rafi'),
  shot('warm-ending',82,90,'school',[-.10,2.75,9.0],[-.25,2.64,8.75],[-.51,1.38,-.15],54,['Dia tetap tersenyum,','seperti kemarin.','Tapi kali ini,','aku nggak pergi.']),
];
export const dramaFPS=30;
type VoiceCue={startFrame:number;endFrame:number;voiceStart:number;voiceEnd:number;speaker:string;text:string;words:{text:string;start:number;end:number}[]};
export const dramaVoice:Record<string,VoiceCue>=voiceTiming;
export const dramaShots=plannedShots.map(s=>({...s,start:dramaVoice[s.id].startFrame/dramaFPS,end:dramaVoice[s.id].endFrame/dramaFPS}));
export const endingActionDuration=(shot:DramaShot)=>Math.max(5.9,shot.end-shot.start-3.45);
export const dramaFrames=dramaVoice['warm-ending'].endFrame;
export const shotAt=(frame:number)=>dramaShots.find(s=>frame>=Math.round(s.start*dramaFPS)&&frame<Math.round(s.end*dramaFPS))??dramaShots[dramaShots.length-1];

const normalize=(text:string)=>text.toLocaleLowerCase().replace(/[^a-z0-9]/g,'');
export const captionAt=(s:DramaShot,frame:number)=>{
  const local=frame/dramaFPS-s.start,cue=dramaVoice[s.id],words=cue.words;
  if(local<words[0].start-.06||local>words[words.length-1].end+.19)return '';
  let index=0,phrase=s.captions[0];
  for(const text of s.captions){
    if(index>=words.length)break;
    if(local<words[index].start-.06)break;
    phrase=text;
    const target=normalize(text);let actual='';
    while(index<words.length&&actual.length<target.length){actual+=normalize(words[index++].text);}
  }
  return phrase;
};
export const voiceActivityAt=(s:DramaShot,t:number)=>{
  const words=dramaVoice[s.id].words;
  let active=0;
  for(const w of words){
    const a=Math.max(0,Math.min(1,(t-w.start+.035)/.07));
    const b=Math.max(0,Math.min(1,(w.end+.035-t)/.07));
    active=Math.max(active,a*b);
  }
  return active;
};