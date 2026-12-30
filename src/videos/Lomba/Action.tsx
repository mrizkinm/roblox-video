import {lerpPosition as mix} from '../../components/CameraRig';
import {localGrip} from '../../components/BazaarCast';
import {Box} from '../../components/Shapes';
import type {Vec3} from '../../episode';
import {ramp,pulse,type DramaPose,lookToward} from '../BrotherDrama/Motion';
import {fluidContact as grip,fluidGesture as gesture,fluidTravel as walk} from '../FluidDramaMotion';
import {CameraGirl,Person,pose,Witnesses} from './Cast';
import {clipAt,clothAt,Machine,navy,Phone,Sketch,Table,Label,Trophy} from './Props';
import {Hall,Office,Workshop} from './Sets';
import type {SceneTime} from './Timing';

const rest:Vec3=[.925,1.232,.402],aim:Vec3=[.532,1.806,.719],switchAt:Vec3=[.08,1.34,.386];
const high:Vec3=[.75,1.94,.48],putClip:Vec3=[1.094,1.294,.58];
function arc(from:Vec3,to:Vec3,u:number,lift=.1){
 const at=mix(from,to,u);at[1]+=Math.sin(Math.PI*u)*lift;return at;
}
const tagAt:Vec3=[.42,1.745,.604];
function packingClip(t:number){
 return arc([.87,1.715,.56],clipAt,ramp(t,38.54,40.46),.025);
}
function tagPosition(p:number){
 const lift=arc(tagAt,[.88,1.69,.24],ramp(p,.32,.61),.13);
 return arc(lift,[1.39,1.142,.63],ramp(p,.61,.92),.035);
}
function bimaPrep(a:DramaPose,{p}:SceneTime){
 const tag=tagPosition(p);
 a.nod=.31*(1-ramp(p,.52,.71));
 a.look=.22-.29*ramp(p,.51,.68);
 a.face=p<.53?'calm':p<.79?'surprised':'smug';
 const turn=ramp(p,.54,.92);
 a.at[0]+=.41*ramp(p,.48,.89);
 a.yaw=.05+.31*turn;
 grip(a,'right',[tag[0]+.17-.22*turn,tag[1]+.08*turn,tag[2]-.06-.09*turn],ramp(p,.06,.31)*(1-ramp(p,.92,1)));
}
function Warning({time}:{time:SceneTime}){
 const {n,p}=time;
 const phase=n===20?p:n>20?1:0;
 const turn=ramp(phase,.54,.92);
 const clip=n===12?packingClip(time.t):clipAt;
 const at:Vec3=n===12?[clip[0]-.226,clip[1]+.15,clip[2]+.094]:tagPosition(phase);
 return <group position={at} rotation={[-Math.PI/2*turn,0,Math.PI/2*turn]}>
  <Box size={[.64,.236,.016]} color="#ffe360" radius={.007}/>
  <Label at={[0,.049,.011]} w={.558} h={.096} ink={navy}>LEPAS KLIP</Label>
  <Label at={[0,-.052,.011]} w={.58} h={.081} ink={navy}>SEBELUM DEMO</Label>
 </group>;
}
// Solve the supporting hand at the same world coordinate as the tool. No frame history.
function operate(a:DramaPose,time:SceneTime){
 const {n,t}=time;
 const r=(start:number,end:number)=>ramp(t,start,end);
 let clip:Vec3|undefined=n===8||n===9||n===27?undefined:n>=34?putClip:clipAt;
 let dropper:Vec3=rest,tilt=1.57,cloth=clothAt;
 const target=(point:Vec3,u=1)=>grip(a,'right',point,u);
 // A short weight transfer brings the shoulder close enough to the tabletop.
 if(n===8||n===12||n===21||n===22||n===33||n===34){
  const side=n===33?r(118.35,119.43):n===34?1-r(120,120.52):0;
  const shift=n===21?r(73,73.9):n===22?1-r(78.45,79):n===33?r(116,116.48):1;
  a.at=[.245+(n===21?.41*(1-r(73,73.42)):0)+side*.184,0,.122*shift];
 }
 if(n===20){
  bimaPrep(a,time);
 }else if(n===12){
  clip=packingClip(t);
  target(clip,1-r(40.6,41.68));a.nod=.31;
 }else if(n===33){
  clip=t<118.37?arc(clipAt,high,r(116.72,117.81)):arc(high,putClip,r(118.37,119.51));
  target(clip,r(116,116.66)*(1-r(119.56,119.98)));a.nod=.29-.22*r(117,118);
 }else if(n===34){
  if(t<120.96){
   const wipe=pulse(t,120.12,120.45,120.57,120.85);
   cloth=arc(clothAt,[.539,1.319,.705],wipe,.04);
   target([cloth[0],cloth[1]+.067,cloth[2]],r(120,120.12));
  }
  if(t>=120.84&&t<121.26)grip(a,'left',switchAt,pulse(t,120.84,121,121.1,121.26));
 }else if(n===21&&t<73.92)grip(a,'left',switchAt,pulse(t,73,73.42,73.59,73.92));
 if(n===8||n===21||n===22||n===34){
  const raise=n===8?r(22,22.92):n===34?r(121.2,121.93):r(74.1,75.44);
  const lower=n===8?r(23.6,25.42):n===34?r(122.59,123.86):r(76.9,78.54);
  const lift=raise*(1-lower);
  dropper=arc(rest,aim,lift,.117);tilt=1.57*(1-lift);
  if(n===8||n===34&&t>=120.96||n===21&&t>=73.92||n===22){
   const hold=n===21?r(73.92,74.1):n===34?r(120.96,121.2):1;
   target(dropper,hold*(1-(n===22?r(78.54,79):0)));
  }
  if(n===22)grip(a,'left',switchAt,pulse(t,77.08,77.44,77.62,78.23));
 }
 return <Machine time={time} clip={clip} dropper={dropper} tilt={tilt} cloth={cloth}/>;
}

