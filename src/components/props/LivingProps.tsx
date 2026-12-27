import {useCurrentFrame, useVideoConfig} from 'remotion';
import {atFrame, propIds, type PropId, type Shot, type Vec3, type Zone} from '../../episode';
import {Bed} from './Bed';
import {DigitalClock} from './DigitalClock';
import {Fridge} from './Fridge';
import {Shoes} from './Shoes';
import {ToyTrain} from './ToyTrain';

type Placement = {position: Vec3; yaw?: number};
const bedroom: Record<PropId, Placement> = {
  bed: {position: [-1.82, 0, -0.87], yaw: -0.07},
  fridge: {position: [2.48, 0, -2.63], yaw: -0.19},
  shoes: {position: [1.15, 0, 0.97], yaw: -0.1},
  toyTrain: {position: [-0.91, 0, 1.23], yaw: 0.57},
  digitalClock: {position: [0.75, 1.12, -2.55]},
};
const placements: Record<Zone, Partial<Record<PropId, Placement>>> = {
  bedroom,
  street_mart: {shoes: {position: [0.8, 0, 0.73]}, toyTrain: {position: [-0.84, 0, 1.28], yaw: 0.54}},
  bridge_village: {toyTrain: {position: [-0.47, 0, 1.11], yaw: 0.48}, bed: {position: [-2.6, 0, -1.46]}},
  recycling_plant: {fridge: {position: [-1.35, 0, 0.05], yaw: 0.24}},
  guard_post: {},
};

const models = {bed: Bed, fridge: Fridge, shoes: Shoes, toyTrain: ToyTrain, digitalClock: DigitalClock};

export const LivingProps = ({shot}: {shot: Shot}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const time = frame / fps;
  const currentZone = placements[shot.zone];
  const shotTime = (frame - atFrame(shot.start, fps)) / fps;

  return propIds.map((id, index) => {
    const active = shot.activeProps.includes(id);
    const placement = currentZone[id];
    if (!placement && !active) return null;
    const {position: [x, y, z], yaw = 0} = placement ?? bedroom[id];
    const motion = active ? Math.sin(time * 6 + index * 0.78) : 0;
    const bounce = Math.abs(motion) * 0.1;
    const roll = motion * 0.06;
    const Model = models[id];
    const travel = active && shot.zone === 'street_mart' && id === 'toyTrain' ? shotTime * 0.24 : 0;
    return (
      <group key={id} position={[x + travel, y + bounce, z]} rotation={[0, yaw, roll]}>
        {id === 'digitalClock' ? <DigitalClock /> : <Model motion={motion} />}
      </group>
    );
  });
};
