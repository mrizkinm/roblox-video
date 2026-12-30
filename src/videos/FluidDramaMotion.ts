import {MathUtils, CurvePath, LineCurve3, Vector3} from 'three';
import type {Vec3} from '../episode';
import {travel as baseTravel, contact as baseContact, gesture as baseGesture, reachFrom as baseReach, type DramaPose} from './BrotherDrama/Motion';
import {localGrip} from '../components/BazaarCast';

const clamp=(n:number)=>MathUtils.clamp(n,0,1);
const smooth=(n:number)=>{const u=clamp(n);return u*u*(3-2*u);};
const delta=(a:number,b:number)=>Math.atan2(Math.sin(b-a),Math.cos(b-a));
const yawOf=(v:Vector3)=>Math.atan2(v.x,v.z);

// Convert a world-space foot anchor into the actor's current local frame.
function localFoot(a:DramaPose,x:number,z:number,y:number,pitch:number,yaw:number){
 const s=a.scale??1,c=Math.cos(a.yaw),sn=Math.sin(a.yaw);
 const dx=(x-a.at[0])/s,dz=(z-a.at[2])/s;
 return {x:dx*c-dz*sn,z:dx*sn+dz*c,y,pitch,yaw:delta(a.yaw,yaw)};
}

function pivotFeet(a:DramaPose,from:number,to:number,u:number){
 const side=(x:number,offset:number)=>{
  const v=clamp((u-offset)/.5),m=smooth(v),yaw=from+delta(from,to)*m;
  const wx=MathUtils.lerp(Math.cos(from)*x,Math.cos(to)*x,m);
  const wz=MathUtils.lerp(-Math.sin(from)*x,-Math.sin(to)*x,m);
  const s=a.scale??1,lift=Math.sin(Math.PI*v);
  return localFoot(a,a.at[0]+wx*s,a.at[2]+wz*s,.065*lift,.07*lift,yaw);
 };
 a.footPlant={left:side(-.19,0),right:side(.19,.5)};
 a.weightShift=.025*(Math.sin(Math.PI*clamp(u*2))-Math.sin(Math.PI*clamp(u*2-1)));
 a.bodyRoll=-a.weightShift*.8;
 a.headLead=delta(from,to)*Math.sin(Math.PI*u)*.28;
 a.walkBeat=0;
}

/** Add planted feet and weight transfer to an already positioned route pose. */
export function fluidizeRoute(a:DramaPose,path:CurvePath<Vector3>,p:number,start:number,end:number,startYaw:number,endYaw:number){
 const length=path.getLength(),scale=a.scale??1;
 if(length<.001||!a.gait)return a;
 const first=yawOf(path.getTangentAt(.001)),last=yawOf(path.getTangentAt(.999));
 if(p<start&&Math.abs(delta(startYaw,first))>.08){
  const u=clamp(delta(startYaw,a.yaw)/delta(startYaw,first));
  pivotFeet(a,startYaw,first,u);return a;
 }
 if(p>end&&Math.abs(delta(last,endYaw))>.08){
  const u=clamp(delta(last,a.yaw)/delta(last,endYaw));
  pivotFeet(a,last,endYaw,u);return a;
 }
 const total=length/scale,d=MathUtils.clamp(a.gait.distance,0,total);
 const stride=total/Math.max(1,Math.round(total/.78));
 const edge=smooth(d/.13)*(1-smooth((d-total+.13)/.13));
 const foot=(sign:number,offset:number)=>{
  const phase=d/stride+offset,cycle=Math.floor(phase),f=phase-cycle;
  const swing=clamp((f-.62)/.38),mix=smooth(swing);
  const anchor=(n:number)=>{
   const along=clamp((n+.31-offset)*stride/total);
   const pos=path.getPointAt(along),yaw=yawOf(path.getTangentAt(MathUtils.clamp(along,.001,.999)));
   return {x:pos.x+Math.cos(yaw)*sign*.19*scale,z:pos.z-Math.sin(yaw)*sign*.19*scale,yaw};
  };
  const b=anchor(cycle),c=anchor(cycle+1);
  const anchored=localFoot(a,MathUtils.lerp(b.x,c.x,mix),MathUtils.lerp(b.z,c.z,mix),
   Math.sin(Math.PI*swing)*.13*edge,Math.sin(Math.PI*2*swing)*.10*edge,b.yaw+delta(b.yaw,c.yaw)*mix);
  // At the start and finish, settle into the neutral stance.
  return {...anchored,x:MathUtils.lerp(sign*.19,anchored.x,edge),z:anchored.z*edge,yaw:anchored.yaw*edge};
 };
 a.footPlant={left:foot(-1,.31),right:foot(1,.81)};
 const beat=Math.sin((d/stride+.31)*Math.PI*2)*edge;
 a.walkBeat=beat;a.weightShift=-beat*.042;a.bodyRoll=beat*.030;
 a.headLead=0;a.lean=.04*edge;
 return a;
}

/** Straight travel with the same timing and staging as the original travel helper. */
export function fluidTravel(a:DramaPose,from:Vec3,to:Vec3,p:number,start:number,end:number,startYaw:number,endYaw:number){
 baseTravel(a,from,to,p,start,end,startYaw,endYaw);
 const path=new CurvePath<Vector3>();
 path.add(new LineCurve3(new Vector3(...from),new Vector3(...to)));
 return fluidizeRoute(a,path,p,start,end,startYaw,endYaw);
}

// Keep the exact endpoint and the original grip ownership while curving the reach.
function curveHand(a:DramaPose,side:'left'|'right',amount:number){
 const hand=a[side]!;
 const arc=Math.sin(Math.PI*clamp(amount));
 const at:Vec3=[hand.at[0],hand.at[1]+.055*arc,hand.at[2]+.035*arc];
 return localGrip(a,side,at,hand.item,hand.point);
}
export function fluidContact(a:DramaPose,side:'left'|'right',target:Vec3,blend=1){
 baseContact(a,side,target,blend);
 return curveHand(a,side,blend);
}
export function fluidGesture(a:DramaPose,side:'left'|'right',target:Vec3,amount:number,point=false){
 baseGesture(a,side,target,amount,point);
 curveHand(a,side,amount);
}
export function fluidReach(a:DramaPose,side:'left'|'right',target:Vec3,fromLocal:Vec3,blend:number){
 baseReach(a,side,target,fromLocal,blend);
 return curveHand(a,side,blend);
}
