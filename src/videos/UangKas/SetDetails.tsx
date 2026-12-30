import {Box,TextPanel} from '../../components/Shapes';
import type {Vec3} from '../../episode';
import {Shape} from 'three';

const tapeShape=new Shape();
tapeShape.moveTo(-.085,-.032);
tapeShape.lineTo(.085,-.032);
tapeShape.lineTo(.061,0);
tapeShape.lineTo(.085,.032);
tapeShape.lineTo(-.085,.032);
tapeShape.closePath();
export const TapeMark=({at}:{at:Vec3})=><mesh position={at}>
 <shapeGeometry args={[tapeShape]}/>
 <meshStandardMaterial color="#68b59a" roughness={.46}/>
</mesh>;

// Desks face +Z. The seat sits behind the desk, with its back facing -Z.
export const SchoolDesk=({x=0,z=0,width=2.25}:{x?:number;z?:number;width?:number})=>
 <group position={[x,0,z]}>
  <Box size={[width,.13,.91]} position={[0,1.24,0]} color="#c18e65" radius={.045} castShadow/>
  <Box size={[width-.15,.18,.06]} position={[0,1.10,.34]} color="#a57451" radius={.018}/>
  {[-1,1].flatMap(a=>[-.32,.32].map(b=><Box key={a+':'+b} size={[.075,1.19,.075]}
    position={[a*(width/2-.14),.60,b]} color="#71818a" radius={.016}/>))}
 </group>;

export const SchoolChair=({x=0,z=0}:{x?:number;z?:number})=>
 <group position={[x,0,z]}>
  <Box size={[.65,.09,.63]} position={[0,.64,0]} color="#83a7a5" radius={.035}/>
  <Box size={[.64,.43,.075]} position={[0,.98,-.28]} color="#83a7a5" radius={.03}/>
  {[-.25,.25].flatMap(a=>[-.24,.24].map(b=><Box key={a+':'+b} size={[.055,b<0 ? .92 : .62,.055]}
   position={[a,b<0 ? .46 : .31,b]} color="#73818a" radius={.012}/>))}
 </group>;

export const DeskSupplies=({x,z,variant=0}:{x:number;z:number;variant?:number})=>
 <group position={[x,1.325,z]} rotation={[0,(variant%3-1)*.07,0]}>
  <Box size={[.40,.035,.29]} color={['#91aaa3','#b98d89','#a3a1bd'][variant%3]} radius={.008}/>
  <Box size={[.365,.022,.267]} position={[0,.025,0]} color="#e8d8ba" radius={.005}/>
  {variant%2===0&&<Box size={[.24,.055,.085]} position={[.25,0,.15]} color="#c29b6c" radius={.018}/>}
 </group>;

// Small, reusable wall displays face the local +Z direction.
export const NoticeBoard=({at,rotation=0}:{at:Vec3;rotation?:number})=>
 <group position={at} rotation={[0,rotation,0]}>
  <Box size={[1.65,1.10,.08]} color="#aa805b" radius={.025}/>
  <Box size={[1.52,.97,.025]} position={[0,0,.05]} color="#d0a977" radius={0}/>
  {[-.47,0,.47].map((x,i)=><group key={x} position={[x,i===1?-.05:.05,.073]} rotation={[0,0,(i-1)*.035]}>
   <Box size={[.36,.59,.012]} color={['#e7dfba','#b5d1c3','#e6c5a9'][i]} radius={0}/>
   {[0,1,2].map(j=><Box key={j} size={[.24-j*.025,.018,.008]} position={[0,.10-j*.09,.009]} color="#958c75" radius={0}/>)}
   <Box size={[.055,.055,.017]} position={[0,.25,.012]} color="#b87755" radius={.01}/>
  </group>)}
 </group>;

export const PottedPlant=({at}:{at:Vec3})=><group position={at}>
 <mesh position={[0,.19,0]}><cylinderGeometry args={[.23,.16,.38,12]}/><meshStandardMaterial color="#b67f60"/></mesh>
 <mesh position={[0,.385,0]}><cylinderGeometry args={[.205,.205,.025,12]}/><meshStandardMaterial color="#705340"/></mesh>
 <Box size={[.07,.59,.07]} position={[0,.65,0]} color="#648456" radius={.025}/>
 {[-1,1].map(s=><Box key={s} size={[.25,.46,.23]} position={[s*.15,.75,0]} rotation={[0,0,-s*.45]} color="#78a46a" radius={.10}/>)}
 <Box size={[.24,.36,.23]} position={[0,.99,0]} color="#8cb77a" radius={.10}/>
</group>;

export const FloorLines=({width,depth,z=0}:{width:number;depth:number;z?:number})=><group>
 {Array.from({length:Math.floor(width/1.5)},(_,i)=><Box key={'x'+i} size={[.012,.002,depth]}
  position={[-width/2+(i+1)*1.5,.001,z]} color="#c7b393" radius={0}/>)}
 {Array.from({length:Math.floor(depth/1.5)},(_,i)=><Box key={'z'+i} size={[width,.002,.012]}
  position={[0,.001,z-depth/2+(i+1)*1.5]} color="#c7b393" radius={0}/>)}
</group>;
