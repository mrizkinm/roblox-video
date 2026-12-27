import {type Vec3} from '../episode';
import {type PersonPose} from './BazaarPeople';
import {grip} from './BazaarCast';
import {lerpPosition} from './CameraRig';

type Side = 'left' | 'right';
type Holder = {pose: PersonPose; side: Side};
const smooth = (t: number) => {
  const x = Math.max(0, Math.min(1, t));
  return x * x * (3 - 2 * x);
};

// The bag stays on the surface during the reach, follows the carrying hand,
// then stays on its destination while the fingers withdraw.
export function moveBag(holder: Holder, from: Vec3, to: Vec3, time: number) {
  const reach = smooth(time / 0.2);
  const travel = smooth((time - 0.2) / 0.6);
  const release = smooth((time - 0.8) / 0.2);
  const target = lerpPosition(from, to, travel);
  target[1] += Math.sin(travel * Math.PI) * 0.17;
  const hand = grip(holder.pose, holder.side, target, reach * (1 - release));
  return time <= 0.2 ? from : time >= 0.8 ? to : hand;
}

// Both actors share the exact same grip point during the contact interval.
// Ownership changes only after the recipient's hand has reached the handle.
export function passBag(giver: Holder, receiver: Holder, from: Vec3, contact: Vec3, to: Vec3, time: number): Vec3 {
  const reach = smooth(time / 0.15);
  const approach = smooth((time - 0.15) / 0.3);
  const receive = smooth((time - 0.3) / 0.15);
  const depart = smooth((time - 0.65) / 0.35);
  const release = smooth((time - 0.65) / 0.17);
  const target = time < 0.65 ? lerpPosition(from, contact, approach) : lerpPosition(contact, to, depart);
  // Front and rear handles have separate grip points so the palms stay apart.
  const giverHand = grip(giver.pose, giver.side, [target[0], target[1], target[2] + 0.12], reach * (1 - release));
  const receiverHand = grip(receiver.pose, receiver.side, [target[0], target[1], target[2] - 0.12], receive);
  if (time <= 0.15) return from;
  return time < 0.65
    ? [giverHand[0], giverHand[1], giverHand[2] - 0.12]
    : [receiverHand[0], receiverHand[1], receiverHand[2] + 0.12];
}
