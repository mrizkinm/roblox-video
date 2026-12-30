import {Hospital} from '../FatherDrama/Set';
import {DramaPerson} from '../BrotherDrama/Actor';
import {lookToward,pulse,type DramaPose} from '../BrotherDrama/Motion';
import {fluidContact as contact} from '../FluidDramaMotion';
import {dimasLook,fikriLook} from '../../components/BazaarCast';
import type {createBazaarFaces} from '../../components/BazaarPeople';
import {Box} from '../../components/Shapes';
import type {Vec3} from '../../episode';

export const Memory=({time,faces,progress}:{time:number;faces:ReturnType<typeof createBazaarFaces>;progress:number})=>{
 const f:DramaPose={at:[.52,0,-.87],yaw:-Math.PI/2,scale:1,face:'sad',nod:.12,expressiveMouth:true};
 const d:DramaPose={at:[.52,0,.48],yaw:-1.85,scale:.83,face:'worried',nod:.13,expressiveMouth:true};
 const target:Vec3=[-.12,1.58,-.40];
 lookToward(f,[-.78,1.5,-1.1]);lookToward(d,[-.78,1.5,-1.1]);
 contact(f,'right',target,.85+.15*pulse(progress,.05,.25,.65,.95));
 contact(d,'left',[-.10,1.52,-.04],.9);
 return <>
  <Hospital/>
  <Box size={[.94,.16,.78]} position={[-.78,1.30,-1.44]} color="#e4f2ef" radius={.08}/>
  <Box size={[.71,.24,.66]} position={[-.78,1.43,-.70]} color="#d8a6aa" radius={.09}/>
  <group position={[-.78,1.54,-1.22]} rotation={[-Math.PI/2,0,0]} scale={.92}>
   <Box size={[.91,.89,.73]} position={[0,0,-.13]} color="#44313b" radius={.19}/>
   <Box size={[.84,.82,.73]} color="#d79c78" radius={.18}/>
   <Box size={[.91,.34,.74]} position={[0,.31,-.055]} color="#44313b" radius={.14}/>
   <Box size={[.12,.105,.09]} position={[0,-.06,.382]} color="#d79c78" radius={.04}/>
   <mesh position={[0,.135,.368]} scale={[1,.78,1]}>
    <planeGeometry args={[.73,.445]}/><meshBasicMaterial map={faces.calm.eyes} transparent depthWrite={false} toneMapped={false}/>
   </mesh>
   <mesh position={[0,-.226,.369]}>
    <planeGeometry args={[.73,.285]}/><meshBasicMaterial map={faces.calm.mouth} transparent depthWrite={false} toneMapped={false}/>
   </mesh>
  </group>
  <Box size={[.20,.17,.46]} position={[-.35,1.49,-.72]} rotation={[0,-.22,0]} color="#d79c78" radius={.07}/>
  <Box size={[.18,.13,.19]} position={[-.16,1.51,-.53]} color="#d79c78" radius={.065}/>
  <Box size={[1.36,.16,1.53]} position={[-.78,1.59,.18]} color="#9ec9c3" radius={.07}/>
  <DramaPerson pose={f} look={fikriLook} faces={faces} time={time} seed={3}/>
  <DramaPerson pose={d} look={dimasLook} faces={faces} time={time} seed={1}/>
 </>;
};
