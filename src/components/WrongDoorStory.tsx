import {useEffect, useMemo} from 'react';
import {AbsoluteFill} from 'remotion';
import {type Episode, type Face, type Shot, type Vec3} from '../episode';
import {childLook, dediLook, dimasLook, ease, fikriLook, grip, localGrip, riniLook, tatiLook} from './BazaarCast';
import {BazaarPerson, createBazaarFaces, type PersonPose} from './BazaarPeople';
import {Canopy, IcePop, Phone} from './BazaarSet';
import {Microphone} from './BagMixupVenues';
import {lerpPosition, useShotTime} from './CameraRig';
import {Box, TextPanel} from './Shapes';

const ink = '#283b54';
const curtain = '#9375b3';
const doorColor = '#be8660';
const pivot = -0.94;
const coolerTop = 1.07;
const keyRest: Vec3 = [0.48, 1.29, -0.13];
const messages: Record<string, {name: string; text: string; at: number}> = {
  'queue-photo': {name:'Fikri · Grup Bazar RT', text:'Anak-anak udah antre. Kuncinya, Dim!', at:0.6},
  'text-fikri': {name:'Dimas → Fikri', text:'Panggil namaku dari lapak. Jangan lewat telepon.', at:0.7},
  'wait-for-mic': {name:'Dimas → Fikri', text:'Panggil lagi pas mic hening.', at:1.05},
  'last-message': {name:'Dimas · Grup Bazar RT', text:'Tolong jangan sebut namaku dulu 🙏', at:0.75},
};
export const DoorChat = ({shot}: {shot: Shot}) => {
  const {seconds}=useShotTime(shot);
  const message=messages[shot.id];
  if (!message || seconds < message.at) return null;
  return <AbsoluteFill style={{alignItems:'center',justifyContent:'flex-start',paddingTop:165,pointerEvents:'none'}}>
    <div style={{background:'#fff5de',color:ink,borderRadius:24,padding:'20px 30px',maxWidth:760,fontSize:40,fontWeight:850,boxShadow:'0 7px 0 #7d9d91'}}>
      <div style={{color:'#426855',fontSize:26,marginBottom:5}}>{message.name}</div>{message.text}
    </div>
  </AbsoluteFill>;
};

const Brush = () => <group position={[0,0.05,0.045]} rotation={[0,0,-0.23]}>
  <Box size={[0.045,0.28,0.05]} color="#60ada3" />
  <Box size={[0.07,0.085,0.056]} position={[0,0.145,0]} color="#43958b" />
  <Box size={[0.06,0.059,0.027]} position={[0,0.151,0.034]} color="#fff2d6" />
</group>;

const Key = ({position, angle=0}: {position:Vec3;angle?:number}) => <group position={position} rotation={[0,0,angle]}>
  <mesh rotation={[0,0,0]}><torusGeometry args={[0.045,0.011,8,24]} /><meshStandardMaterial color="#f7cf6d" metalness={0.45} /></mesh>
  <Box size={[0.041,0.13,0.021]} position={[-0.029,-0.086,0]} color="#e9bd59" radius={0.007} />
  <Box size={[0.05,0.027,0.024]} position={[-0.008,-0.132,0]} color="#e9bd59" radius={0.005} />
  <group position={[0.055,-0.098,0.012]} scale={0.42}><IcePop unwrapped /></group>
</group>;

const Window = ({at}: {at:Vec3}) => <group position={at}>
  <Box size={[1.43,1.28,0.15]} color="#997059" />
  <Box size={[1.26,1.12,0.04]} position={[0,0,0.087]} color="#b7e0eb" />
  {[-0.52,0.48].map((x)=><Box key={x} size={[0.24,1.07,0.08]} position={[x,0,0.13]} color={curtain} />)}
  <Box size={[0.05,1.09,0.045]} position={[0,0,0.137]} color="#d7a987" />
  <Box size={[1.54,0.09,0.24]} position={[0,-0.66,0.087]} color="#c19570" />
  <Box size={[0.28,0.23,0.04]} position={[0.22,-0.35,0.139]} color="#e8bb79" />
</group>;

