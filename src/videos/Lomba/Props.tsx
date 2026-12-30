import type {Vec3} from '../../episode';
import {Box, TextPanel} from '../../components/Shapes';
import {ramp} from '../BrotherDrama/Motion';
import type {SceneTime} from './Timing';

export const navy='#203459',aqua='#10898b',gold='#ffbc35',cream='#fff3d3',coral='#fa574e';
export const Label=({at,w,h,ink=cream,children}:{at:Vec3;w:number;h:number;ink?:string;children:string})=>
 <TextPanel position={at} width={w} height={h} font="Fredoka" color={ink} text={children}/>;

export function Table({at,width,depth=1,height=1.13}:{at:Vec3;width:number;depth?:number;height?:number}){
 return <group position={at}>
  <Box size={[width,.11,depth]} position={[0,height-.055,0]} color="#cd8756" castShadow/>
  <Box size={[width-.09,.14,depth-.09]} position={[0,height-.17,0]} color="#935338"/>
  {[-1,1].flatMap(i=>[-1,1].map(k=><Box key={i+':'+k} color={navy} size={[.105,height-.15,.105]} position={[i*(width/2-.13),height/2-.085,k*(depth/2-.11)]}/>))}
 </group>;
}

export function Trophy({at}:{at:Vec3}){
 return <group position={at}>
  <Box size={[.46,.145,.32]} position={[0,-.32,0]} color={navy} castShadow/>
  <Box size={[.29,.096,.017]} position={[0,-.32,.165]} color={gold}/>
  <Label at={[0,-.316,.177]} w={.21} h={.112} ink={navy}>07</Label>
  <mesh position={[0,-.18,0]}><cylinderGeometry args={[.064,.11,.19,16]}/><meshStandardMaterial color="#eb8b15"/></mesh>
  <mesh position={[0,.039,0]} castShadow><cylinderGeometry args={[.23,.09,.31,22]}/><meshStandardMaterial color={gold} roughness={.26} metalness={.24}/></mesh>
  <mesh position={[0,.2,0]} rotation={[Math.PI/2,0,0]}><torusGeometry args={[.225,.022,8,32]}/><meshStandardMaterial color="#ffe28b"/></mesh>
  {[-1,1].map(x=><mesh key={x} position={[x*.216,.058,0]}><torusGeometry args={[.112,.028,8,18]}/><meshStandardMaterial color="#ffac21"/></mesh>)}
  <mesh position={[0,.065,.18]}><circleGeometry args={[.084,18]}/><meshBasicMaterial color="#fff4ab"/></mesh>
  <Label at={[0,.065,.184]} w={.12} h={.15} ink="#a7500a">1</Label>
 </group>;
}

export const Phone=()=> <group rotation={[.17,0,.04]}>
 <Box size={[.246,.41,.046]} color="#172237"/>
 <Box size={[.21,.366,.012]} position={[0,0,.028]} color="#97dde2"/>
 <Box size={[.174,.08,.014]} position={[0,.085,.036]} color={navy}/>
 <Box size={[.16,.024,.011]} position={[0,-.012,.038]} color={cream}/>
 <Box size={[.11,.024,.011]} position={[-.024,-.069,.038]} color={cream}/>
</group>;
export function Laptop({at,yaw=0}:{at:Vec3;yaw?:number}){
 return <group position={at} rotation={[0,yaw,0]}>
  <Box size={[.88,.052,.56]} position={[0,.03,0]} color="#555c75"/>
  {[-1,0,1].map(i=><Box key={i} size={[.69,.014,.051]} position={[0,.059,i*.07-.046]} color="#303448"/>)}
  <group position={[0,.31,-.264]} rotation={[-.10,0,0]}>
   <Box size={[.88,.55,.05]} color="#39465d"/>
   <Box size={[.808,.474,.012]} position={[0,0,.03]} color="#bdeded"/>
   <Label at={[0,.094,.04]} w={.68} h={.15} ink={navy}>STAN 07</Label>
   {[0,1,2].map(i=><Box key={i} size={[.66-i*.1,.038,.014]} position={[0,-.008-i*.065,.044]} color={aqua}/>)}
   <Box size={[.13,.098,.02]} position={[0,0,-.035]} color="#99c6d9"/>
  </group>
 </group>;
}
export function Sketch({at,count=2}:{at:Vec3;count?:number}){
 return <group position={at} rotation={[-Math.PI/2,0,-.08]}>
  <Box size={[.89,.68,.038]} color="#713e84"/>
  <Box size={[.84,.64,.01]} position={[0,0,.022]} color="#fff5db"/>
  <Label at={[0,.244,.032]} w={.73} h={.115} ink={navy}>DIMAS • KAMIS 12/06</Label>
  {[0,1,2].map(i=><group position={[-.265+i*.264,-.022,.035]} key={i}>
   {[1,-1].map(k=><Box key={k} size={[.21,.015,.008]} position={[0,k*.093,0]} rotation={[0,0,(2-i)*k*.12]} color={navy} radius={0}/>)}
   <Box size={[.06,.152,.01]} color="#5b94aa" radius={0}/>
   {count>i&&[-1,1].map(k=><Box key={'x'+k} size={[.32,.027,.008]} position={[0,0,.012]} rotation={[0,0,.94*k]} color="#ed3a37" radius={0}/>)}
  </group>)}
  <Label at={[0,-.237,.038]} w={.67} h={.094} ink={aqua}>UJI 01     02     03</Label>
 </group>;
}

