import {Box,TextPanel} from '../../components/Shapes';
import {HomeSet} from '../BrotherDrama/Set';
import type {Vec3} from '../../episode';

export const HOME_PHONE:Vec3=[-.48,1.355,-.48];
export const SHOP_PHONE:Vec3=[-1.12,1.31,-.66];
export const BOOK:Vec3=[-1.15,1.345,-.56];
export const USB:Vec3=[-.03,1.36,-.63];
export const CASH:Vec3=[.10,1.32,-.35];

export const Phone=({position,connected=false}:{position:Vec3;connected?:boolean})=>
 <group position={position} rotation={[-Math.PI/2,0,Math.PI]}>
  <Box size={[.37,.69,.056]} color="#414257" radius={.045}/>
  <Box size={[.333,.632,.012]} position={[0,0,.032]} color="#92b6bd" radius={.032}/>
  <Box size={[.29,.51,.009]} position={[0,-.006,.04]} color="#dce9e4" radius={.02}/>
  <Box size={[.11,.018,.01]} position={[0,.298,.041]} color="#435464" radius={.008}/>
  {Array.from({length:9},(_,i)=><Box key={i} size={[.016,.025+Math.abs(Math.sin(i*1.8))*.085,.008]} position={[-.116+i*.029,.005,.05]} color="#638c9a" radius={.006}/>)}
  <Box size={[.18,.018,.01]} position={[0,-.21,.05]} color="#739e88" radius={.006}/>
  {connected&&<Box size={[.065,.13,.035]} position={[0,-.385,0]} color="#999da8" radius={.01}/>}
 </group>;

export const FlashDrive=({position}:{position:Vec3})=><group position={position}>
 <Box size={[.17,.055,.25]} color="#e6ae53" radius={.02}/>
 <Box size={[.11,.038,.105]} position={[0,0,-.16]} color="#aeb7bf" radius={.009}/>
 <Box size={[.06,.008,.085]} position={[0,.031,.025]} color="#b77f36" radius={.006}/>
</group>;

export const Notebook=({position=BOOK,open=false}:{position?:Vec3;open?:boolean})=>
 <group position={position} rotation={[-Math.PI/2,0,0]}>
  <Box size={[.58,.76,.052]} color="#678882" radius={.022}/>
  <Box size={[.54,.72,.033]} position={[.01,0,.035]} color="#f2e5c5" radius={.012}/>
  {open?<><Box size={[.51,.69,.012]} position={[0,0,.058]} color="#fff0d1" radius={.01}/>
   {Array.from({length:6},(_,i)=><Box key={i} size={[.39,.008,.004]} position={[0,.23-i*.09,.066]} color="#9b9e8b" radius={.002}/>)}
  </>:<><Box size={[.57,.75,.018]} position={[0,0,.06]} color="#75978c" radius={.018}/>
   <Box size={[.34,.19,.009]} position={[0,.12,.073]} color="#f4e4bd" radius={.008}/>
   <TextPanel text="CATATAN" position={[0,.12,.08]} width={.32} height={.13} color="#496557" font="600 Fredoka"/>
  </>}
 </group>;

export const Bill=()=><group position={[.15,1.34,-.10]} rotation={[-Math.PI/2,0,0]}>
 <Box size={[.39,.52,.012]} color="#f9eed5" radius={.01}/>
 <TextPanel text="LISTRIK" position={[0,.13,.009]} width={.34} height={.13} color="#80564b" font="600 Fredoka"/>
 {[-.02,-.09,-.16].map(y=><Box key={y} size={[.27,.015,.005]} position={[0,y,.01]} color="#b49d82" radius={.002}/>)}
</group>;

export const Receipt=({position}:{position:Vec3})=><group position={position} rotation={[-Math.PI/2,0,0]}>
 <Box size={[.34,.46,.012]} color="#f8efd8" radius={.008}/>
 <TextPanel text="LUNAS" position={[0,.07,.009]} width={.30} height={.15} color="#427860" font="600 Fredoka"/>
 {[0,-.07,-.14].map(y=><Box key={y} size={[.24,.012,.005]} position={[0,y,.01]} color="#a7a28e" radius={.002}/>)}
