import {Box,TextPanel} from '../../components/Shapes';
import {localGrip} from '../../components/BazaarCast';
import type {createBazaarFaces} from '../../components/BazaarPeople';
import {lerpPosition,useShotTime} from '../../components/CameraRig';
import type {Vec3} from '../../episode';
import {DramaPerson} from '../BrotherDrama/Actor';
import {lookToward,pulse,ramp,speech,type DramaPose} from '../BrotherDrama/Motion';
import {fluidTravel as travel,fluidContact as contact,fluidGesture as gesture} from '../FluidDramaMotion';
import {alyaLook,teacherLook,uniform} from './Cast';
import {cameraFor,startOf,type beats} from './Timing';
import {NoticeBoard,PottedPlant,FloorLines} from './SetDetails';
import {captainLook} from './Cast';

type Beat=typeof beats[number];
const pose=(at:Vec3,yaw=0,scale=.84):DramaPose=>({at,yaw,scale,face:'calm',expressiveMouth:true});
const D:Vec3=[-.80,0,.10],A:Vec3=[.70,0,-.12],T:Vec3=[1.85,0,-.70];
const book=<group>
 <Box size={[.34,.43,.065]} color="#689cad" radius={.018}/>
 <Box size={[.30,.39,.025]} position={[0,0,.035]} color="#e1d2ae" radius={.01}/>
 <Box size={[.10,.07,.015]} position={[.08,.13,.054]} color="#68b59a" radius={.004}/>
</group>;
const bottle=<group>
 <Box size={[.15,.29,.15]} color="#76b8c6" radius={.05}/>
 <Box size={[.11,.07,.11]} position={[0,.17,0]} color="#ebd59f" radius={.02}/>
</group>;
const receipt=<group>
 <Box size={[.17,.26,.016]} color="#fff4dc" radius={.005}/>
 <TextPanel text="Rp50.000" position={[0,.015,.011]} width={.155} height={.065} color="#635f52" font="700 100px Fredoka"/>
 {[-.055,-.087].map(y=><Box key={y} size={[.11,.009,.018]} position={[0,y,.008]} color="#9d9a89" radius={.003}/>)}
</group>;
const Lights=()=> <>
 <color attach="background" args={['#b9dded']}/>
 <hemisphereLight args={['#fff1d7','#a9bac9',2.05]}/>
 <directionalLight position={[3.5,7,4.5]} color="#fff0d4" intensity={2.35} castShadow shadow-mapSize-width={1024} shadow-mapSize-height={1024} shadow-camera-left={-8} shadow-camera-right={8} shadow-camera-top={8} shadow-camera-bottom={-8}/>
 <directionalLight position={[-5,4,-3]} color="#c5e0ff" intensity={1.05}/>
</>;
const Cooler=()=> <group position={[.95,0,-1.12]}>
 <Box size={[.54,1.52,.49]} position={[0,.76,0]} color="#e8e4d2" radius={.065} castShadow/>
 <Box size={[.45,.10,.45]} position={[0,1.53,0]} color="#80a6ae" radius={.035}/>
 <mesh position={[0,1.87,0]} castShadow><cylinderGeometry args={[.19,.19,.59,24]}/><meshStandardMaterial color="#79b9ce" roughness={.28}/></mesh>
 <mesh position={[0,2.18,0]}><cylinderGeometry args={[.11,.19,.13,20]}/><meshStandardMaterial color="#79b9ce" roughness={.28}/></mesh>
 <Box size={[.18,.07,.18]} position={[0,2.27,0]} color="#6da4ba" radius={.025}/>
 <Box size={[.24,.16,.13]} position={[0,1.46,.27]} color="#648696" radius={.035}/>
 <Box size={[.10,.06,.16]} position={[0,1.42,.34]} color="#c8d9d7" radius={.02}/>
 <Box size={[.35,.06,.24]} position={[0,1.00,.32]} color="#99b2b3" radius={.025}/>
