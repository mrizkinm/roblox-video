import {Quaternion, Vector3} from 'three';
import type {Vec3} from '../../episode';
import {Box} from '../../components/Shapes';
import {armJoints,createBazaarFaces,type Look} from '../../components/BazaarPeople';
import type {DramaPose} from './Motion';
type Hand=NonNullable<DramaPose['right']>;
/** Drama-only rig: original character geometry, independently tuned movement. */
const axis = new Vector3(0, 1, 0);
const Segment = ({from, to, width, color}: {from: Vec3; to: Vec3; width: number; color: string}) => {
  const direction = new Vector3(...to).sub(new Vector3(...from));
  const length = direction.length();
  const middle = new Vector3(...from).addScaledVector(direction, 0.5);
  return (
    <group position={middle} quaternion={new Quaternion().setFromUnitVectors(axis, direction.normalize())}>
      <Box size={[width, length + 0.07, width]} color={color} radius={0.055} castShadow />
    </group>
  );
};

const Arm = ({side, look, pose, sweep, sway, wrist}: {
  wrist?: React.ReactNode;
  side: number; look: Look; pose?: Hand; sweep: number; sway: number;
}) => {
  const target: Vec3 = pose?.at ?? [side * (0.47 + sway), 1.19 + Math.abs(sweep) * 0.09, 0.045 + sweep * side];
  const {shoulder, elbow, hand} = armJoints(side, target);
  return (
    <>
      <Segment from={shoulder} to={elbow} width={0.245} color={look.top} />
      <Segment from={elbow} to={hand} width={0.177} color={look.skin} />
      {wrist&&<group position={new Vector3(...hand).lerp(new Vector3(...elbow),.36)}>{wrist}</group>}
      <group position={hand} rotation={[pose?.point ? -0.03 : -0.13, 0, side * -0.11]}>
        <Box size={[0.178, 0.191, 0.172]} color={look.skin} radius={0.047} />
        {pose?.point && <Box size={[0.064, 0.164, 0.072]} position={[-side * 0.038, 0.14, 0.028]}
          color={look.skin} radius={0.024} />}
        {pose?.item}
      </group>
    </>
  );
};

const Hair = ({look,longHair=false}: {look: Look;longHair?:boolean}) => {
  const {style, hair, trim} = look;
  if(longHair)return <>
    <Box size={[.91,.42,.76]} position={[0,.25,-.045]} color={hair} radius={.16} castShadow/>
    <Box size={[.86,.65,.26]} position={[0,-.12,-.32]} color={hair} radius={.12}/>
    <Box size={[.63,.19,.16]} position={[-.06,.31,.35]} rotation={[0,-.05,.21]} color={hair} radius={.065}/>
    <Box size={[.18,.27,.17]} position={[.36,.15,.28]} rotation={[0,.1,-.12]} color={hair} radius={.06}/>
    <Box size={[.29,.18,.27]} position={[0,-.11,-.46]} color="#b98db6" radius={.07}/>
    <Box size={[.36,.51,.31]} position={[0,-.38,-.51]} rotation={[.10,0,0]} color={hair} radius={.14}/>
  </>;
  if (style === 'hijab') return (
    <>
      <Box size={[0.93, 0.92, 0.69]} position={[0, -0.06, -0.13]} color={hair} radius={0.2} />
      <Box size={[0.83, 0.25, 0.72]} position={[0, 0.33, 0.04]} color={hair} radius={0.1} />
      <Box size={[0.91, 0.29, 0.69]} position={[0, -0.39, 0.01]} color={hair} radius={0.1} />
    </>
  );
  return (
    <>
      <Box size={[0.91, 0.48, 0.76]} position={[0, 0.21, -0.067]} color={hair} radius={0.16} castShadow />
      <Box size={[0.88, 0.46, 0.25]} position={[0, -0.08, -0.31]} color={hair} radius={0.1} />
      {(style === 'dimas' || style === 'fikri' || style === 'rini') && <>
        <Box size={[0.56, 0.18, 0.18]} position={[-0.15, 0.32, 0.35]} rotation={[0, -0.1, 0.32]} color={hair} radius={0.05} />
        <Box size={[0.39, 0.17, 0.19]} position={[0.22, 0.27, 0.35]} rotation={[0, 0.15, -0.52]} color={hair} radius={0.05} />
      </>}
      {style === 'fikri' && <Box size={[0.66, 0.24, 0.53]} position={[0.07, 0.46, 0.09]} rotation={[0.1, -0.07, -0.13]} color={hair} radius={0.085} />}
      {style === 'rini' && <>
        <Box size={[0.59, 0.48, 0.43]} position={[0.27, -0.19, -0.43]} rotation={[0.12, 0, -0.2]} color={hair} radius={0.15} />
        {[-1, 1].map((side) => <Box key={side} size={[0.092, 0.1, 0.09]} position={[0.468 * side, -0.19, 0.065]}
          color="#ffe6ba" radius={0.039} />)}
      </>}
      {style === 'cap' && <>
        <Box size={[0.94, 0.28, 0.77]} position={[0, 0.43, 0.02]} color={trim} radius={0.11} />
        <Box size={[0.67, 0.07, 0.36]} position={[0, 0.335, 0.465]} color={trim} radius={0.03} />
      </>}
      {style === 'sunhat' && <>
        <Box size={[1.16, 0.075, 1.03]} position={[0, 0.365, 0]} color="#e3be89" radius={0.035} />
        <Box size={[0.75, 0.29, 0.69]} position={[0, 0.52, 0]} color="#ebd0a1" radius={0.1} />
      </>}
    </>
  );
};

