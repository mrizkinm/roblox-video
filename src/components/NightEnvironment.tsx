import {useCurrentFrame, useVideoConfig} from 'remotion';
import {type Shot, type Vec3} from '../episode';
import {LivingProps} from './props/LivingProps';
import {Box, TextPanel} from './Shapes';

const midnight = '#132038';
const practical = '#ffcf86';

const HangingLight = ({position, drop = 0.66}: {position: Vec3; drop?: number}) => (
  <group position={position}>
    <Box size={[0.045, drop, 0.045]} position={[0, drop / 2, 0]} color="#364258" radius={0} />
    <Box size={[0.73, 0.15, 0.42]} position={[0, 0.014, 0]} color="#936949" radius={0.065} />
    <Box size={[0.55, 0.078, 0.28]} position={[0, -0.071, 0]} color="#ffe0a0" glow={1.1} />
    <pointLight position={[0, -0.22, 0]} color={practical} intensity={19} distance={8} />
  </group>
);

const Bedroom = () => (
  <group>
    <Box size={[10, 0.24, 13]} position={[0, -0.14, 1]} color="#83563f" radius={0} />
    {Array.from({length: 19}, (_, i) => (
      <Box key={i} size={[0.502, 0.045, 13]} position={[(i - 9) * 0.52, -0.0225, 1]}
        color={['#be885d', '#b77f55', '#cb9569', '#b4815f'][i % 4]} radius={0} />
    ))}
    <Box size={[10, 5.1, 0.19]} position={[0, 2.52, -4.17]} color="#6a7898" radius={0} />
    <Box size={[0.18, 5.1, 10]} position={[-4.9, 2.52, 0.7]} color="#687797" radius={0} />
    <Box size={[0.18, 5.1, 10]} position={[4.9, 2.52, 0.7]} color="#687797" radius={0} />
    <Box size={[10, 0.28, 0.12]} position={[0, 0.14, -3.995]} color="#a8927c" />
    <group position={[-0.98, 3.04, -4.011]}>
      <Box size={[3.21, 2.19, 0.12]} color="#d5b891" />
      <Box size={[2.99, 1.97, 0.04]} position={[0, 0, 0.089]} color="#325482" glow={0.6} />
      <mesh position={[0.85, 0.46, 0.122]}>
        <circleGeometry args={[0.21, 32]} />
        <meshBasicMaterial color="#f8e4b6" toneMapped={false} />
      </mesh>
      {Array.from({length: 19}, (_, i) => (
        <Box key={i} size={[0.028 + (i % 3) * 0.008, 0.04, 0.012]}
          position={[-1.39 + ((i * 37) % 281) / 100, -0.33 + ((i * 29) % 120) / 100, 0.123]}
          color={i % 3 ? '#aac8f0' : '#fee6b1'} glow={0.55} radius={0} />
      ))}
      {Array.from({length: 9}, (_, i) => (
        <Box key={i} size={[0.24, 0.26 + (i % 3) * 0.13, 0.025]}
          position={[(i - 4) * 0.32, -0.83 + (i % 3) * 0.065, 0.137]}
          color={i % 2 ? '#263957' : '#20324f'} radius={0} />
      ))}
      <Box size={[0.074, 2, 0.07]} position={[0, 0, 0.164]} color="#d5b891" />
      <Box size={[3.04, 0.073, 0.07]} position={[0, -0.09, 0.164]} color="#d5b891" />
      <Box size={[3.36, 0.12, 0.34]} position={[0, -1.07, 0.15]} color="#f0c69a" />
    </group>
    <Box size={[3.42, 0.046, 2.26]} position={[0.41, 0.025, 0.85]} color="#795c83" radius={0.02} />
    <Box size={[3.19, 0.025, 2.04]} position={[0.41, 0.049, 0.85]} color="#b37f8f" radius={0.01} />
    <Box size={[2.92, 0.025, 1.78]} position={[0.41, 0.06, 0.85]} color="#a57489" radius={0.01} />
    <group position={[0.78, 0, -2.65]}>
      <Box size={[1.42, 0.16, 0.89]} position={[0, 1.04, 0]} color="#bd855b" castShadow />
      {[-0.55, 0.55].flatMap((x) => [-0.33, 0.33].map((z) => (
        <Box key={x + ':' + z} size={[0.13, 0.96, 0.14]} position={[x, 0.48, z]} color="#9b6146" castShadow />
      )))}
      <Box size={[1.19, 0.25, 0.053]} position={[0, 0.83, 0.394]} color="#b57a53" />
      <Box size={[0.24, 0.052, 0.055]} position={[0, 0.84, 0.434]} color="#e5b775" />
      <Box size={[0.46, 0.061, 0.29]} position={[-0.43, 1.15, -0.11]} rotation={[0, -0.19, 0]} color="#e88c68" />
    </group>
    <HangingLight position={[1.75, 3.75, -1.65]} />
  </group>
);

