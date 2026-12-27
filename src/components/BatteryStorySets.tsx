import {type Vec3} from '../episode';
import {Box, TextPanel} from './Shapes';
import {DigitalClock} from './props/DigitalClock';

export const GuardBooth = ({trayZ}: {trayZ: number}) => (
  <group>
    <Box size={[3.65, 3.35, 0.16]} position={[0, 1.675, -3.45]} color="#54817d" />
    <Box size={[3.95, 0.22, 2.85]} position={[0, 3.34, -2.22]} color="#293f58" castShadow />
    {[-1.77, 1.77].map((x) => (
      <Box key={x} size={[0.17, 3.22, 2.42]} position={[x, 1.61, -2.26]} color="#54817d" />
    ))}
    <Box size={[3.52, 1.02, 0.18]} position={[0, 0.51, -1.17]} color="#476572" />
    <Box size={[3.57, 0.13, 0.66]} position={[0, 1.06, -1.14]} color="#c49973" />
    <Box size={[3.62, 0.45, 0.16]} position={[0, 3.045, -1.08]} color="#34475b" />
    <TextPanel text="POS JAGA" position={[0, 3.045, -0.992]} width={2.25} height={0.44} color="#ffdc93" font="900 132px sans-serif" />
    <Box size={[0.68, 0.055, 0.65]} position={[0.23, 1.15, trayZ]} color="#52677a" />
    <pointLight position={[0, 2.85, -2.09]} color="#ffd092" intensity={15} distance={6} />
  </group>
);

export const Drain = () => (
  <group>
    <Box size={[15, 0.2, 7]} position={[0, -0.1, -2.85]} color="#747485" radius={0} />
    <Box size={[15, 0.2, 5]} position={[0, -0.1, 4.33]} color="#747485" radius={0} />
    <Box size={[5, 0.2, 1.18]} position={[4.5, -0.1, 1.24]} color="#747485" radius={0} />
    <Box size={[4.9, 0.2, 1.18]} position={[-5.05, -0.1, 1.24]} color="#747485" radius={0} />
    <Box size={[4.6, 0.1, 1.16]} position={[-0.3, -0.36, 1.24]} color="#514c61" radius={0} />
    <Box size={[0.87, 0.08, 1.12]} position={[-2.19, -0.175, 1.24]} rotation={[0, 0, -0.34]} color="#666377" radius={0} />
    <Box size={[4.45, 0.29, 0.08]} position={[-0.22, -0.15, 0.65]} color="#9b9aac" radius={0} />
    <Box size={[4.45, 0.29, 0.08]} position={[-0.22, -0.15, 1.82]} color="#9b9aac" radius={0} />
    <Box size={[0.65, 0.1, 0.78]} position={[0.79, -0.256, 1.24]} color="#777083" radius={0.015} />
    {Array.from({length: 6}, (_, i) => (
      <Box key={i} size={[0.055, 0.075, 1.17]} position={[1.08 + i * 0.176, -0.007, 1.24]} color="#333a51" radius={0.009} />
    ))}
    <Box size={[0.96, 0.075, 0.06]} position={[1.53, -0.007, 1.24]} color="#333a51" />
  </group>
);

const Rocket = ({position, shadow}: {position: Vec3; shadow?: boolean}) => {
  const body = shadow ? '#2e2741' : '#de5d49';
  const trim = shadow ? body : '#f4b777';
  return (
    <group position={position}>
      <Box size={[0.29, 0.53, 0.035]} color={body} />
      <mesh position={[0, 0.34, 0]}>
        <coneGeometry args={[0.158, 0.24, 4]} />
        <meshBasicMaterial color={body} />
      </mesh>
      {[-1, 1].map((side) => <Box key={side} size={[0.13, 0.22, 0.035]}
        position={[side * 0.16, -0.22, 0]} rotation={[0, 0, side * -0.33]} color={trim} />)}
      {!shadow && <Box size={[0.15, 0.15, 0.036]} position={[0, 0.1, 0.029]} color="#ffd985" />}
    </group>
  );
};

const Spectator = ({position, kind}: {position: Vec3; kind: 'chair' | 'cabinet' | 'washer'}) => (
  <group position={position}>
    {kind === 'chair' && <>
      <Box size={[0.62, 0.13, 0.57]} position={[0, 0.37, 0]} color="#cc794e" />
      <Box size={[0.62, 0.67, 0.095]} position={[0, 0.74, 0.24]} color="#cc794e" />
      {[-0.25, 0.25].flatMap((x) => [-0.22, 0.22].map((z) => (
        <Box key={x + ':' + z} size={[0.086, 0.36, 0.09]} position={[x, 0.18, z]} color="#965846" />
      )))}
    </>}
    {kind === 'cabinet' && <>
      <Box size={[0.77, 1.31, 0.52]} position={[0, 0.655, 0]} color="#a46a75" />
      {[-0.185, 0.185].map((x) => <Box key={x} size={[0.34, 1.11, 0.045]} position={[x, 0.67, -0.28]} color="#ce8f89" />)}
    </>}
    {kind === 'washer' && <>
      <Box size={[0.72, 0.86, 0.64]} position={[0, 0.43, 0]} color="#9ec0cd" />
      <mesh position={[0, 0.39, -0.323]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.233, 0.233, 0.05, 24]} />
        <meshStandardMaterial color="#445e85" />
      </mesh>
    </>}
  </group>
);

export const PuppetStage = ({on, lift, cheer, leaving}: {
  on: boolean; lift: number; cheer: number; leaving: number;
}) => (
  <group>
    <Box size={[3.26, 0.19, 1.65]} position={[0.62, 0.095, -2.1]} color="#9b6557" />
    <Box size={[2.89, 1.66, 0.052]} position={[0.62, 1.74, -2.23]} color={on ? '#ffe1a5' : '#d4b7a3'} glow={on ? 0.5 : 0} radius={0} />
    {[-0.87, 2.11].map((x) => <Box key={x} size={[0.11, 2.75, 0.11]} position={[x, 1.43, -2.23]} color="#a77358" />)}
    <Box size={[3.15, 0.11, 0.12]} position={[0.62, 2.625, -2.23]} color="#b08061" />
    {on && lift < 1 && <Rocket position={[0.65, 1.39 + lift * 0.74, -2.18]} shadow />}
    <Rocket position={[0.65, 1.39 + lift * 0.74, -2.44]} />
    <Box size={[0.65, 0.71, 0.48]} position={[-0.6, 0.455, -1.55]} color="#7f6266" />
    <Box size={[0.66, 0.085, 0.5]} position={[-0.6, 0.85, -1.55]} color="#c69468" />
    <group position={[1.39, 0.44, -1.68]} scale={0.61}><DigitalClock time={on ? '00:05' : '00:00'} /></group>
    <Box size={[1.52, 0.4, 0.095]} position={[-2.2, 1.32, -1.92]} color="#324d63" />
    <TextPanel text="POS JAGA ←" position={[-2.2, 1.32, -1.868]} width={1.4} height={0.36} color="#ffdf91" font="900 123px sans-serif" />
    <Spectator kind="chair" position={[-0.05 - leaving, cheer, 0.25]} />
    <Spectator kind="cabinet" position={[1.05 + leaving, cheer, 0.52]} />
    <Spectator kind="washer" position={[2.06 + leaving, cheer, 0.29]} />
  </group>
);