const Outfit = ({look,schoolUniform}: {look: Look; schoolUniform: boolean}) => (
  <>
    <Box size={[0.76, 0.74, 0.49]} position={[0, 1.56, 0]} color={look.top} radius={0.078} castShadow />
    <Box size={[0.69, 0.27, 0.42]} position={[0, 1.08, 0]} color={look.bottoms} radius={0.043} />
    {look.sash && <Box size={[0.14, 0.78, 0.038]} position={[0, 1.54, 0.264]}
      rotation={[0, 0, -0.61]} color={look.sash} radius={0.013} />}
    {schoolUniform && <>
      <Box size={[.058,.68,.025]} position={[0,1.56,.253]} color={look.trim} radius={.009} />
      {[-1,1].map(side=><Box key={side} size={[.18,.105,.04]} position={[side*.10,1.87,.261]} rotation={[0,0,side*.36]} color={look.trim} radius={.012}/>)}
      <Box size={[.18,.16,.025]} position={[-.22,1.62,.257]} color={look.trim} radius={.012}/>
      <Box size={[.16,.14,.027]} position={[-.22,1.62,.271]} color={look.top} radius={.012}/>
      {[1.76,1.59,1.42,1.25].map(y=><mesh key={y} position={[0,y,.274]} rotation={[Math.PI/2,0,0]}><cylinderGeometry args={[.015,.015,.012,12]}/><meshStandardMaterial color="#c1c4c7"/></mesh>)}
    </>}
    {!schoolUniform && look.style === 'dimas' && <>
      <Box size={[0.27, 0.73, 0.036]} position={[0, 1.55, 0.249]} color="#fff1dc" />
      <Box size={[0.21, 0.18, 0.045]} position={[-0.238, 1.54, 0.272]} color={look.trim} />
      <Box size={[0.047, 0.2, 0.047]} position={[-0.249, 1.658, 0.282]} rotation={[0, 0, 0.11]} color="#62409c" />
      <Box size={[0.19, 0.09, 0.035]} position={[0.24, 1.34, 0.258]} color={look.trim} />
    </>}
    {look.style === 'fikri' && <>
      {[-0.2, 0.2].map((x) => <Box key={x} size={[0.083, 0.43, 0.039]} position={[x, 1.73, 0.259]} color={look.trim} />)}
      <Box size={[0.67, 0.76, 0.056]} position={[0, 1.35, 0.267]} color={look.trim} radius={0.044} />
      <Box size={[0.34, 0.21, 0.027]} position={[0, 1.27, 0.303]} color="#688c73" />
      <group position={[0.176, 1.61, 0.309]} rotation={[0, 0, -0.18]}>
        {['#ec8c83', '#ffdd9c', '#6dbaca'].map((color, index) => (
          <Box key={color} size={[0.102, 0.047, 0.027]} position={[0, 0.075 - index * 0.047, 0]} color={color} radius={0.01} />
        ))}
        <Box size={[0.027, 0.049, 0.017]} position={[0, -0.061, 0]} color="#fad1a2" radius={0.005} />
      </group>
    </>}
    {look.style === 'rini' && <>
      <Box size={[0.3, 0.097, 0.037]} position={[0, 1.9, 0.24]} color={look.trim} />
      {Array.from({length: 4}, (_, i) => <Box key={i} size={[0.05, 0.05, 0.034]}
        position={[0, 1.76 - i * 0.14, 0.26]} color="#ffe6ca" radius={0.017} />)}
    </>}
  </>
);

