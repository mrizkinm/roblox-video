import {useEffect,useMemo} from 'react';
import {Box,TextPanel} from '../../components/Shapes';
import {canvasTexture} from '../../utils/robloxTextures';
import {DramaPerson} from '../BrotherDrama/Actor';
import {riniLook,dediLook,tatiLook} from '../../components/BazaarCast';
import type {createBazaarFaces} from '../../components/BazaarPeople';
import type {Vec3} from '../../episode';

export const FamilyPhoto=({position}:{position:Vec3})=>{
 const texture=useMemo(()=>canvasTexture(480,330,ctx=>{
  ctx.fillStyle='#aac9c2';ctx.fillRect(0,0,480,330);
  ctx.fillStyle='#dfc5a4';ctx.fillRect(0,235,480,95);
  const person=(x:number,y:number,s:number,shirt:string,mother=false)=>{
   ctx.save();ctx.translate(x,y);ctx.scale(s,s);
   ctx.fillStyle=shirt;ctx.beginPath();ctx.roundRect(-67,54,134,123,18);ctx.fill();
   if(mother){ctx.fillStyle='#44313b';ctx.beginPath();ctx.roundRect(-58,-55,116,157,27);ctx.fill();}
   ctx.fillStyle='#d89570';ctx.beginPath();ctx.roundRect(-48,-44,96,103,22);ctx.fill();
   ctx.fillStyle='#44313b';ctx.beginPath();ctx.roundRect(-52,-57,104,36,13);ctx.fill();
   for(const e of [-1,1]){ctx.beginPath();ctx.ellipse(e*19,1,5,9,0,0,Math.PI*2);ctx.fill();}
   ctx.strokeStyle='#67424a';ctx.lineWidth=4;ctx.beginPath();ctx.arc(0,18,15,.2,Math.PI-.2);ctx.stroke();ctx.restore();
  };
  person(105,139,.83,'#af8bd4');person(239,104,1.07,'#e48172',true);person(373,130,.94,'#a5c99d');
 }),[]);
 useEffect(()=>()=>texture.dispose(),[texture]);
 return <group position={position}>
  <Box size={[.75,.59,.09]} color="#a4785b" radius={.035}/>
  <mesh position={[0,0,.049]}><planeGeometry args={[.67,.50]}/><meshBasicMaterial map={texture} toneMapped={false}/></mesh>
  <Box size={[.47,.06,.28]} position={[0,-.30,-.03]} color="#a4785b" radius={.02}/>
 </group>;
};

const Cup=({at,color}:{at:Vec3;color:string})=><group position={at}>
 <mesh><cylinderGeometry args={[.095,.075,.18,24]}/><meshStandardMaterial color={color}/></mesh>
 <mesh position={[0,.092,0]}><cylinderGeometry args={[.079,.079,.008,24]}/><meshStandardMaterial color="#a48e72"/></mesh>
 <mesh position={[.095,.01,0]} rotation={[0,Math.PI/2,0]}><torusGeometry args={[.058,.015,8,20]}/><meshStandardMaterial color={color}/></mesh>
</group>;

export const HomeLife=()=> <>
 <FamilyPhoto position={[2.23,1.44,-2.17]}/>
 <Cup at={[2.73,1.19,-2.19]} color="#e5af86"/>
 <group position={[-3.45,0,-2.72]}>
  {[1.35,2.22].map(y=><Box key={y} size={[1.52,.085,.34]} position={[0,y,0]} color="#b58b6a" radius={.018}/>)}
  {Array.from({length:7},(_,i)=><Box key={i} size={[.12+(i%2)*.025,.34+(i%3)*.07,.22]}
    position={[-.58+i*.18,1.40+(.34+(i%3)*.07)/2,.015]} rotation={[0,0,i===6?-.14:0]}
    color={['#b37f78','#7ba9a0','#d2a66b','#9b8aaf'][i%4]} radius={.012}/>)}
  <Box size={[.44,.29,.25]} position={[-.34,2.41,0]} color="#d8b885" radius={.025}/>
  <Box size={[.42,.05,.26]} position={[-.34,2.58,0]} color="#b79468" radius={.015}/>
 </group>
 <group position={[3.63,0,-1.04]}>
  <Box size={[.72,.44,.60]} position={[0,.24,0]} color="#b99875" radius={.08}/>
  {[-.20,-.10,0,.10,.20].map(y=><Box key={y} size={[.69,.018,.015]} position={[0,.24+y,.301]} color="#977b5e" radius={.004}/>)}
  {['#d1a0a0','#91b1a6','#e6cf9c'].map((c,i)=><Box key={c} size={[.57-i*.035,.095,.46-i*.03]} position={[0,.48+i*.09,0]} color={c} radius={.035}/>)}
 </group>
 <Box size={[1.50,.022,.83]} position={[2.26,.012,1.13]} color="#c4a4a2" radius={.06}/>
 </>;

const Stall=({x,color}:{x:number;color:string})=><group position={[x,0,-1.1]}>
 <Box size={[1.7,.80,.63]} position={[0,.40,0]} color="#bd9678" radius={.04}/>
 <Box size={[1.83,.10,.73]} position={[0,.83,0]} color="#e0c19a" radius={.03}/>
 {[-.76,.76].map(k=><Box key={k} size={[.07,2.18,.07]} position={[k,1.09,-.25]} color="#9d795f" radius={.014}/>)}
 <Box size={[1.98,.11,1.0]} position={[0,2.20,-.13]} color={color} radius={.025}/>
 {[-.51,0,.51].map((k,i)=><group key={k} position={[k,.91,0]}>
  <Box size={[.45,.12,.53]} color="#a98061" radius={.02}/>
  {[-.12,.12].map((dx,j)=><mesh key={dx} position={[dx,.12,0]}><sphereGeometry args={[.105,14,10]}/><meshStandardMaterial color={['#d7a25e','#85a276','#c98672'][i]}/></mesh>)}
 </group>)}
</group>;

export const StreetLife=({time,faces}:{time:number;faces:ReturnType<typeof createBazaarFaces>})=>{
 const walkers=[{lo:-5.2,hi:-3.0,z:-.18,phase:1.2,look:riniLook},{lo:3.2,hi:5.4,z:.55,phase:3.1,look:dediLook}];
 return <>
  <Stall x={-5.8} color="#d9a47d"/><Stall x={5.5} color="#83aaa3"/>
  {walkers.map(({lo,hi,z,phase,look},i)=>{
   const q=time*.72+phase,frac=(Math.sin(q)+1)/2,c=Math.cos(q);
   const yaw=Math.PI/2+Math.PI*(.5-.5*Math.tanh(8*c));
   return <DramaPerson key={i} look={look} faces={faces} time={time} seed={i+8} background
    pose={{at:[lo+(hi-lo)*frac,0,z],yaw,scale:i?.98:1,face:'calm',
     gait:{distance:(q-Math.sin(2*q)/2)*.55,weight:Math.abs(c)}}}/>;
  })}
  <DramaPerson look={tatiLook} faces={faces} time={time} seed={12} background
   pose={{at:[-5.8,0,-1.7],yaw:.08,scale:.97,face:'calm',nod:.05*Math.sin(time*1.5)}}/>
 </>;
};
