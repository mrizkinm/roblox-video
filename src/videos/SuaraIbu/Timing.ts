import type {Shot,Vec3} from '../../episode';

export type StoryShot=Shot & {
  set:'home'|'shop'|'street'|'hospital';
  cues:{start:number;end:number;text:string;speaker?:string}[];
  label?:string;
  insert?:'copy'|'delete'|'bill'|'journal'|'message';
};

type Line=[string,string?];
const s=(id:string,start:number,end:number,set:StoryShot['set'],from:Vec3,to:Vec3,lookAt:Vec3,fov:number,lines:Line[],label?:string,insert?:StoryShot['insert']):StoryShot=>{
 const span=(end-start-.45)/Math.max(1,lines.length);
 return {id,start,end,set,from,to,lookAt,fov,zone:'bedroom',activeProps:[],label,insert,
  cues:lines.map(([text,speaker],i)=>({text,speaker,start:.18+i*span,end:.18+(i+1)*span-.12}))};
};

export const fps=30;
export const shots:StoryShot[]=[
 s('hook',0,4,'home',[1.15,2.85,5.35],[.98,2.76,5.13],[.03,1.42,-.40],54,[['Aku memergoki Kak Fikri','Dimas VO'],['menghapus suara Ibu!','Dimas VO']],'KAKAKKU MENGHAPUS SUARA TERAKHIR IBU'),
 s('delete',4,8,'home',[-.35,3.5,.7],[-.40,3.35,.60],[-.56,1.35,-.48],38,[['Kenapa Kakak hapus?','Dimas'] ],undefined,'delete'),
 s('protest',8,13,'home',[1.10,2.75,4.75],[.92,2.68,4.52],[.05,1.47,-.43],53,[['Kak, itu suara terakhir Ibu!','Dimas'],['Tunggu dulu, Dim.','Fikri']]),
 s('bill',13,17,'home',[-.25,3.55,.70],[-.3,3.42,.62],[-.97,1.35,-.64],39,[['Di meja ada tagihan listrik.','Dimas VO']],undefined,'bill'),
 {...s('leave',17,22,'home',[.1,3.4,7.5],[-1.7,3.3,7.5],[-.55,1.42,.1],59,[['Kakak buru-buru pergi.','Dimas VO'],['Aku mengikutinya.','Dimas VO']]),lookAtTo:[-1.85,1.42,1.0]},
 {...s('street',22,27,'street',[.2,3.5,10.6],[.4,3.3,10.1],[-2,1.42,-.35],59,[['Dia menuju konter HP.','Dimas VO']],'SORE ITU'),lookAtTo:[-.8,1.42,-.5]},
 s('shop-arrive',27,32,'shop',[2.6,3.1,5.2],[2.4,3.0,5.0],[-.35,1.40,-.58],54,[['Kakak meletakkan HP-nya.','Dimas VO']]),
 s('sale',32,37,'shop',[-2.75,3.55,.72],[-2.61,3.45,.66],[-1.10,1.32,-.66],42,[['HP yang biasa dia pakai itu…','Dimas VO'],['mau dijualnya.','Dimas VO']]),
 s('offer',37,42,'shop',[2.7,3.0,4.7],[2.50,2.9,4.5],[-.28,1.45,-.62],54,[['Bener mau dijual, Nak?','Pak Dedi'],['Iya, Pak.','Fikri']]),
 s('interrupt',42,47,'shop',[2.8,2.9,4.5],[2.65,2.8,4.3],[.03,1.43,-.26],54,[['Jangan dijual, Kak!','Dimas'],['Itu kenangan Ibu!','Dimas']]),
 s('cash',47,52,'shop',[2.15,3.35,2.6],[2.02,3.26,2.48],[-.08,1.43,-.12],48,[['Nanti kamu tahu, Dim.','Fikri'],['Sekarang ikut Kakak, ya.','Fikri']]),
 s('usb',52,56,'shop',[2.5,2.85,4.5],[2.4,2.75,4.3],[.44,1.46,-.13],50,[['Aku masih belum paham.','Dimas VO']]),
 s('pay',56,61,'shop',[2.55,3.15,4.5],[2.42,3.03,4.3],[-.28,1.42,-.60],53,[['Pak Dedi menyerahkan uang.','Dimas VO'],['Kakak menerimanya.','Dimas VO']]),
 s('settle',61,66,'shop',[1.3,3.9,1.95],[1.18,3.77,1.83],[-.35,1.34,-.52],43,[['Di konter itu juga,','Dimas VO'],['Kakak bayar listrik.','Dimas VO']]),
 s('home-return',66,71,'home',[-2.2,3.1,4.3],[-2.05,3.0,4.1],[1.17,1.48,-.23],51,[['File Ibu sudah Kakak salin, Dim.','Fikri'],['Ini, di USB.','Fikri']],'MALAM HARI'),
 s('memory-care',71,75,'hospital',[-3.1,4.0,3.1],[-2.95,3.85,2.95],[-.35,1.45,-.55],53,[['Ibu sudah lama sakit.','Dimas VO'],['Kami menemaninya dirawat.','Dimas VO']],'BEBERAPA MINGGU SEBELUMNYA'),
 s('memory-goodbye',75,79,'hospital',[-2.9,3.0,2.0],[-2.8,2.9,1.85],[-.73,1.57,-.92],45,[['Setelah beberapa minggu dirawat,','Dimas VO'],['Ibu meninggal.','Dimas VO']]),
 s('journal-find',79,83,'home',[-.1,3.2,1.2],[-.15,3.05,1.1],[-1.07,1.35,-.55],40,[['Di meja, ada buku catatan Kakak.','Dimas VO']]),
 s('journal',83,89,'home',[-.95,3.15,1.0],[-1.0,3.05,.9],[-1.12,1.35,-.54],37,[['Hari ini aku jual HP.','Dimas VO'],['Suara Ibu sudah kusimpan.','Dimas VO']],undefined,'journal'),
 s('message',89,93,'home',[-.3,2.65,2.6],[-.35,2.55,2.45],[-.4,1.58,-.43],46,[['Kakak juga kangen Ibu.','Dimas VO'],['Dia cuma menahan semuanya.','Dimas VO']],undefined,'message'),
 s('apology',93,98,'home',[.2,2.85,5.0],[.1,2.74,4.8],[-1.05,1.46,-.35],53,[['Maaf, Kak. Aku salah sangka.','Dimas'],['Kakak capek juga, kan?','Dimas']]),
 s('ending',98,104,'home',[.2,3.0,5.5],[.1,2.87,5.25],[-.95,1.43,-.35],54,[['Malam itu kami dengar lagi.','Dimas VO'],['Kali ini, berdua.','Dimas VO']]),
];
export const duration=shots[shots.length-1].end*fps;
export const shotAt=(frame:number)=>shots.find(s=>frame>=s.start*fps&&frame<s.end*fps)??shots[shots.length-1];
export const cueAt=(s:StoryShot,t:number)=>s.cues.find(c=>t>=c.start&&t<c.end);
