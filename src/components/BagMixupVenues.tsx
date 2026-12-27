import {type Vec3} from '../episode';
import {Canopy} from './BazaarSet';
import {Box, TextPanel} from './Shapes';

const ink = '#34405a';
const wood = '#b78462';
export const stageX = -8.1;
export const stageY = 0.45;
export const postX = 7.7;

export const BazaarDirections = () => (
  <group position={[1.59, 0, -1.14]} rotation={[0, -0.09, 0]}>
    <Box size={[0.1, 2.53, 0.105]} position={[0, 1.2, 0]} color={wood} />
    <Box size={[1.42, 0.29, 0.09]} position={[-0.24, 2.44, 0]} color="#ffe4b2" />
    <TextPanel text="← UNDIAN" position={[-0.24, 2.44, 0.052]} width={1.28} height={0.27} color={ink} font="900 106px sans-serif" />
    <Box size={[1.42, 0.29, 0.09]} position={[0.25, 2.1, 0]} color="#f2c4b6" />
    <TextPanel text="POS TARI →" position={[0.25, 2.1, 0.052]} width={1.28} height={0.27} color={ink} font="900 106px sans-serif" />
  </group>
);

export const CouponBox = ({position, rotation, draw = false}: {position: Vec3; rotation?: Vec3; draw?: boolean}) => (
  <group position={position} rotation={rotation}>
    <Box size={[0.44, 0.052, 0.31]} position={[0, 0.02, 0]} color="#94bad1" radius={0.021} />
    <mesh position={[0, 0.145, 0]}>
      <boxGeometry args={[0.44, 0.257, 0.31]} />
      <meshPhysicalMaterial color="#bddeeb" roughness={0.21} transparent opacity={0.22} depthWrite={false} />
    </mesh>
    {Array.from({length: 6}, (_, i) => (
      <Box key={i} size={[0.106, 0.02, 0.095]} position={[(i % 3 - 1) * 0.105, 0.061 + Math.floor(i / 3) * 0.049, (i % 2 - 0.5) * 0.117]}
        rotation={[i * 0.1, i * 0.66, i * 0.13]} color={i % 2 ? '#fff1c8' : '#fffdf3'} radius={0.007} />
    ))}
    <Box size={[0.456, 0.034, 0.325]} position={[0, 0.274, 0]} color="#a5c6d6" radius={0.016} />
    {draw && <Box size={[0.19, 0.011, 0.026]} position={[0, 0.295, 0]} color={ink} />}
    <Box size={[0.31, 0.104, 0.015]} position={[0, 0.143, 0.157]} color="#fff2ce" radius={0.008} />
    <TextPanel text="KUPON" position={[0, 0.143, 0.166]} width={0.296} height={0.101} color={ink} font="900 138px sans-serif" />
  </group>
);

export const Microphone = ({position, rotation}: {position?: Vec3; rotation?: Vec3}) => (
  <group position={position} rotation={rotation}>
    <Box size={[0.086, 0.214, 0.087]} position={[0, 0.078, 0]} color="#455070" radius={0.029} />
    <Box size={[0.131, 0.116, 0.126]} position={[0, 0.23, 0]} color="#333950" radius={0.047} />
    <Box size={[0.096, 0.025, 0.095]} position={[0, 0.161, 0]} color="#e7a357" radius={0.01} />
  </group>
);

