import type {Shot, Vec3} from '../../episode';

type View = 'group'|'dimas'|'alya'|'captain'|'detail'|'teacher'|'wide'|'two'|'reverse';
type Scene = 'class'|'hall'|'yard'|'home'|'cash'|'pharmacy';
type Beat = {id:string;end:number;scene:Scene;speaker:string;text:string;visual:string;view:View};
// Draft timing in seconds. Every shot starts at the previous shot's end.
export const beats:Beat[] = [
 {id:'hook',end:3.5,scene:'class',speaker:'Dimas',text:'Aku dituduh mencuri uang kas!',visual:'Ketua mengeluarkan amplop dari tas Dimas dan meletakkannya di meja. Dimas tersentak.',view:'group'},
 {id:'before',end:6.5,scene:'class',speaker:'Dimas',text:'Padahal tadi aku cuma keluar sebentar buat isi botol.',visual:'Beberapa menit sebelumnya. Dimas mengambil botol dan meninggalkan tas terbuka di meja, lalu menuju pintu.',view:'wide'},
 {id:'refill',end:9.5,scene:'hall',speaker:'Dimas',text:'Aku isi air di dispenser dekat pintu kelas.',visual:'Wide lorong memperlihatkan pintu kelas dan dispenser. Dimas mengisi botol, membelakangi kelas.',view:'wide'},
 {id:'count-request',end:14,scene:'class',speaker:'Ketua kelas',text:'Alya! Ayo hitung kasnya sekarang!',visual:'Alya membuka amplop kas Rp150.000 dan mengambil selembar Rp50.000 ke saku. Ketua tiba-tiba meminta penghitungan.',view:'group'},
 {id:'hidden-hand',end:19,scene:'class',speaker:'Dimas',text:'Aku nggak tahu apa yang terjadi di kelasku.',visual:'Alya tersentak dan menyelipkan amplop berisi sisa Rp100.000 ke tas Dimas. Ia berniat mengambilnya kembali.',view:'two'},
 {id:'return',end:22.5,scene:'class',speaker:'Ketua kelas',text:'Lho, amplop kasnya mana?',visual:'Ketua mencari amplop di sekitar meja. Dimas masuk kembali dari pintu; Alya batal meraih tasnya.',view:'wide'},
 {id:'discovery',end:28,scene:'class',speaker:'Ketua kelas',text:'Dim, boleh geser tas? Lho, amplop kas!',visual:'Ketua melihat ujung amplop saat mencari, meminta izin menggeser tas. Dimas mengangguk; amplop dikeluarkan dan diletakkan di meja.',view:'group'},
 {id:'short',end:32.5,scene:'class',speaker:'Ketua kelas',text:'Seratus ribu. Harusnya seratus lima puluh ribu. Dimas, kamu yang ambil?',visual:'Ketua menghitung dua lembar uang, membandingkannya dengan catatan kas, lalu menatap Dimas karena kurang Rp50.000. Alya menunduk.',view:'detail'},
 {id:'deny',end:37,scene:'class',speaker:'Dimas',text:'Hah? Bukan aku! Aku baru balik dari dispenser!',visual:'Setelah ditanya, Dimas mengangkat tangan dan menunjuk ke arah pintu lorong.',view:'dimas'},
 {id:'class-stare',end:41.5,scene:'class',speaker:'Dimas',text:'Satu kelas langsung melototin aku.',visual:'Satu per satu murid menoleh ke Dimas. Wide memperlihatkan tatapan sekelas; Dimas mengecilkan bahu.',view:'group'},
 {id:'pressure',end:44.5,scene:'class',speaker:'Dimas',text:'Aku malu banget. Rasanya pengin sembunyi.',visual:'Close-up Dimas menunduk, pipinya memerah. Ia menutup sebagian wajah dengan tangan lalu menurunkannya.',view:'dimas'},
 {id:'remember',end:48,scene:'class',speaker:'Dimas',text:'Tapi aku ingat, tasku tadi kutinggal terbuka di meja.',visual:'Dimas menunjuk tas, lalu melihat buku Alya di sebelahnya.',view:'group'},
 {id:'tape',end:51.5,scene:'class',speaker:'Dimas',text:'Sobekan selotip ini mirip yang di buku Alya. Aku mau tanya.',visual:'Detail sobekan berbentuk V pada selotip amplop dan buku Alya. Dimas melihatnya sebagai petunjuk untuk bertanya.',view:'detail'},
 {id:'hall-follow',end:54.5,scene:'hall',speaker:'Dimas',text:'Alya izin keluar sebentar. Aku menyusulnya.',visual:'Alya memberi isyarat izin kepada ketua lalu membawa bukunya ke lorong. Dimas menyusul untuk bertanya.',view:'wide'},
 {id:'ask',end:59,scene:'hall',speaker:'Dimas',text:'Ly, kamu tadi di dekat tasku, kan? Kamu tahu sesuatu?',visual:'Two-shot di lorong. Dimas bertanya dengan jarak wajar, Alya menghindari tatapannya.',view:'two'},
 {id:'deny-alya',end:62.5,scene:'hall',speaker:'Alya',text:'Aku… aku nggak tahu, Dim. Tadi aku cuma lewat.',visual:'Alya menyangkal sambil menggeleng. Tangannya memegang buku erat.',view:'alya'},
 {id:'deny-again',end:65.5,scene:'hall',speaker:'Alya',text:'Selotip begitu banyak yang punya. Bisa aja kebetulan!',visual:'Alya menunjuk selotip di bukunya, membela diri. Dimas berhenti mendesak.',view:'two'},
 {id:'hesitate',end:70,scene:'hall',speaker:'Dimas',text:'Aku berhenti bertanya. Alya masih memeluk bukunya.',visual:'Hening sejenak. Dimas mundur dan memalingkan badan. Alya hampir bicara, lalu mengurungkan niat sambil meremas buku.',view:'two'},
 {id:'teacher-arrives',end:73.5,scene:'hall',speaker:'Bu Guru',text:'Ada apa? Kita bicarakan pelan-pelan, ya.',visual:'Bu Guru keluar dari pintu kelas dan mendekati mereka. Alya memperhatikan guru tanpa langsung bicara.',view:'teacher'},
 {id:'offer',end:78,scene:'hall',speaker:'Dimas',text:'Bu, tolong bantu periksa. Aku tadi di dispenser.',visual:'Dimas meminta bantuan guru memeriksa kejadian. Alya menarik napas dan menatap guru sebelum melangkah.',view:'two'},
 {id:'ask-private',end:82.5,scene:'hall',speaker:'Alya',text:'Bu… boleh aku ngomong berdua sama Ibu?',visual:'Setelah ragu, Alya menghampiri guru dan meminta bicara pribadi. Dimas menunggu di ujung lorong.',view:'teacher'},
 {id:'private-confess',end:87,scene:'hall',speaker:'Alya',text:'Bu, aku ambil lima puluh ribu. Aku yang masukin amplop ke tas Dimas.',visual:'Di sisi lorong yang sepi, Alya mengaku kepada guru. Dimas tidak mendengar.',view:'alya'},
 {id:'flash-home',end:91.5,scene:'home',speaker:'Alya',text:'Kemarin Ibu sakit. Obat di rumah sudah habis.',visual:'Kilas balik di rumah. Ibu beristirahat di sofa, Alya memeriksa kemasan obat yang kosong.',view:'two'},
 {id:'flash-pharmacy',end:95.5,scene:'pharmacy',speaker:'Alya',text:'Kemarin aku tanya harga obatnya. Lima puluh ribu.',visual:'Kilas balik kemarin di apotek. Alya bertanya harga obat dan menerima catatan harga. Ia belum membeli obat.',view:'two'},
 {id:'private-reason',end:100,scene:'hall',speaker:'Alya',text:'Aku mau beli sepulang sekolah. Pas disuruh hitung, aku panik.',visual:'Kembali ke lorong. Alya menunjukkan catatan harga kepada guru dan menjelaskan kepanikannya.',view:'teacher'},
 {id:'help',end:104.5,scene:'hall',speaker:'Bu Guru',text:'Ibu bantu jelaskan ke Dimas, ya? Cerita tentang ibumu tetap pribadi.',visual:'Guru menawarkan mediasi dan menjaga cerita keluarga Alya tetap pribadi. Alya mengangguk.',view:'teacher'},
 {id:'plan',end:108,scene:'hall',speaker:'Bu Guru',text:'Soal pengembaliannya, kita bicarakan dengan orang tuamu, ya.',visual:'Bu Guru dan Alya sepakat menghubungi orang tua untuk mengembalikan Rp50.000 secara pribadi.',view:'teacher'},
 {id:'mediate',end:113,scene:'hall',speaker:'Bu Guru',text:'Dimas, sini sebentar. Alya sudah jujur soal amplop itu.',visual:'Guru memanggil Dimas. Dimas mendekat, lalu guru meluruskan tuduhan dan memberi ruang bagi keduanya.',view:'two'},
 {id:'hurt',end:117.5,scene:'hall',speaker:'Dimas',text:'Aku takut dihukum, Ly. Tadi semua orang kira aku pencurinya.',visual:'Dimas menjelaskan perasaannya. Alya mendengarkan dan mengangguk.',view:'dimas'},
 {id:'correction',end:121.5,scene:'class',speaker:'Bu Guru',text:'Teman-teman, Dimas tidak mengambil uang kas. Jangan menyebarkan tuduhan tadi.',visual:'Guru berdiri di depan papan dan meluruskan tuduhan kepada kelas. Ketua meminta maaf dengan anggukan.',view:'reverse'},
 {id:'class-apology',end:124.5,scene:'class',speaker:'Ketua kelas',text:'Maaf, Dim. Aku seharusnya nggak langsung nuduh.',visual:'Ketua meminta maaf kepada Dimas di depan kelas. Dimas mengangguk pelan.',view:'two'},
 {id:'sorry',end:129,scene:'yard',speaker:'Alya',text:'Maaf ya, Dim. Aku seharusnya minta bantuan Bu Guru.',visual:'Saat istirahat, Alya meminta maaf di bangku halaman. Dimas mengangguk perlahan.',view:'two'},
 {id:'ending',end:133.5,scene:'yard',speaker:'Dimas',text:'Aku masih kecewa. Tapi aku senang Alya akhirnya berani jujur.',visual:'Dimas memegang botol minum. Keduanya duduk sejajar di bangku. Kamera melebar, suasana menghangat dan layar memudar.',view:'wide'},
];
export const fps=30;
export const totalFrames=beats[beats.length-1].end*fps;
export const beatAt=(frame:number)=>beats.find(b=>frame<Math.round(b.end*fps))??beats[beats.length-1];
export const startOf=(id:string)=>{const i=beats.findIndex(b=>b.id===id);return i>0?beats[i-1].end:0;};
type CameraView={from:Vec3;to:Vec3;lookAt:Vec3;lookAtTo?:Vec3;fov:number};
const classViews:Record<View,CameraView>={
 group:{from:[.05,2.65,5],to:[-.12,2.55,4.72],lookAt:[-.15,1.47,-.67],fov:51},
 wide:{from:[-2.8,2.8,5.4],to:[-2.4,2.65,5.1],lookAt:[-.5,1.43,-.9],fov:52},
 dimas:{from:[-1.65,2.18,2.55],to:[-1.55,2.13,2.36],lookAt:[-.91,1.48,-.66],fov:44},
 alya:{from:[1.68,2.25,2.55],to:[1.55,2.17,2.36],lookAt:[.78,1.47,-.73],fov:44},
 captain:{from:[.2,2.22,2.6],to:[.12,2.15,2.41],lookAt:[-.05,1.48,-.72],fov:46},
 detail:{from:[-.12,3.38,1.76],to:[-.14,3.25,1.62],lookAt:[-.2,1.3,-.02],fov:42},
 teacher:{from:[2.25,2.47,3.6],to:[2.12,2.39,3.38],lookAt:[1.18,1.48,-.85],fov:47},
 two:{from:[.05,2.45,4.8],to:[-.12,2.35,4.55],lookAt:[0,1.48,-.7],fov:49},
 reverse:{from:[0,2.55,-1.0],to:[.08,2.47,-.8],lookAt:[0,1.85,4.65],fov:59},
};
const hallViews:Record<View,CameraView>={
 ...classViews,
 wide:{from:[-2.8,2.55,4.7],to:[-2.4,2.45,4.45],lookAt:[-.1,1.35,-.6],fov:54},
 dimas:{from:[-1.8,2.22,2.6],to:[-1.72,2.16,2.42],lookAt:[-.8,1.48,.05],fov:46},
 two:{from:[-.1,2.35,3.85],to:[-.2,2.27,3.65],lookAt:[0,1.48,0],fov:51},
 alya:{from:[-.30,2.23,2.85],to:[-.20,2.17,2.67],lookAt:[.70,1.48,-.05],fov:44},
 teacher:{from:[1.8,2.55,4.6],to:[1.63,2.46,4.35],lookAt:[.12,1.49,-.35],fov:53},
 };