export function AtHome({time}:{time:SceneTime}){
 const {n,p,t}=time;
 const r=(u:number,v:number)=>ramp(p,u,v);
 const d=pose(n===8||n===12?.248:-.63,0,.12,n===8&&p>.55?'happy':'calm');
 const b=pose(.72,0,-.29,'calm');
 d.nod=.17;b.nod=.14;
 if(n===6){
  grip(d,'right',[-.37,1.57,.52],.88+.08*Math.sin(t*6));
  grip(b,'left',[.02,1.72,.42],r(.03,.38));b.look=-.34;
 }else if(n===7){
  d.at=[-.65,0,.023];d.yaw=-.21;
  const pen=grip(d,'left',[-1.28+.31*r(.24,.59),1.35,.48+.045*Math.sin(t*12)]);
  d.left={...d.left!,item:<Box size={[.046,.292,.046]} color="#7c30c3"/>};
  d.nod=.42;d.look=pen[0]<-1?-.19:.06;
 }else if(n===8){
  b.at=[1.39,0,-.14];b.yaw=-.44;b.face=p>.59?'happy':'worried';d.nod=.37-.272*r(.39,.76);
 }else if(n===9){
  grip(d,'left',[-1.27,1.804,.52],pulse(p,0,.22,.31,.55));
  d.nod=.17-.09*pulse(p,.55,.68,.74,.88);lookToward(d,b.at,r(.26,.49));lookToward(b,d.at);
  gesture(b,'right',[.68,1.57,.34],pulse(p,.12,.32,.65,.94),true);
 }else if(n>=10&&n<=12){
  b.at=[2.71,0,-.245];b.yaw=.05;b.face=n===10&&p<.24?'calm':n===11&&p>.72?'smug':'worried';
  b.nod=.21+.14*r(.17,.51);
  if(n===10)localGrip(b,'left',[-.33,1.66,.41],<Phone/>);
  else grip(b,'right',[3,1.27,.275],.87+.10*Math.sin(t*9));
 }else if(n===27){
  b.look=-.41;b.nod=.18-.16*r(.28,.53);
  gesture(b,'left',[-.64,1.52,.48],pulse(p,.016,.18,.55,.87),true);
  d.look=.53*r(.37,.72);d.nod=.135-.12*r(.4,.67);
  grip(d,'right',[-.28,1.588,.56]);
 }
 const tool=n===8||n===12?operate(d,time):null;
 return <>
  <Workshop time={time}/>
  {n===12&&<Warning time={time}/>}
  {n===7?<Sketch at={[-.97,1.158,.59]} count={p<.22?0:p<.6?1:2}/>:
   tool??<Machine time={time} dropper={rest} tilt={1.57}/>}
  <Person name="Dimas" time={time} a={d} home/>
  <Person name="Bima" time={time} a={b} home seed={3}/>
 </>;
}

