import {Box} from '../Shapes';

export const Shoes = ({motion}: {motion: number}) => (
  <group>
    {[-1, 1].map((side) => (
      <group key={side} position={[side * 0.255, 0, side * 0.055]} rotation={[motion * side * 0.19, side * 0.12, 0]}>
        <Box size={[0.42, 0.11, 0.82]} position={[0, 0.06, 0]} color="#fff2cb" radius={0.045} castShadow />
        <Box size={[0.39, 0.21, 0.79]} position={[0, 0.195, 0]} color="#e4833f" radius={0.08} castShadow />
        <Box size={[0.373, 0.2, 0.43]} position={[0, 0.3, -0.15]} color="#f2a04d" radius={0.065} />
        <Box size={[0.22, 0.026, 0.19]} position={[0, 0.402, -0.18]} color="#694153" />
        {[0.069, 0.139].map((z) => (
          <Box key={z} size={[0.19, 0.029, 0.036]} position={[0, 0.308, z]} color="#fff2cb" />
        ))}
      </group>
    ))}
  </group>
);
