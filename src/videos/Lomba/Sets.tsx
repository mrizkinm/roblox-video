import {Box} from '../../components/Shapes';
import {PottedPlant,NoticeBoard} from '../UangKas/SetDetails';
import {Label,Table,navy,gold,aqua,cream,coral,Laptop,Phone} from './Props';
import type {SceneTime} from './Timing';
import {Person,pose} from './Cast';
import type {Vec3} from '../../episode';

const range=(n:number)=>Array.from({length:n},(_,i)=>i);
export function Lighting({time}:{time:SceneTime}){
 const home=time.n===27||time.n>=6&&time.n<=12;
 return <>
  <color attach="background" args={[home?'#283552':'#b8dcf5']}/>
  <hemisphereLight args={['#fffbf3','#ddcaca',1.66]}/>
  <directionalLight color={home?'#ffcf96':time.t>66?'#fff1d3':'#ffe0ae'} intensity={1.86} position={[-4,7,4]} castShadow
   shadow-mapSize={[1024,1024]} shadow-normalBias={.018} shadow-camera-left={-5} shadow-camera-right={5} shadow-camera-top={5} shadow-camera-bottom={-5}/>
  <directionalLight position={[3,3,-4]} color="#b1e3ff" intensity={1.12}/>
  <pointLight position={[1.7,3.25,1.54]} color={home?'#ffbe6c':'#ffecd3'} intensity={home?6:2.5} distance={6}/>
 </>;
}
function Window({at,night=false,t}:{at:Vec3;night?:boolean;t:number}){
 return <group position={at}>
  <Box size={[2.98,2.69,.16]} color={cream}/>
  <Box size={[2.8,2.5,.06]} position={[0,0,.099]} color={night?'#234374':'#83cdf2'} glow={.36}/>
  {range(6).map(i=><Box key={i} size={[.488,.52+.23*(i%3),.048]} position={[(i-2.5)*.45,-.96+i%3*.09,.151]} color={night?'#202952':i%2?'#6fa36c':'#3d9586'} radius={.13}/>)}
  {range(4).map(i=><Box key={i} size={night?[.045,.045,.018]:[.51,.178,.036]} position={[(i-1.5)*.58+.17*Math.sin(t*.26+i),.44+Math.sin(i*4)*.29,.153]} color="#fff5d7" radius={.072} glow={.48}/>)}
  <Box size={[.078,2.58,.07]} position={[0,0,.19]} color={cream}/>
  <Box size={[2.86,.067,.077]} position={[0,.08,.19]} color={cream}/>
 </group>;
}
function Floor({wood=false}:{wood?:boolean}){
 return <>
  <Box size={[23,.1,24]} position={[0,-.482,2]} color="#d6c9b7" radius={0}/>
  <Box size={[19,.42,8.7]} position={[0,-.214,-2.25]} color={wood?'#af7651':'#dca575'} radius={0}/>
  {range(14).map(i=><Box key={i} size={[18,.012,.012]} position={[0,0,2-i*.59]} color="#bd8a63" radius={0}/>)}
 </>;
}
function Books({at}:{at:Vec3}){
 return <group position={at}>
  {range(6).map(i=><Box key={i} size={[.127,.373+i%3*.074,.29]} position={[i*.134,.196+i%3*.037,0]} color={[aqua,coral,gold,navy,'#bfa1e6',cream][i]} radius={.012}/>)}
 </group>;
}
function Screen({time}:{time:SceneTime}){
 const first=time.n<=5||time.n===37&&time.p<.22,final=time.t>=132.65;
 return <group position={[0,time.n>=38?3.61:3.16,-1.8]}>
  <Box size={[4.99,1.875,.145]} color="#101d40" radius={.118}/>
  <Box size={[4.86,1.744,.058]} position={[0,0,.091]} color="#213586" glow={.28} radius={.072}/>
  {[-1,1].map(k=><group key={k} position={[k*1.96,0,.142]}>
   {[0,1,2].map(i=><Box key={i} size={[.12,.12,.03]} position={[.13*Math.sin(i*4),i*.48-.48,0]} color={i===1?gold:'#58e4df'} rotation={[0,0,i*.45]} glow={.56}/>)}
  </group>)}
  <Box size={[2.31,.356,.042]} position={[0,.485,.152]} color={gold} glow={.39} radius={.09}/>
  <Label at={[0,.487,.186]} w={2.17} h={.34} ink="#242550">{first||final?'VIDEO FAVORIT • 07':'DEMO JURI • 07'}</Label>
  {final?<><Label at={[0,.036,.166]} w={3.36} h={.522}>DIMAS  ·  MESIN</Label>
   <Label at={[0,-.414,.166]} w={3.36} h={.521} ink="#87fff1">BIMA  ·  MAKET</Label></>:
   <Label at={[0,-.141,.161]} w={3.51} h={first?.955:.684}>{first?'BIMA':'DEMO FINAL'}</Label>}
 </group>;
}
export function Hall({time}:{time:SceneTime}){
 return <>
  <Floor/>
  <Box size={[19,8,.15]} position={[0,3.4,-4]} color="#f7dfb0"/>
  <Box size={[19,2.33,.16]} position={[0,.73,-3.86]} color="#82c6bb"/>
  {range(23).map(i=><Box key={i} size={[.371,6.4,.26]} position={[(i-11)*.328,2.96,-2.84+.11*(i%2)]} color={i%2?'#2f4581':'#324e90'} radius={.118}/>)}
  {[-1,1].map(k=><group key={k}>
   <Window at={[k*5.59,2.36,-3.7]} t={time.t}/>
   {range(4).map(i=><Box key={i} size={[.285,5.97,.36]} position={[k*(2.53+i*.24),2.92,-2.27+.12*Math.sin(i*2)]} color={i%2?'#b43449':'#e75254'} radius={.125}/>)}
   <Box size={[.97,.147,.49]} position={[k*2.89,1.93,-2.14]} color={gold}/>
   <PottedPlant at={[k*2.97,0,-1.18]}/>
   <Table at={[k*4.4,0,-.66]} width={2.12}/>
   <Box size={[1.98,.94,.074]} position={[k*4.4,1.69,-1.08]} color={aqua}/>
   <Label at={[k*4.4,1.73,-1.03]} w={1.81} h={.53}>{k<0?'STAN  06':'STAN  08'}</Label>
   <Person name="murid" time={time} a={pose(k*4.99,.24,-k*.66,'calm')} seed={k+6} extra/>
   <group position={[k*4.06,1.52,-.52]}>
    <Box size={[.073,.8,.074]} color={navy}/>
    <group rotation={[0,0,time.t*.75]} position={[0,.31,.1]}>
     {[0,1,2,3].map(i=><group key={i} rotation={[0,0,i*1.57]}><Box size={[.133,.375,.059]} position={[0,.225,0]} color={i%2?gold:coral}/></group>)}
    </group>
   </group>
  </group>)}
  {time.n===1?<group position={[0,3.18,-1.8]}>
   <Box size={[5,1.75,.14]} color="#24387c"/>
   <Label at={[0,-.126,.089]} w={2.1} h={.37} ink="#8bfff0">★   STAN 07   ★</Label>
  </group>:<Screen time={time}/>}
  <group position={[0,time.n>=38?.42:0,0]}>
  {range(15).map(i=><group key={i} position={[(i-7)*.49,4.38+(i-7)**2*.009,-1.81]} rotation={[0,0,Math.PI]}>
    <mesh><coneGeometry args={[.199,.315,4]}/><meshStandardMaterial color={[gold,coral,'#6fe4cb'][i%3]}/></mesh>
  </group>)}
  </group>
  <Box size={[1.28,.19,.42]} position={[-2.13,-.331,2.65]} color="#ad734b"/>
  <Box size={[1.28,.303,.391]} position={[-2.13,-.199,2.282]} color="#c58456"/>
  <Box size={[1.49,.21,.2]} position={[0,.006,-1.81]} color="#233453"/>
  <Table at={[2.68,0,.3]} width={1.06} depth={.75}/>
  <Box size={[1,.62,.07]} position={[2.68,.711,.68]} color={navy}/>
  <Label at={[2.68,.716,.725]} w={.91} h={.238}>PANITIA</Label>
  <Table at={[-3.55,0,.37]} width={1.56}/>
  <Laptop at={[-3.55,1.13,.37]} yaw={Math.PI}/>
  <Person name="panitia" a={pose(-3.54,-.35,.16,'calm',.95)} time={time} seed={15}/>
  <Box size={[1.69,.9,.093]} position={[-2.84,1.45,-1.24]} color={navy}/>
  <Label at={[-2.84,1.62,-1.175]} w={1.55} h={.218}>JUMAT · VIDEO</Label>
  <Label at={[-2.84,1.295,-1.175]} w={1.55} h={.218} ink="#ffda71">SABTU · DEMO</Label>
  <group position={[0,0,2.23]}>
  <Box size={[19,8,.15]} position={[0,3.4,9.76]} color="#f3d9b7"/>
  <Box size={[19,2.41,.18]} position={[0,.62,9.62]} color="#67adaa"/>
  {[-5.2,-1.73,1.73,5.2].map(x=><group key={x} rotation={[0,Math.PI,0]}><Window at={[x,2.68,-9.46]} t={time.t}/></group>)}
  </group>
 </>;
}

