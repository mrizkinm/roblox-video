import {useEffect,useMemo} from 'react';
import {createBazaarFaces,type Look} from '../../components/BazaarPeople';
import {DramaPerson} from './Actor';
import {travel,turn,ramp,pulse,lookToward,gesture,contact,reachFrom,speech,type DramaPose} from './Motion';
import {dimasLook,fikriLook,ease,localGrip} from '../../components/BazaarCast';
import {lerpPosition,useShotTime} from '../../components/CameraRig';
import {Box} from '../../components/Shapes';
import {IcePop} from '../../components/BazaarSet';
import type {Face,Vec3} from '../../episode';
import {voiceActivityAt,dramaVoice,endingActionDuration,type DramaShot} from './Timing';
import {Backpack,Coin,Envelope,HomeSet,IceCart,Money,SchoolSet,Shoe} from './Set';

const schoolDimas:Look={...dimasLook,top:'#f7f6ee',trim:'#d7dede',bottoms:'#435873',shoes:'#46474d'};
const schoolRafi:Look={...schoolDimas,hair:'#302b30',skin:'#bd865f',style:'plain'};
const pose=(at:Vec3,yaw:number,scale:number,face:Face='calm'):DramaPose=>({at,yaw,scale,face,expressiveMouth:true});
const F=[-1.37,0,-.75] as Vec3, D=[.32,0,.30] as Vec3, R=[1.25,0,.34] as Vec3, Help=[-.30,0,-.16] as Vec3;
const iceAt=(a:Vec3):Vec3=>[a[0],a[1]+.11,a[2]+.04];
const handheldIce=<IcePop flavor="stroberi" position={[0,.11,.04]}/>;
const handheldShoe=<Shoe worn scale={.75} position={[0,.115,.14]} rotation={[0,0,.13]}/>;
const cup=<group position={[0,.10,.07]}><mesh><cylinderGeometry args={[.095,.075,.19,24]}/><meshStandardMaterial color="#f3e9c9" roughness={.52}/></mesh><mesh position={[0,.095,0]}><cylinderGeometry args={[.083,.083,.009,24]}/><meshStandardMaterial color="#b5d9d6"/></mesh></group>;

const PackAt=({p,color}:{p:DramaPose;color:string})=><group position={p.at} rotation={[0,p.yaw,0]} scale={p.scale??1}>
  <Backpack position={[0,1.55,-.38]} color={color}/>
 </group>;