export function Appeal({time}:{time:SceneTime}){
 const {p,n}=time,r=(u:number,v:number)=>ramp(p,u,v);
 const d=pose(-1.52,.44,1.12,'worried'),b=pose(1.56,.46,-1.02,'smug');
 const teacher=pose(0,-.352,-.37,'calm',1.01);
 if(n===13){
  walk(d,[-2.51,0,-1.38],[-1.52,0,.44],p,.02,.51,.41,1.12);
  walk(b,[1.97,0,-1.81],[1.56,0,.46],p,.14,.8,-.25,-1.02);
  localGrip(d,'left',[-.18,1.46,.43]);
  gesture(d,'right',[.38,1.49,.56],r(.55,.81),true);
 }
 const cup:Vec3=[1.02,1.534,.48];
 const lowering=n<15?0:n===15?r(.14,.74):1;
 const handCup=localGrip(b,'left',[-.28,1.69,.43]);
 const prize=arc([handCup[0]-.098,handCup[1]-.03,handCup[2]+.134],cup,lowering,.04);
 if(n===14){
  localGrip(b,'right',[.16,1.66,.5],<Phone/>);
  d.face='angry';d.tilt=.09;teacher.nod=.14;teacher.look=.48;
 }else if(n>=15){
  b.face='worried';teacher.look=.28;
  if(n===15){
   grip(b,'left',[prize[0]+.092,prize[1]+.048,prize[2]-.114],1-r(.74,.93));
   gesture(teacher,'left',[-.62,1.76,.26],pulse(p,.09,.36,.58,.91));teacher.face='worried';
  }else{
   localGrip(d,'left',[-.24,1.59,.47],<Phone/>);d.nod=.24;teacher.nod=.24;
   if(n===16){d.face=p>.44?'surprised':'sad';teacher.look=-.28;}
   else if(n===18){
    d.face='calm';d.nod=.12*pulse(p,.64,.79,.83,.96);
    teacher.look=-.29;teacher.nod=.12*pulse(p,.02,.19,.25,.43);
    gesture(teacher,'left',[-.58,1.55,.47],pulse(p,.32,.54,.74,.97));
   }else{
    walk(b,[1.56,0,.46],[2.49,0,-2.41],p,.21,.95,-1.02,3.1);b.left=undefined;
    d.nod=.23-.24*r(.09,.43);teacher.nod=.16+.13*pulse(p,.51,.68,.73,.86)-.14*r(.75,.92);
    teacher.look=-.36;d.face=p>.76?'calm':'worried';
   }
  }
 }
 return <>
  <Office time={time}/>
  <Trophy at={prize}/>
  {n===13&&p<.62?<group position={d.at} rotation={[0,d.yaw,0]}>
   <group position={[.27,1.32,.43]} rotation={[1.23,0,0]}><Sketch at={[0,0,0]}/></group>
  </group>:<Sketch at={[-.69,1.217,.45]}/>}
  <CameraGirl time={time} at={[-1.58,0,-1.54]} yaw={.62}/>
  <Person name="Bu Sari" a={teacher} time={time} seed={5}/>
  <Person name="Dimas" a={d} time={time}/>
  {n!==18&&<Person name="Bima" a={b} time={time} seed={3}/>}
 </>;
}

