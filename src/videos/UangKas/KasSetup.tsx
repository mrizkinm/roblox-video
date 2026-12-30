import {Box,TextPanel} from '../../components/Shapes';
import {lerpPosition} from '../../components/CameraRig';
import type {Vec3} from '../../episode';
import {ramp} from '../BrotherDrama/Motion';
import {TapeMark} from './SetDetails';

export const envelopeStart:Vec3=[.13,1.345,-.16];
export const envelopeBag:Vec3=[-.24,1.615,-.08];
const pocket:Vec3=[.76,1.01,-.65];

export const setupPose=(id:string,p:number)=>{
 const phase=(a:number,b:number)=>ramp(p,a,b);
 const take=id==='count-request'?phase(.22,.66):1;
 const hide=id==='hidden-hand'?phase(.28,.70):0;
 return {note:lerpPosition([.13,1.37,-.16],pocket,take),
   envelope:lerpPosition(envelopeStart,envelopeBag,hide),take,hide};
};

export const SetupProps=({id,p}:{id:string;p:number})=>{
 const {note,envelope,take,hide}=setupPose(id,p);
 const open=id==='count-request'?ramp(p,0,.20):1-ramp(p,0,.22);
 return <>
   <group position={envelope} rotation={[-Math.PI/2*(1-hide),0,0]}>
     <Box size={[.42,.255,.014]} color="#e5bd81" radius={.012}/>
     {[0,1].map(i=><group key={i} position={[0,-.025-i*.012,.018+i*.004]}>
       <Box size={[.22,.105,.005]} color="#a1c2d2" radius={.004}/>
       <TextPanel text="50000" position={[0,0,.004]} width={.18} height={.075} color="#416782" font="700 100px Fredoka"/>
     </group>)}
     <group position={[0,.12,.025]} rotation={[open*2.45,0,0]}>
       <Box size={[.40,.10,.012]} position={[0,-.05,0]} color="#dcb078" radius={.009}/>
       <TapeMark at={[.08,-.065,.009]}/>
     </group>
   </group>
   {id==='count-request'&&take<.98&&<group position={note} rotation={[-Math.PI/2*(1-take),0,0]}>
     <Box size={[.22,.105,.006]} color="#a1c2d2" radius={.004}/>
     <TextPanel text="50000" position={[0,0,.004]} width={.18} height={.075} color="#416782" font="700 100px Fredoka"/>
   </group>}
 </>;
};
