import {Box} from '../Shapes';

export const Fridge = ({note = true}: {note?: boolean}) => (
  <group>
    <Box size={[1.13, 2.04, 0.92]} position={[0, 1.045, 0]} color="#70aeb1" radius={0.1} castShadow />
    <Box size={[1.08, 0.68, 0.15]} position={[0, 1.68, 0.49]} color="#b8dacc" radius={0.058} castShadow />
    <Box size={[1.08, 1.24, 0.15]} position={[0, 0.69, 0.49]} color="#b8dacc" radius={0.058} castShadow />
    <Box size={[0.1, 0.27, 0.13]} position={[-0.35, 1.57, 0.59]} color="#3d6876" castShadow />
    <Box size={[0.1, 0.34, 0.13]} position={[-0.35, 1.04, 0.59]} color="#3d6876" castShadow />
    {[-0.08, 0.24].map((x) => (
      <Box key={x} size={[0.074, 0.11, 0.018]} position={[x, 1.76, 0.572]} color="#24404e" />
    ))}
    <Box size={[0.16, 0.052, 0.024]} position={[0.08, 1.62, 0.573]} color="#24404e" />
    {note && <>
      <Box size={[0.24, 0.27, 0.018]} position={[0.23, 1.02, 0.573]} rotation={[0, 0, -0.17]} color="#ffe7a7" />
      <Box size={[0.064, 0.069, 0.028]} position={[0.23, 1.16, 0.587]} color="#d76551" />
    </>}
  </group>
);