function Photo({time}:{time:SceneTime}){
 const {n,p,t}=time,opening=n<6;
 const r=(u:number,v:number)=>ramp(p,u,v);
 const away=opening?n===1?r(.24,.54):1:n===37?1:n===38?1-r(.05,.44):0;
 const d=pose(-.711,0,.045,opening?'sad':'calm'),b=pose(.711,0,-.045,opening?'smug':'calm');
 const prize:Vec3=n===37?arc([1.346,1.55,.58],[.389,1.642,.466],ramp(t,134.09,134.8),.07):[away*.389,1.587+.055*away,.466];
 const usher=pose(1.427,.598,-.69,'happy',.91);
 if(n===37){
  usher.at[0]+=.9*(1-ramp(t,134.09,134.8));
  grip(usher,'left',[prize[0]+.199,prize[1]-.245,prize[2]+.093]);
 }
 if(n===38){
  walk(usher,[1.427,0,.598],[2.85,0,1.139],p,.24,.64,-.69,1.57);
  grip(usher,'left',[.588,1.397,.559],1-r(.01,.12));
 }
 grip(b,'left',[prize[0]+.319,prize[1]+.054,prize[2]],n===37?ramp(t,134.39,134.82):1);
 if(n===1){
  d.face=p<.28?'happy':p<.64?'panic':'worried';d.look=.53*r(.26,.52);
  b.look=-.51*r(0,.18);b.tilt=-.097*r(.2,.53);
  grip(d,'right',[-.319,1.638,.461],pulse(p,0,.25,.55,.97));d.lean=-.055*r(.31,.5);
  gesture(b,'right',[.39,1.93,.38],pulse(p,.26,.4,.65,.93));
 }else if(n===2||n===3||n===4){
  d.yaw=.74;d.look=.42;d.face=n===3?'angry':'worried';d.nod=n===4?.206*r(.36,.86):-.039;
  b.look=-.55;b.nod=-.092;b.tilt=.071;
  if(n===3)gesture(d,'left',[-.43,1.33,.559],pulse(p,0,.23,.67,.98),true);
 }else if(n===5){
  walk(d,[-.711,0,0],[-2.51,0,0],p,.21,.88,.74,-1.57);d.nod=.23;d.face='sad';b.face='happy';
 }else{
  if(n===38)gesture(b,'right',[.26,1.76,.34],pulse(p,.01,.15,.26,.48));
  const join=n===37?0:n===38?r(.28,.6):1;
  grip(d,'right',[-.319,1.641,.466],join);
  d.face=t>137.83?'happy':'calm';b.face=t>138.04?'happy':'worried';
  b.look=-.438*(1-join);d.look=.421*(1-join);b.nod=.157*pulse(t,136.57,137,137.2,137.73);
 }
 return <>
  <Person name="Dimas" time={time} a={d}/><Person name="Bima" time={time} a={b} seed={3}/>
  <Trophy at={prize}/>
  {(n===37||n===38)&&<Person name="panitia" a={usher} time={time} seed={8}/>}
  <group position={[0,0,.74]} scale={.76}>
   <Table at={[0,0,.679]} width={3.4}/>
   {opening&&<Warning time={time}/>}
   <Machine time={time} clip={opening?clipAt:putClip} dropper={rest} tilt={1.57}/>
   <Box size={[1.91,.468,.054]} position={[0,.743,1.19]} color={navy}/>
   <Label at={[0,.75,1.225]} w={1.73} h={.281}>JEMURAN OTOMATIS</Label>
  </group>
 </>;
}

