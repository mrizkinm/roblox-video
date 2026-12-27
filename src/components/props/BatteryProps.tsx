import {type Vec3} from '../../episode';
import {Box, TextPanel} from '../Shapes';

const yellow = '#ffd445';
const ink = '#24334c';

export const Battery = ({position, roll = 0, tether = false}: {position?: Vec3; roll?: number; tether?: boolean}) => (
  <group position={position} rotation={[0, 0, roll]}>
    <Box size={[0.33, 0.48, 0.29]} position={[0, 0.24, 0]} color={yellow} castShadow />
    <Box size={[0.22, 0.07, 0.2]} position={[0, 0.5, 0]} color="#faeb9d" />
    <Box size={[0.33, 0.08, 0.295]} position={[0, 0.055, 0]} color="#805130" />
    <TextPanel text="ϟ" position={[0, 0.25, 0.15]} width={0.32} height={0.28} color={ink} font="900 205px sans-serif" />
    {tether && <Box size={[0.027, 0.25, 0.027]} position={[0, 0.648, 0]} color={yellow} />}
  </group>
);

export const Reminder = ({position, rotation}: {position: Vec3; rotation?: Vec3}) => (
  <group position={position} rotation={rotation}>
    <Box size={[0.78, 0.47, 0.027]} color="#ffe7a7" />
    <TextPanel text="TOLONG ANTAR BATERAI" position={[0, 0.08, 0.015]} width={0.75} height={0.16} color={ink} font="900 69px sans-serif" />
    <TextPanel text="KE POS JAGA" position={[0, -0.095, 0.015]} width={0.69} height={0.15} color={ink} font="900 100px sans-serif" />
  </group>
);

export const ToyCar = ({position, yaw, wheel}: {position: Vec3; yaw: number; wheel: number}) => (
  <group position={position} rotation={[0, yaw, 0]}>
    <Box size={[0.57, 0.14, 1.12]} position={[0, 0.2, 0]} color="#d45850" castShadow />
    <Box size={[0.57, 0.31, 0.47]} position={[0, 0.35, 0.32]} color="#ef7d50" castShadow />
    <Box size={[0.43, 0.125, 0.024]} position={[0, 0.43, 0.557]} color="#9ce3ed" glow={0.24} />
    <Box size={[0.56, 0.055, 0.55]} position={[0, 0.265, -0.3]} color="#a74945" />
    {[-1, 1].map((side) => (
      <group key={side}>
        <Box size={[0.055, 0.12, 0.55]} position={[side * 0.256, 0.32, -0.3]} color="#f38757" />
        <group position={[side * 0.288, 0.326, -0.3]} rotation={[0, side * Math.PI / 2, 0]}>
          <TextPanel text="NARA" position={[0, 0, 0]} width={0.42} height={0.13} color="#fff2ce" font="900 180px sans-serif" />
        </group>
        {[-0.36, 0.35].map((z) => (
          <group key={z} position={[side * 0.31, 0.125, z]} rotation={[wheel, 0, 0]}>
            <mesh rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.126, 0.126, 0.105, 16]} />
              <meshStandardMaterial color={ink} />
            </mesh>
            <Box size={[0.02, 0.1, 0.035]} position={[side * 0.06, 0, 0]} color="#ffc278" />
          </group>
        ))}
      </group>
    ))}
    <Box size={[0.26, 0.045, 0.044]} position={[0, 0.22, 0.578]} color="#ffdf9b" glow={0.45} />
  </group>
);

export const Lamp = ({position, on = false, installed = false}: {position: Vec3; on?: boolean; installed?: boolean}) => (
  <group position={position}>
    <Box size={[0.56, 0.52, 0.36]} position={[0, 0.29, 0]} color="#506880" castShadow />
    <Box size={[0.32, 0.055, 0.075]} position={[0, 0.69, 0]} color={ink} />
    {[-0.145, 0.145].map((x) => <Box key={x} size={[0.055, 0.16, 0.075]} position={[x, 0.615, 0]} color={ink} />)}
    <Box size={[0.4, 0.31, 0.035]} position={[0, 0.31, -0.195]} color={on ? '#fff2b2' : '#a4a5a2'} glow={on ? 2.8 : 0} />
    <Box size={[0.21, 0.26, 0.024]} position={[0, 0.28, 0.194]} color={installed ? yellow : ink} />
    <TextPanel text="ϟ" position={[0, 0.28, 0.209]} width={0.21} height={0.22} color={installed ? ink : yellow} font="900 180px sans-serif" />
    {on && <pointLight position={[0, 0.35, -0.3]} intensity={13} color="#ffca74" distance={3.6} />}
  </group>
);

export const Cart = ({position, yaw, wheel}: {position: Vec3; yaw: number; wheel: number}) => (
  <group position={position} rotation={[0, yaw, 0]}>
    <Box size={[1.28, 0.105, 1.22]} position={[0, 0.23, 0]} color="#a95250" castShadow />
    {[-0.48, 0.48].map((x) => (
      <group key={x}>
        <Box size={[0.075, 0.98, 0.08]} position={[x, 0.75, -0.58]} rotation={[-0.13, 0, 0]} color="#d39664" />
        {[-0.43, 0.43].map((z) => (
          <group key={z} position={[x, 0.12, z]} rotation={[wheel, 0, 0]}>
            <mesh rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.12, 0.12, 0.13, 16]} />
              <meshStandardMaterial color="#283244" />
            </mesh>
            <Box size={[0.14, 0.08, 0.03]} color="#d39664" />
          </group>
        ))}
      </group>
    ))}
    <Box size={[1.1, 0.085, 0.09]} position={[0, 1.24, -0.635]} color="#ffc487" />
  </group>
);
