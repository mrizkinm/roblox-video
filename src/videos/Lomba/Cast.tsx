import {createContext,useContext} from 'react';
import type {Face,Vec3} from '../../episode';
import {createBazaarFaces,type Look} from '../../components/BazaarPeople';
import {dimasLook,localGrip} from '../../components/BazaarCast';
import {Box} from '../../components/Shapes';
import {DramaPerson} from '../BrotherDrama/Actor';
import {ramp,speech,type DramaPose} from '../BrotherDrama/Motion';
import {fluidGesture} from '../FluidDramaMotion';
import {Label,gold,navy} from './Props';
import type {SceneTime} from './Timing';

const uniform:Look={...dimasLook,top:'#fffaf1',trim:'#acb9cb',bottoms:'#394e82'};
const plain:Look={...uniform,style:'plain',hair:'#302332',shoes:'#373549'};
const cast={
 Dimas:uniform,Bima:{...plain,hair:'#251923',skin:'#c8865e'},
 'Pak Arif':{...plain,top:'#296893',trim:'#427aa2',skin:'#c38761',bottoms:'#2f394d'},
 'Bu Sari':{...plain,top:'#277565',bottoms:'#373f55',hair:'#362333'},
 Lala:{...plain,top:'#ffc748',hair:'#54312a'},
 murid:plain,panitia:{...plain,top:'#6796a7',bottoms:'#393948'}
};
export type Role=keyof typeof cast;
export function pose(x:number,z:number,yaw=0,face:Face='calm',scale=.91,y=0):DramaPose{
 return {at:[x,y,z],yaw,scale,face,expressiveMouth:true};
}
export const Faces=createContext<ReturnType<typeof createBazaarFaces>|null>(null);
export function Person({name,a,time,seed=0,extra=false,home=false}:{name:Role;a:DramaPose;time:SceneTime;seed?:number;extra?:boolean;home?:boolean}){
 const faces=useContext(Faces)!;
 const {t,cue}=time;
 const actor={...a};
 if(cue&&(name===cue.speaker||name==='Bima'&&cue.speaker==='Bima · rekaman')){
  speech(actor,(t-cue.start)/(cue.end-cue.start),t,seed,.92,ramp(t,cue.start,cue.start+.11)*(1-ramp(t,cue.end-.17,cue.end)));
 }
 const school=!home&&['Dimas','Bima','murid'].includes(name);
 let look:Look=cast[name];
 if(home)look=name==='Dimas'?dimasLook:{...plain,top:'#f18d4b',bottoms:'#495a70'};
 if(name==='murid')look={...plain,hair:['#473134','#332134','#663d34'][seed%3],skin:['#ce8861','#eab085','#b87550'][seed%3]};
 const pass=['Lala','Bu Sari','panitia'].includes(name);
 const accessories={
  head:name==='Bima'?<group>
   <Box size={[.68,.32,.36]} position={[.09,.46,.16]} rotation={[.24,0,.25]} radius={.10} color={look.hair}/>
   <Box size={[.36,.25,.33]} position={[-.25,.378,.19]} rotation={[.08,0,-.18]} radius={.085} color={look.hair}/>
  </group>:name==='Pak Arif'?<>
   {[-1,1].map(i=><group key={i} position={[i*.159,.074,.394]}>
    {[-1,1].map(k=><group key={k}><Box size={[.286,.021,.019]} position={[0,k*.104,0]} color={navy}/><Box size={[.021,.212,.019]} position={[k*.132,0,0]} color={navy}/></group>)}
   </group>)}
   <Box size={[.057,.024,.026]} position={[0,.097,.397]} color={navy}/>
  </>:name==='Lala'?<Box size={[.42,.58,.48]} radius={.19} color={look.hair} position={[.13,.36,-.45]}/>:undefined,
  chest:name==='Dimas'&&school?<Box size={[.046,.199,.046]} color="#782baf" position={[-.235,1.636,.29]} rotation={[0,0,.16]}/>:
   pass?<><Box size={[.042,.436,.03]} position={[0,1.70,.26]} color="#fff3ca"/>
    <Box size={[.29,.18,.032]} position={[0,1.44,.266]} color={navy}/><Label at={[0,1.44,.286]} w={.256} h={.11}>{name==='Lala'?'PERS':'PANITIA'}</Label></>:
    name==='Pak Arif'?<>{Array.from({length:12},(_,i)=><Box key={i} size={[.083,.083,.018]} rotation={[0,0,.78]} position={[(i%4-1.5)*.168,1.348+Math.floor(i/4)*.215,.252]} color={i%3===0?'#edb467':'#6aaac0'}/>)}</>:undefined,
  wrist:name==='Bima'?<><Box size={[.213,.096,.215]} color="#ff7c22"/><Box size={[.117,.099,.05]} position={[0,0,.105]} color={navy}/></>:undefined
 };
 return <DramaPerson pose={actor} faces={faces} look={look} schoolUniform={school} time={t} seed={seed} background={extra} longHair={name==='Bu Sari'||name==='Lala'||name==='murid'&&seed%3===1} accessories={accessories}/>;
}
export function CameraGirl({time,at,yaw}:{time:SceneTime;at:Vec3;yaw:number}){
 const a=pose(at[0],at[2],yaw,'calm',.89,at[1]);
 const ready=time.n<=5||time.n>=37;
 a.nod=ready?.02:.19;
 const lift=ready?1.99:1.42;
 localGrip(a,'right',[.21,lift,.525],<group position={[-.21,.029,0]}>
  <Box size={[.49,.293,.173]} color="#23304b"/><Box size={[.208,.079,.14]} position={[0,.171,0]} color="#222940"/>
  <mesh rotation={[1.57,0,0]} position={[0,0,.15]}><cylinderGeometry args={[.136,.13,.189,16]}/><meshStandardMaterial color="#151d2a"/></mesh>
  <Box size={[.136,.135,.029]} radius={.06} position={[0,0,.242]} color="#4594aa"/>
 </group>);
 localGrip(a,'left',[-.2,lift,.51]);
 return <Person name="Lala" a={a} time={time} seed={9}/>;
}