export const DramaPerson = ({look, pose, faces, time, seed = 0, background = false, schoolUniform = false, longHair=false, accessories}: {
  accessories?: {head?:React.ReactNode; chest?:React.ReactNode; wrist?:React.ReactNode};
  look: Look; pose: DramaPose; faces: ReturnType<typeof createBazaarFaces>; time: number; seed?: number; background?: boolean; schoolUniform?: boolean;longHair?:boolean;
}) => {
  const step = pose.walkBeat??(pose.gait ? Math.sin(pose.gait.distance * Math.PI * 2 / 1.0) * pose.gait.weight : pose.walk ?? 0);
  // A grip is solved in world space. Keep the shoulder frame still while holding
  // so breathing and torso sway cannot pull the hand away from the handle.
  const holding = Boolean(pose.contactLocked);
  const sway = holding ? 0 : Math.sin(time * 2.1 + seed) * 0.012;
  const breath = holding ? 0 : Math.sin(time*2.4+seed)*.012;
  const speakLean = (pose.speechAmount??0)*.018;
  const seated = pose.benchSeated ? .10 : 0.33 * (pose.seatAmount ?? (pose.seated ? 1 : 0));
  const blinkAge = (time + seed * 0.83) % (3.74 + seed * 0.11);
  const eyes = pose.blinkOverride ?? (blinkAge < 0.11 ? 0.12 + 0.88 * Math.abs(blinkAge - 0.055) / 0.055 : 1);
  const talk = pose.speaking
    ? pose.expressiveMouth ? Math.pow(Math.abs(Math.sin(time*19+seed)),1.45)*.76 : .32+Math.abs(Math.sin(time*19+seed))*.44
    : 0;
  const mouthOpen = pose.mouthOpen ?? talk;
  const face = faces[pose.face ?? 'neutral'];
  const mouthFace=faces[pose.mouthFace??pose.face??"neutral"];
  const inShorts = schoolUniform || look.style === 'dimas' || look.style === 'fikri';
  const plantedFoot = (side: number) => {
    const planted=pose.footPlant?.[side>0?'right':'left'];
    if(planted)return planted;
    if (!pose.gait) return {z: side * step * 0.2, y: Math.max(0, -side * step) * 0.066,pitch:0};
    const cycle = (pose.gait.distance / 1.0 + (side > 0 ? 0.5 : 0)) % 1;
    const swing = Math.max(0, (cycle - 0.5) / 0.5);
    return {
      z: (cycle < 0.5 ? 0.25 - cycle * 1.0 : -0.25 + 0.5 * (swing * swing * (3 - 2 * swing))) * pose.gait.weight,
      y: Math.sin(Math.PI * swing) * .17 * pose.gait.weight,
      pitch: Math.sin(Math.PI*2*swing)*.12*pose.gait.weight,
    };
  };
  return (
    <group position={[pose.at[0],pose.at[1]+(holding?0:pose.reactionLift??0),pose.at[2]]} rotation={[0, pose.yaw, 0]} scale={pose.scale ?? 1}>
      <group position={[holding ? 0 : pose.weightShift??step*.026, (holding ? 0 : Math.abs(step) * (pose.footPlant ? .025 : .047)) + breath - seated, 0]}
        rotation={[holding ? 0 : (pose.lean ?? 0)+speakLean, 0, holding ? 0 : pose.bodyRoll??sway*.85-step*.035]}>
        <Outfit look={look} schoolUniform={schoolUniform} />
        {accessories?.chest}
        <group position={[0, 2.25, 0.027]}
          rotation={[(pose.nod ?? 0) + (pose.speechAmount??0)*.014*Math.sin(time*5.1+seed), (pose.look ?? 0) + (pose.headLead??0) + Math.sin(time * 2.7 + seed) * 0.025, (pose.tilt ?? 0) - sway * 2]}>
          <Box size={[0.84, 0.82, 0.73]} color={look.skin} radius={0.18} castShadow />
          <Box size={[0.12, 0.105, 0.09]} position={[0, -0.06, 0.382]} color={look.skin} radius={0.04} />
          {look.style !== 'hijab' && [-1, 1].map((side) => <Box key={side} size={[0.14, 0.23, 0.19]}
            position={[0.421 * side, -0.079, 0.05]} color={look.skin} radius={0.06} />)}
          <mesh position={[0, 0.135, 0.368]} scale={[1, eyes, 1]}>
            <planeGeometry args={[0.73, 0.445]} />
            <meshBasicMaterial map={face.eyes} transparent depthWrite={false} toneMapped={false} />
          </mesh>
          <mesh position={[0, -0.226 + mouthOpen * 0.033, 0.369]}
            scale={[1 - mouthOpen * 0.13, mouthOpen ? 0.57 + mouthOpen : 1, 1]}>
            <planeGeometry args={[0.73, 0.285]} />
            <meshBasicMaterial map={pose.expressiveMouth ? (mouthOpen>.18 ? mouthFace.talkMouth??mouthFace.mouth : mouthFace.mouth) : mouthOpen ? faces.surprised.mouth : mouthFace.mouth} transparent depthWrite={false} toneMapped={false} />
          </mesh>
          {(pose.tear??0)>.01&&<mesh position={[-.172,.018-(pose.tear??0)*.115,.374]} scale={[.034,.062,.012]}>
            <sphereGeometry args={[1,16,12]}/><meshBasicMaterial color="#b4e3fb" transparent opacity={Math.min(.8,(pose.tear??0)*3)} depthWrite={false}/>
          </mesh>}
          <Hair look={look} longHair={longHair}/>
          {accessories?.head}
        </group>
        {[-1, 1].map((side) => (
          <group key={side}>
            {background ? <Box size={[0.22, 0.59, 0.24]} position={[side * 0.49, 1.52, 0]} color={look.top} radius={0.052} />
              : <Arm side={side} look={look} wrist={side===-1?accessories?.wrist:undefined} pose={side === 1 ? pose.right : pose.left} sweep={pose.gait ? plantedFoot(-side).z*.96/side : .025*Math.sin(time*2.2+seed+side)} sway={sway} />}
          </group>
        ))}
      </group>
      {[-1, 1].map((side) => {
        const foot = pose.seated ? {z: pose.benchSeated ? .69 : .42 * (pose.seatAmount ?? 1), y: 0,pitch:0} : plantedFoot(side);
        const x = side * 0.19;
        const footX=pose.footPlant?.[side>0?'right':'left'].x??x;
        const knee: Vec3 = pose.benchSeated ? [x,.88,.68] : [x+(footX-x)*.55, 0.56 + foot.y * 0.29 + seated * 0.46, foot.z * 0.55 + 0.042 + foot.y * 0.6 + seated * 0.57];
        const ankle: Vec3 = [footX, 0.15 + foot.y, foot.z];
        return (
          <group key={side}>
            <Segment from={[x + (holding?0:pose.weightShift??step*.018), 1.07 + breath + (holding?0:Math.abs(step)*(pose.footPlant ? .025 : .047)) - seated, 0]} to={knee} width={0.299} color={look.bottoms} />
            <Segment from={knee} to={ankle} width={inShorts ? 0.221 : 0.268} color={inShorts ? look.skin : look.bottoms} />
            <group position={[footX,.10+foot.y,foot.z+.072]} rotation={[foot.pitch,pose.footPlant?.[side>0?'right':'left'].yaw??0,0]}>
              <Box size={[.347,.19,.48]} position={[0,.013,0]} color={look.shoes} radius={.061}/>
              <Box size={[.352,.05,.485]} position={[0,-.060,.004]} color="#eee2cd" radius={.022}/>
            </group>
          </group>
        );
      })}
    </group>
  );
};