</group>;
const Hall=()=> <>
 <Box size={[18,.12,12]} position={[0,-.07,-.5]} color="#d8c6a6" radius={0}/>
 <FloorLines width={17} depth={8} z={-.5}/>
 <Box size={[16.8,5,.18]} position={[-11.6,2.5,-2.45]} color="#efd8b5" radius={0}/>
 <Box size={[15,5,.18]} position={[6.5,2.5,-2.45]} color="#efd8b5" radius={0}/>
 <Box size={[2.2,1.4,.18]} position={[-2.1,4.30,-2.45]} color="#efd8b5" radius={0}/>
 <Box size={[18,.15,8]} position={[0,5,-.7]} color="#f0debe" radius={0}/>
 {[-3.20,-1.0].map(x=><Box key={x} size={[.13,3.6,.22]} position={[x,1.8,-2.39]} color="#a57958"/>)}
 <Box size={[2.3,.14,.22]} position={[-2.1,3.6,-2.39]} color="#a57958"/>
 <Box size={[.13,3.45,1.95]} position={[-3.14,1.72,-3.35]} color="#bf926a"/>
 <Box size={[2.2,.08,2.8]} position={[-2.1,-.015,-3.8]} color="#c4b38e" radius={0}/>
 <Box size={[2.0,1.2,.10]} position={[-2.1,2.15,-5.1]} color="#dfc9a8"/>
 <TextPanel text="7B" position={[-2.1,3.94,-2.33]} width={.67} height={.32} color="#70513d" font="600 100px Fredoka"/>
 {[1.9,4.8].map(x=><group key={x} position={[x,2.55,-2.33]}>
  <Box size={[1.65,1.55,.11]} color="#b69371"/>
  <Box size={[1.46,1.36,.06]} position={[0,0,.07]} color="#a6d6e8"/>
  <Box size={[.06,1.38,.08]} position={[0,0,.12]} color="#e7d3ae"/>
 </group>)}
 <Box size={[15,.11,.12]} position={[3, .20,-2.31]} color="#c39d7e"/>
 <NoticeBoard at={[-5.65,2.45,-2.31]}/>
 <NoticeBoard at={[.05,2.65,-2.31]}/>
 <NoticeBoard at={[6.85,2.45,-2.31]}/>
 <PottedPlant at={[-7.1,0,-1.75]}/>
 <PottedPlant at={[7.7,0,-1.75]}/>
 <Cooler/>
</>;
const Yard=()=> <>
 <Box size={[24,.14,20]} position={[0,-.08,-1]} color="#d7c6a7" radius={0}/>
 <Box size={[17,4.9,.20]} position={[0,2.45,-5.4]} color="#eddbb8"/>
 <Box size={[17,.35,.48]} position={[0,4.80,-5.4]} color="#a57863"/>
 {[-5,-2.5,0,2.5,5].map(x=><group key={x} position={[x,2.6,-5.25]}>
  <Box size={[1.95,1.65,.10]} color="#b79775"/>
  <Box size={[1.77,1.47,.07]} position={[0,0,.065]} color="#9fcde0"/>
  <Box size={[.07,1.48,.09]} position={[0,0,.12]} color="#ebd5b2"/>
 </group>)}
 <Box size={[4.1,.14,.87]} position={[0,.64,0]} color="#b98a62" castShadow/>
 <Box size={[4.1,.50,.10]} position={[0,.99,-.41]} color="#b98a62"/>
 {[-1.65,1.65].map(x=><Box key={x} size={[.15,.59,.62]} position={[x,.30,0]} color="#687e81"/>)}
 {[-4.5,4.5].map(x=><group key={x} position={[x,0,-1.9]}>
  <Box size={[.28,1.95,.28]} position={[0,.98,0]} color="#957352"/>
  <Box size={[1.75,1.25,1.65]} position={[0,2.35,0]} color="#83af78" radius={.28}/>
  <Box size={[1.3,.7,1.25]} position={[.25,2.9,0]} color="#99c183" radius={.22}/>
 </group>)}
 <NoticeBoard at={[-6.9,2.5,-5.25]}/>
 <PottedPlant at={[3.1,0,-4.8]}/>
 {[-6.5,6.5].map(x=><group key={x} position={[x,0,-2.1]}>
  <Box size={[2.2,.12,.65]} position={[0,.65,0]} color="#b98a62"/>
  {[-.8,.8].map(a=><Box key={a} size={[.12,.60,.48]} position={[a,.3,0]} color="#687e81"/>)}
 </group>)}