export function Witnesses({time}:{time:SceneTime}){
 const {t,n,p}=time;
 return <>
 {Array.from({length:12},(_,i)=>{
  const front=i<2,react=(n===4||n===25||n===28)?ramp(p,.16+i*.07,.45+i*.07):0;
  const z=front?4.83:6.25+Math.floor((i-2)/5)*1.19;
  const x=front?-3.27-i*1.04:((i-2)%5-2)*1.46+.19;
  const a=pose(x,z,Math.PI+x*.115,n===4&&i===0?'happy':n===25||n===28?'surprised':n>=34?'happy':'calm',.87,-.43);
  a.seated=true;a.look=Math.sin(t*1.3+i)*.092-react*.44;
  a.tilt=.048*Math.sin(t*2+i)+react*.12;
  if(front&&n===4&&i===1)fluidGesture(a,'left',[-.72,1.52,.25],react);
  if(n>=34||n===1)for(const side of [-1,1])localGrip(a,side>0?'right':'left',[side*(.094+.17*Math.abs(Math.sin(t*10+i))),1.63,.47]);
  return <group key={i}>
   <Box size={[.82,.108,.69]} position={[x,.179,z]} color="#39628c"/>
   <Box size={[.82,.72,.095]} position={[x,.52,z+.32]} color="#39628c"/>
   {[-1,1].map(k=><Box key={k} size={[.075,.62,.47]} position={[x+.29*k,-.13,z]} color="#385582"/>)}
   <Person name="murid" a={a} seed={i+10} time={time} extra={!front&&n<34&&n!==1}/>
  </group>;
 })}
 </>;
}
