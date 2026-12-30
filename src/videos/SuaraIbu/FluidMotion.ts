import {MathUtils} from 'three';
import {localGrip} from '../../components/BazaarCast';
import {lerpPosition} from '../../components/CameraRig';
import type {Vec3} from '../../episode';
import {heading,turn,type DramaPose} from '../BrotherDrama/Motion';
import {fluidTravel} from '../FluidDramaMotion';

const clamp=(x:number)=>MathUtils.clamp(x,0,1);
const smooth=(x:number)=>{const u=clamp(x);return u*u*(3-2*u)};
const angle=(a:number,b:number)=>Math.atan2(Math.sin(b-a),Math.cos(b-a));

/** Ground anchors stay fixed through each stance phase on a straight path. */
export function fluidWalk(a:DramaPose,from:Vec3,to:Vec3,p:number,start:number,end:number){
 const dir=heading(from,to);
 return fluidTravel(a,from,to,p,start,end,dir,dir);
}

/** Two separate foot lifts turn the body around fixed world-space anchors. */
export function fluidPivot(a:DramaPose,at:Vec3,fromYaw:number,toYaw:number,p:number,start:number,end:number){
 const u=clamp((p-start)/(end-start)),yaw=turn(fromYaw,toYaw,u);
 a.at=at;a.yaw=yaw;
 const foot=(side:number,offset:number)=>{
  const v=clamp((u-offset)/.5),m=smooth(v),x=side*.19;
  const wx=MathUtils.lerp(Math.cos(fromYaw)*x,Math.cos(toYaw)*x,m);
  const wz=MathUtils.lerp(-Math.sin(fromYaw)*x,-Math.sin(toYaw)*x,m);
  const lift=Math.sin(Math.PI*v);
  return {x:Math.cos(yaw)*wx-Math.sin(yaw)*wz,z:Math.sin(yaw)*wx+Math.cos(yaw)*wz,
   y:.065*lift,pitch:.06*lift};
 };
 a.footPlant={left:foot(-1,0),right:foot(1,.5)};
 a.weightShift=.027*(Math.sin(Math.PI*clamp(u*2)) - Math.sin(Math.PI*clamp(u*2-1)));
 a.bodyRoll=-a.weightShift*.8;
 a.walkBeat=0;
 a.headLead=angle(fromYaw,toYaw)*Math.sin(Math.PI*u)*.30;
 return a;
}

/** A curved reach in the actor's local frame; the endpoint is the same world contact. */
export function arcContact(a:DramaPose,side:'left'|'right',target:Vec3,amount:number){
 const u=clamp(amount),s=a.scale??1,c=Math.cos(a.yaw),sn=Math.sin(a.yaw);
 const dx=(target[0]-a.at[0])/s,dz=(target[2]-a.at[2])/s;
 const local:Vec3=[dx*c-dz*sn,(target[1]-a.at[1])/s,dx*sn+dz*c];
 const sign=side==='right'?1:-1;
 const point=lerpPosition([sign*.47,1.22,.06],local,u);
 const arc=Math.sin(Math.PI*u);
 point[1]+=.07*arc;point[2]+=.045*arc;
 a.contactLocked=true;
 return localGrip(a,side,point);
}