function Audience({time}:{time:SceneTime}){
 const {n,p}=time;
 const j=pose(.68,4.21,3.17,'calm',1,-.43);j.seated=true;
 j.nod=n===23?.18-.152*ramp(p,.14,.65):.075;
 if(n===23)gesture(j,'left',[-.451,1.676,.462],pulse(p,0,.26,.57,.91),true);
 if(n===29){
  j.look=-.34*(1-ramp(p,.29,.54));j.nod=.29*(1-ramp(p,.28,.55));
  gesture(j,'left',[-.55,1.37,.51],pulse(p,.04,.19,.48,.76),true);
 }
 if(n===26)j.nod=.18*pulse(p,.42,.56,.6,.78);
 return <>
  <Witnesses time={time}/>
  {[-2.15,-.43,.68,1.85].map(x=><group key={x} position={[x,0,x===-2.15?4.78:4.21]}>
    <Box size={[.78,.11,.66]} position={[0,.181,0]} color="#375883"/>
    <Box size={[.78,.71,.099]} position={[0,.502,.334]} color="#375883"/>
    {[-1,1].map(k=><Box key={k} size={[.069,.63,.53]} position={[k*.296,-.133,0]} color="#405470"/>)}
  </group>)}
  <Person name="Pak Arif" a={j} seed={6} time={time}/>
  {[-.43,1.85].map((x,i)=><Person key={x} name={i?'Bu Sari':'panitia'} a={{...pose(x,4.21,Math.PI,'calm',.98,-.43),seated:true}} seed={4+i} time={time}/>)}
  <Table at={[.68,-.43,3.59]} width={3.55} height={1.11} depth={.73}/>
  <Box size={[.722,.269,.031]} position={[.67,.827,3.345]} color={navy}/>
  <group position={[.67,.827,3.314]} rotation={[0,Math.PI,0]}><Label at={[0,0,0]} w={.626} h={.24}>JURI</Label></group>
  <Sketch at={[1.36,.707,3.59]}/>
  <Box size={[.54,.014,.58]} position={[.154,.69,3.59]} color="#fff9df"/>
  <group position={[.154,.701,3.59]} rotation={[-Math.PI/2,0,Math.PI]}>
   <Label at={[0,0,0]} w={.49} h={.14} ink={navy}>07 • BIMA</Label>
  </group>
 </>;
}

