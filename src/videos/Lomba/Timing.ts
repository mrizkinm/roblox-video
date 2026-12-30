import type {Shot,Vec3} from '../../episode';

export const fps=30;
export const id='TemankuMenghapusNamakuDariLomba';
export type Speaker='Dimas'|'Bima'|'Bu Sari'|'Pak Arif'|'Dimas VO'|'Bima · rekaman';
type Cue={speaker:Speaker;text:string;start:number;end:number};
export type Beat=Shot & {no:number;cues:Cue[]};
const vo='Dimas VO',d='Dimas',b='Bima',j='Pak Arif';
const photo:Vec3=[0,1.96,5.48],pair:Vec3=[0,1.76,0];
const board:Vec3=[0,3.15,-1.7],screen:Vec3=[-.58,2.15,4.3];
const rail:Vec3=[-.13,1.55,.65],railCam:Vec3=[.32,2.22,4.18];
const jury:Vec3=[.68,1.45,4.2];
const scenes:Beat[]=[];
function shot(end:number,key:string,from:Vec3,lookAt:Vec3,fov:number,speaker?:Speaker,words='',to?:Vec3,lookAtTo?:Vec3){
 const start=scenes.at(-1)?.end??0;
 const parts=words.split('|');
 const cues:Cue[]=speaker?parts.map((text,i)=>({
  speaker,text,start:start+.07+(end-start-.23)*i/parts.length,end:start+.07+(end-start-.23)*(i+1)/parts.length
 })):[];
 scenes.push({id:'lomba-'+key,no:scenes.length+1,zone:'street_mart',activeProps:[],start,end,from,
  to:to??[from[0]*.96,from[1]-.04,from[2]+(lookAt[2]-from[2])*.055],lookAt,lookAtTo,fov,cues});
}
// Camera coordinates face the stage from the aisle. The same three lenses return in the payoff.
shot(3,'foto',photo,pair,50,b,'Dim, minggir.|Yang bikin aja yang foto.',photo);
shot(6,'nama',screen,board,54,vo,'Lho, kok cuma nama Bima?',[0,2.7,3.8]);
shot(9,'protes',[2.18,2.32,3.54],[-.48,1.91,.04],46,d,'Lah, mesinnya kan aku yang bikin!');
shot(12,'remeh',[-1.22,2.14,3.34],[.6,1.96,0],42,b,'Kamu cuma bantu pegang alat.');
shot(15,'sendiri',photo,pair,50,vo,'Padahal semalam…',photo);
shot(19,'rumah',[2.3,3.53,6.91],[0,1.61,.14],52,vo,'Bima bikin rumahnya.|Aku bikin jemuran otomatisnya.',[1.1,3.14,6.28]);
shot(22,'sketsa',[-1,3.52,1.21],[-.97,1.19,.59],41,vo,'Dua kali gagal.');
shot(26,'uji',railCam,rail,49,d,'Nah! Sekarang nggak kehujanan!');
shot(30,'kirim',[-2.4,2.73,4.72],[0,1.7,.2],52,b,'Biar aku yang edit|sama daftarin, ya.');
shot(34,'ayah',[1.94,2.55,3.46],[2.72,1.89,-.26],43);
shot(38,'hapus',[3.9,2.7,2.93],[2.67,1.84,-.27],47,b,'Sekali aja, pengin Ayah|lihat aku menang sendiri.');
shot(42,'kunci',[1.8,2.86,3.41],[.46,1.59,.51],45,vo,'Biar relnya nggak geser di jalan,|aku kunci dulu.');
shot(46,'lapor',[-1.1,3.2,8.14],[0,1.55,0],56,d,'Bu, nama saya dihapus.|Ini gambar mesin saya.',[.34,2.74,7.32]);
shot(50,'bantah',[-.35,2.33,3.52],[1.16,1.88,.22],46,b,'Dari awal aku daftar sendiri, Bu.|Ini buktinya.');
shot(54,'tahan',[-1.87,2.55,3.81],[.29,1.78,-.22],48,'Bu Sari','Foto dan sertifikatnya Ibu tahan dulu.|Besok ada demo.');
shot(58,'banding',[.63,2.9,4.13],[-.76,1.8,.26],52,vo,'Lima detik pertama videoku dipotong.');
shot(62,'izin',[-.65,2.39,4.69],[-.73,1.8,-.15],51,d,'Bu, besok boleh putar|yang lengkap?');
shot(66,'rencana',[.82,2.42,3.35],[0,1.93,-.35],44,'Bu Sari','Boleh. Ibu simpan videonya.|Besok, minta izin juri dulu.');
shot(70,'final',[.22,3.46,10.7],[0,1.63,.35],52,j,'Stan tujuh, silakan tunjukkan|cara kerjanya.',[.14,3.64,9.15]);
shot(73,'label',[1.25,2.34,3.07],[.53,1.68,.51],43,j,'Waktumu mulai sekarang!', [1.69,3.21,4.27],[.84,1.7,.34]);
scenes.at(-1)!.cues[0].start=71.56;
shot(76,'janji',[1.9,2.46,3.55],[.29,1.93,.12],43,b,'Begitu hujan, jemurannya|langsung masuk.',[1,2.55,3.2],[.32,1.62,.46]);
shot(79,'macet',railCam,rail,49);
shot(82,'juri',[1.94,2.14,1.45],jury,55,j,'Motornya bunyi.|Apa yang menahan relnya?');
shot(85,'tuduh',[-.9,2.21,3.03],[.24,1.95,0],43,b,'Pasti gara-gara Dimas, Pak!');
shot(89,'tolong',[-1.45,2.23,1.69],[-2.15,1.28,4.76],52,b,'Dim… bantuin sebentar, dong.',[-1.94,2.14,1.54],[-2.15,1.69,4.45]);
scenes.at(-1)!.cues[0].end=87.52;
shot(93,'tantang',[-.45,1.5,.65],[-2.13,1.71,3.88],43,d,'Pak, sebelum saya bantu…|boleh putar video aslinya?');
shot(98,'asli',[0,2.82,5.94],[0,1.68,.24],47,'Bima · rekaman','Rumahnya aku yang bikin.|Dim, sekarang jelasin mesin buatanmu.',[0,2.82,5.94]);
shot(101,'diam',[1.22,2.48,3.41],[.2,1.95,.1],44,b,'Itu cuma video percobaan, Pak…');
scenes.at(-1)!.cues[0].start=98.48;
shot(105,'bukti',[1.73,2.2,1.31],jury,52,j,'Sketsa ini juga punya Dimas.|Kenapa namanya hilang di formulir?');
shot(109,'mengaku',[-.78,2.32,3.64],[.25,1.91,.06],42,b,'Saya yang hapus, Pak.|Saya mau menang sendiri.');
scenes.at(-1)!.cues[0].start=105.85;
shot(112,'minta-maaf',[1.63,2.25,3.52],[.22,1.88,.09],45,b,'Maaf, Dim.|Bisa bantu aku?');
shot(116,'naik',[-3.6,2.88,7.25],[-2.09,1.34,2.75],56,j,'Dimas, coba tunjukkan|kenapa tadi macet.',[-1.32,2.82,5.7],[-.32,1.58,.32]);
shot(120,'lepas',[.98,3.26,3.1],[.57,1.718,.58],49,d,'Ini pengunci buat dibawa, Pak.|Tadi belum dilepas.');
shot(124,'hujan',railCam,rail,49,d,'Sekarang, coba hujan lagi.');
shot(128,'tepuk-tangan',[1.37,2.43,3.85],[.27,1.9,.06],45,vo,'Yang tadi ngetawain aku…|sekarang tepuk tangannya paling keras.');
shot(132,'kredit',[1.82,2.77,5.67],[.59,1.68,.32],52);
scenes[34].cues[0].start=124.35;
scenes[35].cues=[{start:128.07,end:129.68,speaker:j,text:'Siapa pembuatnya, Dim?'},
 {start:129.85,end:131.95,speaker:d,text:'Rumahnya Bima. Mesinnya saya.'}];
shot(135,'koreksi',screen,board,54,undefined,'',[0,2.7,3.8]);
shot(139,'berdua',photo,pair,50,b,'Dim, sini.|Kita foto bareng.',[0,1.98,6.16]);
shot(142,'kenangan',[0,1.98,6.16],pair,50,undefined,'',[0,1.98,6.16]);
scenes[4].cues[0].start=13.47;
scenes[33].cues[0].end=121.86;
export const shots=scenes;
export const duration=shots.at(-1)!.end*fps;
export function stateAt(frame:number){
 const t=Math.min(frame/fps,139.26);
 const s=shots.find(x=>t<x.end)??shots.at(-1)!;
 const cue=s.cues.find(c=>t>=c.start&&t<c.end);
 return {t,n:s.no,s,p:(t-s.start)/(s.end-s.start),cue};
}
export type SceneTime=ReturnType<typeof stateAt>;