const StreetMart = () => (
  <group>
    <Box size={[20, 0.2, 16]} position={[0, -0.27, 1.8]} color="#2d3547" radius={0} />
    <Box size={[15, 0.18, 7.9]} position={[0, -0.09, -1.55]} color="#4f5b6d" radius={0} />
    <Box size={[15, 0.24, 0.23]} position={[0, -0.128, 2.43]} color="#9b93a0" />
    {Array.from({length: 35}, (_, i) => (
      <mesh key={i} position={[(i % 7 - 3) * 0.52, 0.018, 1.95 - Math.floor(i / 7) * 0.51]} receiveShadow>
        <cylinderGeometry args={[0.115, 0.115, 0.036, 12]} />
        <meshStandardMaterial color="#626e80" roughness={0.49} metalness={0.05} />
      </mesh>
    ))}
    <Box size={[7.6, 4.3, 2.25]} position={[0, 2.15, -4.48]} color="#637e92" radius={0.075} castShadow />
    <Box size={[7.95, 0.23, 2.75]} position={[0, 4.31, -4.38]} color="#e28a61" castShadow />
    <Box size={[7.25, 0.97, 0.28]} position={[0, 3.66, -3.2]} color="#263a52" castShadow />
    <Box size={[4.38, 0.72, 0.14]} position={[0, 3.66, -3.015]} color="#814b52" radius={0.095} />
    <TextPanel text="Warga Mart" position={[0, 3.685, -2.938]} width={3.66} height={0.68}
      font="900 125px sans-serif" color="#ffe3a2" glow={1.9} />
    <Box size={[7.61, 0.1, 0.24]} position={[0, 3.02, -3.13]} color="#faad72" glow={0.45} />
    {[-2.51, 0, 2.51].map((x, index) => (
      <group key={x} position={[x, 0, -3.255]}>
        <Box size={[index === 1 ? 1.58 : 2.15, 2.52, 0.25]} position={[0, 1.35, 0]} color="#233b50" />
        <Box size={[index === 1 ? 1.39 : 1.96, 2.31, 0.035]} position={[0, 1.35, 0.144]}
          color={index === 1 ? '#c9965b' : '#e7ab5f'} glow={0.73} />
        <Box size={[0.064, 2.32, 0.049]} position={[0, 1.35, 0.166]} color="#525063" />
        <Box size={[index === 1 ? 1.4 : 1.94, 0.069, 0.052]} position={[0, 1.2, 0.167]} color="#525063" />
      </group>
    ))}
    <group position={[-3.15, 0, 0.2]}>
      <Box size={[0.34, 0.15, 0.34]} position={[0, 0.075, 0]} color="#8a8690" castShadow />
      <Box size={[0.14, 3.82, 0.14]} position={[0, 1.91, 0]} color="#3e485a" castShadow />
      <Box size={[1.01, 0.12, 0.14]} position={[0.45, 3.75, 0]} color="#3e485a" />
      <HangingLight position={[0.92, 3.5, 0]} drop={0.25} />
    </group>
  </group>
);

const Crate = ({position, color}: {position: Vec3; color: string}) => (
  <group position={position}>
    <Box size={[0.94, 0.76, 0.84]} position={[0, 0.38, 0]} color={color} castShadow />
    <Box size={[0.94, 0.076, 0.034]} position={[0, 0.11, 0.426]} color="#c7a077" />
    <Box size={[0.94, 0.076, 0.034]} position={[0, 0.65, 0.426]} color="#c7a077" />
    <Box size={[0.47, 0.085, 0.033]} position={[0, 0.39, 0.43]} rotation={[0, 0, 0.48]} color="#c7a077" />
  </group>
);

const BridgeVillage = () => (
  <group>
    <Box size={[18, 0.2, 17]} position={[0, -0.1, 0]} color="#5f5c63" radius={0} />
    <Box size={[10.5, 0.65, 5.3]} position={[0, 4.9, -2.85]} color="#47566e" castShadow />
    {[-3.85, 3.85].map((x) => (
      <Box key={x} size={[0.84, 4.6, 1.3]} position={[x, 2.3, -2.32]} color="#717e8b" castShadow />
    ))}
    {[-4.4, -2.2, 0].map((z) => (
      <Box key={z} size={[11.05, 0.3, 0.3]} position={[0, 4.49, z]} color="#6b7385" castShadow />
    ))}
    <Box size={[9.8, 4.77, 0.21]} position={[0, 2.385, -5.31]} color="#4a5970" radius={0} />
    <Box size={[10, 0.19, 0.24]} position={[0, 3.31, -5.14]} color="#67748a" />
    <Box size={[1.32, 2.32, 0.79]} position={[1.95, 1.16, -3.64]} color="#795c63" castShadow />
    {[-0.29, 0.29].map((x) => (
      <group key={x} position={[1.95 + x, 1.15, -3.23]}>
        <Box size={[0.55, 2.11, 0.055]} color="#a98073" castShadow />
        <Box size={[0.066, 0.22, 0.068]} position={[-Math.sign(x) * 0.17, 0.1, 0.056]} color="#e3af71" />
      </group>
    ))}
    <Crate position={[-2.49, 0, -2.64]} color="#96734f" />
    <Crate position={[-1.58, 0, -2.88]} color="#a47a58" />
    <Crate position={[-2.46, 0.76, -2.6]} color="#ad8560" />
    <Crate position={[2.98, 0, -2.53]} color="#a47a58" />
    <HangingLight position={[-1.7, 3.42, -0.74]} drop={1.05} />
    <HangingLight position={[2.3, 3.59, -1.62]} drop={0.88} />
  </group>
);