export const clipAt:Vec3=[.646,1.595,.51];
export function Clip({at}:{at:Vec3}){
 return <group position={at}>
  <Box size={[.179,.067,.145]} color="#ff241c" castShadow/>
  {[-1,1].map(k=><Box key={k} size={[.048,.139,.131]} color="#ec2315" position={[k*.066,-.067,0]}/>)}
  <Box size={[.102,.226,.026]} color="#ff3f22" position={[.068,-.088,.089]} rotation={[0,0,.55]}/>
  <Label at={[.075,-.079,.109]} w={.06} h={.115}>!</Label>
 </group>;
}
export function Dropper({at,tilt=0}:{at:Vec3;tilt?:number}){
 return <group position={at} rotation={[0,0,tilt]}>
  <Box size={[.085,.22,.08]} color="#245acf" radius={.035}/>
  <Box size={[.052,.18,.053]} position={[0,-.178,0]} color="#96edff" radius={.02}/>
  <Box size={[.027,.059,.027]} position={[0,-.276,0]} color="#3e99d5"/>
 </group>;
}
export const clothAt:Vec3=[.934,1.207,.709];
export function Machine({time,clip,dropper,tilt,cloth=clothAt}:{time:SceneTime;clip?:Vec3;dropper?:Vec3;tilt?:number;cloth?:Vec3}){
 const {t,n}=time;
 const hit=n===8?23.27:n===22?76.52:n===34?122.24:0;
 const wet=Boolean(hit&&t>=hit)||(n===9||n>=23&&n<34&&n!==27||n===34&&t<120.8||n>=35);
 const on=n===8||n===9||n===21&&t>73.46||n===22&&t<77.53||n===34&&t>121||n>=35;
 const slide=n===8||n===34?ramp(t,hit+.11,hit+1.18):n===9||n>=35?1:
  n===22?.022*Math.sin((t-hit)*39)*ramp(t,hit,hit+.07)*(1-ramp(t,hit+.52,hit+.88)):0;
 return <>
  <Box size={[1.96,.068,.72]} position={[-.22,1.169,.64]} color="#e5b571" castShadow/>
  <Box size={[.888,.59,.054]} position={[-.697,1.48,.345]} color="#6dc4bb"/>
  <Box size={[.055,.59,.61]} position={[-1.12,1.48,.651]} color={aqua}/>
  <Box size={[1.04,.087,.85]} position={[-.715,1.806,.651]} rotation={[-.08,0,0]} color="#059597" castShadow/>
  {Array.from({length:9},(_,i)=><Box key={i} size={[.032,.027,.82]} position={[-1.168+.114*i,1.854,.65]} rotation={[-.08,0,0]} color="#62d2c4"/>)}
  <Box size={[1.71,.055,.054]} position={[-.197,1.526,.545]} color="#ebfaff"/>
  <Box size={[.053,.338,.05]} position={[.679,1.36,.54]} color={navy}/>
  <Box size={[.19,.175,.176]} position={[-.99,1.49,.51]} color={navy}/>
  <group position={[.20-.854*slide,1.531,.581]}>
   <Box size={[.656,.058,.056]} color="#34405a"/>
   {[-1,1].map(i=><group key={i} position={[i*.164,-.153,.03]}>
    <Box size={[.197,.227,.048]} color={i<0?'#ffcb21':'#a570ef'} radius={.015} castShadow/>
    {[-1,1].map(k=><Box key={k} size={[.072,.092,.05]} color={i<0?'#ffcb21':'#a570ef'} position={[k*.111,.055,0]} rotation={[0,0,k*.46]}/>)}
    <Box size={[.074,.032,.016]} position={[0,.102,.024]} color="#fff6df"/>
    <Box size={[.026,.069,.035]} position={[-.055,.128,.035]} color="#e88751"/>
   </group>)}
  </group>
  <Box size={[.254,.05,.208]} position={[.532,1.229,.719]} color="#1267ab"/>
  {[-2,-1,0,1,2].map(i=><Box key={i} size={[.016,.01,.158]} position={[.532+i*.042,1.255,.719]} color="#88d8fe"/>)}
  <Box size={[.15,.055,.096]} position={[.083,1.231,.373]} color="#232537"/>
  <Box size={[.066,.022,.07]} position={[on?.116:.05,1.265,.375]} color={on?'#6afe87':'#ff6844'} glow={.3}/>
  <Box size={[.48,.044,.50]} position={[1.044,1.152,.65]} color="#547e95"/>
  <Box size={[.23,.056,.155]} position={cloth} color="#fff6dc" radius={.024}/>
  {clip&&<Clip at={clip}/>}
  {dropper&&<Dropper at={dropper} tilt={tilt}/>}
  {hit>0&&t>=hit-.29&&t<hit&&<mesh position={[.532,1.275+.226*(1-ramp(t,hit-.29,hit)),.719]} scale={[1,1.62,1]}>
   <sphereGeometry args={[.039,12,10]}/><meshStandardMaterial color="#23b7fa" emissive="#0a5bba"/></mesh>}
  {wet&&<mesh position={[.532,1.268,.719]} scale={[1,.26,.8]}><sphereGeometry args={[.074,16,10]}/><meshStandardMaterial color="#40dffa"/></mesh>}
 </>;
}
