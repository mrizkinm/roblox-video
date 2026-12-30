import {CurvePath,LineCurve3,QuadraticBezierCurve3,Vector3,MathUtils} from 'three';
import type {Vec3} from '../../episode';
import {ease} from '../../components/BazaarCast';
import {turn,ramp, type DramaPose} from '../BrotherDrama/Motion';
import {fluidizeRoute} from '../FluidDramaMotion';
export {turn,pulse,lookToward,speech} from '../BrotherDrama/Motion';
export {fluidGesture as gesture,fluidContact as contact} from '../FluidDramaMotion';
const V=(p:Vec3)=>new Vector3(...p);
const angle=(v:Vector3)=>Math.atan2(v.x,v.z);
// Accelerate/decelerate only around the ends. More even steps through the middle.
const accel=.18;
export function distanceProgress(x:number){const q=MathUtils.clamp(x,0,1);return q<accel?q*q/(2*accel*(1-accel)):q>1-accel?1-(1-q)*(1-q)/(2*accel*(1-accel)):(q-accel/2)/(1-accel);}
export function route(points:{from:Vec3;to:Vec3;via?:Vec3}[]){const path=new CurvePath<Vector3>();for(const a of points)path.add(a.via?new QuadraticBezierCurve3(V(a.from),V(a.via),V(a.to)):new LineCurve3(V(a.from),V(a.to)));return path;}
export function walkRoute(actor:DramaPose,path:CurvePath<Vector3>,p:number,start:number,end:number,startYaw:number,endYaw:number){
 const q=MathUtils.clamp((p-start)/Math.max(.001,end-start),0,1),f=distanceProgress(q),n=path.getPointAt(f),tan=path.getTangentAt(MathUtils.clamp(f,.001,.999));
 actor.at=[n.x,n.y,n.z];const initial=angle(path.getTangentAt(.001)),terminal=angle(path.getTangentAt(.999));
 actor.yaw=p<start?turn(startYaw,initial,ramp(p,Math.max(0,start-.14),start)):p>end?turn(terminal,endYaw,ramp(p,end,Math.min(1,end+.14))):angle(tan);
 const weight=ease(q/.16)*ease((1-q)/.17);actor.gait={distance:path.getLength()*f/(actor.scale??1),weight};
 actor.lean=.038*weight;actor.nod=(actor.nod??0)+.020*Math.sin(actor.gait.distance*2*Math.PI/.86)*weight;actor.tilt=(actor.tilt??0)+.018*Math.sin(actor.gait.distance*2*Math.PI/.86)*weight;return fluidizeRoute(actor,path,p,start,end,startYaw,endYaw);
}
export function travel(actor:DramaPose,from:Vec3,to:Vec3,p:number,start:number,end:number,startYaw:number,endYaw:number){return walkRoute(actor,route([{from,to}]),p,start,end,startYaw,endYaw);}
// This route intentionally stays in front of the mattress until the actor has cleared its right side.
export const bedroomRoute=route([
 {from:[-.70,0,1.38],via:[-.70,0,1.60],to:[-.45,0,1.60]},
 {from:[-.45,0,1.60],to:[.50,0,1.60]},
 {from:[.50,0,1.60],via:[.80,0,1.60],to:[.80,0,1.26]},
 {from:[.80,0,1.26],to:[.80,0,.60]},
]);
