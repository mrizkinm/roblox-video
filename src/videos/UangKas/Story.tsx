import {useEffect,useMemo} from 'react';
import {Box,TextPanel} from '../../components/Shapes';
import {createBazaarFaces} from '../../components/BazaarPeople';
import {localGrip} from '../../components/BazaarCast';
import {uniform,alyaLook,captainLook,teacherLook} from './Cast';
import {LocationStory} from './Locations';
import {FlashbackStory} from './Flashback';
import {SetupProps,setupPose,envelopeStart,envelopeBag} from './KasSetup';
import {DramaPerson} from '../BrotherDrama/Actor';
import {lookToward,pulse,ramp,type DramaPose} from '../BrotherDrama/Motion';
import {fluidTravel as travel,fluidContact as contact,fluidGesture as gesture} from '../FluidDramaMotion';
import {lerpPosition,useShotTime} from '../../components/CameraRig';
import type {Vec3} from '../../episode';
import {cameraFor,startOf,type beats} from './Timing';
import {SchoolDesk,SchoolChair,DeskSupplies,NoticeBoard,PottedPlant,FloorLines,TapeMark} from './SetDetails';

type Beat=typeof beats[number];
const pose=(at:Vec3,yaw=0,scale=.84):DramaPose=>({at,yaw,scale,face:'calm',expressiveMouth:true});
const bagAt:Vec3=[-.24,1.48,-.06];
const moneyTarget:Vec3=[-.21,1.70,-.10];
const D:Vec3=[-1.04,0,-.78], A:Vec3=[.94,0,-.82], C:Vec3=[.02,0,-.69], T:Vec3=[2.0,0,-.9];

const Classroom=()=> <>
 <color attach="background" args={['#b9dded']}/>
 <hemisphereLight args={['#fff1d7','#a9bac9',2.05]}/>
 <directionalLight position={[3.5,7,4.5]} color="#fff0d4" intensity={2.35} castShadow shadow-mapSize-width={1024} shadow-mapSize-height={1024} shadow-camera-left={-8} shadow-camera-right={8} shadow-camera-top={8} shadow-camera-bottom={-8}/>
 <directionalLight position={[-5,4,-3]} color="#c5e0ff" intensity={1.05}/>
 <Box size={[22,.13,20]} position={[0,-.075,-2]} color="#d5bc98" radius={0}/>
 <FloorLines width={15} depth={13.5} z={.15}/>
 <Box size={[19,5,.18]} position={[0,2.5,-6.7]} color="#efdab6" radius={0}/>
 <Box size={[.15,5,7.9]} position={[-7.6,2.5,3.25]} color="#e4caa8" radius={0}/>
 <Box size={[.15,5,4.8]} position={[-7.6,2.5,-5.4]} color="#e4caa8" radius={0}/>
 <Box size={[.15,1.4,2.3]} position={[-7.6,4.3,-1.85]} color="#e4caa8" radius={0}/>
 {[-3,-.7].map(z=><Box key={z} size={[.23,3.6,.13]} position={[-7.58,1.8,z]} color="#a57958"/>)}
 <Box size={[.23,.14,2.4]} position={[-7.58,3.6,-1.85]} color="#a57958"/>
 <Box size={[19,.15,15]} position={[0,5,-.3]} color="#f3dfbf" radius={0}/>
 <Box size={[19,5,.18]} position={[0,2.5,7.0]} color="#efdab6" radius={0}/>
 <group position={[0,0,6.87]} rotation={[0,Math.PI,0]}>
   <Box size={[5.6,2.0,.14]} position={[0,2.4,0]} color="#9e7856"/>
   <Box size={[5.35,1.76,.06]} position={[0,2.4,.10]} color="#527d72"/>
   <TextPanel text="KELAS 7B" position={[-1.65,2.95,.15]} width={1.65} height={.36} color="#e9ead0" font="600 100px Fredoka"/>
   <Box size={[5.65,.08,.27]} position={[0,1.38,.13]} color="#ac855f"/>
   {[-.7,-.3].map(x=><Box key={x} size={[.21,.035,.05]} position={[x,1.44,.16]} color="#f2ead3" radius={.01}/>)}
   <TextPanel text="Jadwal piket" position={[.85,2.9,.15]} width={1.55} height={.27} color="#e9ead0" font="600 100px Fredoka"/>
   {[0,1,2].map(i=><Box key={i} size={[1.2-i*.18,.022,.01]} position={[.85,2.58-i*.17,.15]} color="#cadbc8" radius={0}/>)}
   <Box size={[.85,.24,.055]} position={[0,3.85,.10]} color="#b95550" radius={.008}/>
   <Box size={[.85,.24,.055]} position={[0,3.61,.10]} color="#f5e8d0" radius={.008}/>
   <group position={[-3.65,2.95,.10]}>
    <mesh rotation={[Math.PI/2,0,0]}><cylinderGeometry args={[.32,.32,.07,32]}/><meshStandardMaterial color="#a37e60"/></mesh>
    <mesh position={[0,0,.045]} rotation={[Math.PI/2,0,0]}><cylinderGeometry args={[.27,.27,.025,32]}/><meshStandardMaterial color="#f1e7cf"/></mesh>
    <Box size={[.025,.17,.018]} position={[0,.075,.065]} color="#58616a" radius={.005}/>
    <Box size={[.13,.025,.018]} position={[.06,0,.066]} color="#58616a" radius={.005}/>
   </group>
 </group>
 {[-5.3,-1.4,2.0,5.4].map(x=><group key={x} position={[x,2.6,-6.49]}>
  <Box size={[2.35,1.85,.13]} color="#ba9c77"/>
  <Box size={[2.15,1.65,.06]} position={[0,0,.09]} color="#a9d9e9"/>
  <Box size={[.07,1.68,.08]} position={[0,0,.14]} color="#ead2ad"/>
  <Box size={[2.18,.07,.08]} position={[0,0,.14]} color="#ead2ad"/>
   <Box size={[2.48,.09,.26]} position={[0,-.91,.10]} color="#c6a783"/>
   <Box size={[2.45,.13,.16]} position={[0,.94,.10]} color="#c9a889"/>
 </group>)}
 <NoticeBoard at={[-5.7,2.55,6.86]} rotation={Math.PI}/>
 <NoticeBoard at={[5.7,2.55,6.86]} rotation={Math.PI}/>
 <NoticeBoard at={[-6.0,2.55,-6.48]}/>
 <PottedPlant at={[6.7,0,-5.9]}/>
 <PottedPlant at={[-6.5,0,5.9]}/>
 <group position={[-4.75,0,4.65]} rotation={[0,Math.PI,0]}>
  <SchoolDesk width={2.25}/><SchoolChair z={-.70}/>
  <DeskSupplies x={-.5} z={0} variant={1}/>
 </group>
 {[-2.25,0,2.25].flatMap(x=>[-2.4,-4.0,-5.6].map(z=><group key={x+':'+z}>
   <SchoolDesk x={x} z={z} width={1.71}/><SchoolChair x={x} z={z-.70}/>
   <DeskSupplies x={x} z={z} variant={Math.round((x+2.25)/2.25)*3+Math.round((-z-2.4)/1.6)}/>
 </group>))}
 <SchoolDesk/>
 {[-.85,0,.85].map(x=><SchoolChair key={x} x={x} z={-1.42}/>)}
