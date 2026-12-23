import {Box} from '../Shapes';

export const Bed = () => (
  <group>
    <Box size={[1.75, 0.27, 2.62]} position={[0, 0.35, 0]} color="#b86b4d" radius={0.075} castShadow />
    <Box size={[1.77, 1.28, 0.22]} position={[0, 0.69, -1.21]} color="#b86b4d" radius={0.09} castShadow />
    <Box size={[1.91, 0.12, 0.27]} position={[0, 1.3, -1.21]} color="#f0ae73" />
    {[-0.68, 0.68].flatMap((x) => [-1.03, 1.03].map((z) => (
      <Box key={x + ':' + z} size={[0.21, 0.27, 0.21]} position={[x, 0.135, z]} color="#824631" castShadow />
    )))}
    <Box size={[1.66, 0.26, 2.46]} position={[0, 0.56, 0]} color="#fff0ce" radius={0.095} castShadow />
    <Box size={[1.72, 0.26, 1.81]} position={[0, 0.68, 0.31]} color="#5299a2" radius={0.095} castShadow />
    <Box size={[1.725, 0.077, 0.25]} position={[0, 0.795, -0.41]} color="#a1d4c1" />
    <Box size={[1.21, 0.22, 0.56]} position={[0, 0.76, -0.81]} color="#fbe7aa" radius={0.1} castShadow />
    {[-0.23, 0.23].map((x) => (
      <Box key={x} size={[0.081, 0.08, 0.016]} position={[x, 0.69, 1.218]} color="#203b4f" />
    ))}
    <Box size={[0.14, 0.044, 0.02]} position={[0, 0.634, 1.22]} color="#203b4f" />
  </group>
);
