import {Box,TextPanel} from '../../components/Shapes';
import {IcePop} from '../../components/BazaarSet';
import type {Vec3} from '../../episode';

const ink='#293b47';
export const Shoe = ({worn=false,color='#465e79',position=[0,0,0],scale=1,rotation=[0,0,0],taped=false}:{taped?:boolean;worn?:boolean;color?:string;position?:Vec3;scale?:number;rotation?:Vec3})=>
 <group position={position} scale={scale} rotation={rotation}>
   <Box size={[.60,.10,.33]} position={[-.035,.055,0]} color="#eee4ce" radius={.035}/>
   <Box size={[.41,.22,.33]} position={[-.12,.204,0]} color={color} radius={.075}/>
   <Box size={[.29,.145,.33]} position={[.185,.158,0]} color={color} radius={.065}/>
   <Box size={[.18,.08,.31]} position={[-.23,.315,0]} color="#302e36" radius={.035}/>
   <Box size={[.27,.065,.34]} position={[.17,worn?.02:.065,0]} rotation={[0,0,worn?-.19:0]} color="#e5dbc7" radius={.025}/>
   {worn&&<Box size={[.23,.03,.275]} position={[.18,.093,0]} rotation={[0,0,-.05]} color="#362c2b" radius={.01}/>}
   {[-.105,-.035,.035].map((x,i)=><Box key={x} size={[.045,.032,.23]} position={[x,.315-i*.023,0]} rotation={[0,0,-.1]} color="#fff0d5" radius={.012}/>)}
   {taped&&<><Box size={[.095,.036,.35]} position={[.17,.108,0]} rotation={[0,0,-.10]} color="#8b9390" radius={.01}/><Box size={[.09,.072,.025]} position={[.17,.077,.186]} rotation={[0,0,-.10]} color="#a4aaa6" radius={.007}/></>}
   <Box size={[.17,.045,.022]} position={[.015,.185,.18]} rotation={[0,0,.35]} color="#f4a54f" radius={.01}/>
 </group>;

export const Backpack = ({position=[0,0,0],color='#946bbd',scale=1,rotation=[0,0,0]}:{position?:Vec3;color?:string;scale?:number;rotation?:Vec3})=><group position={position} scale={scale} rotation={rotation}>
 <Box size={[.57,.68,.31]} position={[0,0,0]} color={color} radius={.10} castShadow/>
 <Box size={[.47,.24,.10]} position={[0,-.18,-.18]} color="#c3a3dc" radius={.055}/>
 <Box size={[.23,.075,.05]} position={[0,.36,.03]} color={color} radius={.025}/>
 {[-.21,.21].map(x=><Box key={x} size={[.074,.51,.10]} position={[x,0,.19]} color="#67507e" radius={.035}/>)}
 </group>;

const Wheel=({position}:{position:Vec3})=><group position={position} rotation={[0,0,Math.PI/2]}>
 <mesh castShadow><cylinderGeometry args={[.25,.25,.12,32]}/><meshStandardMaterial color="#39414b" roughness={.75}/></mesh>
 <mesh position={[0,.073,0]}><cylinderGeometry args={[.15,.15,.022,24]}/><meshStandardMaterial color="#b3b7ba" /></mesh>
 <mesh position={[0,.095,0]}><cylinderGeometry args={[.055,.055,.026,16]}/><meshStandardMaterial color="#838f98"/></mesh>
 </group>;

export const IceCart=({open=false,lid=0,display=0}:{open?:boolean;lid?:number;display?:number})=><group position={[-2.50,0,-.76]}>
 <Wheel position={[-.79,.25,.43]}/><Wheel position={[.79,.25,.43]}/>
 <Box size={[1.61,.18,.85]} position={[0,.40,0]} color="#607780" radius={.045}/>
 <Box size={[1.66,.68,.87]} position={[0,.83,0]} color="#66b6ab" radius={.06} castShadow/>
 <Box size={[1.54,.09,.79]} position={[0,1.20,0]} color="#f5f6e3" radius={.035}/>
 <group position={[0,1.245,-.38]} rotation={[-1.02*(open?1:lid),0,0]}>
  <Box size={[1.63,.10,.81]} position={[0,.03,.38]} color="#eff4e1" radius={.04} />
 </group>
 <Box size={[1.36,.40,.045]} position={[0,.83,.464]} color="#fff1c8" radius={.05}/>
 <TextPanel text="ES STIK" position={[0,.88,.490]} width={1.25} height={.24} color="#385f58" font="600 100px Fredoka"/>
 <TextPanel text="STROBERI • MANGGA" position={[0,.70,.490]} width={1.27} height={.10} color="#695b64" font="600 100px Fredoka"/>
 <Box size={[.07,.13,.55]} position={[.91,.91,-.14]} color="#697d88" radius={.02}/>
 {display>0&&[-.39,0,.39].slice(0,display).map((x,i)=><IcePop key={i} position={[x,1.28,.12]} rotation={[-Math.PI/2,0,0]} flavor="stroberi"/>)}
 </group>;