export const Stage = () => (
  <group position={[stageX, 0, 0]}>
    <Box size={[4.95, stageY, 3.55]} position={[0, stageY / 2, -0.45]} color="#a97b64" radius={0.026} castShadow />
    <Box size={[4.95, 0.12, 0.053]} position={[0, 0.368, 1.346]} color="#e9b575" />
    {/* Steps on the side nearest the ice stall and dance post. */}
    {[0, 1, 2].map((step) => (
      <Box key={step} size={[0.34, 0.15 * (step + 1), 1.23]}
        position={[3.31 - step * 0.34, 0.075 * (step + 1), 0.43]} color={wood} radius={0.022} />
    ))}
    <Box size={[4.82, 2.75, 0.12]} position={[0, 1.827, -2.173]} color="#f5bd83" radius={0.02} />
    <Box size={[3.99, 0.59, 0.095]} position={[0, 2.58, -2.093]} color="#ffebbb" radius={0.033} />
    <TextPanel text="UNDIAN BAZAR RT" position={[0, 2.58, -2.043]} width={3.63} height={0.535}
      color={ink} font="900 109px sans-serif" />
    <Box size={[4.86, 0.103, 0.065]} position={[0, 3.251, -2.084]} color="#fbdfa1" />
    {[-2.16, 2.13].map((x) => <Box key={x} size={[0.13, 3.05, 0.14]} color="#995c5b"
      position={[x, 1.94, -1.92]} radius={0.017} />)}
    {[-1.95, 1.95].map((x) => (
      <group key={x} position={[x, 0.46, 0.73]}>
        <Box size={[0.39, 0.6, 0.31]} position={[0, 0.32, 0]} color="#3b4a62" />
        {[0.19, 0.45].map((y) => <Box key={y} size={[0.24, 0.176, 0.019]}
          position={[0, y, 0.162]} color="#5b6a81" radius={0.06} />)}
      </group>
    ))}
    <group position={[-0.36, stageY, 0.01]}>
      <Box size={[1.42, 0.104, 0.57]} position={[0, 1.0, 0]} color="#ebc396" castShadow />
      <Box size={[1.34, 0.78, 0.081]} position={[0, 0.58, 0.288]} color="#dc936b" />
      {[-0.6, 0.6].flatMap((x) => [-0.21, 0.21].map((z) => (
        <Box key={x + ':' + z} size={[0.094, 0.949, 0.094]} position={[x, 0.482, z]} color={wood} />
      )))}
    </group>
    <Box size={[0.52, 0.42, 0.43]} position={[1.4, 0.67, -1.45]} color="#f5c777" castShadow />
    <Box size={[0.42, 0.3, 0.37]} position={[1.48, 1.03, -1.47]} color="#c58a9f" castShadow />
  </group>
);

export const DancePost = () => (
  <group position={[postX, 0, -0.72]}>
    <Canopy width={4.38} dark="#d97e76" light="#f1c78d" />
    <Box size={[2.25, 0.34, 0.1]} position={[0, 2.84, 0.88]} color="#fff2c8" />
    <TextPanel text="POS TARI" position={[0, 2.84, 0.935]} width={2.04} height={0.3} color={ink} font="900 141px sans-serif" />
    <Box size={[4.09, 0.095, 0.6]} position={[0, 0.407, 0.02]} color="#ba8c70" castShadow />
    <Box size={[4.09, 0.41, 0.093]} position={[0, 0.651, -0.25]} color="#c09575" />
    {[-1.75, 0, 1.75].map((x) => <Box key={x} size={[0.12, 0.402, 0.408]} position={[x, 0.2, 0.03]} color="#8d6857" />)}
    <group position={[-2.45, 0, -0.71]} rotation={[0, 0.23, 0]}>
      <Box size={[0.1, 1.63, 0.104]} position={[0, 0.815, 0]} color={wood} />
      <Box size={[1.55, 0.62, 0.093]} position={[0, 1.54, 0]} color="#fff0bd" />
      <TextPanel text="← SAMPING PANGGUNG" position={[0, 1.66, 0.055]} width={1.47} height={0.21}
        color={ink} font="900 60px sans-serif" />
      <TextPanel text="JALUR PENARI" position={[0, 1.44, 0.055]} width={1.37} height={0.19}
        color={ink} font="900 93px sans-serif" />
    </group>
  </group>
);

export const WetCounter = ({amount, seconds}: {amount: number; seconds: number}) => (
  <>
    {[-0.71, -0.23].map((x, index) => (
      <mesh key={x} position={[x, 1.164, 0.27 - index * 0.08]} rotation={[-Math.PI / 2, 0, 0.14]}
        scale={[0.124 + amount * 0.17, 0.09 + amount * 0.058, 1]}>
        <circleGeometry args={[1, 20]} />
        <meshBasicMaterial color="#99bccb" transparent opacity={amount * 0.68} depthWrite={false} />
      </mesh>
    ))}
    {amount > 0.66 && <mesh position={[-1.2, 1.44 - (seconds * 1.9 % 1) * 0.27, 0.21]}>
      <sphereGeometry args={[0.023, 8, 8]} />
      <meshStandardMaterial color="#a2cfe3" roughness={0.2} />
    </mesh>}
  </>
);