const Bedroom = ({angle}: {angle:number}) => <>
  <Box size={[7,0.16,5.8]} position={[0,-0.1,2.85]} color="#dabb99" radius={0} />
  <Box size={[2.69,3.75,0.17]} position={[-2.29,1.875,0]} color="#aed1cc" radius={0} />
  <Box size={[2.69,3.75,0.17]} position={[2.29,1.875,0]} color="#aed1cc" radius={0} />
  <Box size={[1.9,0.91,0.17]} position={[0,3.295,0]} color="#aed1cc" radius={0} />
  <Window at={[-2.06,1.91,0.1]} />
  <Box size={[1.38,0.12,0.74]} position={[-2.13,0.82,0.64]} color="#ab7c5c" />
  <Box size={[0.1,0.82,0.1]} position={[-2.62,0.41,0.79]} color="#ab7c5c" />
  <Box size={[0.32,0.21,0.26]} position={[-1.89,1.17,0.67]} color="#e8bb79" />
  <Box size={[0.07,0.42,0.07]} position={[-1.89,1,0.67]} color="#9b765c" />
  <Box size={[1.74,0.026,1.18]} position={[0,0.002,1.34]} color="#b098be" />
  {[-0.98,0.98].map(x=><Box key={x} size={[0.105,2.94,0.24]} position={[x,1.47,0.025]} color="#96694c" />)}
  <Box size={[2.05,0.11,0.24]} position={[0,2.87,0.025]} color="#96694c" />
  <group position={[pivot,0,0.039]} rotation={[0,angle,0]}>
    <Box size={[1.85,2.79,0.115]} position={[0.925,1.406,0]} color={doorColor} radius={0.022} castShadow />
    <Box size={[1.56,2.46,0.021]} position={[0.925,1.408,0.068]} color="#ca986e" />
    {[-0.104,0.104].map(z=><Box key={z} size={[0.19,0.065,0.07]} position={[1.65,1.31,z]} color="#705647" />)}
  </group>
</>;

const Platform = () => <>
  <Box size={[6,0.44,3.1]} position={[0,0.19,-3.18]} color="#bf8f71" />
  <Box size={[6,3.5,0.14]} position={[0,1.9,-4.74]} color="#f1cb8e" />
  <Box size={[4.2,0.54,0.07]} position={[0,2.86,-4.63]} color="#fff0cc" />
  <TextPanel text="PANGGUNG BAZAR RT" position={[0,2.86,-4.59]} width={4} height={0.5} color={ink} font="600 105px sans-serif" />
</>;

const Terrace = ({bench}: {bench:boolean}) => <>
  <Box size={[6,3.65,0.15]} position={[0,1.825,-3.4]} color="#aed1cc" />
  <Window at={[bench ? -1.5 : 0,1.76,-3.28]} />
  <Box size={[5.95,0.12,1.4]} position={[0,3.34,-2.73]} color="#bb7868" />
  {bench && <Box size={[1.78,0.43,0.59]} position={[0.21,0.21,-2.21]} color="#c29977" />}
</>;

const Stall = ({lid}: {lid:number}) => <group position={[0,0,-2.95]}>
  <Canopy width={4.2} dark="#6491d2" light="#a2bdeb" />
  <Box size={[2.17,1.04,0.75]} position={[-0.52,0.52,-0.09]} color="#e1c293" />
  <Box size={[1.86,0.33,0.03]} position={[-0.52,0.64,0.296]} color="#5b87a7" />
  <TextPanel text="ES STIK FIKRI" position={[-0.52,0.64,0.318]} width={1.67} height={0.31} color="#fff3ce" font="600 115px sans-serif" />
  <group position={[-0.52,coolerTop,-0.41]} rotation={[-lid,0,0]}>
    <Box size={[2.19,0.09,0.79]} position={[0,0,0.35]} color="#b6d5df" />
  </group>
  {lid < 0.35 && <Box size={[0.106,0.13,0.055]} position={[-0.42,1.003,0.324]} color="#cfaf65" />}
</group>;

type ActorEntry = {pose:PersonPose; look:typeof dimasLook; seed:number; name?:string};
const pose = (at:Vec3,yaw:number,scale=1):PersonPose => ({at,yaw,scale});