const Tree=({x,z,h=2.8}:{x:number;z:number;h?:number})=><group position={[x,0,z]}>
 <Box size={[.27,h*.68,.26]} position={[0,h*.34,0]} color="#967254" radius={.04}/>
 {[[-.25,.11],[.35,-.08],[.05,.12]].map(([a,b],i)=><Box key={i} size={[1.18,1.08,1.05]} position={[a,h*.68+i*.12,b]} color={['#7eb68a','#8dbf79','#79aa77'][i]} radius={.23}/>)}
 </group>;

export const SchoolSet=()=> <>
 <Box size={[27,.14,27]} position={[0,-.077,-1.0]} color="#d2c2a5" radius={0}/>
 <Box size={[17,.06,3.0]} position={[0,-.008,2.86]} color="#9eabb1" radius={0}/>
 <Box size={[17,.13,.12]} position={[0,.035,1.40]} color="#f1dfc6" radius={.025}/>
 <Box size={[13,.08,3.9]} position={[0,.017,-2.9]} color="#c5c9bc" radius={0}/>
 <Box size={[10.7,4.25,.28]} position={[0,2.12,-6.2]} color="#f3dbaf" radius={.03}/>
 <Box size={[10.9,.55,.62]} position={[0,4.22,-6.2]} color="#b77563" radius={.04}/>
 <Box size={[5.45,.68,.12]} position={[0,3.58,-6.00]} color="#fdf0d0" radius={.06}/>
 <TextPanel text="SMP BINTANG NUSA" position={[0,3.59,-5.93]} width={5.05} height={.51} color="#436371" font="650 100px Fredoka"/>
 {[-3.6,0,3.6].map((x,i)=><group key={i}>
  <Box size={[2.7,1.46,.09]} position={[x,2.05,-6.006]} color="#9ac2d1" radius={.025}/>
  {[-1.36,0,1.36].map(k=><Box key={k} size={[.085,1.52,.14]} position={[x+k,2.05,-5.95]} color="#e6eedc" radius={.012}/>)}
  <Box size={[2.7,.09,.15]} position={[x,2.05,-5.94]} color="#e6eedc" radius={.012}/>
 </group>)}
 {[-3.30,3.25].map((x,i)=><group key={i}>
  <Box size={[.37,2.65,.38]} position={[x,1.325,-3.1]} color="#c49d87" radius={.04}/>
  <Box size={[.52,.13,.53]} position={[x,2.69,-3.1]} color="#e7c6a8" radius={.035}/>
 </group>)}
 {[-3.65,3.65].map((start,i)=><group key={i}>
  {Array.from({length:6},(_,k)=><Box key={k} size={[.095,1.56,.09]} position={[start+(i?1:-1)*k*.37,.98,-3.1]} color="#6e8492" radius={.015}/>)}
  <Box size={[2.05,.085,.12]} position={[start+(i?1:-1)*.92,1.75,-3.1]} color="#6e8492" radius={.012}/>
  <Box size={[2.05,.085,.12]} position={[start+(i?1:-1)*.92,.34,-3.1]} color="#6e8492" radius={.012}/>
 </group>)}
 <Box size={[1.35,2.10,.11]} position={[0,1.13,-5.83]} color="#84929b" radius={.04}/>
 <Box size={[1.18,1.95,.05]} position={[0,1.12,-5.76]} color="#a3bfc7" radius={.025}/>
 <Box size={[.08,1.96,.10]} position={[0,1.12,-5.71]} color="#e6eedc" radius={.015}/>
 <Tree x={-5.5} z={-4.0}/><Tree x={5.35} z={-4.2} h={3.2}/>
 </>;

