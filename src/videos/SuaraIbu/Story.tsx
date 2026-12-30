import {useEffect,useMemo} from 'react';
import {createBazaarFaces} from '../../components/BazaarPeople';
import {dimasLook,fikriLook,dediLook,localGrip} from '../../components/BazaarCast';
import {DramaPerson} from '../BrotherDrama/Actor';
import {turn,lookToward,pulse,ramp,speech,type DramaPose} from '../BrotherDrama/Motion';
import {fluidTravel as travel,fluidContact as contact,fluidGesture as gesture} from '../FluidDramaMotion';
import {lerpPosition,useShotTime} from '../../components/CameraRig';
import type {Vec3} from '../../episode';
import {Home,Shop,Phone,FlashDrive,Notebook,Laptop,Banknotes,Receipt,HOME_PHONE,SHOP_PHONE,BOOK} from './Set';
import type {StoryShot} from './Timing';
import {HomeLife,StreetLife} from './Life';
import {Memory} from './Memory';
import {OutdoorScenery} from '../../components/OutdoorEnvironment';
import {fluidWalk,fluidPivot,arcContact} from './FluidMotion';

const FHOME:Vec3=[-.56,0,-1.38], DHOME:Vec3=[1.14,0,.15];
const FSHOP:Vec3=[-.75,0,.03], DSHOP:Vec3=[.68,0,.10], OWNER:Vec3=[-.10,0,-1.43];
const DBOOK:Vec3=[-1.70,0,.05];
const pos=(at:Vec3,yaw:number,scale:number):DramaPose=>({at,yaw,scale,face:'calm',expressiveMouth:true});
const heldUSB=<group position={[0,.08,.035]} rotation={[0,0,.18]}><FlashDrive position={[0,0,0]}/></group>;
const heldCash=<group position={[0,.07,.03]} rotation={[.35,0,0]}><Banknotes position={[0,0,0]}/></group>;
const heldPhone=<group position={[0,.06,.02]} rotation={[.3,0,0]}>
 <mesh><boxGeometry args={[.32,.53,.05]}/><meshStandardMaterial color="#414257"/></mesh>
 <mesh position={[0,0,.027]}><planeGeometry args={[.27,.45]}/><meshStandardMaterial color="#9ebdc2"/></mesh>
</group>;
const hold=(a:DramaPose,side:'left'|'right',at:Vec3,item:React.ReactNode)=>localGrip(a,side,at,item);