</>;

export const LocationStory=({beat,faces}:{beat:Beat;faces:ReturnType<typeof createBazaarFaces>})=>{
 const {progress:p,seconds:t}=useShotTime(cameraFor(beat));
 const d=pose(D,.53),a=pose(A,-.50),teacher=pose(T,-.65,1);
 let showD=true,showA=true,showT=false,heldBook=true,fillBottle:Vec3|undefined;
 const phase=(x:number,y:number)=>ramp(p,x,y);
 const id=beat.id;
 lookToward(d,A,.9);lookToward(a,D,.9);lookToward(teacher,A,.9);
 if(id==='refill'){
   showA=false;heldBook=false;
   d.at=[.55,0,-1.00];d.yaw=.9;d.face='calm';d.nod=.12;
   fillBottle=contact(d,'right',[.93,1.20,-.77],phase(.08,.35));
   contact(d,'left',[.90,1.47,-.83],pulse(p,.12,.30,.77,.98));
 }else if(id==='hall-follow'){
   travel(a,[-2.1,0,-2.05],A,p,.02,.68,.1,-.50);
   travel(d,[-2.1,0,-2.05],D,p,.30,.94,.1,.53);
   a.face='worried';d.face='worried';
 }else if(beat.scene==='yard'){
   // Seat anchors stay in the bench's coordinate system. Only the heads turn.
   d.at=[-.84,0,.015];a.at=[.75,0,.015];d.yaw=0;a.yaw=0;
   d.seated=true;a.seated=true;heldBook=false;
   d.benchSeated=true;a.benchSeated=true;
   d.look=.42;a.look=-.42;
   d.face=id==='ending'&&p>.5?'calm':'worried';a.face='sad';
   localGrip(d,'right',[.45,1.40,.33],bottle);
   if(id==='sorry'){a.nod=.16*pulse(p,.08,.32,.62,.94);d.nod=.09*phase(.55,.9);speech(a,p,t,4,.8);}
   else{d.nod=.1*pulse(p,.2,.4,.65,.9);a.face='calm';}
 }else{
   if(['teacher-arrives','offer','confess','reason','panic-reason','hurt','help'].includes(id))showT=true;
   if(id==='teacher-arrives'){
     teacher.at=[-2.1,0,-2.20];
     travel(teacher,[-2.1,0,-2.20],T,p,.02,.78,.05,-.65);
     a.face='worried';d.face='worried';speech(teacher,p,t,12,.72);
   }
   if(id==='ask'){d.face='worried';a.face='worried';speech(d,p,t,0,.75);gesture(d,'right',[.45,1.52,.31],pulse(p,.08,.27,.57,.93));}
   if(id==='deny-alya'){
     a.face='worried';a.nod=.04*Math.sin(t*11);a.tilt=-.055*pulse(p,.1,.3,.6,.95);
     a.yaw=-.50+.11*Math.sin(t*8)*pulse(p,.1,.3,.65,.95);
     if(p>.15)speech(a,p,t,4,.82);
   }
   if(id==='deny-again'){
     a.face='worried';a.nod=-.07*phase(.08,.38);a.yaw=-.42;
     speech(a,p,t,4,.85);d.face='worried';d.nod=.12*phase(.58,.91);
     gesture(a,'right',[.46,1.63,.32],pulse(p,.08,.26,.60,.94),true);
   }
   if(id==='hesitate'){
     travel(d,D,[-1.65,0,.25],p,.24,.72,.53,-.25);
     d.face='sad';d.nod=.17*phase(.08,.40);
     a.face='worried';a.nod=.13*phase(.16,.52);
     a.look=-.32+.40*phase(.52,.86);
     a.mouthOpen=.12*pulse(p,.34,.46,.51,.63);
   }
   if(['teacher-arrives','offer','ask-private'].includes(id)){
     d.at=[-1.65,0,.25];d.yaw=.1;
   }
   if(id==='offer'){
     d.face='sad';d.nod=.20*phase(.08,.57);speech(d,p,t,0,.75);
     gesture(d,'right',[.30,1.48,.33],pulse(p,.08,.31,.64,.94));
     a.face=p>.46?'sad':'worried';lookToward(a,D,1);lookToward(teacher,D,.8);
   }
   if(id==='ask-private'){
     showT=true;travel(teacher,T,[3.5,0,-1.1],p,.12,.88,-.65,-.45);
     travel(a,A,[2.1,0,-.8],p,.08,.82,-.5,.45);
     travel(d,[-1.65,0,.25],[-2.4,0,.2],p,.22,.92,.1,.2);
     a.face='worried';d.face='sad';speech(a,p,t,4,.72);
   }
   if(['private-confess','private-reason','help','plan'].includes(id)){
     showD=false;showT=true;a.at=[2.1,0,-.8];a.yaw=.45;teacher.at=[3.5,0,-1.1];teacher.yaw=-.45;
     lookToward(a,teacher.at,.85);lookToward(teacher,a.at,.85);
     a.face='sad';teacher.face='neutral';
     if(id==='help'||id==='plan'){speech(teacher,p,t,12,.72);a.nod=.15*phase(.45,.92);}
     else{speech(a,p,t,4,.72);a.nod=.16*phase(.15,.8);}
     if(id==='private-reason')localGrip(a,'right',lerpPosition([.46,1.25,.06],[.46,1.60,.35],phase(.08,.48)),receipt);
   }
   if(id==='mediate'){
     showT=true;
     travel(d,[-2.4,0,.2],D,p,.16,.65,.2,.53);
     travel(a,[2.1,0,-.8],A,p,.20,.70,.45,-.50);
     travel(teacher,[3.5,0,-1.1],T,p,.22,.70,-.45,-.65);
     d.face='worried';a.face='sad';teacher.face='calm';
     speech(teacher,p,t,12,.76);lookToward(teacher,d.at,.85);a.nod=.13*phase(.55,.9);
   }
   if(id==='hurt'){showT=true;d.face='sad';a.face='sad';speech(d,p,t,0,.72);a.nod=.11*phase(.54,.9);}
   if(id==='help'){a.face='worried';speech(teacher,p,t,12,.72);lookToward(teacher,A,1);a.nod=.16*phase(.45,.92);}
 }
 if(heldBook&&beat.scene==='hall')localGrip(a,'left',[-.46,1.34,.20],book);
 return <><Lights/>{beat.scene==='yard'?<Yard/>:<Hall/>}
   {[-5.15,-6.25,6.15].map((x,i)=>{
     const at:Vec3=beat.scene==='yard'?[x,0,-2.8]:[x,0,-1.45];
     const extra=pose(at,i===0?.8:i===1?-.7:-.8,.77);
     extra.yaw+=.10*Math.sin((startOf(id)+t)*1.7+i);
     extra.nod=.045*Math.sin((startOf(id)+t)*2+i);
     if(beat.scene==='hall'&&['ask','deny-alya','deny-again','hesitate','teacher-arrives','offer','ask-private'].includes(id)&&i<2)
       extra.yaw=i===0?-.8:-1.0;
     return <DramaPerson key={i} look={i===1?captainLook:{...uniform,hair:i===0?'#503b35':'#35303a'}}
       pose={extra} faces={faces} time={startOf(id)+t} seed={30+i} schoolUniform/>;
   })}
   {id==='refill'&&p>.32&&p<.78&&<mesh position={[.95,1.365,-.77]}>
     <cylinderGeometry args={[.012,.009,.10,12]}/><meshStandardMaterial color="#91d7eb" transparent opacity={.8}/>
   </mesh>}
   {fillBottle&&<group position={fillBottle}>{bottle}</group>}
   {showD&&<DramaPerson look={uniform} pose={d} faces={faces} time={t} schoolUniform/>}
   {showA&&<DramaPerson look={alyaLook} pose={a} faces={faces} time={t} seed={4} schoolUniform longHair/>}
   {showT&&<DramaPerson look={teacherLook} pose={teacher} faces={faces} time={t} seed={12}/>}
 </>;
};