const RecyclingPlant = ({staged = false}: {staged?: boolean}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const time = frame / fps;
  const amber = Math.floor(time * 3) % 2 === 0;
  return (
    <group>
      {!staged && <Box size={[15, 0.2, 15]} position={[0, -0.1, 0.9]} color="#747485" radius={0} />}
      <Box size={[12, 5.1, 0.44]} position={[0, 2.55, -4.42]} color="#555e78" castShadow />
      <Box size={[5.8, 4.12, 0.32]} position={[0, 2.1, -4.131]} color="#37445e" castShadow />
      {Array.from({length: 13}, (_, i) => (
        <Box key={i} size={[5.51, 0.265, 0.1]} position={[0, 0.285 + i * 0.293, -3.925]}
          color={i % 2 ? '#73869a' : '#8090a0'} radius={0.018} />
      ))}
      {[-2.81, 2.81].map((x) => (
        <Box key={x} size={[0.14, 4.11, 0.21]} position={[x, 2.07, -3.866]} color="#ab9e96" />
      ))}
      <Box size={[0.86, 0.3, 0.16]} position={[0, 4.42, -4.05]} color="#283951" />
      <Box size={[0.24, 0.2, 0.063]} position={[-0.218, 4.42, -3.941]} color="#fc5d60" glow={amber ? 0.16 : 1.4} />
      <Box size={[0.24, 0.2, 0.063]} position={[0.218, 4.42, -3.941]} color="#ffcc65" glow={amber ? 1.4 : 0.16} />
      {!staged && <group position={[1.85, 0, -0.77]} rotation={[0, 0.47, 0]}>
        <Box size={[1.31, 0.24, 4.1]} position={[0, 0.51, 0]} color="#446170" castShadow />
        <Box size={[1.03, 0.11, 3.98]} position={[0, 0.67, 0]} color="#232f43" />
        {[-0.57, 0.57].map((x) => (
          <Box key={x} size={[0.13, 0.18, 4.08]} position={[x, 0.73, 0]} color="#b7a583" />
        ))}
        {Array.from({length: 13}, (_, i) => (
          <Box key={i} size={[1, 0.022, 0.05]} position={[0, 0.732, -1.96 + (i * 0.302 + time * 0.52) % 3.92]}
            color="#6b7487" radius={0} />
        ))}
        {[-1.48, 1.48].map((z) => (
          <Box key={z} size={[0.97, 0.48, 0.32]} position={[0, 0.24, z]} color="#49556a" castShadow />
        ))}
      </group>}
      <HangingLight position={[-1.65, 3.48, -1.5]} />
    </group>
  );
};

const sets = {
  bedroom: Bedroom,
  street_mart: StreetMart,
  bridge_village: BridgeVillage,
  recycling_plant: RecyclingPlant,
  guard_post: RecyclingPlant,
};

export const NightEnvironment = ({shot, staged = false}: {shot: Shot; staged?: boolean}) => {
  const Set = sets[shot.zone];
  const [x, , z] = shot.lookAt;
  return (
    <>
      <color attach="background" args={[midnight]} />
      <fogExp2 attach="fog" args={[midnight, 0.035]} />
      <hemisphereLight args={['#6088c4', '#1f2838', 1]} />
      <directionalLight position={[-4.2, 6.3, -3.6]} color="#8bb4ff" intensity={1.1} />
      <directionalLight position={[3, 7, 5]} color="#ffe7cf" intensity={1.75} castShadow
        shadow-mapSize={[1024, 1024]} shadow-camera-left={-6} shadow-camera-right={6}
        shadow-camera-top={6} shadow-camera-bottom={-6} shadow-normalBias={0.035} />
      <pointLight position={[x + 0.45, 3.5, z + 2.5]} color={practical} intensity={29} distance={10} />
      <Set staged={staged} />
      {!staged && <LivingProps shot={shot} />}
    </>
  );
};