export const WrongDoorStory = ({shot, subtitle, face, expressive=false, emotionAge=0}: {shot:Shot; subtitle?:Episode['subtitles'][number]; face:Face; expressive?:boolean; emotionAge?:number}) => {
  const {progress:p}=useShotTime(shot);
  const time=shot.start+p*(shot.end-shot.start);
  const faces=useMemo(()=>createBazaarFaces(expressive),[expressive]);
  useEffect(()=>()=>Object.values(faces).forEach(({eyes,mouth,talkMouth})=>{eyes.dispose();mouth.dispose();talkMouth?.dispose();}),[faces]);
  const phase=(a:number,b:number)=>ease((p-a)/(b-a));
  const stage=['stage-hook','stage-reverse','mic-interrupts','last-message','toothbrush-mic'].includes(shot.id);
  const terrace=shot.id==='own-window'||shot.id==='recording'||shot.id==='bench-reveal';
  const stall=['queue-photo','fikri-calls','mic-quiet','key-handoff','ice-served'].includes(shot.id);
  const exterior=['stage-reverse','recording','fikri-calls','mic-quiet','ice-served'].includes(shot.id)||shot.id==='last-message'&&p>0.56;
  const cutaway=shot.id==='queue-photo'&&p>0.47;
  const room=!exterior&&!cutaway;
  const opening=['stage-hook','own-window','bench-reveal','mic-interrupts','key-handoff','toothbrush-mic'].includes(shot.id);
  const closing = shot.id === 'toothbrush-mic' ? phase(.88, 1)
    : shot.id === 'key-handoff' ? phase(.89, 1) * .1 : 0;
  const open=opening ? (expressive&&shot.id==="stage-hook"?phase(.05,.34):phase(.14,.46))*(1-closing) : shot.id==='stage-reverse'||shot.id==='ice-served'?1-phase(.79,1):0;
  const angle=-open*(shot.id==='key-handoff'?1.83:1.49);
  const actors:ActorEntry[]=[];
  const dimas=pose([0.69,0,1.04],opening||exterior?2.83:-0.65,0.83);
  const dedi=pose([0.05,0.44,-2.79],exterior&&shot.id==='stage-reverse'?Math.PI:0.04,0.97);
  const rini=pose([0.19,0,-1.86],0.03,.93);
  const fikri=pose([0.71,0,-2.45],0.09);
  let key:Vec3|undefined;
  let phoneOnSill=false;
  let lid=0;
  let ice:Vec3|undefined;
  let mic:Vec3|undefined;
  const add=(actor:PersonPose,look:ActorEntry['look'],seed:number,name?:string)=>{
    actor.speaking=subtitle?.speaker===name&&Boolean(name);
    actor.expressiveMouth=expressive;
    actors.push({pose:actor,look,seed,name});
  };
  if (room||shot.id==='stage-reverse'||shot.id==='ice-served') {
    dimas.face=face;
    dimas.look=opening?-.04:-.22;
    dimas.nod=opening?-.12*phase(.38,.58):.18;
    if (opening||exterior) {
      const handle:Vec3=[pivot+1.65*Math.cos(angle)-.104*Math.sin(angle),1.31,.039-1.65*Math.sin(angle)+.104*Math.cos(angle)];
      grip(dimas,'right',handle,Math.max(1-phase(.43,.64),closing));
    }
    if (['stage-hook','stage-reverse','toothbrush-mic'].includes(shot.id)) {
      localGrip(dimas,'left',[-.45,1.45+(shot.id==='toothbrush-mic'?.46*phase(.59,.81):0),.38],<Brush />);
    } else if (shot.id==='last-message'&&room) {
      localGrip(dimas,'right',[.45,1.33,.26],<Brush />);
    } else {
      const held=localGrip(dimas,'left',[-.44,1.44,.36]);
      key=held;
      if (shot.id==='key-handoff') {
        dimas.at=lerpPosition([.69,0,1.04],[.79,0,.34],phase(.49,.65));
        dimas.yaw=2.83+.77*phase(.5,.68);
        const contact:Vec3=[.40,1.44,-.01];
        const offer=grip(dimas,'right',contact,phase(.56,.69)*(1-phase(.79,.92)));
        key=p<.79?offer:grip(fikri,'right',lerpPosition(contact,keyRest,phase(.79,.96)));
        if (p > .83) localGrip(dimas, 'left', [-.48, 1.49 + .43 * phase(.83,.96), .34]);
      }
    }
    if (messages[shot.id]&&room) localGrip(dimas,'right',[.42,1.63,.34],<Phone position={[0,.14,.035]} lit />);
    if (shot.id==='listen-through-window') {dimas.yaw=-.8;dimas.look=-.46;dimas.at=[-1.07,0,.9];}
    if (face==='panic') dimas.tilt=Math.sin(time*19)*.045;
    if (face==='smug') dimas.tilt=-.13;
    if (face==='sad') dimas.nod=.23;
    if (expressive) {
      // Short accent on a new emotional beat; leave any prop/door grip intact.
      const beat=Math.max(0,emotionAge);
      const attack=ease(beat/.13);
      const accent=attack*(1-ease((beat-.18)/.55));
      const freeSide=!dimas.right?'right':!dimas.left?'left':null;
      const reachFree=(height:number,spread:number,front:number)=>{
        if(!freeSide||accent<.015)return;
        const side=freeSide==='right'?1:-1;
        const rest:Vec3=[side*.48,1.2,.06];
        const target:Vec3=[side*spread,height,front];
        localGrip(dimas,freeSide,lerpPosition(rest,target,accent));
      };
      switch(face){
        case 'panic':
          dimas.tilt=(Math.sin(beat*22)*.075-.06)*accent;
          dimas.nod=(dimas.nod??0)-.18*accent;
          reachFree(1.76,.61,.29);
          break;
        case 'smug':
          dimas.tilt=-.10-.055*accent;
          dimas.nod=-.09-.08*accent;
          reachFree(1.54,.52,.29);
          break;
        case 'angry':
          dimas.nod=.12+.14*accent;
          dimas.tilt=.06*accent;
          reachFree(1.63,.55,.27);
          break;
        case 'sad':
          dimas.nod=.19+.11*accent;
          dimas.tilt=.07;
          break;
        case 'happy':
          dimas.nod=-.09*Math.sin(Math.PI*accent);
          dimas.tilt=.045*accent;
          if(shot.id!=='key-handoff' || p>.84) reachFree(1.95,.61,.23);
          if(!dimas.right&&!dimas.left) dimas.reactionLift=.09*accent;
          break;
        case 'calm':
          dimas.nod=.035+.05*accent;
          dimas.tilt=-.025*accent;
          break;
      }
      // Celebrate only after the handoff, not before the key changes hands.
      if(shot.id==='stage-reverse')dimas.look=-.60;
      if(['own-window','bench-reveal','mic-interrupts','toothbrush-mic'].includes(shot.id)&&p>.55){
        dimas.look=-.56*phase(.55,.72);
      }
      if(shot.id==='key-handoff'&&p>.83){
        // Turn after the key has fully moved to Fikri's independent grip.
        dimas.yaw=3.60-1.90*phase(.80,.89);
        localGrip(dimas,'right',[.46,1.23,.08]);
        localGrip(dimas,'left',[-.50,1.49+.46*phase(.83,.94),.30]);
        dimas.nod=-.075*phase(.83,.95);
      }
    }
    if (shot.id === 'toothbrush-mic') dimas.look -= .47 * phase(.87, .97);
    add(dimas,dimasLook,0,'Dimas');
  }
  if (stage&&(!room||open>.07)) {
    mic=localGrip(dedi,'right',[.34,shot.id==='toothbrush-mic'?1.81:1.95,.39]);
    dedi.face=shot.id==='toothbrush-mic'&&p>.85?'happy':'neutral';
    add(dedi,dediLook,1,'Pak Dedi');
    for(let i=0;i<5;i++){
      const viewer=pose([(i-2)*.71,0,-1.45-(i%2)*.24],exterior?-.18:0.14,.73+(i%3)*.04);
      viewer.look=.26*(1-phase(.23,.56));
      viewer.face=p>.55?'surprised':'neutral';
      add(viewer,i%2?tatiLook:{...fikriLook,style:'plain',top:['#ad86a4','#7ca3af','#86a47c'][i%3]},9+i);
    }
  }
  if (terrace) {
    phoneOnSill=shot.id!=='bench-reveal'&&p<.52;
    if (shot.id==='recording'||shot.id==='bench-reveal') {
      if (shot.id==='recording') rini.at=[.8,0,-2.43];
      if (!phoneOnSill) localGrip(rini,'left',[-.45,1.69,.34],<Phone position={[0,.14,.04]} lit />);
      rini.nod=.22;
      add(rini,riniLook,2,'Bu Rini');
    }
  }
  if (stall&&(!room||open>.03)) {
    if (shot.id==='key-handoff') {
      // Walk up to the threshold so the fixed-length arms can meet there.
      fikri.at=lerpPosition([.71,0,-2.38],[.12,0,-.53],phase(.43,.66));
      fikri.face='happy';
      if(p>=.65&&p<.79) grip(fikri,'right',[.4,1.44,-.01],phase(.65,.74));
      if(p>=.79) key=grip(fikri,'right',lerpPosition([.4,1.44,-.01],keyRest,phase(.79,.96)));
    }
    if(shot.id==='ice-served') {
      lid=phase(.26,.53)*1.02;
      key=grip(fikri,'left',[-.42,1.013,-2.58],1-phase(.25,.42));
      if(p>.58) ice=localGrip(fikri,'right',[.45,1.45,.43]);
    }
    add(fikri,fikriLook,3,'Fikri');
    for(let i=0;i<4;i++){
      const kid=pose([-1.23+i*.71,0,-1.54-(i%2)*.22],-.27,.58);
      kid.face='happy';
      if(i===0&&shot.id==='ice-served'&&p>.66) localGrip(kid,'right',[.43,1.57,.41]);
      add(kid,{...childLook,top:['#efc566','#83a8ba','#db998c','#99b688'][i]},20+i,'Anak');
    }
    if(shot.id==='fikri-calls'||shot.id==='mic-quiet'){
      dedi.at=[-1.89,.26,-3.65];
      mic=localGrip(dedi,'right',[.38,shot.id==='mic-quiet'?1.89-.59*phase(.09,.42):1.7+.25*phase(.62,.9),.36]);
      add(dedi,dediLook,1,'Pak Dedi');
    }
  }

  return <>
    <color attach="background" args={['#b2ddf8']} />
    <hemisphereLight args={['#fff2df','#a99ba3',2.05]} />
    <directionalLight position={[3.4,7,4.5]} color="#fff5df" intensity={2.35} castShadow />
    <directionalLight position={[-3,4,-5]} color="#c8e6ff" intensity={1.25} />
    <Box size={[15,.17,13]} position={[0,-.106,-6.18]} color="#d1b599" radius={0} />
    {room&&<Bedroom angle={angle} />}
    {!room&&shot.id==='stage-reverse'&&<Bedroom angle={angle} />}
    {stage&&(!room||open>.02)&&<Platform />}
    {terrace&&<Terrace bench={shot.id==='bench-reveal'} />}
    {shot.id==='listen-through-window'&&<group position={[-2.06,1.9,.248]}><Box size={[.32,.4,.022]} position={[p*.6-.19,-.23,0]} color="#e48172" /><Box size={[.16,.18,.023]} position={[p*.6-.19,.06,0]} color="#d79c78" /></group>}
    {stall&&(!room||open>.02)&&<Stall lid={lid} />}
    {phoneOnSill&&<Phone position={[.29,1.22,-3.04]} rotation={[.22,0,-.17]} lit />}
    {actors.map(({pose:actor,look,seed})=><BazaarPerson key={seed} look={look} pose={actor} faces={faces} time={time} seed={seed} />)}
    {key&&<Key position={key} angle={shot.id==='ice-served'?phase(.08,.24)*Math.PI/2:0} />}
    {mic&&<Microphone position={mic} rotation={[.14,0,-.13]} />}
    {ice&&<IcePop position={ice.map((v,i)=>i===1?v+.07:v) as Vec3} flavor="stroberi" />}
  </>;
};