</>;
const Envelope=({at}:{at:Vec3})=><group position={at}>
 <Box size={[.42,.255,.028]} color="#e5bd81" radius={.012}/>
 <Box size={[.37,.025,.032]} position={[0,.015,.005]} color="#b68d5f" radius={.008}/>
 <TapeMark at={[.08,.075,.019]}/>
</group>;
// An open school bag with a visible compartment and a front pocket.
const SchoolBag=()=> <group position={[-.24,1.305,-.06]}>
 <Box size={[.50,.25,.30]} position={[0,.125,0]} color="#9771c6" radius={.055} castShadow/>
 <Box size={[.42,.025,.23]} position={[0,.25,0]} color="#49385f" radius={.025}/>
 {[-1,1].map(s=><Box key={s} size={[.047,.13,.30]} position={[s*.225,.307,0]} color="#9771c6" radius={.022}/>)}
 {[-1,1].map(s=><Box key={s} size={[.43,.13,.036]} position={[0,.307,s*.132]} color="#9771c6" radius={.018}/>)}
 <Box size={[.40,.19,.075]} position={[0,.14,.15]} color="#b493da" radius={.04}/>
 <Box size={[.31,.016,.02]} position={[0,.215,.191]} color="#ead2f0" radius={.005}/>
 <Box size={[.032,.057,.02]} position={[.12,.195,.202]} color="#e0ba78" radius={.007}/>
</group>;
const Bottle=({at}:{at:Vec3})=><group position={at}>
 <Box size={[.16,.32,.16]} color="#76b8c6" radius={.055}/>
 <Box size={[.12,.075,.12]} position={[0,.18,0]} color="#ebd59f" radius={.025}/>
