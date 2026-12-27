import {Box, TextPanel} from '../Shapes';

export const DigitalClock = ({time = '00:00'}: {time?: string}) => (
  <group>
    <Box size={[0.91, 0.47, 0.38]} position={[0, 0.24, 0]} color="#25334d" radius={0.075} castShadow />
    <Box size={[0.78, 0.33, 0.041]} position={[0, 0.24, 0.198]} color="#151d30" radius={0.036} />
    <Box size={[0.29, 0.059, 0.15]} position={[0, 0.485, -0.03]} color="#e07657" radius={0.025} />
    <TextPanel text={time} position={[0, 0.243, 0.221]} width={0.75} height={0.28}
      font="900 172px monospace" color="#ffdc75" glow={0.35} />
  </group>
);
