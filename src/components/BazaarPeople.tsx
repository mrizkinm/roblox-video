import {Quaternion, Vector3, type CanvasTexture} from 'three';
import {faceIds, type Face, type Vec3} from '../episode';
import {isCartoonFace, paintCartoonFace} from '../utils/cartoonFace';
import {canvasTexture} from '../utils/robloxTextures';
import {Box} from './Shapes';

export type Look = {
  top: string;
  trim: string;
  bottoms: string;
  skin: string;
  hair: string;
  shoes: string;
  sash?: string;
  style: 'dimas' | 'fikri' | 'rini' | 'cap' | 'sunhat' | 'plain' | 'hijab';
};

type Hand = {at: Vec3; point?: boolean; item?: React.ReactNode};

export type PersonPose = {
  at: Vec3;
  yaw: number;
  scale?: number;
  face?: Face;
  walk?: number;
  gait?: {distance: number; weight: number};
  look?: number;
  nod?: number;
  tilt?: number;
  lean?: number;
  mouthOpen?: number;
  speaking?: boolean;
  expressiveMouth?: boolean;
  reactionLift?: number;
  seated?: boolean;
  right?: Hand;
  left?: Hand;
};

type FaceArt = {eyes: CanvasTexture; mouth: CanvasTexture; talkMouth?: CanvasTexture};