export const BrotherDramaStory=({shot}:{shot:DramaShot})=>{
 const {progress:shotProgress,seconds:t}=useShotTime(shot);
 const p=shot.id==="warm-ending"?Math.min(1,t/(endingActionDuration(shot)-1/30)):shotProgress;
 const time=shot.start+t;
 const phase=(a:number,b:number)=>ease((p-a)/(b-a));
 const faceCache=useMemo(()=>createBazaarFaces(true),[]);
 useEffect(()=>()=>Object.values(faceCache).forEach(f=>{f.eyes.dispose();f.mouth.dispose();f.talkMouth?.dispose();}),[faceCache]);
 const school=shot.scene==='school',night=shot.scene==='night';
 const dimas=pose(school?D:[.81,0,.17],.04,.83);
 const fikri=pose(school?F:[-.66,0,-1.23],.05,1);
 const rafi=pose(R,-.17,.83);
 let showD=true,showF=true,showR=school,handIce:Vec3|undefined,showCartItems=0,cartOpen=false;
 let dLook=night?dimasLook:schoolDimas;
 if(!school&&!night)fikri.at=[-.51,0,.02];
 const speak=(person:DramaPose,seed=1,strength=1)=>speech(person,p,t,seed,strength,voiceActivityAt(shot,t));
 switch(shot.id){
   case 'hook':
     dimas.face=p<.30?'panic':'worried';dimas.yaw=turn(-.22,.05,phase(.38,.76));dimas.look=-.45+.62*phase(.38,.76);dimas.nod=.05+.10*phase(.55,.90);dimas.tilt=-.06*phase(.1,.55);
     rafi.yaw=-.25;lookToward(rafi,dimas.at,.85);fikri.yaw=.53;fikri.face=p<.25?'happy':'calm';
     localGrip(fikri,'right',lerpPosition([.43,1.32,.22],[.47,1.75,.28],phase(.1,.6)),handheldIce);
     break;
   case 'shoe':
     showF=false;dimas.at=[.65,0,.13];dimas.face=p<.22?'worried':'sad';dimas.nod=.12+.22*phase(.12,.48)-.12*phase(.65,.9);dimas.lean=.055*pulse(p,.12,.42,.64,.96);
     localGrip(dimas,'right',lerpPosition([.43,1.36,.27],[.43,1.67,.40],phase(.1,.5)),handheldShoe);
     gesture(dimas,'left',[-.25,1.53,.43],pulse(p,.32,.48,.63,.82));
     break;
   case 'promise':
     dimas.at=[.53,0,.06];dimas.yaw=-.33;dimas.look=-.18;dimas.face='sad';dimas.nod=.16-.16*phase(.55,.92);
     fikri.at=[-.53,0,-.13];fikri.yaw=.32;lookToward(fikri,dimas.at,.90);fikri.face='calm';fikri.nod=-.06*phase(.15,.42)+.10*phase(.48,.78);speak(fikri,3,.86);
     localGrip(dimas,'right',[.43,1.42,.33],handheldShoe);
     contact(fikri,'right',[dimas.at[0]-.33,1.53,dimas.at[2]+.04],phase(.24,.70));
     gesture(fikri,'left',[-.49,1.57,.34],pulse(p,.08,.25,.53,.85));
     break;
   case 'school-gate':
     travel(dimas,[1.10,0,-2.22],D,p,.04,.63,-.27,-.45);dimas.look=-.09-.35*phase(.60,.86);dimas.face=p<.58?'calm':'panic';
     travel(rafi,[2.01,0,-2.0],R,p,.04,.67,-.31,-.22);rafi.look=-.13;
     fikri.face=p<.36?'calm':'happy';fikri.yaw=.39;localGrip(fikri,'right',lerpPosition([.46,1.35,.12],[.47,1.83,.25],phase(.22,.54)),handheldIce);fikri.nod=-.08*pulse(p,.32,.52,.72,.95);
     break;
   case 'friend-question':
     rafi.yaw=turn(-.22,-.44,phase(.04,.32));lookToward(rafi,dimas.at,.8);speak(rafi,6,.85);
     gesture(rafi,'left',[-.55,1.66,.37],pulse(p,.10,.30,.60,.92),true);
     dimas.yaw=turn(-.45,.12,phase(.1,.46));dimas.face=p<.3?'panic':'worried';dimas.look=.28-.70*phase(.48,.88);dimas.nod=.05+.14*phase(.55,.93);dimas.lean=-.025*phase(.4,.8);fikri.look=.25;
     break;
   case 'denial':
     dimas.face=p<.24?'panic':'worried';dimas.yaw=turn(.12,-.13,phase(.1,.55));dimas.look=.18-.65*phase(.2,.55)+.13*Math.sin(t*7)*pulse(p,.15,.32,.66,.91);dimas.nod=.10+.12*phase(.5,.91);dimas.tilt=.08*Math.sin(t*6)*pulse(p,.14,.30,.65,.9);dimas.lean=.045*phase(.4,.88);speak(dimas,2,.8);
     gesture(dimas,'right',[.52,1.51,.40],pulse(p,.1,.28,.59,.92));rafi.yaw=-.38;rafi.face=p<.5?'neutral':'worried';lookToward(rafi,dimas.at,.7);fikri.face='sad';fikri.look=.25;
     break;
   case 'brother-reaction':
     showR=false;showD=false;fikri.face=p<.12?'surprised':'sad';fikri.mouthFace=p>.57?'calm':'sad';fikri.yaw=turn(.12,.29,phase(.15,.72));fikri.nod=.27*phase(.05,.35)-.19*phase(.60,.96);fikri.lean=.06*pulse(p,.13,.35,.68,.98);fikri.look=.25;fikri.blinkOverride=1-.85*pulse(p,.36,.40,.43,.48);
     localGrip(fikri,'right',lerpPosition([.44,1.34,.25],[.50,1.62,.40],phase(.40,.9)),handheldIce);break;
   case 'ignored-ice':
     dimas.face='sad';dimas.nod=.18;
     travel(dimas,D,[2.35,0,1.32],p,.23,.91,-.13,1.105);dimas.look=-.42*(1-phase(.25,.70));
     travel(rafi,R,[3.43,0,1.60],p,.25,.92,-.38,1.044);rafi.look=-.15*(1-phase(.25,.8));
     fikri.face='sad';fikri.mouthFace=p<.32?'calm':'sad';fikri.yaw=.65;fikri.nod=.30*phase(.46,.92);fikri.lean=.07*phase(.5,.94);
     localGrip(fikri,'right',lerpPosition([.54,1.58,.39],[.43,1.27,.20],phase(.46,.88)),handheldIce);
     break;
   case 'night-count':
     travel(dimas,[1.83,0,.90],[.90,0,.30],p,0,.42,-2.14,-.53);dimas.face=p>.55?'worried':'calm';dimas.nod=.05+.12*phase(.53,.88);dimas.look=-.22*phase(.40,.8);
     localGrip(dimas,'right',[.43,1.48,.30],cup);
     fikri.yaw=.02;fikri.nod=.23+.07*Math.sin(t*3.3);fikri.face='worried';fikri.mouthFace='calm';fikri.lean=.075;
     localGrip(fikri,'right',lerpPosition([.43,1.42,.39],[.40,1.53,.38],Math.sin(p*Math.PI*2)**2),<Coin position={[0,.10,.08]}/>);
     localGrip(fikri,'left',lerpPosition([-.38,1.42,.39],[-.29,1.46,.42],pulse(p,.1,.24,.45,.65)));break;
   case 'envelope':
     dimas.at=[.90,0,.30];dimas.face=p<.28?'worried':'sad';dimas.yaw=-.42;dimas.nod=.21;lookToward(dimas,fikri.at,.75);
     fikri.nod=.23;localGrip(fikri,'left',[-.42,1.42,.38]);
     if(p<.65){
       localGrip(fikri,'right',lerpPosition([.40,1.52,.38],[.30,1.40,.46],phase(.16,.59)),<Coin position={[0,.1,.08]}/>);
     }else localGrip(fikri,'right',lerpPosition([.30,1.40,.46],[.46,1.30,.25],phase(.65,.92)));
     break;
   case 'regret':
     dimas.at=[.93,0,.23];dimas.face='sad';dimas.yaw=turn(-.42,-.06,phase(.48,.78));dimas.nod=.26-.17*phase(.56,.94);dimas.tilt=-.07*phase(.45,.8);dimas.lean=.07*phase(.55,.93);gesture(dimas,'right',[.27,1.52,.30],pulse(p,.58,.74,.84,.98));
     dimas.tear=phase(.61,.91)*.72;fikri.face='calm';fikri.nod=.18;
     break;
   case 'return':
     dimas.face='sad';
     travel(dimas,[1.78,0,-2.66],[1.55,0,-.25],p,.08,.67,-.15,-.68);
     dimas.nod=.06+.10*phase(.78,.98);dimas.look=-.28*phase(.65,.90);
     rafi.at=[-.19,0,.13];rafi.yaw=-.48;lookToward(rafi,fikri.at,.68);rafi.face='calm';
     fikri.yaw=.48;lookToward(fikri,rafi.at,.6);fikri.face='calm';
     localGrip(fikri,'right',[.49,1.57,.38],handheldIce);
     break;
   case 'return-chat':
     // Dimas stops at a distance, listening. Rafi talks naturally to Fikri.
     dimas.at=[1.55,0,-.25];dimas.yaw=-.68;dimas.face=p<.42?'worried':'surprised';
     lookToward(dimas,fikri.at,.92);dimas.nod=.05-.07*phase(.45,.8);
     rafi.at=[-.19,0,.13];rafi.yaw=-.48;rafi.face='calm';lookToward(rafi,fikri.at,.8);speak(rafi,6,.9);
     gesture(rafi,'right',[.45,1.60,.32],pulse(p,.13,.29,.59,.88));
     fikri.yaw=.48;fikri.face='calm';lookToward(fikri,rafi.at,.7);
     localGrip(fikri,'right',[.49,1.57,.38],handheldIce);
     fikri.nod=.10*pulse(p,.48,.62,.80,.95);
     break;
   case 'return-gift': {
     dimas.at=[1.55,0,-.25];dimas.yaw=-.68;dimas.look=-.38;dimas.face=p<.70?'worried':'sad';
     const reveal=dramaVoice[shot.id].words.find(w=>w.text.toLowerCase()==='adik')?.start??(shot.end-shot.start)*.7;
     rafi.at=[-.19,0,.13];rafi.yaw=-.48;rafi.face=t<reveal?'calm':t<reveal+.55?'surprised':'happy';
     lookToward(rafi,fikri.at,.85);
     fikri.yaw=.48;fikri.face='calm';lookToward(fikri,rafi.at,.7);speak(fikri,3,.82);
     gesture(fikri,'left',[-.48,1.49,.30],pulse(p,.08,.24,.43,.64));
     const give=phase(.52,.77);
     const g=reachFrom(fikri,'right',[-.78,1.40,-.19],[.49,1.57,.38],give);
     const h=contact(rafi,'left',[-.70,1.39,-.17],phase(.56,.78));
     handIce=iceAt(p<.78?g:h);
     if(p>.78){
       handIce=iceAt(contact(rafi,'left',lerpPosition([-.70,1.39,-.17],[-.55,1.28,.30],phase(.78,.99))));
       reachFrom(fikri,'right',[-.78,1.40,-.19],[.46,1.22,.10],1-phase(.78,.99));
       rafi.nod=.11*pulse(p,.78,.83,.92,.98);
     }
     break;
   }
   case 'return-realize':
     // Rafi makes room, but stays in the group with the same gift.
     dimas.face='sad';
     travel(dimas,[1.55,0,-.25],Help,p,.47,.96,-.68,-.50);
     dimas.look=-.36*(1-phase(.40,.9));dimas.nod=.11+.13*pulse(p,.10,.36,.56,.91);
     dimas.tear=.45*pulse(p,.12,.35,.73,.94);
     if(p>.6)dimas.mouthFace='calm';
     travel(rafi,[-.19,0,.13],[.99,0,.96],p,.10,.49,-.48,-.68);
     rafi.face='calm';localGrip(rafi,'left',[-.46,1.36,.27],handheldIce);
     fikri.face='calm';fikri.yaw=turn(.48,.25,phase(.38,.92));lookToward(fikri,dimas.at,phase(.62,.94));
     break;
   case 'apology':
     dimas.at=Help;dimas.yaw=-.50;lookToward(dimas,fikri.at,.72);dimas.face='sad';dimas.mouthFace=p>.84?'calm':'sad';dimas.tear=.32*pulse(p,.27,.5,.72,.96);dimas.nod=.10+.22*pulse(p,.13,.36,.60,.93);dimas.lean=.11*pulse(p,.13,.35,.61,.93);speak(dimas,2,.72);
     gesture(dimas,'right',[.26,1.56,.32],pulse(p,.18,.37,.70,.93));
     rafi.at=[.99,0,.96];rafi.yaw=-.68;lookToward(rafi,dimas.at,.7);rafi.face='calm';localGrip(rafi,'left',[-.46,1.36,.27],handheldIce);
     fikri.yaw=.43;lookToward(fikri,dimas.at,.78);fikri.face=p<.27?'surprised':'calm';fikri.nod=.11*pulse(p,.42,.60,.75,.90);
     break;
   case 'forgive':
     dimas.at=Help;dimas.yaw=-.26;dimas.face=p<.33?'sad':'calm';dimas.nod=.1*(1-phase(.15,.65));
     fikri.face=p<.28?'surprised':'calm';fikri.yaw=.36;lookToward(fikri,dimas.at,.7);speak(fikri,3,.82);
     gesture(fikri,'left',[-.51,1.52,.28],pulse(p,.10,.24,.41,.63));
     contact(fikri,'right',[-.62,1.56,-.11],pulse(p,.28,.48,.75,.96));
     rafi.at=[.99,0,.96];rafi.yaw=-.68;lookToward(rafi,dimas.at,.7);rafi.face='calm';localGrip(rafi,'left',[-.46,1.36,.27],handheldIce);
     break;
   case 'friend-returns': {
     // No second entrance. Rafi now gives Dimas the strawberry ice Fikri entrusted to him.
     dimas.at=Help;dimas.face=p<.35?'worried':'calm';dimas.yaw=turn(-.26,.30,phase(.08,.38));lookToward(dimas,rafi.at,.75);
     fikri.face='calm';fikri.yaw=.25;lookToward(fikri,dimas.at,.65);
     travel(rafi,[.99,0,.96],[.91,0,.31],p,.03,.34,-.68,-.60);
     rafi.face='calm';lookToward(rafi,dimas.at,.75);speak(rafi,6,.9);
     const targetR:Vec3=[.25,1.30,.31],targetD:Vec3=[.14,1.30,.31];
     const g=reachFrom(rafi,'left',targetR,[-.46,1.36,.27],phase(.36,.62));
     const h=contact(dimas,'right',targetD,phase(.40,.65));
     handIce=iceAt(p<.66?g:h);
     if(p>.66){
       handIce=iceAt(reachFrom(dimas,'right',targetD,[.48,1.53,.29],1-phase(.66,.96)));
       reachFrom(rafi,'left',targetR,[-.47,1.22,.06],1-phase(.66,.96));
     }
     dimas.nod=.12*pulse(p,.67,.80,.93,.99);
     break;
   }
   case 'introduce':
     // Dimas is not introducing Fikri again; he openly corrects yesterday's lie.
     dimas.at=Help;dimas.face=p<.58?'sad':'calm';dimas.mouthFace=p>.62?'calm':'sad';dimas.yaw=turn(.30,-.04,phase(.52,.85));
     dimas.look=.33-.58*phase(.52,.86);speak(dimas,2,.82);dimas.nod=.16*pulse(p,.15,.37,.68,.95);
     localGrip(dimas,'right',[.48,1.53,.29],handheldIce);
     gesture(dimas,'left',[-.29,1.55,.31],pulse(p,.18,.38,.72,.94));
     rafi.at=[.91,0,.31];rafi.yaw=-.60;rafi.face=p<.35?'surprised':'calm';lookToward(rafi,dimas.at,.75);
     fikri.face=p<.60?'calm':'happy';fikri.yaw=.25;fikri.nod=.10*pulse(p,.52,.75,.88,.98);
     break;
   case 'buy-ice':
     dimas.at=Help;dimas.face=p<.40?'calm':'happy';dimas.yaw=.25;dimas.look=.30;
     // Gift stays in Dimas's right hand. The purchased ice comes from fresh stock.
     localGrip(dimas,'right',[.48,1.53,.29],handheldIce);
     rafi.at=[.91,0,.31];rafi.yaw=-.60;rafi.face=p<.55?'calm':'happy';lookToward(rafi,fikri.at,.72);speak(rafi,6,.96);
     gesture(rafi,'right',[.48,1.62,.35],pulse(p,.15,.37,.70,.94));
     fikri.face='calm';fikri.yaw=turn(.25,-.28,phase(.45,.8));fikri.nod=.10*pulse(p,.32,.48,.67,.90);cartOpen=p>.5;showCartItems=p>.5?3:0;
     // During the last beat Dimas lifts a new product with his free left hand.
     if(p>.76)localGrip(dimas,'left',lerpPosition([-.56,1.30,.03],[-.48,1.53,.29],phase(.76,.96)),handheldIce);
     break;
   case 'warm-ending': {
     dimas.at=[-.17,0,.05];rafi.at=[.92,0,.31];
     dimas.yaw=turn(.25,1.02,phase(.015,.14))-.87*phase(.28,.45);
     rafi.yaw=turn(-.40,-.61,phase(.05,.17));
     dimas.face='calm';fikri.face='calm';rafi.face='happy';
     cartOpen=p<.54;showCartItems=2;
     localGrip(dimas,'right',[.48,1.53,.29],handheldIce);
     const shared:[Vec3,Vec3]=[[.24,1.27,.43],[.38,1.27,.43]];
     if(p<.32){
       const d=reachFrom(dimas,'left',shared[0],[-.48,1.53,.29],phase(.025,.17));
       let r=contact(rafi,'left',shared[1],phase(.06,.18));
       if(p>.20){
         r=contact(rafi,'left',lerpPosition(shared[1],[.60,1.37,.49],phase(.20,.31)));
         reachFrom(dimas,'left',shared[0],[-.47,1.22,.07],1-phase(.20,.31));
       }
       handIce=iceAt(p<.20?d:r);
     }else{
       travel(rafi,[.92,0,.31],[3.37,0,.93],p,.37,.64,-.61,1.32);
       localGrip(rafi,'left',[-.46,1.36,.27],handheldIce);
       if(p>.70)showR=false;
       travel(fikri,F,[-1.16,0,-.36],p,.38,.59,.16,.48);
       dimas.yaw=turn(.15,-.47,phase(.43,.66));
       dimas.look=-.30*phase(.45,.65);dimas.nod=.12*(1-phase(.50,.75));
       dimas.face=p<.63?'sad':'calm';dimas.mouthFace='calm';dimas.tear=.46*pulse(p,.55,.70,.86,.97);
       lookToward(fikri,dimas.at,.8);fikri.nod=.08*pulse(p,.58,.72,.84,.97);
       // The same reassuring touch as the morning promise, now accepted by Dimas.
       if(p>.60)contact(fikri,'right',[-.49,1.58,.06],phase(.60,.79));
       if(p>.81){dimas.face='calm';fikri.face='calm';}
     }
     break;}
 }
 // All action stays deterministic; actors keep consistent body/face identity between camera cuts.
 const hurt=['denial','brother-reaction','ignored-ice'].includes(shot.id);
 const hopeful=['forgive','friend-returns','introduce','buy-ice','warm-ending'].includes(shot.id);
 const sky=night?'#485b78':hurt?'#a9c6d5':hopeful?'#cce3e8':school?'#b9e0f5':'#bed7ce';
 return <>
  <color attach="background" args={[sky]}/>
  <hemisphereLight args={[night?'#c0c9e1':hurt?'#d9e4ef':'#fff2dc',night?'#5d647c':'#a8b6b2',night?1.15:hurt?1.40:hopeful?2.05:2.0]}/>
  <directionalLight position={[3.6,7,5.2]} color={night?'#ffc98a':hurt?'#e1ebf5':hopeful?'#ffe6bc':'#fff4df'} intensity={night?1.45:hurt?1.75:hopeful?2.45:2.40} castShadow shadow-mapSize-width={1024} shadow-mapSize-height={1024} shadow-camera-left={-8} shadow-camera-right={8} shadow-camera-top={8} shadow-camera-bottom={-8}/>
  <directionalLight position={[-4,5,-4]} color={night?'#9eb7cf':'#bedcff'} intensity={night?.48:hurt?.68:1.1}/>
  {school?<><SchoolSet/><IceCart open={cartOpen} display={showCartItems}/>
    {[0,1].map(i=><DramaPerson key={i} look={{...schoolRafi,hair:i%2?'#534044':'#3e3b36'}} pose={pose([-4.2+i*7.5,0,-4.05],i%2?-.4:.35,.65,'neutral')} faces={faceCache} seed={18+i} time={time} background schoolUniform />)}
  </>:<HomeSet night={night}/>}
  {night&&<><pointLight position={[-1.40,2.04,-.54]} color="#ffd1a0" intensity={5.2} distance={4.5} decay={2}/><Envelope/><Money/><Shoe worn taped color="#796259" position={[-1.15,.008,.40]} scale={.79} rotation={[0,.14,0]}/><Shoe worn taped color="#796259" position={[-1.03,.008,.77]} scale={.79} rotation={[0,-.08,0]}/></>}
  {showD&&<><DramaPerson look={dLook} pose={dimas} faces={faceCache} time={time} seed={0} schoolUniform={!night}/>{school&&<PackAt p={dimas} color="#9771c6"/>}</>}
  {showF&&<DramaPerson look={night?{...fikriLook,shoes:"#53666b"}:fikriLook} pose={fikri} faces={faceCache} time={time} seed={3}/>}
  {showR&&<><DramaPerson look={schoolRafi} pose={rafi} faces={faceCache} time={time} seed={6} schoolUniform/><PackAt p={rafi} color="#558773"/></>}
  {handIce&&<IcePop position={handIce} flavor="stroberi"/>}
 </>;
};