export const SuaraStory=({shot,frameOverride}:{shot:StoryShot;frameOverride?:number})=>{
 const {progress:p,seconds:t}=useShotTime(shot,frameOverride),time=shot.start+t;
 const r=(a:number,b:number)=>ramp(p,a,b);
 const faces=useMemo(()=>createBazaarFaces(true),[]);
 useEffect(()=>()=>Object.values(faces).forEach(f=>{f.eyes.dispose();f.mouth.dispose();f.talkMouth?.dispose()}),[faces]);
 const f=pos(shot.set==='home'?FHOME:FSHOP,shot.set==='home'?.02:Math.PI,1);
 const d=pos(shot.set==='home'?DHOME:DSHOP,-1.1,.83);
 const owner=pos(OWNER,0,1.01);
 const home=shot.set==='home',shop=shot.set==='shop';
 let showF=true,showD=true,showOwner=shop||shot.set==='street',phone=false,connected=false,bookOpen=false,usb=false,notes=false,playing=false;
 let phonePos=home?HOME_PHONE:SHOP_PHONE;
 const speak=(a:DramaPose,seed:number)=>speech(a,p,t,seed,.7);
 const reachPhone=(a:DramaPose,amount=1)=>contact(a,'right',[phonePos[0],phonePos[1]+.04,phonePos[2]+.10],amount);
 switch(shot.id){
  case 'hook':
   phone=true;connected=true;f.face='sad';f.nod=.15;f.yaw=.05;
   reachPhone(f,1);gesture(f,'left',[-.32,1.47,.62],pulse(p,.05,.25,.55,.82));
   d.face=p<.35?'worried':'panic';d.yaw=turn(-.65,-1.50,r(.18,.65));d.nod=-.08*r(.25,.65);lookToward(d,HOME_PHONE);break;
  case 'delete':
   phone=true;connected=true;d.face='panic';d.nod=.16;f.face='sad';reachPhone(f);gesture(f,'left',[-.30,1.47,.63],pulse(p,.10,.35,.63,.95));break;
  case 'protest':
   phone=true;connected=p<.65;d.face=p<.68?'angry':'worried';d.nod=.10*pulse(p,.1,.3,.7,.96);lookToward(d,f.at);
   gesture(d,'right',[.51,1.67,.38],pulse(p,.08,.27,.69,.97));speak(d,2);
   f.face='sad';lookToward(f,d.at);speak(f,3);
   if(p>=.65)localGrip(f,'left',lerpPosition([.08,1.39,.40],[-.46,1.35,.20],r(.65,1)),p<.91?heldUSB:undefined);
   else contact(f,'left',[-.48,1.39,-.98],r(.12,.65));
   break;
  case 'bill':
   phone=true;f.face='sad';d.face='worried';lookToward(d,[.15,1.34,-.10]);f.nod=.20;
   localGrip(f,'left',[-.46,1.35,.20]);break;
  case 'leave':
   phone=p<.06;f.face='sad';d.face='worried';
   if(p<.10)fluidPivot(f,FHOME,.02,-Math.PI/2,p,0,.10);
   else if(p<.36)fluidWalk(f,FHOME,[-2.35,0,-1.38],p,.10,.36);
   else if(p<.52)fluidPivot(f,[-2.35,0,-1.38],-Math.PI/2,0,p,.36,.52);
   else fluidWalk(f,[-2.35,0,-1.38],[-2.35,0,1.65],p,.52,.98);
   if(p>=.06)hold(f,'right',[.46,1.37,.18],heldPhone);
   if(p<.22)fluidPivot(d,DHOME,-1.1,0,p,0,.22);
   else if(p<.45)fluidWalk(d,DHOME,[1.14,0,1.65],p,.22,.45);
   else if(p<.59)fluidPivot(d,[1.14,0,1.65],0,-Math.PI/2,p,.45,.59);
   else fluidWalk(d,[1.14,0,1.65],[-1.25,0,1.65],p,.59,.99);
   lookToward(d,f.at,.8);break;
  case 'street':
   travel(f,[-3.9,0,.90],[-1.85,0,1.15],p,.04,.88,1.57,Math.PI);f.face='sad';localGrip(f,'left',[-.46,1.35,.20]);hold(f,'right',[.46,1.37,.18],heldPhone);
   travel(d,[-4.8,0,1.30],[-2.7,0,1.40],p,.15,.98,1.57,1.57);d.face='worried';break;
  case 'shop-arrive':
   travel(f,[-1.85,0,1.15],FSHOP,p,.01,.70,Math.PI,Math.PI);
   showD=false;
   phone=p>=.60;f.face='sad';localGrip(f,'left',[-.46,1.35,.20]);
   if(p<.60)hold(f,'right',[.46,1.37,.18],heldPhone);
   if(p>=.60)reachPhone(f,r(.60,.89));showD=false;break;
  case 'sale':
   phone=true;f.face='sad';f.nod=.20;reachPhone(f);showD=false;owner.face='calm';lookToward(owner,phonePos);
   localGrip(f,'left',[-.46,1.35,.20]);break;
  case 'offer':
   phone=true;showD=false;f.face='worried';owner.face='calm';lookToward(f,owner.at);lookToward(owner,f.at);speak(owner,4);speak(f,3);
   f.nod=.13*pulse(p,.55,.72,.84,.99);localGrip(f,'left',[-.46,1.35,.20]);break;
  case 'interrupt':
   phone=true;travel(d,[2.10,0,1.45],DSHOP,p,.02,.56,-1.8,-1.50);
   d.face=p<.4?'panic':'angry';speak(d,2);lookToward(d,f.at);gesture(d,'right',[.46,1.72,.40],pulse(p,.28,.49,.73,.99));
   f.face='surprised';lookToward(f,d.at);localGrip(f,'left',[-.46,1.35,.20]);break;
  case 'cash': {
   phone=true;f.face='sad';d.face='worried';lookToward(f,d.at);lookToward(d,f.at);speak(f,3);
   f.at=lerpPosition(FSHOP,[-.43,0,.23],r(.02,.35));
   localGrip(f,'left',[-.46,1.35,.20]);
   gesture(f,'right',[.48,1.58,.35],pulse(p,.14,.35,.58,.92));
   d.nod=.12*pulse(p,.55,.75,.82,.99);
   break;
  }
  case 'usb':
   phone=true;f.face='calm';d.face='worried';d.nod=.08;lookToward(d,f.at);lookToward(f,d.at);break;
  case 'pay':
   phone=true;d.face='worried';
   {const target=lerpPosition([-.35,1.34,-.78],[-.42,1.37,-.43],r(.16,.60));
   contact(owner,'left',target,pulse(p,.01,.16,.49,.78));
   if(p>.38)contact(f,'left',target,r(.38,.72));
   if(p<.72)notes=true;
   else localGrip(f,'left',[-.43,1.36,.32],heldCash);}
   f.face='calm';lookToward(owner,f.at);break;
  case 'settle':
   phone=true;f.face='worried';owner.face='calm';showD=true;
   {const target=lerpPosition([-.42,1.37,-.43],[-.35,1.34,-.78],r(.12,.64));
    if(p<.64)contact(f,'left',target,1);
    if(p>.38)contact(owner,'left',target,r(.38,.64));
    if(p<.64&&f.left)f.left={...f.left,item:heldCash};
    if(p>=.64)notes=true;
   }
   lookToward(f,owner.at);lookToward(owner,f.at);break;
  case 'home-return':
   showOwner=false;f.at=[.98,0,-.62];f.yaw=.73;d.at=[1.70,0,.18];d.yaw=-2.4;
   f.face='sad';d.face='worried';lookToward(f,d.at);lookToward(d,f.at);speak(f,3);
   {const target:Vec3=[1.32,1.48,-.20];
    if(p<.68){arcContact(f,'right',target,r(.04,.38));f.right={...f.right!,item:heldUSB};}
    else arcContact(f,'right',target,1-r(.68,1));
    if(p>.30){
     arcContact(d,'right',target,r(.30,.68));
     const contactPoint=d.right!.at;
     localGrip(d,'right',lerpPosition(contactPoint,[.43,1.35,.31],r(.68,1)),p>=.68?heldUSB:undefined);
    }
   }
   if(p>.84){d.look=0;lookToward(d,[2.23,1.44,-2.17],r(.84,1));}
   break;
  case 'journal-find':
   showF=false;bookOpen=p>.68;
   if(p<.23){travel(d,[1.70,0,.18],[.85,0,-.10],p,0,.23,-2.4,-1.1);localGrip(d,'right',[.43,1.35,.31],heldUSB);}
   else if(p<.42){d.at=[.85,0,-.10];d.yaw=-1.1;contact(d,'right',[.52,1.39,-.65]);d.right={...d.right!,item:heldUSB};}
   else if(p<.67)travel(d,[.85,0,-.10],[.45,0,.83],p,.42,.67,-1.1,-1.57);
   else travel(d,[.45,0,.83],DBOOK,p,.67,.97,-1.57,1.65);
   d.face='worried';lookToward(d,BOOK);contact(d,'left',[BOOK[0],1.40,BOOK[2]+.10],r(.87,1));break;
  case 'journal':
   showF=false;d.at=DBOOK;d.yaw=1.65;bookOpen=true;d.face=p<.45?'worried':'sad';d.nod=.25;lookToward(d,BOOK);
   contact(d,'left',[BOOK[0]-.10,1.40,BOOK[2]+.12]);break;
  case 'message':
   d.at=DBOOK;d.yaw=1.65;bookOpen=true;d.face='sad';d.nod=.19;d.tear=.25*r(.25,.85);
   f.face='sad';f.nod=.20;lookToward(f,BOOK);break;
  case 'apology':
   bookOpen=true;d.at=DBOOK;d.yaw=turn(1.65,1.35,r(.06,.46));d.face='sad';lookToward(d,f.at);speak(d,2);
   gesture(d,'right',[.44,1.48,.29],pulse(p,.12,.32,.62,.91));f.face=p<.5?'sad':'calm';lookToward(f,d.at);break;
  case 'ending':
   bookOpen=true;playing=true;d.at=DBOOK;d.yaw=1.65;d.face='calm';lookToward(d,[.14,1.65,-.70]);
   f.face='sad';f.mouthFace='calm';f.nod=.07;lookToward(f,[.14,1.65,-.70]);break;
 }
 // At home the USB has been unplugged and is available for the laptop playback.
 if(home&&['journal','message','apology','ending'].includes(shot.id))usb=true;
 if(shot.id==='journal-find'&&p>=.42)usb=true;
 if(shot.set==='hospital')return <>
  <color attach="background" args={['#dfd5c5']}/>
  <hemisphereLight args={['#fff1da','#b6b6bf',1.8]}/>
  <directionalLight color="#ffe2bd" intensity={1.8} position={[3,6,4]} castShadow/>
  <Memory time={time} faces={faces} progress={p}/>
 </>;
 return <>
  <color attach="background" args={[home?'#d9d4cc':'#bbd8e7']}/>
  <hemisphereLight args={['#f8e6d1','#aca2a0',home?1.65:1.9]}/>
  <directionalLight color="#ffe1b5" intensity={home?1.85:2.1} position={[3.5,6,4]} castShadow shadow-mapSize-width={1024} shadow-mapSize-height={1024} shadow-camera-left={-6} shadow-camera-right={6} shadow-camera-top={6} shadow-camera-bottom={-6}/>
  <directionalLight color="#d6e6ff" intensity={.65} position={[-3,4,-3]}/>
  {!home&&<OutdoorScenery time={time}/>}
  {home?<><Home night={shot.id!=='hook'&&shot.id!=='delete'&&shot.id!=='protest'&&shot.id!=='bill'&&shot.id!=='leave'}/><HomeLife/><Notebook open={bookOpen}/><Laptop playing={playing}/>
    {['home-return','journal-find','journal','message','apology','ending'].includes(shot.id)&&<Receipt position={[.15,1.36,-.10]}/>}
   </>:<><Shop street={shot.set==='street'}/><StreetLife time={time} faces={faces}/></>}
  {phone&&<Phone position={phonePos} connected={connected}/>}
  {home&&connected&&<group position={[-.48,1.36,-.985]} rotation={[0,Math.PI,0]}><FlashDrive position={[0,0,0]}/></group>}
  {usb&&home&&<group position={[.58,1.36,-.65]} rotation={[0,Math.PI/2,0]}><FlashDrive position={[0,0,0]}/></group>}
  {shot.id==='pay'&&notes&&<Banknotes position={lerpPosition([-.35,1.34,-.78],[-.42,1.37,-.43],r(.16,.60))}/>}
  {notes&&shot.id==='settle'&&<Banknotes position={[-.32,1.32,-.57]}/>}
  {shot.id==='settle'&&p>=.64&&<Receipt position={[-.03,1.33,-.45]}/>}
  {showF&&<DramaPerson pose={f} look={fikriLook} faces={faces} time={time} seed={3}/>}
  {showD&&<DramaPerson pose={d} look={dimasLook} faces={faces} time={time} seed={1}/>}
  {showOwner&&<DramaPerson pose={owner} look={dediLook} faces={faces} time={time} seed={7}/>}
 </>;
};