const yardViews:Record<View,CameraView>={
 ...hallViews,
 two:{from:[-.35,2.30,3.55],to:[-.22,2.24,3.35],lookAt:[0,1.20,0],fov:50},
 wide:{from:[-2.4,2.7,4.6],to:[-2.1,2.58,4.35],lookAt:[0,1.25,0],fov:53},
 };
export const cameraFor=(b:Beat):Shot=>{
 const view={...(b.scene==='hall'?hallViews:b.scene==='yard'?yardViews:classViews)[b.view]};
 if(b.id==='hidden-hand')Object.assign(view,{from:[1.8,3.55,2.8],to:[1.6,3.4,2.7],lookAt:[0,1.52,-.2],fov:50});
 if(b.id==='count-request')Object.assign(view,{from:[1.45,3.85,2.8],to:[1.3,3.7,2.7],lookAt:[.18,1.48,-.2],fov:48});
 if(b.id==='return')Object.assign(view,{from:[-2.1,2.85,3.9],to:[-3.5,2.95,4.8],
   lookAt:[-.65,1.45,-.42],lookAtTo:[-2.2,1.48,-.95],fov:57});
 if(b.id==='tape')Object.assign(view,{from:[.38,3.18,1.68],to:[.32,3.10,1.59],lookAt:[.10,1.32,.06],fov:47});
 if(b.id==='short')Object.assign(view,{from:[1.2,2.95,2.8],to:[.95,2.78,2.62],lookAt:[.03,1.43,-.10],fov:47});
 if(b.id==='before')Object.assign(view,{from:[-2.8,2.8,5.4],to:[-6.5,2.7,4.6],
   lookAt:[-1.0,1.43,-.9],lookAtTo:[-6.1,1.43,-1.8],fov:52});
 if(b.id==='refill')Object.assign(view,{from:[-1.7,2.45,3.5],to:[-1.55,2.37,3.32],lookAt:[.72,1.48,-1.0],fov:48});
 if(b.id==='hall-follow')Object.assign(view,{from:[-3.8,2.75,4.4],to:[-2.8,2.55,4.25],
   lookAt:[-1.65,1.45,-1.7],lookAtTo:[-.05,1.45,-.05],fov:57});
 if(b.id==='deny-alya')Object.assign(view,{from:[-.30,2.23,2.85],to:[-.20,2.17,2.67],lookAt:[.70,1.48,-.05],fov:44});
 if(b.id==='reason')Object.assign(view,{from:[2.65,2.45,3.5],to:[2.48,2.37,3.32],lookAt:[1.23,1.50,-.38],fov:48});
 if(b.id==='private-confess'||b.id==='private-reason'||b.id==='help'||b.id==='plan')
   Object.assign(view,{from:[2.75,2.40,2.50],to:[2.62,2.32,2.32],lookAt:[2.78,1.48,-.92],fov:49});
 if(b.id==='ask-private')Object.assign(view,{from:[1.20,2.45,3.1],to:[2.50,2.35,2.8],
   lookAt:[1.25,1.48,-.5],lookAtTo:[2.8,1.48,-.92],fov:52});
 if(b.id==='mediate')Object.assign(view,{from:[1.5,2.6,4.8],to:[1.1,2.5,4.6],lookAt:[2.1,1.48,-.9],lookAtTo:[.30,1.48,-.4],fov:55});
 if(b.id==='class-apology')Object.assign(view,{from:[-3.5,2.35,4.0],to:[-3.3,2.28,3.8],lookAt:[-2.6,1.48,.9],fov:50});
 if(b.id==='ending')Object.assign(view,{from:[-.2,2.25,3.45],to:[-.65,2.65,4.85],lookAt:[0,1.20,0],fov:50});
 if(b.id==='flash-home')Object.assign(view,{from:[-2.1,2.45,3.9],to:[-1.95,2.35,3.65],lookAt:[0,1.25,-.4],fov:51});
 if(b.id==='hesitate')Object.assign(view,{from:[0,2.55,5.7],to:[-.1,2.48,5.5],lookAt:[-.42,1.48,0],fov:60});
 if(b.id==='offer')Object.assign(view,{from:[-.1,2.4,4.25],to:[-.2,2.33,4.05],lookAt:[-.25,1.48,0],fov:56});
 if(b.id==='flash-pharmacy')Object.assign(view,{from:[.05,2.45,3.7],to:[.1,2.35,3.5],lookAt:[0,1.48,0],fov:49});
 if(b.id==='pressure')Object.assign(view,{from:[-.12,2.35,3.75],to:[-.32,2.26,3.55],lookAt:[-.72,1.49,-.72],fov:50});
 if(b.id==='remember')Object.assign(view,{from:[-2.4,2.45,3.1],to:[-2.28,2.35,2.9],lookAt:[-.55,1.45,-.42],fov:48});
 if(b.id==='class-stare')Object.assign(view,{from:[.15,3.0,6.5],to:[-.15,2.85,6.2],lookAt:[-.15,1.49,-1.35],fov:58});
 if(b.id==='correction')Object.assign(view,{from:[1.3,3.1,-4.7],to:[1.15,3.02,-4.5],lookAt:[0,1.60,4.5],fov:51});
 return {id:b.id,start:startOf(b.id),end:b.end,zone:'street_mart',activeProps:[],...view};
};
export const phrases=(text:string)=>{
 const out:string[]=[];let line:string[]=[];
 for(const word of text.split(' ')){line.push(word);if(/[.!?…]$/.test(word)||line.length>=5){out.push(line.join(' '));line=[];}}
 if(line.length)out.push(line.join(' '));return out;
};
export const captionFor=(b:Beat,frame:number)=>{
 if(b.id==='ending'&&b.end-frame/fps<1.3)return '';
 if(b.id==='discovery'){
   const p=(frame/fps-startOf(b.id))/(b.end-startOf(b.id));
   return p<.30 ? 'Dim, boleh geser tas?' : p<.73 ? '' : 'Lho, amplop kas!';
 }
 if(b.id==='short'){
   const p=(frame/fps-startOf(b.id))/(b.end-startOf(b.id));
   return p<.23 ? '' : p<.51 ? 'Seratus ribu…' : p<.76 ? 'Harusnya seratus lima puluh ribu.' : 'Dimas, kamu yang ambil?';
 }
 if(b.id==='count-request')return (frame/fps-startOf(b.id))/(b.end-startOf(b.id))<.67 ? '' : 'Alya! Ayo hitung kasnya sekarang!';
 const delay=b.id==='hesitate' ? 1.4 : b.id==='deny-alya' ? .65 : 0;
 const local=frame/fps-startOf(b.id);
 if(local<delay||(b.id==='hesitate'&&b.end-frame/fps<.35))return '';
 const parts=phrases(b.text),p=Math.max(0,Math.min(.999,(local-delay)/(b.end-startOf(b.id)-delay)));
 return parts[Math.floor(p*parts.length)];
};