export function Workshop({time}:{time:SceneTime}){
 return <>
  <Floor wood/>
  <Box size={[14,7,.18]} position={[0,3,-2.63]} color="#eead71"/>
  <Box size={[14,1.41,.16]} position={[0,.68,-2.46]} color="#8a554b"/>
  <Window at={[-.48,2.58,-2.44]} t={time.t} night/>
  <NoticeBoard at={[2.78,2.37,-2.45]}/>
  <PottedPlant at={[1.61,0,-1.85]}/>
  {range(4).map(i=><group key={i} position={[-2.62,.64+i*.78,-2.12]}>
   <Box size={[1.35,.085,.51]} color="#954639"/>
   <Books at={[-.45,.042,0]}/>
  </group>)}
  <Table at={[2.84,0,.42]} width={1.83}/>
  <Laptop at={[2.85,1.13,.47]} yaw={Math.PI-.34}/>
  <Box size={[.37,.23,.32]} position={[2.24,1.25,.49]} color="#66b1ab"/>
  <Box size={[.07,1.48,.07]} position={[-1.62,1.841,.41]} color="#36506b"/>
  <mesh position={[-1.62,2.56,.41]}><cylinderGeometry args={[.17,.32,.33,12]}/><meshStandardMaterial color={gold} emissive="#d67827" emissiveIntensity={.54}/></mesh>
  <pointLight position={[-1.62,2.33,.41]} intensity={2.4} color="#ffac50" distance={3.34}/>
  <Table at={[0,0,.751]} width={3.72} depth={1.04}/>
  {time.n!==27&&<group position={[-1.38,1.13,1.17]}>
   {[-1,1].map(k=><Box key={k} size={[.034,.72,.034]} position={[.088*k,.336,0]} rotation={[0,0,k*.25]} color={navy}/>)}
   <group position={[0,.76,0]} rotation={[0,Math.PI,1.57]}><Phone/></group>
   <Box size={[.065,.051,.021]} position={[-.111,.81,.03]} color="#222035"/>
  </group>}
 </>;
}
export function Office({time}:{time:SceneTime}){
 return <>
  <Floor/>
  <Box size={[14,7,.154]} position={[0,3,-3.41]} color="#f3d4a1"/>
  <Box size={[14,1.6,.15]} position={[0,.8,-3.26]} color="#589495"/>
  <Window at={[-2.45,2.44,-3.24]} t={time.t}/>
  <NoticeBoard at={[.03,2.11,-3.11]}/>
  <Box size={[2.18,3.46,.14]} position={[2.59,1.73,-3.075]} color="#423e68"/>
  {[-1,1].map(i=><Box key={i} size={[.19,3.63,.45]} color="#9d5942" position={[2.59+1.1*i,1.81,-2.88]}/>)}
  <Box size={[1.76,.49,.101]} position={[2.59,2.96,-2.95]} color={navy}/>
  <Label at={[2.59,2.96,-2.88]} w={1.57} h={.375}>AULA</Label>
  <Person name="murid" a={pose(2.76+.22*Math.sin(time.t),-2.55,-.54)} time={time} seed={8} extra/>
  <Table at={[0,0,.474]} width={2.28} depth={.99}/>
  <Box size={[1.79,.577,.047]} position={[0,.745,.99]} color={aqua}/>
  <Label at={[0,.751,1.021]} w={1.64} h={.35}>PANITIA</Label>
  <Laptop at={[.26,1.13,.46]} yaw={-2.38}/>
  <group position={[.355,1.13,.831]} scale={.56}><Books at={[0,0,0]}/></group>
  <Box size={[.51,.048,.42]} position={[-.71,1.159,.36]} color={coral}/>
  <PottedPlant at={[-2.51,0,-1.31]}/>
  <Box size={[1.47,.8,.049]} position={[1.52,2.34,-1.87]} color={navy}/>
  <Label at={[1.52,2.46,-1.832]} w={1.23} h={.29} ink={gold}>SABTU</Label>
  <Label at={[1.52,2.145,-1.832]} w={1.38} h={.273}>DEMO FINAL</Label>
 </>;
}