</group>;
const Receipt=({at}:{at:Vec3})=><group position={at}>
 <Box size={[.19,.30,.018]} color="#fff4dc" radius={.006}/>
 {[0,1,2,3].map(i=><Box key={i} size={[.13-i*.012,.012,.02]} position={[0,.085-i*.047,.01]} color="#9d9a89" radius={.003}/>)}
</group>;
const Cash=({count=0}:{count?:number})=> <group>
 {[0,1].map(i=>{
   const lift=pulse(count,.02+i*.24,.10+i*.24,.16+i*.24,.24+i*.24);
   return <group key={i} position={[.17+i*.15,1.32+i*.003+lift*.035,.30-i*.025]} rotation={[-Math.PI/2,0,i*.09+lift*.05]}>
   <Box size={[.21,.11,.006]} color="#a2bdcf" radius={.005}/>
   <Box size={[.19,.088,.003]} position={[0,0,.004]} color="#c6dce4" radius={.003}/>
   <TextPanel text="50000" position={[.016,0,.007]} width={.145} height={.065} color="#416782" font="700 100px Fredoka"/>
 </group>})}
</group>;

export const UangKasStory=({beat}:{beat:Beat})=>{
 const shot=cameraFor(beat);const {progress:p,seconds:t}=useShotTime(shot);
 const time=startOf(beat.id)+t;
 const faces=useMemo(()=>createBazaarFaces(true),[]);
 useEffect(()=>()=>Object.values(faces).forEach(f=>{f.eyes.dispose();f.mouth.dispose();f.talkMouth?.dispose();}),[faces]);
 if(beat.scene==='home'||beat.scene==='cash'||beat.scene==='pharmacy')return <FlashbackStory beat={beat} faces={faces}/>;
 if(beat.scene!=='class')return <LocationStory beat={beat} faces={faces}/>;
 const d=pose(D),a=pose(A,-.23),c=pose(C,-.12),teacher=pose(T,-.40,1);
 const phase=(lo:number,hi:number)=>ramp(p,lo,hi);
 let showD=true,showA=true,showC=true,showT=false,showBook=true;
 let env:Vec3|undefined;
 let returnBottle:Vec3|undefined;
 let bagCenter:Vec3=[-.24,1.49,-.06],bagAngle=0,spill=0;
 let extracted:number|undefined;
 const speaker=beat.speaker==='Dimas'?d:beat.speaker==='Alya'?a:beat.speaker==='Ketua kelas'?c:teacher;
 // Draft speech motion is timed to the planned cue, with no recorded dialogue yet.
 const talk=pulse(p,.02,.12,.83,.98);
 if(['count-request','return','discovery','deny','short','correction','class-apology'].includes(beat.id)){
   speaker.speaking=true;speaker.mouthOpen=(beat.id==='short'?phase(.23,.34):1)*talk*(.24+.22*Math.abs(Math.sin(t*19)));
 }
 d.face='calm';a.face='worried';c.face='calm';teacher.face='calm';
 lookToward(d,C,.55);lookToward(a,bagAt,.65);lookToward(c,D,.6);
 if(['hook','discovery'].includes(beat.id)){
   c.at=C;c.yaw=-.12;
   d.face=p<.24?'surprised':'panic';d.nod=-.07*phase(.2,.55);d.lean=-.045*phase(.2,.55);
   if(beat.id==='discovery')d.nod=.14*pulse(p,.45,.51,.54,.60);
   else gesture(d,'right',[.53,1.66,.38],phase(.28,.65));
   a.face='panic';a.nod=.18*phase(.35,.8);
   const discovery=beat.id==='discovery';
   extracted=discovery?phase(.50,.92):phase(.05,.83);
   const target=lerpPosition(envelopeBag,[-.12,1.345,.28],extracted);
   contact(c,'left',target,discovery?phase(.30,.49):phase(0,.10));
   c.face=p>.40?'surprised':'calm';c.nod=-.08*extracted;
   lookToward(c,target,1);
 }else if(beat.id==='before'){
   c.at=C;
   travel(c,C,[-.95,0,-.82],p,.42,.92,-.12,-.12);
   travel(d,D,[-7.85,0,-1.85],p,.08,.98,0,-1.7);
   localGrip(d,'right',[.48,1.39,.23],<Bottle at={[0,.07,.025]}/>);
   d.face='happy';
 }else if(beat.id==='count-request'){
   showD=false;c.at=[-.95,0,-.82];c.face='calm';c.yaw=-.12;
   gesture(c,'right',[.46,1.61,.35],pulse(p,.67,.76,.87,.99));
   const {note}=setupPose(beat.id,p);
   contact(a,'left',note,phase(.02,.20));
   a.face=p>.69?'surprised':'worried';a.nod=-.12*phase(.69,.83);
   lookToward(a,p>.69?c.at:envelopeStart,1);
 }else if(beat.id==='hidden-hand'){
   showD=false;c.at=[-.95,0,-.82];c.yaw=-.12;a.face='panic';
   lookToward(c,[0,1.3,-.1],.7);
   const near:Vec3=[.02,0,-.65];
   if(p<.70)travel(a,A,near,p,0,.28,-.23,-.18);
   else travel(a,near,A,p,.70,.99,-.18,-.23);
   const {envelope}=setupPose(beat.id,p);
   contact(a,'left',envelope,1-phase(.70,.91));
   lookToward(a,envelope,1);
 }else if(beat.id==='return'){
   travel(d,[-7.85,0,-1.85],D,p,0,.92,-1.7,.53);
   travel(c,[-.95,0,-.82],C,p,.02,.59,-.12,-.12);c.face='worried';
   c.nod=.18*Math.sin(p*Math.PI*2);c.look=.32*Math.sin(p*Math.PI*3);
   gesture(c,'right',[.40,1.36,.22],pulse(p,.05,.26,.53,.78));
   const carried=localGrip(d,'right',[.48,1.39,.23]);
   const hand=contact(d,'right',lerpPosition(carried,[-.90,1.395,.165],phase(.74,.96)),1);
   returnBottle=p>.96?[-.90,1.465,.19]:[hand[0],hand[1]+.07,hand[2]+.025];
   a.face='worried';a.nod=.10*phase(.45,.9);
   contact(a,'left',envelopeBag,pulse(p,.02,.15,.28,.48));
 }else if(beat.id==='deny'||beat.id==='pressure'||beat.id==='class-stare'){
   d.face=beat.id==='deny'?'panic':'worried';d.nod=.10*phase(.2,.8);d.look=-.24+.45*phase(.32,.85);
   if(beat.id==='deny'){
     gesture(d,'left',[-.52,1.66,.35],pulse(p,.05,.25,.58,.94));
     gesture(d,'right',[.52,1.66,.35],pulse(p,.05,.25,.58,.94));
   }
   a.nod=.13;a.face='worried';c.face='worried';
   if(beat.id==='pressure'||beat.id==='class-stare'){
     d.face='sad';d.nod=.13+.21*phase(.12,.65);d.look=-.3;
     d.lean=.065*phase(.14,.7);
     if(beat.id==='pressure')gesture(d,'right',[.23,2.06,.39],pulse(p,.06,.28,.62,.96));
   }
 }else if(beat.id==='short'||beat.id==='tape'){
   if(beat.id==='short'){
     env=[-.12,1.345,.28];c.at=[.02,0,-.54];c.nod=.18;
     c.face=p>.51?'worried':'calm';a.face='worried';a.nod=.14*phase(.48,.9);
     d.face=p>.76?'surprised':'calm';
     const first=pulse(p,.02,.10,.16,.24),second=pulse(p,.26,.34,.40,.48);
     if(p<.55){
       const target:Vec3=[.17+.15*second,1.39+.035*(first+second),.30-.025*second];
       contact(c,'right',target,pulse(p,0,.07,.43,.55));
     }else{
       lookToward(c,p<.76?[-.68,1.32,-.21]:D,1);
       gesture(c,'left',[-.40,1.47,.44],pulse(p,.62,.78,.83,.98));
     }
   }else if(beat.id==='tape'){
     d.face='worried';d.nod=.22;d.look=.24;
     env=[-.12,1.345,.28];
     gesture(a,'right',[.48,1.73,.29],pulse(p,.72,.87,.94,1));
     c.nod=.12*phase(.87,1);
   }
 }else if(beat.id==='remember'){
   d.face='worried';gesture(d,'right',[.46,1.51,.40],pulse(p,.07,.27,.66,.94),true);
   d.look=.28;env=[-.12,1.345,.28];
 }else if(beat.id==='correction'||beat.id==='class-apology'){
   showT=true;env=[-.12,1.345,.28];
   d.at=[-2.2,0,1.15];d.yaw=0;a.at=[2.2,0,1.15];a.yaw=0;c.at=[-3.2,0,.7];c.yaw=0;
   teacher.at=[0,0,4.65];teacher.yaw=Math.PI;teacher.face='neutral';
   gesture(teacher,'left',[-.48,1.58,.32],pulse(p,.06,.3,.62,.94));c.face='sad';c.nod=.15;
   if(beat.id==='class-apology'){
     c.yaw=1.1;lookToward(c,d.at,1);d.yaw=-.65;
     d.nod=.12*phase(.55,.92);c.nod=.12*pulse(p,.05,.30,.65,.96);
   }
 }
 // The envelope remains on the desk after counting; no private receipt is shown to classmates.
   if(!env&&!['before','count-request','hidden-hand','return','hook','discovery'].includes(beat.id))env=[-.12,1.345,.28];
 const flat=Boolean(env&&env[1]===1.345);
 return <><Classroom/>
   {([[-2.25,0,-3.1],[0,0,-3.1],[2.25,0,-3.1],[-2.25,0,-4.7],[0,0,-4.7],[2.25,0,-4.7],[-2.25,0,-6.3],[2.25,0,-6.3]] as Vec3[]).map((at,i)=>{
     const student=pose(at,0,.79);student.seated=true;student.face='calm';
     if(['class-stare','pressure','discovery'].includes(beat.id)){
       student.yaw=Math.atan2(D[0]-at[0],D[2]-at[2])*phase(.05+i*.045,.35+i*.045);
       student.face='worried';
     }
     return <DramaPerson key={i} look={{...captainLook,hair:['#4b3837','#292a31','#583e36'][i%3],skin:['#bd875e','#d49a70','#a86e50'][i%3]}}
       pose={student} faces={faces} time={time} seed={20+i} schoolUniform/>;
   })}
   {showD&&<DramaPerson look={uniform} pose={d} faces={faces} time={time} schoolUniform/>}
   {showA&&<DramaPerson look={alyaLook} pose={a} faces={faces} time={time} seed={4} schoolUniform longHair/>}
   {showC&&<DramaPerson look={captainLook} pose={c} faces={faces} time={time} seed={8} schoolUniform/>}
   {showT&&<DramaPerson look={teacherLook} pose={teacher} faces={faces} time={time} seed={12}/>}
   <group position={bagCenter} rotation={[0,0,bagAngle]}>
     <group position={[.24,-1.49,.06]}><SchoolBag/></group>
   </group>
   {['discovery','deny','short','pressure','remember','tape','correction'].includes(beat.id)&&<Bottle at={[-.90,1.465,.19]}/>}
   {returnBottle&&<Bottle at={returnBottle}/>}
   {['count-request','hidden-hand'].includes(beat.id)&&<SetupProps id={beat.id} p={p}/>}
   {beat.id==='return'&&<Envelope at={envelopeBag}/>}
   {extracted!==undefined&&<group position={lerpPosition(envelopeBag,[-.12,1.345,.28],extracted)} rotation={[-Math.PI/2*extracted,0,0]}>
     <Envelope at={[0,0,0]}/>
   </group>}
   {['count-request','hidden-hand','return','discovery','short'].includes(beat.id)&&
    <group position={[-.68,1.325,-.21]} rotation={[0,-.08,0]}>
     <Box size={[.34,.035,.43]} color="#698f87" radius={.01}/>
     <Box size={[.31,.018,.40]} position={[0,.022,0]} color="#eee0bb" radius={.006}/>
     {[0,1,2].map(i=><Box key={i} size={[.23,.004,.012]} position={[0,.033,-.10+i*.075]} color="#a79d86" radius={0}/>)}
     <group position={[0,.038,.13]} rotation={[-Math.PI/2,0,0]}>
       <TextPanel text="Rp150.000" position={[0,0,0]} width={.28} height={.085} color="#52605c" font="700 100px Fredoka"/>
     </group>
    </group>}
   {spill>0&&<group position={[0,.38*(1-spill),0]}><Cash/></group>}
   {['deny','short','pressure','remember','tape','ask','deny-alya','teacher-arrives','confess','reason','panic-reason','hurt','help','correction','sorry','ending'].includes(beat.id)&&<Cash count={beat.id==='short'?p:0}/>}
   {showBook&&<group position={[.55,1.33,.05]} rotation={[0,.09,0]}>
     <Box size={[.48,.055,.36]} color="#689cad" radius={.015}/>
     <group position={[.12,.036,.07]} rotation={[-Math.PI/2,0,0]}><TapeMark at={[0,0,0]}/></group>
   </group>}
   {env&&(bagAngle!==0||spill>0?<group position={env} rotation={[-Math.PI/2*spill,0,bagAngle*(1-spill)]}><Envelope at={[0,0,0]}/></group>:
     flat?<group position={[env[0],1.323,env[2]]} rotation={[-Math.PI/2,0,0]}><Envelope at={[0,0,0]}/></group>:<Envelope at={env}/>)}
 </>;
};