</group>;

export const Banknotes=({position=CASH}:{position?:Vec3})=><group position={position}>
 {[0,1,2].map(i=><Box key={i} size={[.30,.009,.15]} position={[i*.012,i*.011,0]} rotation={[0,i*.08,0]} color={['#91b39c','#b4c8a5','#aac6ad'][i]} radius={.006}/>)}
</group>;

export const Home=({night=false}:{night?:boolean})=><><HomeSet night={night}/><Bill/></>;

export const Shop=({street=false}:{street?:boolean})=><>
 <Box size={[20,.12,18]} position={[0,-.07,-1]} color="#cdbb9e" radius={0}/>
 <Box size={[18,.05,3]} position={[0,.006,3.1]} color="#9aa8ac" radius={0}/>
 <Box size={[18,.11,.13]} position={[0,.035,1.55]} color="#eddbbf" radius={.02}/>
 <Box size={[8,3.6,.18]} position={[0,1.8,-2.65]} color="#a8c6bc" radius={.02}/>
 <Box size={[8,.27,1.25]} position={[0,3.35,-2.11]} color="#bc7865" radius={.04}/>
 <Box size={[3.3,.57,.10]} position={[-.3,3.0,-2.51]} color="#f6e3b9" radius={.04}/>
 <TextPanel text="KONTER HP" position={[-.3,3,-2.45]} width={3.05} height={.45} color="#435d66" font="600 Fredoka"/>
 {[-2.5,2.5].map(x=><Box key={x} size={[.17,2.95,.22]} position={[x,1.475,-1.91]} color="#a77d63" radius={.025}/>)}
 <>
  <Box size={[2.6,1.13,.88]} position={[-.35,.565,-.72]} color="#709a95" radius={.05} castShadow/>
  <Box size={[2.75,.12,.72]} position={[-.35,1.21,-.72]} color="#e3c49c" radius={.04}/>
  <Box size={[2.25,.42,.05]} position={[-.35,.68,-.25]} color="#e9d6ad" radius={.03}/>
  <TextPanel text="JUAL HP • BAYAR TAGIHAN" position={[-.35,.68,-.218]} width={2.0} height={.34} color="#476b68" font="600 Fredoka"/>
  {[-1.45,-1.14,.56,.88].map((x,i)=><Box key={x} size={[.20,.26,.14]} position={[x,1.70,-2.50]} color={['#c49183','#a4a9cc','#e0b97a','#84aaa8'][i]} radius={.02}/>)}
  <Box size={[3.7,.07,.28]} position={[-.3,1.54,-2.48]} color="#9e765b" radius={.015}/>
 </>
 {street&&<>
  <Box size={[1.2,.12,.5]} position={[2.1,.58,-.6]} color="#aa8062" radius={.03}/>
 </>}
</>;

export const Laptop=({playing=false}:{playing?:boolean})=><group position={[.14,1.33,-.70]}>
 <Box size={[.69,.036,.49]} color="#687784" radius={.018}/>
 <Box size={[.61,.008,.26]} position={[0,.022,-.035]} color="#485764" radius={.007}/>
 {Array.from({length:4},(_,r)=>Array.from({length:9},(_,c)=><Box key={r+':'+c} size={[.049,.005,.038]} position={[-.25+c*.062,.029,-.132+r*.058]} color="#9caab1" radius={.003}/>))}
 <Box size={[.18,.006,.085]} position={[0,.024,.17]} color="#a5b1b4" radius={.008}/>
 <group position={[0,.023,-.23]} rotation={[-.17,0,0]}>
  <Box size={[.69,.43,.028]} position={[0,.215,0]} color="#52616c" radius={.016}/>
  <Box size={[.63,.365,.009]} position={[0,.215,.019]} color={playing?'#92c3b0':'#91b3bf'} radius={.009}/>
  {Array.from({length:13},(_,i)=><Box key={i} size={[.018,.025+Math.abs(Math.sin(i*1.72))*.095,.006]} position={[-.255+i*.042,.22,.027]} color="#50798a" radius={.005}/>)}
 </group>
</group>;
