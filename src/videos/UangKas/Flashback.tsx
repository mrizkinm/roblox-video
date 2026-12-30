import {Box,TextPanel} from '../../components/Shapes';
import type {createBazaarFaces} from '../../components/BazaarPeople';
import {localGrip,riniLook} from '../../components/BazaarCast';
import {useShotTime,lerpPosition} from '../../components/CameraRig';
import type {Vec3} from '../../episode';
import {DramaPerson} from '../BrotherDrama/Actor';
import {lookToward,pulse,ramp,speech,type DramaPose} from '../BrotherDrama/Motion';
import {fluidContact as contact,fluidGesture as gesture} from '../FluidDramaMotion';
import {alyaLook} from './Cast';
import {cameraFor,type beats} from './Timing';
import {SchoolDesk,SchoolChair,NoticeBoard,PottedPlant,FloorLines,TapeMark} from './SetDetails';
import {captainLook} from './Cast';

type Beat=typeof beats[number];
const pose=(at:Vec3,yaw=0,scale=1):DramaPose=>({at,yaw,scale,face:'calm',expressiveMouth:true});
const casual={...alyaLook,top:'#d6a85e',trim:'#b78b50',bottoms:'#657d89'};
const motherLook={...riniLook,top:'#ad908d',trim:'#927373',bottoms:'#756676',skin:'#c58b69',hair:'#685353'};
const pharmacistLook={...riniLook,style:'plain' as const,top:'#f2f0e5',trim:'#b7d2c6',bottoms:'#516475',skin:'#bd845f',hair:'#59463d'};
const Home=()=> <>
 <Box size={[12,.13,10]} position={[0,-.07,-1]} color="#d7bd9a" radius={0}/>
 <Box size={[12,5,.16]} position={[0,2.5,-3.5]} color="#e6d0ae" radius={0}/>
 <Box size={[.16,5,9]} position={[5.7,2.5,.7]} color="#e6d0ae" radius={0}/>
 <Box size={[5,.016,2.9]} position={[.3,.008,-.2]} color="#a99579" radius={.02}/>
 <Box size={[4.7,.018,2.6]} position={[.3,.018,-.2]} color="#bfae8e" radius={.02}/>
 {[-1,1].map(s=><Box key={s} size={[.18,1.8,.16]} position={[-2.7+s*1.16,2.65,-3.16]} color="#b48e80" radius={.05}/>)}
 <Box size={[1.05,.80,.12]} position={[.1,3.05,-3.34]} color="#a47c5e"/>
 <Box size={[.88,.62,.03]} position={[.1,3.05,-3.26]} color="#acc9bb"/>
 <Box size={[1.3,1.02,.45]} position={[3.4,.51,-3.10]} color="#ab805f"/>
 <Box size={[1.4,.08,.50]} position={[3.4,1.06,-3.10]} color="#c49a72"/>
 {[0,1,2].map(i=><Box key={i} size={[1.16,.025,.03]} position={[3.4,.25+i*.31,-2.85]} color="#8d6c54" radius={0}/>)}
 <PottedPlant at={[-4.5,0,-2.8]}/>
 <Box size={[2.3,1.7,.12]} position={[-2.7,2.7,-3.36]} color="#ac896b"/>
 <Box size={[2.1,1.5,.06]} position={[-2.7,2.7,-3.27]} color="#a8d3e3"/>
 <Box size={[.07,1.5,.07]} position={[-2.7,2.7,-3.22]} color="#ebd2af"/>
 <Box size={[2.25,.07,.07]} position={[-2.7,2.7,-3.22]} color="#ebd2af"/>
 <Box size={[2.5,.32,.92]} position={[.95,.62,-.85]} color="#82a39a" radius={.12} castShadow/>
 <Box size={[2.5,.83,.24]} position={[.95,.99,-1.23]} color="#82a39a" radius={.12}/>
 {[-.17,2.07].map(x=><Box key={x} size={[.22,.55,.92]} position={[x,.79,-.85]} color="#71948a" radius={.08}/>)}
 <Box size={[.83,.10,.64]} position={[-.24,.95,.16]} color="#b68560" radius={.04}/>
 {[-.55,.08].map(x=><Box key={x} size={[.09,.90,.10]} position={[x,.45,.16]} color="#987052"/>)}
 <group position={[-.27,1.035,.16]} rotation={[-Math.PI/2,0,.10]}>
  <Box size={[.23,.15,.045]} color="#f5eedc" radius={.009}/>
  <Box size={[.19,.09,.048]} position={[0,0,.003]} color="#bc8c81" radius={.006}/>
 </group>
