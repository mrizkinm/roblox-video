import {Box} from '../Shapes';

export const ToyTrain = ({motion}: {motion: number}) => (
  <group rotation={[0, motion * 0.12, 0]}>
    <Box size={[0.58, 0.16, 1.16]} position={[0, 0.2, 0]} color="#ab3e49" radius={0.056} castShadow />
    <Box size={[0.48, 0.32, 0.63]} position={[0, 0.39, 0.19]} color="#ea7260" radius={0.07} castShadow />
    <Box size={[0.51, 0.44, 0.39]} position={[0, 0.5, -0.33]} color="#7db4a3" radius={0.05} castShadow />
    <Box size={[0.59, 0.12, 0.47]} position={[0, 0.75, -0.33]} color="#ffb95d" radius={0.04} castShadow />
    <Box size={[0.23, 0.17, 0.022]} position={[0, 0.56, -0.126]} color="#355c70" />
    <Box size={[0.16, 0.24, 0.16]} position={[0, 0.625, 0.35]} color="#90435b" radius={0.045} castShadow />
    <Box size={[0.23, 0.085, 0.23]} position={[0, 0.77, 0.35]} color="#ffb95d" />
    <Box size={[0.19, 0.14, 0.034]} position={[0, 0.43, 0.516]} color="#fff2ac" glow={0.65} />
    {[-0.29, 0.29].flatMap((x) => [-0.38, 0, 0.37].map((z) => (
      <mesh key={x + ':' + z} position={[x, 0.126, z]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.126, 0.126, 0.106, 16]} />
        <meshStandardMaterial color="#2f3856" roughness={0.48} metalness={0.05} />
      </mesh>
    )))}
  </group>
);