const Window=({night}:{night:boolean})=><group position={[-2.05,2.3,-2.83]}>
 <Box size={[2.0,1.55,.12]} color="#a1765c" radius={.055}/>
 <Box size={[1.72,1.30,.03]} position={[0,0,.075]} color={night?'#546985':'#bce4ef'} radius={.02}/>
 <Box size={[.07,1.31,.05]} position={[0,0,.10]} color="#e1c4a0" radius={.015}/>
 <Box size={[1.72,.07,.05]} position={[0,0,.10]} color="#e1c4a0" radius={.015}/>
 {[-.73,.73].map(x=><Box key={x} size={[.32,1.45,.16]} position={[x,.04,.22]} color="#79a7a5" radius={.06}/>)}
 <Box size={[2.12,.095,.24]} position={[0,-.76,.12]} color="#ad8366" radius={.03}/>
 </group>;

export const Table=()=> <group position={[-.52,0,-.50]}>
 <Box size={[2.12,.12,1.06]} position={[0,1.25,0]} color="#b98460" radius={.06} castShadow/>
 {[-.84,.84].flatMap(x=>[-.37,.37].map(z=><Box key={x+':'+z} size={[.13,1.19,.13]} position={[x,.60,z]} color="#987052" radius={.023} castShadow/>))}
 </group>;

export const HomeSet=({night}:{night:boolean})=><>
 <Box size={[12,.14,9]} position={[0,-.079,.2]} color={night?'#ba9e83':'#e2c1a0'} radius={0}/>
 <Box size={[10,4.8,.17]} position={[0,2.4,-2.96]} color="#a9c3bb" radius={0}/>
 <Box size={[10,.14,.11]} position={[0,.08,-2.82]} color="#c79e7b" radius={.015}/>
 <Window night={night}/>
 <Box size={[1.45,1.1,.63]} position={[2.30,.55,-2.57]} color="#b98d6e" radius={.04}/>
 {[.34,.77].map(y=><group key={y}><Box size={[1.3,.39,.04]} position={[2.30,y,-2.23]} color="#d9ae8a" radius={.025}/><Box size={[.25,.055,.09]} position={[2.30,y,-2.19]} color="#8d6e60" radius={.018}/></group>)}
 <Box size={[.57,.07,.42]} position={[2.30,1.12,-2.56]} color="#7a875c" radius={.027}/>
 <Box size={[.44,.30,.38]} position={[2.30,1.29,-2.56]} color="#8fa46c" radius={.11}/>
 <Box size={[1.12,.07,.70]} position={[2.19,.03,.27]} color="#cc9bb1" radius={.1}/>
 <Table/>
 {night&&<group position={[-1.39,1.32,-.83]}>
   <Box size={[.29,.055,.29]} color="#6f685d" radius={.03}/>
   <mesh position={[0,.24,0]}><cylinderGeometry args={[.026,.035,.42,18]}/><meshStandardMaterial color="#917861"/></mesh>
   <mesh position={[0,.53,0]}><cylinderGeometry args={[.15,.27,.30,24,1,true]}/><meshStandardMaterial color="#efd9b0" emissive="#d39445" emissiveIntensity={.36} side={2}/></mesh>
   <mesh position={[0,.42,0]}><sphereGeometry args={[.075,16,10]}/><meshBasicMaterial color="#ffe8bf"/></mesh>
 </group>}
 </>;

export const Envelope=()=> <group position={[-.55,1.326,-.57]} rotation={[-Math.PI/2,0,0]}>
 <Box size={[1.04,.54,.035]} color="#e9c99b" radius={.024}/>
 <Box size={[.94,.45,.008]} position={[0,0,.022]} color="#fff0d3" radius={.016}/>
 <TextPanel text="SEPATU FUTSAL" position={[0,.076,.029]} width={.90} height={.17} color="#3e3f4d" font="650 100px Fredoka"/>
 <TextPanel text="DIMAS" position={[0,-.111,.029]} width={.87} height={.20} color="#3e3f4d" font="650 100px Fredoka"/>
 </group>;
export const Coin=({position=[0,0,0]}:{position?:Vec3})=><mesh position={position}><cylinderGeometry args={[.052,.052,.014,24]}/><meshStandardMaterial color="#b1b0a5" metalness={.38} roughness={.48}/></mesh>;
export const Money=()=> <>
 {Array.from({length:6},(_,i)=><Coin key={i} position={[-1.16+(i%3)*.115,1.324,-.67+Math.floor(i/3)*.10]}/>)}
 {[0,1,2].map(i=><Box key={i} size={[.28,.009,.145]} position={[.13+i*.031,1.32+i*.009,-.30+i*.026]} rotation={[0,.10*i,0]} color={['#8ac3a2','#a1bcd7','#c6b6d2'][i]} radius={.004}/>)}
 </>;