export function OnStage({time}:{time:SceneTime}){
 const {n,p,t}=time;
 const reaction=n===4&&t>10.94||n===28&&t>100.05||n===35&&t<125.74;
 if(reaction)return <><Hall time={time}/><Witnesses time={time}/></>;
 if(n===5&&p<.32)return <><Hall time={time}/><CameraGirl time={time} at={[0,-.43,3.91]} yaw={Math.PI}/><Witnesses time={time}/></>;
 if(n<=5||n>=37)return <><Hall time={time}/><Photo time={time}/></>;
 const d=pose(-2.15,4.78,Math.PI-.38,'worried',.91,-.43),b=pose(.245,0,.05,'smug');
 d.seated=true;
 if(n>=25&&n<=31){
  d.face=n===25&&p<.61?'surprised':'calm';d.look=-.2;d.nod=.091-.21*ramp(p,.34,.6);
  const rise=n===25?ramp(p,.45,.7):1;
  d.seated=rise<1;d.seatAmount=1-rise;
  d.at[2]-=.38*rise+.51*(n===25?ramp(p,.68,.99):1);
  d.lean=.12*pulse(p,.25,.43,.49,.69)*(n===25?1:0);
 }
 if(n===21){
  b.nod=.28*ramp(p,.32,.76);
  b.yaw=.05+.31*(1-ramp(p,0,.25));
 }
 if(n>=22){b.nod=.23;b.face=t<76.72?'calm':'panic';}
 if(n===24||n===25){b.look=-.501*ramp(t,82.58,83.72);b.nod=.31-.36*ramp(t,82,83.51);
  gesture(b,'left',[-.69,1.53,.395],pulse(t,83,84,86,88),true);}
 if(n===28){
  b.nod=.15*(1-ramp(p,.1,.27));b.face=p<.16?'panic':'worried';
  b.look=-.36+.5*ramp(p,.12,.33);
  gesture(b,'right',[.59,1.63,.37],pulse(p,.09,.28,.41,.66));
 }
 if(n===30||n===31){
  b.face=t<105.6?'worried':'sad';
  b.look=.38-.45*ramp(t,105.15,105.68)-.41*ramp(t,108.67,109.43);
  b.nod=.32*pulse(t,105.21,105.83,106.12,107.27)+.18*pulse(t,109,109.51,109.81,110.6);
  b.lean=.07*pulse(t,109.18,109.63,110,110.66);
  if(n===30)gesture(b,'right',[.22,1.59,.36],pulse(p,.26,.45,.74,.95));
  else gesture(b,'left',[-.52,1.42,.41],pulse(p,.34,.58,.78,.99));
 }
 if(n>=32){
  d.seated=false;d.face='calm';b.face='worried';b.look=-.476;
  walk(b,[.245,0,0],[1.52,0,-.069],t,112.33,114.07,.05,-.57);
  if(t<113.48){
   walk(d,[-2.15,-.43,3.89],[-2.15,0,1.91],t,112,113.46,Math.PI,Math.PI);
   d.at[1]=-.43+.18*ramp(t,112.63,112.86)+.17*ramp(t,112.9,113.13)+.08*ramp(t,113.18,113.38);
  }else if(t<114.33)walk(d,[-2.15,0,1.91],[-2.15,0,0],t,113.48,114.32,Math.PI,Math.PI/2);
  else walk(d,[-2.15,0,0],[.245,0,0],t,114.55,115.78,Math.PI,0);
  if(n===34)d.face=p>.77?'happy':'calm';
  if(n===35||n===36){
   b.face='sad';b.nod=.207-.135*ramp(t,124.56,125.45)+.153*pulse(t,126.66,127,127.25,127.7);
   d.look=.52*(1-ramp(t,128.75,129.74));d.nod=.044;
   if(n===35){
    d.face='happy';d.look=-.44+.48*ramp(p,.58,.87);
    d.nod=.15*pulse(p,.62,.76,.8,.96);d.tilt=-.073;
   }
   if(n===36)gesture(d,'left',[-.68,1.436,.44],pulse(p,.44,.51,.72,.87),true);
  }
 }
 const demo=operate(n>=32?d:b,time);
 const showAudience=[19,23,25,26,29].includes(n)||n===36&&t<129.75;
 return <>
  <Hall time={time}/>
  <Table at={[0,0,.774]} width={3.16} depth={1.016}/>
  <Box size={[2.75,.71,.085]} position={[0,.595,1.277]} color={navy}/>
  <Label at={[0,.764,1.334]} w={1.46} h={.224} ink="#ffd34e">STAN 07</Label>
  <Label at={[0,.476,1.334]} w={2.57} h={.307}>JEMURAN OTOMATIS</Label>
  {demo}
  {n>=19&&<Warning time={time}/>}
  <Box size={[.039,.65,.04]} position={[1.015,1.35,.373]} color={navy}/>
  <Box size={[.109,.243,.114]} position={[1.006,1.665,.39]} rotation={[0,0,.37]} color="#383952"/>
  <Person name="Bima" a={b} time={time} seed={3}/>
  {(showAudience||n>=32)&&<Person name="Dimas" a={d} time={time}/>}
  {showAudience&&<Audience time={time}/>}
  {n===19&&<CameraGirl time={time} at={[3.17,-.43,3.47]} yaw={-2.6}/>}
  <Trophy at={[2.68,1.532,.28]}/>
 </>;
}
