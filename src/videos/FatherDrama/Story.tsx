import {useMemo,useEffect} from 'react';
import {createBazaarFaces,type Look} from '../../components/BazaarPeople';
import {dimasLook,fikriLook,localGrip,ease} from '../../components/BazaarCast';
import {useShotTime,lerpPosition} from '../../components/CameraRig';
import {travel,walkRoute,bedroomRoute,turn,pulse,lookToward,gesture,contact,speech} from './Motion';
import {FatherPerson,type FatherPose} from './Actor';
import {Bedroom,Dining,HomeDoor,HospitalHall,Hospital,Living,Phone,SchoolBag,Photo,phoneAt,Breakfast,type PhoneMode} from './Set';
import {activeDialogue,type FatherShot,type Speaker} from './Timing';
import type {Face,Vec3} from '../../episode';
const uniform:Look={...dimasLook,top:'#f7f6ee',trim:'#d7dede',bottoms:'#435873',shoes:'#46474d'};
const sleepLook:Look={...dimasLook,bottoms:'#655477',shoes:'#f1dfcf'};
const fatherLook:Look={top:'#688da5',trim:'#4e758d',bottoms:'#5d6066',skin:'#d39873',hair:'#51494c',shoes:'#735a50',style:'plain'};
const patientLook:Look={...fatherLook,top:'#a3c6c4',bottoms:'#7fabae',shoes:'#e2ebea'};
const brotherLook:Look={...fikriLook,bottoms:'#6f6b63',shoes:'#6d5853'};
const pos=(at:Vec3,yaw:number,scale:number,face:Face='calm'):FatherPose=>({at,yaw,scale,face,expressiveMouth:true,homeClothes:true});
const BED_SEAT:Vec3=[-.70,0,.80],BED_DOOR:Vec3=[2.20,0,-1.30],BEHIND_DOOR:Vec3=[2.20,0,-3.40],ROOM_ENTRY:Vec3=[2.20,0,-.51];
const OPEN_DOOR=1.54;
const BED_STAND:Vec3=[-.70,0,1.38],PHONE_STAND:Vec3=[.80,0,.60],SEARCH:Vec3=[1.72,0,.51];
const HAND_PHONE=(mode:PhoneMode='idle',caseColor='#9271ba',scale=.83,bend=1)=><Phone mode={mode} caseColor={caseColor} position={[0,.14*bend,.07*bend]} scale={scale} rotation={[-Math.PI/2+(Math.PI/2+.68)*bend,Math.PI*bend,0]}/>;
const HOLD=(a:FatherPose,mode:PhoneMode='idle',color?:string)=>localGrip(a,'right',[.45,1.55,.33],HAND_PHONE(mode,color,.83/(a.scale??1)));
// Convert the tabletop target into the bent torso's coordinate system, retaining a short controlled reach.
function pickupTarget(a:FatherPose,target:Vec3):Vec3{const scale=a.scale??1,co=Math.cos(a.yaw),si=Math.sin(a.yaw),dx=(target[0]-a.at[0])/scale,dz=(target[2]-a.at[2])/scale;const x=dx*co-dz*si, z=dx*si+dz*co;const angle=a.recline??0, hip=(a.sit??0)*Math.max(0,1.07-((a.seatHeight??.55)/scale+.12));const y=(target[1]-a.at[1])/scale+hip-1.07*(1-Math.cos(angle));const z2=z+1.07*Math.sin(angle);return [x,y*Math.cos(angle)+z2*Math.sin(angle),-y*Math.sin(angle)+z2*Math.cos(angle)];}
const BAG=({pose}:{pose:FatherPose})=><group position={pose.at} rotation={[0,pose.yaw,0]} scale={pose.scale}><SchoolBag/></group>;
const seat=(a:FatherPose,height:number,blend=1)=>{a.sit=blend;a.seatHeight=height;};
// The seated rig lowers its torso. Convert the world target into the same
// coordinate system used by the arm solver before locking the hand.
const seatedContact=(a:FatherPose,side:'left'|'right',target:Vec3,blend:number)=>{
 const scale=a.scale??1;
 const hip=(a.sit??0)*Math.max(0,1.07-((a.seatHeight??.55)/scale+.12));
 return contact(a,side,[target[0],target[1]+hip*scale,target[2]],blend);
};
export const FatherStory=({shot}:{shot:FatherShot})=>{
 const {seconds:t,progress:p}=useShotTime(shot),time=shot.start+t;
 const r=(a:number,b:number)=>ease((p-a)/(b-a));
 const faces=useMemo(()=>createBazaarFaces(true),[]);useEffect(()=>()=>Object.values(faces).forEach(f=>{f.eyes.dispose();f.mouth.dispose();f.talkMouth?.dispose()}),[faces]);
 const d=pos(BED_SEAT,.10,.83),a=pos(BED_DOOR,-.50,1.04),f=pos([1.85,0,-.60],-.38,1.0);
 a.father=true;
 let showD=true,showA=true,showF=false,dSchool=false,dLying=false,showPhone=true,blanket=false,blanketShift=0,night=false,uniformReady=false,door=.0,phoneMode:PhoneMode='idle';
 let dLook=sleepLook,aLook=fatherLook,after=false,plate=true;
 const talk=(v:FatherPose,speaker:Speaker,seed:number,strength=1)=>speech(v,p,t,seed,strength,activeDialogue(shot,t,speaker)?1:0);
 const lay=(awake=false)=>{dLying=true;blanket=true;d.at=[-.48,0,.31];d.yaw=0;d.face=awake?'worried':'calm';d.blinkOverride=awake?1:.06;d.nod=0;};
 const morningSeat=()=>{d.at=BED_SEAT;d.yaw=.1;seat(d,.72);d.blinkOverride=1;};
 const dining=()=>{d.at=[0,0,-.94];d.yaw=.03;seat(d,.55);a.at=[-.97,0,-.94];a.yaw=.16;seat(a,.55);f.at=[1,0,-.94];f.yaw=-.18;seat(f,.55);};
 const hospital=()=>{aLook=patientLook;a.at=[-.78,0,-.92];a.yaw=.03;seat(a,.72,1);a.recline=-.30;a.face='calm';a.nod=.09;d.at=[.38,0,.0];d.yaw=-.60;dSchool=true;dLook=uniform;f.at=[1.5,0,-.61];f.yaw=-.40;showF=true;};
 switch(shot.id){
  case 'hook': lay(p>.28);showA=false;door=0;phoneMode=p<.62?'alarm':'idle';d.face=p>.4?'worried':'calm';d.nod=.06*r(.35,.8);localGrip(d,'right',lerpPosition([.48,1.22,.06],[1.05,1.45,.08],pulse(p,.08,.25,.48,.68)));break;
  case 'wake':lay(true);door=OPEN_DOOR*r(0,.29);travel(a,BEHIND_DOOR,BED_DOOR,p,.32,.74,.0,-.50);a.face='calm';lookToward(a,d.at,.90);talk(a,'Ayah',7,.8);gesture(a,'right',[.50,1.57,.34],pulse(p,.64,.76,.88,.99));d.face='worried';d.look=.38*r(.30,.75);blanketShift=.12*r(.6,.9);break;
  case 'complaint':morningSeat();door=OPEN_DOOR;d.face='angry';d.yaw=.20+.55*r(.12,.50);d.nod=.11*pulse(p,.2,.36,.64,.9);d.lean=.08*pulse(p,.1,.35,.67,.94);talk(d,'Dimas',1,1);gesture(d,'right',[.56,1.60,.27],pulse(p,.14,.31,.63,.9));a.face='worried';a.yaw=-.5;lookToward(a,d.at);break;
  case 'patience':morningSeat();door=OPEN_DOOR;a.at=BED_DOOR;a.yaw=-.50;a.face=p<.3?'worried':'calm';a.mouthFace='calm';a.nod=.14*pulse(p,.12,.30,.45,.7);talk(a,'Ayah',7,.75);lookToward(a,d.at);gesture(a,'left',[-.48,1.52,.33],pulse(p,.3,.45,.62,.82));if(p>.66){travel(a,BED_DOOR,BEHIND_DOOR,p,.70,.99,-.50,Math.PI);door=OPEN_DOOR;}d.face='worried';d.nod=.11;break;
  case 'breakfast':dining();d.face='calm';a.face='calm';a.nod=.05;lookToward(a,d.at,.8);gesture(a,'right',[.38,1.42,.32],pulse(p,.14,.33,.60,.86));d.nod=.13+.09*Math.sin(t*3);gesture(d,'right',[.41,1.56,.32],pulse(p,.32,.46,.68,.85));break;
  case 'cough':dining();{
    const cough=pulse(p,.18,.27,.34,.41)+pulse(p,.43,.49,.56,.66);
    a.face=p<.16?'calm':'worried';a.mouthFace='worried';a.nod=.09+.24*cough;a.lean=.09*cough;a.mouthOpen=.62*cough;a.tilt=-.045*cough;
    localGrip(a,'left',lerpPosition([-.47,1.20,.06],[-.20,1.99,.41],pulse(p,.11,.23,.60,.77)));
    d.face='worried';d.yaw=-.15;lookToward(d,a.at,r(.15,.68));d.nod=.05+.06*cough;break;
  }
  case 'leave':dSchool=true;dLook=uniform;a.at=[1.15,0,-.99];door=OPEN_DOOR;a.yaw=.40;a.face='calm';talk(a,'Ayah',7,.7);gesture(a,'left',[-.48,1.85,.40],pulse(p,.05,.22,.46,.65));
    if(p<.43){d.at=[1.88,0,-.92];d.yaw=.15;d.nod=.13*pulse(p,.19,.32,.35,.43);}
    else travel(d,[1.88,0,-.92],[2.18,0,2.05],p,.43,.99,.15,.07);
    d.face='calm';d.look=.06;break;
  case 'hospital-arrive':showA=false;showF=true;dLook=uniform;dSchool=true;travel(d,[-.72,0,1.65],[-.50,0,-1.22],p,.06,.76,Math.PI,Math.PI);travel(f,[.69,0,1.53],[.72,0,-1.35],p,.07,.79,Math.PI,Math.PI);d.face='worried';f.face='worried';d.nod=.10;break;
  case 'hospital-talk':hospital();d.face='worried';a.face='calm';a.mouthFace='calm';lookToward(d,a.at,.85);lookToward(a,d.at,.66);talk(a,'Ayah',7,.64);talk(d,'Dimas',1,.64);d.nod=.03+.14*pulse(p,.66,.77,.88,.99);contact(d,'left',[-.13,1.29,-.28],r(.10,.38));localGrip(a,'right',[.46,1.29,.40]);f.face='worried';lookToward(f,d.at);break;
  case 'bad-news-arrival':showA=false;showF=true;door=OPEN_DOOR*r(.01,.19);d.at=[-.55,0,.47];d.yaw=.25;d.face='worried';
    if(p<.53)travel(f,BEHIND_DOOR,ROOM_ENTRY,p,.21,.51,0,0);
    else travel(f,ROOM_ENTRY,[.65,0,.05],p,.54,.88,0,-.68);
    f.face='sad';f.nod=.15;f.tear=.23;HOLD(f,'idle','#6d8e99');lookToward(d,f.at);lookToward(f,d.at,r(.50,.85));break;
  case 'death-news':showA=false;showF=true;door=OPEN_DOOR;d.at=[-.55,0,.47];d.yaw=.48;f.at=[.65,0,.05];f.yaw=-.78;f.face='sad';f.tear=.3;f.nod=.14;HOLD(f,'idle','#6d8e99');d.face=p<.56?'worried':'sad';d.nod=.04+.23*r(.55,.94);d.tear=.55*r(.60,.98);lookToward(d,f.at);talk(f,'Fikri',3,.65);contact(f,'left',[-.28,1.52,.44],r(.12,.48));break;
  case 'photo':showA=false;showF=true;door=0;d.at=[-1.2,0,-.69];d.yaw=.10;seat(d,.62);f.at=[-.13,0,-.69];f.yaw=-.15;seat(f,.62);d.face='sad';d.nod=.22;d.tear=.46*pulse(p,.18,.40,.75,.96);f.face='sad';f.nod=.10;lookToward(f,d.at);break;
  case 'return-morning':showA=false;lay();night=true;uniformReady=true;door=0;phoneMode='idle';break;
  case 'alarm-voice':showA=false;night=true;uniformReady=true;door=0;phoneMode='playing';
    if(p<.32){lay(p>.10);d.face=p>.10?'surprised':'calm';d.blinkOverride=p>.10?1:.06;}
    else{
      morningSeat();d.face=t<3.15?'surprised':t<4.08?'calm':'sad';d.mouthFace=t<4.08?'calm':'sad';
      d.yaw=.12+.42*r(.45,.70)-.34*r(.76,.98);d.look=.32*r(.43,.65)-.58*r(.76,.98);
      d.nod=-.085*r(.32,.55)+.25*r(.75,.99);d.lean=.04*r(.75,.99);
      // The familiar automatic reply, then recognition. Mouth falls silent; eyes and posture carry the beat.
      talk(d,'Dimas',1,.66);gesture(d,'right',[.45,1.46,.18],pulse(p,.51,.60,.69,.77));
      d.tear=.32*r(.83,.995);d.blinkOverride=t>4.08&&t<4.22?.34:1;
    }break;
  case 'search':showA=false;night=true;uniformReady=true;door=0;phoneMode='idle';
    if(p>.76){showF=true;f.at=BEHIND_DOOR;f.yaw=0;f.face='sad';gesture(f,'right',[.50,1.75,.40],pulse(p,.78,.82,.86,.94));}
    if(p<.155){morningSeat();const stand=r(.025,.15);seat(d,.72,1-stand);d.at=lerpPosition(BED_SEAT,BED_STAND,stand);d.lean=.20*pulse(p,.01,.05,.09,.15);gesture(d,'left',[-.49,1.28,.12],pulse(p,.01,.04,.10,.15));}
    else if(p<.57){walkRoute(d,bedroomRoute,p,.158,.545,.10,Math.PI);lookToward(d,phoneAt,r(.38,.55));}
    else if(p<.80){d.at=PHONE_STAND;d.yaw=Math.PI;const bend=pulse(p,.57,.64,.70,.80);seat(d,.22,.45*bend);d.recline=.50*bend;d.contactLocked=true;d.nod=.26*bend;const reach=pickupTarget(d,[phoneAt[0],phoneAt[1]+.06,phoneAt[2]+.035]);const full=p>=.663;const gripBlend=pulse(p,.57,.657,.70,.80);showPhone=!full;localGrip(d,'right',lerpPosition([.45,1.55,.33],reach,gripBlend),full?HAND_PHONE('idle',undefined,.83/(d.scale??1),r(.663,.80)):undefined);}
    else{showPhone=false;travel(d,PHONE_STAND,SEARCH,p,.817,.965,Math.PI,2.35);HOLD(d,'idle');lookToward(d,[2.2,0,-.75],r(.85,.99));}
    d.face=p<.85?'surprised':'sad';d.nod=(d.nod??0)+.10*r(.82,.99);break;
  case 'explain':showA=false;showF=true;uniformReady=true;night=true;door=OPEN_DOOR*r(0,.27);showPhone=false;d.at=SEARCH;d.yaw=2.35;d.face='sad';HOLD(d,'idle');travel(f,BEHIND_DOOR,ROOM_ENTRY,p,.28,.61,0,-.82);f.face='sad';f.mouthFace='calm';lookToward(f,d.at);lookToward(d,f.at);talk(f,'Fikri',3,.72);gesture(f,'right',[.50,1.42,.40],pulse(p,0,.04,.17,.28));gesture(f,'left',[-.44,1.53,.35],pulse(p,.56,.65,.75,.95));break;
  case 'record':hospital();showD=false;showF=false;a.face='calm';a.nod=.18;HOLD(a,p<.90?'record':'send','#6d8e99');a.mouthOpen=p<.87?Math.abs(Math.sin(t*17))*.52:0;gesture(a,'left',[-.18,1.51,.34],pulse(p,.72,.80,.90,.99));break;
  case 'install':showA=false;showF=true;lay();night=true;uniformReady=true;door=.0;f.at=[.64,0,.65];f.yaw=.22;f.face='calm';f.nod=.20;phoneMode='setup';showPhone=p>=.82;if(p<.82)HOLD(f,p<.40?'send':'setup',p<.40?'#6d8e99':undefined);if(p>.82)gesture(f,'right',[.43,1.26,.22],r(.72,.95));break;
  case 'realize':showA=false;showF=true;night=true;uniformReady=true;door=OPEN_DOOR;showPhone=false;d.at=SEARCH;d.yaw=1.05;d.face='sad';d.nod=.14;d.tear=.57*pulse(p,.15,.45,.82,.98);HOLD(d,p>.42?'message':'idle');gesture(d,'left',[.43,1.55,.33],pulse(p,.15,.38,.48,.72));f.at=ROOM_ENTRY;f.yaw=-.65;f.face='sad';f.mouthFace='calm';lookToward(f,d.at);contact(f,'left',[1.97,1.50,.32],r(.14,.51));break;
  case 'breakfast-return':showA=false;showF=true;after=true;dining();dSchool=true;dLook=uniform;
    d.face=p<.63?'sad':'calm';d.mouthFace=p<.68?'sad':'calm';d.yaw=-.10-.27*pulse(p,.03,.18,.43,.70);d.look=-.28*pulse(p,.02,.18,.45,.73)+.30*r(.50,.68);d.nod=.035+.20*r(.38,.75);d.tear=.26*pulse(p,.1,.3,.61,.89);
    f.face='calm';f.nod=.07*pulse(p,.4,.55,.71,.94);lookToward(f,d.at,.80);seatedContact(d,'right',[.43,1.32,-.37],pulse(p,.32,.58,.68,.94));break;
  case 'next-morning':showA=false;night=false;uniformReady=true;door=0;phoneMode=t<2.87?'playing':'idle';
    if(p<.32){lay(p>.10);d.face='calm';d.blinkOverride=p>.10?1:.065;d.nod=.045*r(.12,.28);}
    else{
      morningSeat();d.face='calm';d.mouthFace='calm';d.yaw=.12+.22*r(.33,.51)-.18*r(.72,.95);d.look=.36*r(.34,.49)-.25*r(.71,.99);
      // Listen to the whole recording, then deliberately rise instead of snoozing or turning away.
      const stand=r(.53,.82);seat(d,.72,1-stand);d.at=lerpPosition(BED_SEAT,BED_STAND,stand);d.lean=.20*pulse(p,.51,.60,.70,.83);d.nod=.10*pulse(p,.58,.66,.75,.93);
      talk(d,'Dimas',1,.70);gesture(d,'right',[.34,1.61,.33],pulse(p,.57,.68,.81,.94));gesture(d,'left',[-.48,1.20,.13],pulse(p,.52,.60,.69,.79));
    }break;
  case 'ending':showA=false;night=false;uniformReady=true;door=0;phoneMode='idle';d.at=BED_STAND;d.yaw=.16;d.face='calm';d.mouthFace='calm';d.look=.16*(1-r(.1,.75));d.nod=.04+.11*pulse(p,.18,.35,.55,.75);d.lean=.018;break;

 }
 const low=['death-news','bad-news-arrival','photo','return-morning','alarm-voice','search','explain','realize'].includes(shot.id);
 const hospitalSet=shot.set.startsWith('hospital');
 return <><color attach='background' args={[shot.set==='home-door'?'#b3ddec':night?'#c2d1df':'#e9dcca']}/><hemisphereLight args={[hospitalSet?'#eef7ff':night?'#c9dbf4':'#fff4dc','#b8aca0',low?1.25:1.9]}/><directionalLight color={night?'#d2e1ff':low?'#f0d5b9':'#ffead0'} intensity={low?1.6:2.2} position={[3.5,6,5]} castShadow shadow-mapSize-width={1024} shadow-mapSize-height={1024} shadow-camera-left={-7} shadow-camera-right={7} shadow-camera-top={7} shadow-camera-bottom={-7}/><directionalLight color='#d0e2f5' intensity={.65} position={[-3,4,-3]}/>
 {shot.set==='bedroom'?<Bedroom open={door} night={night} blanket={blanket} blanketShift={blanketShift} showPhone={showPhone} phoneMode={phoneMode} uniform={uniformReady}/>:shot.set==='dining'?<Dining after={after} plate={plate} phoneMode={after&&p>.60?'message':'idle'}/>:shot.set==='home-door'?<HomeDoor open={door}/>:shot.set==='hospital-hall'?<HospitalHall/>:shot.set==='hospital'?<Hospital/>:<Living open={door}/>}
 {showD&&(dLying?<group position={[d.at[0],.96,d.at[2]]} rotation={[-Math.PI/2,0,0]}><FatherPerson pose={{...d,at:[0,0,0],yaw:0,covered:true}} look={dLook} faces={faces} time={time} seed={1}/></group>:<><FatherPerson pose={d} look={dLook} faces={faces} time={time} seed={1} schoolUniform={dSchool}/>{dSchool&&shot.set!=='dining'&&<BAG pose={d}/>}</>)}
 {showA&&<FatherPerson pose={a} look={aLook} faces={faces} time={time} seed={7}/>}
 {showF&&<FatherPerson pose={f} look={brotherLook} faces={faces} time={time} seed={3}/>}
 </>;
};
