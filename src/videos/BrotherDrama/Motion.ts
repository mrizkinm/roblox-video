import {MathUtils} from 'three';
import {localGrip,grip,ease} from '../../components/BazaarCast';
import {lerpPosition} from '../../components/CameraRig';
import type {Vec3,Face} from '../../episode';
import type {PersonPose} from '../../components/BazaarPeople';

export type DramaPose=PersonPose & {
  benchSeated?: boolean;
  seatAmount?: number;
  contactLocked?:boolean;
  speechAmount?:number;
  blinkOverride?:number;
  mouthFace?:Face;
  tear?:number;
  footPlant?:Record<'left'|'right',{x:number;z:number;y:number;pitch:number;yaw?:number}>;
  weightShift?:number;
  bodyRoll?:number;
  headLead?:number;
  walkBeat?:number;
};
export const turn=(a:number,b:number,t:number)=>a+Math.atan2(Math.sin(b-a),Math.cos(b-a))*ease(t);
export const ramp=(p:number,a:number,b:number)=>ease((p-a)/Math.max(.0001,b-a));
export const pulse=(p:number,a:number,b:number,c:number,d:number)=>ramp(p,a,b)*(1-ramp(p,c,d));
export const heading=(a:Vec3,b:Vec3)=>Math.atan2(b[0]-a[0],b[2]-a[2]);

/** Rotates before translation, then walks facing the path and turns only after stopping. */
export function travel(actor:DramaPose,from:Vec3,to:Vec3,p:number,start:number,end:number,startYaw:number,endYaw:number){
  const dir=heading(from,to);
  const stopTurn=Math.min(1,end+.20);
  const fraction=ramp(p,start,end);
  actor.at=lerpPosition(from,to,fraction);
  actor.yaw=p<start?turn(startYaw,dir,ramp(p,Math.max(0,start-.18),start)):
    p<=end?dir:turn(dir,endYaw,ramp(p,end,stopTurn));
  const distance=Math.hypot(to[0]-from[0],to[2]-from[2])/(actor.scale??1);
  const weight=ramp(p,start,start+.12*(end-start))*(1-ramp(p,end-.17*(end-start),end));
  actor.gait={distance:distance*fraction,weight};
  actor.lean=.055*weight;
  actor.nod=(actor.nod??0)+.016*Math.sin(fraction*distance*11)*weight;
  return actor;
}

export function lookToward(actor:DramaPose,target:Vec3,weight=1){
  const dir=heading(actor.at,target);
  const diff=Math.atan2(Math.sin(dir-actor.yaw),Math.cos(dir-actor.yaw));
  actor.look=MathUtils.clamp(diff,-.52,.52)*weight;
}
export function gesture(actor:DramaPose,side:'left'|'right',target:Vec3,amount:number,point=false){
  const sign=side==='right'?1:-1;
  localGrip(actor,side,lerpPosition([sign*.47,1.22,.06],target,MathUtils.clamp(amount,0,1)),undefined,point&&amount>.47);
}
export function contact(actor:DramaPose,side:'left'|'right',target:Vec3,blend=1){
  actor.contactLocked=true;
  return grip(actor,side,target,blend);
}
export function reachFrom(actor:DramaPose,side:'left'|'right',target:Vec3,fromLocal:Vec3,blend:number){
  actor.contactLocked=true;
  const x=target[0]-actor.at[0],z=target[2]-actor.at[2],s=actor.scale??1,c=Math.cos(actor.yaw),sn=Math.sin(actor.yaw);
  const local:Vec3=[(x*c-z*sn)/s,(target[1]-actor.at[1])/s,(x*sn+z*c)/s];
  return localGrip(actor,side,lerpPosition(fromLocal,local,MathUtils.clamp(blend,0,1)));
}
/** Dialogue mouth activity follows recorded word boundaries, with small emphasis motions. */
export function speech(actor:DramaPose,p:number,t:number,seed:number,strength=1,voiceActive?:number){
  const active=voiceActive??pulse(p,.055,.14,.81,.93),syllable=Math.max(0,Math.sin(t*23+seed*.73)+.35*Math.sin(t*37+seed*1.4));
  actor.speaking=active>.04;
  actor.speechAmount=active*strength;
  actor.mouthOpen=active*MathUtils.clamp(syllable*.52,0,.78)*strength;
  actor.nod=(actor.nod??0)+active*(.023*Math.sin(t*4.3+seed)+.014*Math.sin(t*7.7));
  actor.tilt=(actor.tilt??0)+active*.018*Math.sin(t*3.2+seed);
}