export function createBazaarFaces(expressive = false): Record<Face, FaceArt> {
  return Object.fromEntries(faceIds.map((face) => [face, {eyes: canvasTexture(384, 234, (ctx) => {
    if (isCartoonFace(face)) return paintCartoonFace(ctx, face);
    const ink = '#302530';
    ctx.lineCap = 'round';
    for (const side of [-1, 1]) {
      const x = 192 + side * 77;
      ctx.fillStyle = '#fff7e6';
      ctx.beginPath();
      ctx.roundRect(x - 29, 115, 58, 82, 23);
      ctx.fill();
      ctx.fillStyle = ink;
      ctx.beginPath();
      ctx.roundRect(x - 9, 132, 30, 63, 12);
      ctx.fill();
      ctx.fillStyle = '#fff9e9';
      ctx.fillRect(x - 4, 138, 7, 11);
      ctx.strokeStyle = ink;
      ctx.lineWidth = 13;
      ctx.beginPath();
      const brow = face === 'surprised' ? 76 : 94;
      ctx.moveTo(x - 27, brow + (face === 'worried' ? side * -9 : 3));
      ctx.quadraticCurveTo(x, brow - 8, x + 25, brow + (face === 'worried' ? side * 9 : 0));
      ctx.stroke();
      ctx.fillStyle = 'rgba(203, 88, 75, 0.48)';
      ctx.beginPath();
      ctx.ellipse(x + side * 8, 222, 22, 7, side * -0.15, 0, Math.PI * 2);
      ctx.fill();
    }
  }), mouth: canvasTexture(384, 150, (ctx) => {
    ctx.translate(0, -234);
    if (isCartoonFace(face)) return paintCartoonFace(ctx, face);
    const ink = '#302530';
    ctx.lineCap = 'round';
    ctx.fillStyle = ink;
    ctx.strokeStyle = ink;
    ctx.lineWidth = 8;
    ctx.beginPath();
    if (face === 'surprised') {
      ctx.ellipse(192, 266, 28, 37, 0, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.moveTo(152, face === 'worried' ? 264 : 254);
      ctx.quadraticCurveTo(193, face === 'worried' ? 227 : 287, 230, face === 'worried' ? 255 : 248);
      ctx.stroke();
    }
  }), ...(expressive ? {talkMouth: canvasTexture(384,150,(ctx)=>{
    ctx.translate(0,-234);
    paintCartoonFace(ctx,isCartoonFace(face)?face:face==='worried'?'sad':face==='surprised'?'panic':'calm',true);
  })} : {})}])) as Record<Face, FaceArt>;
}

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

export function armJoints(side: number, target: Vec3) {
  const shoulder = new Vector3(0.41 * side, 1.86, 0);
  // Keep each grip on its own side of the torso. Two-bone IK limits the reach and keeps both arm lengths fixed.
  const hand = new Vector3(side * Math.max(0.08, side * target[0]), target[1], Math.max(-0.16, target[2]));
  const direction = hand.clone().sub(shoulder);
  const upper = 0.365;
  const lower = 0.364;
  const distance = Math.max(0.12, Math.min(upper + lower - 0.015, direction.length()));
  direction.normalize();
  const bend = new Vector3(side * 0.63, -0.72, -0.18);
  bend.addScaledVector(direction, -bend.dot(direction)).normalize();
  const along = (distance ** 2 + upper ** 2 - lower ** 2) / (2 * distance);
  const elbow = shoulder.clone().addScaledVector(direction, along)
    .addScaledVector(bend, Math.sqrt(Math.max(0, upper ** 2 - along ** 2)));
  hand.copy(shoulder).addScaledVector(direction, distance);
  return {shoulder: shoulder.toArray(), elbow: elbow.toArray(), hand: hand.toArray()};
}

const Arm = ({side, look, pose, sweep, sway}: {
  side: number; look: Look; pose?: Hand; sweep: number; sway: number;
}) => {
  const target: Vec3 = pose?.at ?? [side * (0.47 + sway), 1.19 + Math.abs(sweep) * 0.09, 0.045 + sweep * side];
  const {shoulder, elbow, hand} = armJoints(side, target);
  return (
    <>
      <Segment from={shoulder} to={elbow} width={0.245} color={look.top} />
      <Segment from={elbow} to={hand} width={0.177} color={look.skin} />
      <group position={hand} rotation={[pose?.point ? -0.03 : -0.13, 0, side * -0.11]}>
        <Box size={[0.178, 0.191, 0.172]} color={look.skin} radius={0.047} />
        {pose?.point && <Box size={[0.064, 0.164, 0.072]} position={[-side * 0.038, 0.14, 0.028]}
          color={look.skin} radius={0.024} />}
        {pose?.item}
      </group>
    </>
  );
};

const Hair = ({look}: {look: Look}) => {
  const {style, hair, trim} = look;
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

const Outfit = ({look}: {look: Look}) => (
  <>
    <Box size={[0.76, 0.74, 0.49]} position={[0, 1.56, 0]} color={look.top} radius={0.078} castShadow />
    <Box size={[0.69, 0.27, 0.42]} position={[0, 1.08, 0]} color={look.bottoms} radius={0.043} />
    {look.sash && <Box size={[0.14, 0.78, 0.038]} position={[0, 1.54, 0.264]}
      rotation={[0, 0, -0.61]} color={look.sash} radius={0.013} />}
    {look.style === 'dimas' && <>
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

export const BazaarPerson = ({look, pose, faces, time, seed = 0, background = false}: {
  look: Look; pose: PersonPose; faces: Record<Face, FaceArt>; time: number; seed?: number; background?: boolean;
}) => {
  const step = pose.gait ? Math.sin(pose.gait.distance * Math.PI * 2 / 1.2) * pose.gait.weight : pose.walk ?? 0;
  // A grip is solved in world space. Keep the shoulder frame still while holding
  // so breathing and torso sway cannot pull the hand away from the handle.
  const holding = Boolean(pose.left || pose.right);
  const sway = holding ? 0 : Math.sin(time * 2.1 + seed) * 0.016;
  const seated = pose.seated ? 0.33 : 0;
  const blinkAge = (time + seed * 0.83) % (3.74 + seed * 0.11);
  const eyes = blinkAge < 0.15 ? 0.08 + 0.92 * Math.abs(blinkAge - 0.075) / 0.075 : 1;
  const talk = pose.speaking
    ? pose.expressiveMouth ? Math.pow(Math.abs(Math.sin(time*19+seed)),1.45)*.76 : .32+Math.abs(Math.sin(time*19+seed))*.44
    : 0;
  const mouthOpen = pose.mouthOpen ?? talk;
  const face = faces[pose.face ?? 'neutral'];
  const inShorts = look.style === 'dimas' || look.style === 'fikri';
  const plantedFoot = (side: number) => {
    if (!pose.gait) return {z: side * step * 0.2, y: Math.max(0, -side * step) * 0.066};
    const cycle = (pose.gait.distance / 1.2 + (side > 0 ? 0.5 : 0)) % 1;
    const swing = Math.max(0, (cycle - 0.5) / 0.5);
    return {
      z: (cycle < 0.5 ? 0.3 - cycle * 1.2 : -0.3 + 0.6 * (swing * swing * (3 - 2 * swing))) * pose.gait.weight,
      y: Math.sin(Math.PI * swing) * 0.15 * pose.gait.weight,
    };
  };
  return (
    <group position={[pose.at[0],pose.at[1]+(holding?0:pose.reactionLift??0),pose.at[2]]} rotation={[0, pose.yaw, 0]} scale={pose.scale ?? 1}>
      <group position={[holding ? 0 : step * 0.018, (holding ? 0 : Math.abs(step) * 0.037) + sway - seated, 0]}
        rotation={[holding ? 0 : (pose.lean ?? 0), 0, holding ? 0 : sway * 0.85 + step * 0.029]}>
        <Outfit look={look} />
        <group position={[0, 2.25, 0.027]}
          rotation={[(pose.nod ?? 0) + talk * 0.04, (pose.look ?? 0) + Math.sin(time * 2.7 + seed) * 0.027, (pose.tilt ?? 0) - sway * 2]}>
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
            <meshBasicMaterial map={pose.expressiveMouth ? (mouthOpen>.18 ? face.talkMouth??face.mouth : face.mouth) : mouthOpen ? faces.surprised.mouth : face.mouth} transparent depthWrite={false} toneMapped={false} />
          </mesh>
          <Hair look={look} />
        </group>
        {[-1, 1].map((side) => (
          <group key={side}>
            {background ? <Box size={[0.22, 0.59, 0.24]} position={[side * 0.49, 1.52, 0]} color={look.top} radius={0.052} />
              : <Arm side={side} look={look} pose={side === 1 ? pose.right : pose.left} sweep={step * 0.18} sway={sway} />}
          </group>
        ))}
      </group>
      {[-1, 1].map((side) => {
        const foot = pose.seated ? {z: 0.42, y: 0} : plantedFoot(side);
        const x = side * 0.19;
        const knee: Vec3 = [x, 0.56 + foot.y * 0.29 + seated * 0.46, foot.z * 0.55 + 0.042 + foot.y * 0.6 + seated * 0.57];
        const ankle: Vec3 = [x, 0.15 + foot.y, foot.z];
        return (
          <group key={side}>
            <Segment from={[x + step * 0.018, 1.07 + sway - seated, 0]} to={knee} width={0.299} color={look.bottoms} />
            <Segment from={knee} to={ankle} width={inShorts ? 0.221 : 0.268} color={inShorts ? look.skin : look.bottoms} />
            <Box size={[0.347, 0.19, 0.48]} position={[x, 0.113 + foot.y, foot.z + 0.072]} color={look.shoes} radius={0.061} />
            <Box size={[0.352, 0.05, 0.485]} position={[x, 0.04 + foot.y, foot.z + 0.076]} color="#eee2cd" radius={0.022} />
          </group>
        );
      })}
    </group>
  );
};