</>;
const Pharmacy=()=> <>
 <Box size={[12,.13,10]} position={[0,-.07,-1]} color="#d5d4bd" radius={0}/>
 <Box size={[12,5,.18]} position={[0,2.5,-3.4]} color="#e5e5ce" radius={0}/>
 <Box size={[.16,5,9]} position={[-5.8,2.5,.6]} color="#e5e5ce" radius={0}/>
 <Box size={[.16,5,9]} position={[5.8,2.5,.6]} color="#e5e5ce" radius={0}/>
 <FloorLines width={11} depth={7} z={.2}/>
 <NoticeBoard at={[-4.45,2.5,-3.26]}/>
 <PottedPlant at={[4.3,0,-2.8]}/>
 <Box size={[.70,1.3,.48]} position={[-4.5,.65,-2.8]} color="#8da99d"/>
 {[.38,.73,1.08].map(y=><Box key={y} size={[.59,.055,.48]} position={[-4.5,y,-2.76]} color="#d3d6bf"/>)}
 <Box size={[7,3.5,.16]} position={[0,1.85,-3.25]} color="#93b1a1"/>
 {[.8,1.65,2.5,3.35].map(y=><group key={y}>
  <Box size={[6.8,.08,.42]} position={[0,y,-3.03]} color="#e2d6b8"/>
  {Array.from({length:14},(_,i)=><Box key={i} size={[.28,.43,.19]} position={[-3.15+i*.48,y+.25,-2.98]}
    color={['#e5e2d3','#9bc6b7','#e3bc93','#b0c5d6'][i%4]} radius={.015}/>)}
 </group>)}
 <TextPanel text="APOTEK" position={[0,4.35,-3.11]} width={2.2} height={.43} color="#477c65" font="600 100px Fredoka"/>
 <Box size={[3.15,.86,.55]} position={[0,.45,-.10]} color="#79a99a" radius={.055}/>
 <Box size={[3.32,.10,.67]} position={[0,.92,-.10]} color="#e4d4b1" radius={.035}/>
</>;

export const FlashbackStory=({beat,faces}:{beat:Beat;faces:ReturnType<typeof createBazaarFaces>})=>{
 const {progress:p,seconds:t}=useShotTime(cameraFor(beat));
 const phase=(a:number,b:number)=>ramp(p,a,b);
 const alya=pose([-.73,0,-.23],.4,.84);
 if(beat.scene==='home'){
   const mother=pose([1.0,0,-.83],-.40,1);
   mother.seated=true;mother.face='sad';mother.nod=.12+.025*Math.sin(t*2);
   gesture(mother,'right',[.34,1.98,.34],pulse(p,.07,.26,.58,.90));
   alya.face='worried';lookToward(alya,[-.27,1.03,.16],1);
   localGrip(alya,'right',[.46,1.50,.39],<group>
     <Box size={[.22,.14,.05]} color="#f5eedc" radius={.008}/>
     <Box size={[.15,.08,.052]} position={[0,0,.002]} color="#b48b82" radius={.006}/>
   </group>);
   return <><color attach="background" args={['#e7d6ba']}/>
    <hemisphereLight args={['#fff1dc','#b3b9b4',2.1]}/>
    <directionalLight position={[-3,6,4]} color="#ffe7c6" intensity={2.3} castShadow/>
    <Home/>
    <DramaPerson look={casual} pose={alya} faces={faces} time={t} seed={4} longHair/>
    <DramaPerson look={motherLook} pose={mother} faces={faces} time={t} seed={16}/>
   </>;
 }
 const pharmacist=pose([.60,0,-.58],-.45,1);
 alya.at=[-.62,0,.30];alya.yaw=.50;alya.face='worried';
 lookToward(alya,pharmacist.at,.8);lookToward(pharmacist,alya.at,.8);
 const reach=phase(.12,.42)*(1-phase(.72,.99));
 const priceFrom=contact(pharmacist,'right',[0,1.43,-.10],reach);
 const priceTo=contact(alya,'left',[0,1.43,-.10],reach);
 const price=p<.60?priceFrom:priceTo;
 return <><color attach="background" args={['#e4e4cf']}/>
  <hemisphereLight args={['#fff5de','#b9c9bc',2.1]}/>
  <directionalLight position={[3,6,4]} color="#fff0d3" intensity={2.2} castShadow/>
  <Pharmacy/>
  <DramaPerson look={casual} pose={alya} faces={faces} time={t} seed={4} longHair/>
  <DramaPerson look={pharmacistLook} pose={pharmacist} faces={faces} time={t} seed={16}/>
  <DramaPerson look={{...captainLook,top:'#a7bca3',trim:'#829b86'}} pose={{...pose([-2.65,0,-.30],.15,.9),face:'calm'}}
    faces={faces} time={t} seed={38}/>
  <group position={[price[0],price[1]+.055,price[2]+.045]}>
   <Box size={[.19,.25,.012]} color="#fff4dc" radius={.006}/>
   <TextPanel text="Rp50.000" position={[0,0,.008]} width={.17} height={.07} color="#635f52" font="700 100px Fredoka"/>
  </group>
 </>;
};
