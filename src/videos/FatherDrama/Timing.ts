import type {Shot,Vec3} from '../../episode';
export type Speaker='Dimas VO'|'Dimas'|'Ayah'|'Fikri'|'Fikri VO'|'Rekaman Ayah';
export type Cue={speaker:Speaker;text:string;start:number;end:number};
export type FatherShot=Shot & {set:'bedroom'|'dining'|'home-door'|'hospital-hall'|'hospital'|'living';label?:string;cues:Cue[]};
const c=(speaker:Speaker,text:string,start:number,end:number):Cue=>({speaker,text,start,end});
const s=(id:string,start:number,end:number,set:FatherShot['set'],from:Vec3,to:Vec3,lookAt:Vec3,fov:number,cues:Cue[],label?:string):FatherShot=>({id,start,end,set,from,to,lookAt,fov,cues,label,zone:'bedroom',activeProps:[]});
export const fatherFPS=30;
export const fatherShots:FatherShot[]=[
 s('hook',0,3.5,'bedroom',[.95,2.12,1.1],[.8,2.01,.94],[.42,.83,-.14],39,[c('Dimas VO','Dulu, aku paling benci suara ini.',.15,3.25)],'AKU BENCI DIBANGUNKAN AYAH'),
 s('wake',3.5,7,'bedroom',[.08,2.62,7.1],[.0,2.55,6.8],[.35,1.25,-.55],52,[c('Ayah','Dim, bangun.',.25,1.5),c('Ayah','Nanti telat.',1.6,2.8)]),
 s('complaint',7,11.5,'bedroom',[-.6,2.24,4.6],[-.5,2.15,4.4],[-.58,1.22,.52],47,[c('Dimas','Iya, Yah!',.65,1.55),c('Dimas','Aku bisa bangun sendiri!',1.65,3.8)]),
 s('patience',11.5,16,'bedroom',[2.1,2.55,3.9],[2.1,2.48,3.74],[2.06,1.54,-1.45],47,[c('Ayah','Ya udah.',.2,1.35),c('Ayah','Sarapannya jangan lupa, ya.',1.5,3.55)]),
 s('breakfast',16,20,'dining',[.05,2.75,6.1],[.08,2.64,5.83],[0,1.12,-.38],49,[c('Dimas VO','Alarm HP-ku sering kumatikan.',.1,1.9),c('Dimas VO','Makanya Ayah selalu bangunin aku.',1.95,3.95)]),
 s('cough',20,24,'dining',[-.75,2.35,4.44],[-.7,2.29,4.26],[-.75,1.49,-.64],47,[c('Dimas VO','Pagi itu Ayah batuk dan sesak.',.1,1.95),c('Dimas VO','Kupikir bukan apa-apa.',2.1,3.9)]),
 s('leave',24,28,'home-door',[1.00,3.1,8.1],[1.10,2.9,7.9],[1.15,1.6,-.35],55,[c('Ayah','Ayah istirahat. Kamu sekolah dulu, ya.',.08,2.15),c('Dimas VO','Aku pun pamit.',2.30,3.85)]),
 s('hospital-arrive',28,33,'hospital-hall',[0,2.9,7.8],[.20,2.72,7.35],[0,1.45,-.7],52,[c('Dimas VO','Ayah dirawat karena pneumonia berat,',.12,2.55),c('Dimas VO','infeksi di paru-paru.',2.65,4.8)],'BEBERAPA HARI KEMUDIAN'),
 s('hospital-talk',33,39,'hospital',[.35,2.9,6.7],[.35,2.75,6.4],[.1,1.58,-.45],51,[c('Ayah','Sekolah yang rajin, Dim.',.35,2.2),c('Ayah','Jangan telat.',2.3,3.55),c('Dimas','Iya, Yah.',4.05,5.3)]),
 s('bad-news-arrival',39,43.5,'living',[.2,2.66,6.8],[.12,2.56,6.55],[.2,1.35,-.12],50,[c('Dimas VO','Besoknya kondisi Ayah memburuk.',.1,2.05),c('Dimas VO','Kak Fikri pulang dari rumah sakit.',2.12,4.4)],'KEESOKAN HARINYA · DI RUMAH'),
 s('death-news',43.5,48,'living',[.12,2.48,5.25],[.12,2.40,5.02],[.0,1.49,.10],46,[c('Fikri','Dim...',.35,1.25),c('Fikri','Ayah sudah nggak ada.',1.5,3.25)]),
 s('photo',48,53,'living',[-1.55,2.5,4.1],[-1.55,2.42,3.95],[-1.25,1.35,-.8],46,[c('Dimas VO','Aku bahkan belum sempat bilang',.2,2.35),c('Dimas VO','kalau aku sayang Ayah.',2.5,4.65)]),
 s('return-morning',53,57.5,'bedroom',[.05,2.9,7.2],[.03,2.75,6.95],[.32,1.15,-.45],51,[c('Dimas VO','Pagi pertama aku kembali sekolah,',.12,2.1),c('Dimas VO','semuanya terasa berbeda.',2.25,4.15)],'BEBERAPA HARI KEMUDIAN'),
 s('alarm-voice',57.5,63,'bedroom',[-.65,2.3,4.75],[-.62,2.16,4.18],[-.62,1.24,.48],48,[c('Rekaman Ayah','Dim, bangun.',.3,1.6),c('Rekaman Ayah','Nanti telat.',1.7,2.95),c('Dimas','Iya, Yah...',3.12,4.08)]),
 s('search',63,68.5,'bedroom',[.08,2.80,6.7],[.65,2.65,6.5],[.15,1.28,.25],51,[c('Dimas VO','Aku mencari Ayah.',.12,2.35),c('Dimas VO','Tapi yang berbunyi ternyata HP-ku.',2.5,5.25)]),
 s('explain',68.5,73.5,'bedroom',[.75,2.52,5.95],[.65,2.46,5.72],[1.20,1.39,-.45],49,[c('Fikri','Itu rekaman suara Ayah, Dim.',1.65,4.55)]),
 s('record',73.5,78.5,'hospital',[-.60,2.55,4.9],[-.58,2.38,4.65],[-.6,1.6,-.55],46,[c('Fikri VO','Waktu dirawat,',.1,1.45),c('Fikri VO','Ayah nitip pesan suara ini ke Kakak.',1.55,4.75)],'SAAT AYAH DIRAWAT'),
 s('install',78.5,83.5,'bedroom',[.7,2.5,4.8],[.67,2.43,4.55],[.55,1.31,.48],45,[c('Fikri VO','Ayah bilang, kalau alarm biasa nggak mempan,',.1,2.7),c('Fikri VO','pakai suaranya aja.',2.8,4.8)],'MALAM SEBELUMNYA'),
 s('realize',83.5,88.5,'bedroom',[.7,2.45,4.75],[.67,2.36,4.56],[.88,1.40,-.12],46,[c('Dimas VO','Dulu, aku ingin Ayah',.25,2.0),c('Dimas VO','berhenti membangunkanku.',2.15,4.55)]),
 s('breakfast-return',88.5,92.5,'dining',[.20,2.70,6.65],[.18,2.6,6.4],[.10,1.16,-.40],49,[c('Dimas VO','Sekarang, suara itu yang paling kurindukan.',.1,2.5),c('Rekaman Ayah','Sarapannya jangan lupa, ya.',2.55,3.95)]),
 s('next-morning',92.5,98,'bedroom',[-.65,2.3,4.75],[-.62,2.16,4.55],[-.62,1.24,.48],48,[c('Rekaman Ayah','Dim, bangun.',.25,1.55),c('Rekaman Ayah','Nanti telat.',1.65,2.85),c('Dimas','Iya, Yah.',3.12,3.95),c('Dimas','Dimas udah bangun.',4.05,5.40)],'PAGI BERIKUTNYA'),
 s('ending',98,104,'bedroom',[-.32,2.62,6.20],[-.31,2.55,5.95],[-.22,1.45,.65],48,[]),
];
export const fatherFrames=104*fatherFPS;
export const fatherShotAt=(f:number)=>fatherShots.find(s=>f>=Math.round(s.start*fatherFPS)&&f<Math.round(s.end*fatherFPS))??fatherShots[fatherShots.length-1];
export const cueAt=(s:FatherShot,t:number)=>s.cues.find(c=>t>=c.start&&t<c.end);
export const activeDialogue=(s:FatherShot,t:number,speaker:Speaker)=>Boolean(s.cues.some(c=>speaker===c.speaker&&t>=c.start&&t<c.end));
