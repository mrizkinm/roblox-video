import {MathUtils} from 'three';
import {type Actor, type Shot, type Vec3} from '../episode';
import {Drain, GuardBooth, PuppetStage} from './BatteryStorySets';
import {lerpPosition, useShotTime} from './CameraRig';
import {RobloxR6Character} from './RobloxR6Character';
import {Box} from './Shapes';
import {Battery, Cart, Lamp, Reminder, ToyCar} from './props/BatteryProps';
import {Bed} from './props/Bed';
import {DigitalClock} from './props/DigitalClock';
import {Fridge} from './props/Fridge';

type Pose = {position: Vec3; yaw?: number; bounce?: number};
type Props = {
  fridge?: Pose;
  car?: Pose;
  cart?: Pose;
  battery?: {position: Vec3; roll?: number};
  guard?: Actor;
  lamp?: {position: Vec3; on?: boolean; installed?: boolean};
};

const left = -Math.PI / 2;
const right = Math.PI / 2;
const charger: Vec3 = [1.17, 1.12, -2.45];
const cabinet: Vec3 = [2.27, 0, -2.13];
const stop: Vec3 = [-0.92, 0, -0.88];
const outside: Vec3 = [-1.35, 0, -0.05];
const drainEntry: Vec3 = [-2.65, 0, 1.24];
const drainFlat: Vec3 = [-1.79, -0.31, 1.24];
const nearBattery: Vec3 = [0.03, -0.31, 1.24];
const loaded: Vec3 = [0.38, -0.31, 1.24];
const tray: Vec3 = [0.23, 1.18, -0.83];
const cartParked: Vec3 = [-1.65, 0, 0.68];
const lightStand: Vec3 = [-0.6, 0.90, -1.55];
const guardAtWindow: Vec3 = [-0.6, 0, -2.03];

export const BatteryStory = ({shot}: {shot: Shot}) => {
  const {seconds, progress} = useShotTime(shot);
  const {id, zone, actor} = shot;
  const phase = (start: number, end: number) => MathUtils.clamp((seconds - start) / (end - start), 0, 1);
  const move = (from: Vec3, to: Vec3, start: number, end: number) => lerpPosition(from, to, phase(start, end));
  const hop = Math.abs(Math.sin(seconds * 8)) * 0.115;
  const staged: Props = {};

  switch (id) {
    case 'midnight':
      staged.fridge = {position: seconds < 1.25
        ? move(cabinet, [1.63, 0, -2.31], 0.62, 1.25)
        : move([1.63, 0, -2.31], [4.7, 0, -0.33], 1.39, 2.72),
      yaw: MathUtils.lerp(0, 0.85, phase(1.27, 1.75)), bounce: seconds > 0.62 ? hop : 0};
      if (seconds < 1.25) staged.battery = {position: charger};
      break;
    case 'reminder':
      staged.car = {position: move([-1.8, 0, -0.21], [3.6, 0, 0.53], 0.8, 3.45), yaw: 0.89};
      break;
    case 'chase-market':
      staged.fridge = {position: move([-1.2, 0, -0.91], [2.95, 0, -1.34], 0, 3.6),
        yaw: MathUtils.lerp(0.95, 2.1, phase(2.75, 3.7)), bounce: hop};
      staged.car = {position: move([-2.2, 0, 0.08], [1.96, 0, -0.15], 0, 3.9), yaw: right};
      break;
    case 'catch-up':
      staged.fridge = {position: move([-2.28, 0, -0.92], stop, 0, 1.15), yaw: 0.38,
        bounce: hop * (1 - phase(0.75, 1.15))};
      staged.car = {position: move([-2.72, 0, 0.3], [-1.53, 0, -0.18], 0.5, 2.4), yaw: 0.98};
      break;
    case 'follow-sign':
      staged.fridge = {position: move(stop, [-3.41, 0, -0.18], 1.56, 3.45),
        yaw: MathUtils.lerp(0.38, left, phase(1.15, 2)), bounce: hop * phase(1.35, 1.8)};
      staged.car = {position: move([-1.53, 0, -0.18], [-3.75, 0, 0.38], 1.55, 3.45), yaw: left};
      break;
    case 'at-window':
      staged.fridge = {position: outside, yaw: MathUtils.lerp(0.08, 0.48, phase(0.56, 1.6))};
      staged.car = {position: [-2.3, 0, -0.32], yaw: 0.64};
      staged.guard = {from: guardAtWindow, yaw: 0.2, action: 'reach'};
      break;
    case 'battery-falls': {
      staged.fridge = {position: outside, yaw: 0.48};
      if (seconds >= 0.55) {
        const p = phase(0.9, 2.85);
        const position = move([-1.33, 0.49, 0.69], [0.75, -0.04, 1.24], 0.55, 2.85);
        if (p > 0 && p < 1) position[1] += Math.abs(Math.sin(p * Math.PI * 3)) * (1 - p) * 0.32;
        staged.battery = {position, roll: -p * Math.PI * 4.5};
      }
      break;
    }
    case 'open-drain':
      staged.fridge = {position: move(outside, [-1.55, 0, -0.74], 0.25, 0.95), yaw: 0.48};
      staged.car = {position: seconds < 1.7 ? move(drainEntry, drainFlat, 0.82, 1.7)
        : move(drainFlat, nearBattery, 1.7, 3.8), yaw: left};
      staged.battery = {position: [0.75, -0.04, 1.24], roll: -Math.PI / 2};
      break;
    case 'load-battery':
      staged.car = {position: move(nearBattery, loaded, 0.37, 1.53), yaw: left};
      staged.battery = {position: move([0.75, -0.04, 1.24], [0.69, 0.018, 1.24], 1.6, 2.57),
        roll: -Math.PI / 2 + Math.sin(phase(1.6, 2.57) * Math.PI) * 0.65};
      break;
    case 'hand-over': {
      const car = seconds < 1.25 ? move(loaded, drainFlat, 0, 1.25) : move(drainFlat, drainEntry, 1.25, 1.89);
      const cargo: Vec3 = [car[0] + 0.31, car[1] + 0.328, car[2]];
      staged.car = {position: car, yaw: left};
      staged.battery = {position: seconds < 1.89 ? cargo : seconds < 2.58
        ? move(cargo, [-1.58, 1.48, 0.63], 1.89, 2.58)
        : move([-1.58, 1.48, 0.63], tray, 2.58, 3.56),
      roll: -Math.PI / 2 * (1 - phase(1.89, 2.58))};
      staged.fridge = {position: [-1.55, 0, -0.74], yaw: 0.48, bounce: hop * phase(2.89, 3.56)};
      staged.guard = {from: guardAtWindow, yaw: 0.1, action: 'reach'};
      break;
    }
    case 'test-lamp':
      staged.guard = {from: guardAtWindow, yaw: 0.15, action: 'reach'};
      staged.lamp = {position: [0.64, 1.13, -1.29], installed: seconds >= 1.38, on: seconds >= 1.72 && seconds < 2.71};
      if (seconds < 1.38) staged.battery = {position: move(tray, [0.64, 1.38, -1.02], 0.1, 1.38)};
      break;
    case 'back-to-stage':
      staged.guard = {from: [1.85, 0, -0.71], to: [-2.9, 0, -0.71], yaw: left, action: 'reach'};
      staged.lamp = {position: [1.85 - 4.75 * progress - 0.57, 1.22, -0.18], installed: true};
      staged.car = {position: move([2.25, 0, 0.13], [-1.94, 0, 0.08], 0, 3.95), yaw: left};
      staged.fridge = {position: move([3.55, 0, -1.05], [0.25, 0, -0.99], 0, 3.95), yaw: left, bounce: hop * (1 - progress * 0.7)};
      break;
    case 'light-screen':
      staged.guard = {from: [-1.37, 0, -1.38], yaw: right, action: 'reach'};
      staged.lamp = {position: move([-0.91, 1.13, -1.47], lightStand, 0, 0.95), installed: true, on: seconds >= 1.45};
      break;
    case 'rocket-launch':
      staged.lamp = {position: lightStand, installed: true, on: true};
      staged.fridge = {position: move([-3.48, 0, 0.72], [-1.76, 0, 0.62], 0.53, 2.9), yaw: 0.48, bounce: hop * 0.38};
      break;
    case 'rest-on-cart':
      staged.lamp = {position: lightStand, installed: true, on: true};
      staged.cart = {position: cartParked, yaw: left};
      staged.fridge = {position: move([-2.56, 0, 0.56], [-1.65, 0.28, 0.68], 0.43, 2.43), yaw: left, bounce: hop * (1 - progress) * 0.5};
      break;
    case 'ride-home': {
      const cart = move([1.45, 0, -0.2], [-2.44, 0, -0.2], 0, 3.45);
      staged.cart = {position: cart, yaw: left};
      staged.fridge = {position: [cart[0], 0.28, cart[2]], yaw: -0.95};
      staged.car = {position: move([0.44, 0, 0.83], [-3.78, 0, 0.83], 0, 3.45), yaw: left};
      break;
    }
  }

  const {car, cart, fridge, battery, guard, lamp} = staged;
  const carrying = ['midnight', 'chase-market', 'catch-up', 'follow-sign', 'at-window', 'battery-falls'].includes(id) && !battery;
  const trayZ = id === 'test-lamp' ? MathUtils.lerp(-0.83, -1.25, phase(0, 0.6)) : -0.83;
  const stageOn = id === 'light-screen' ? seconds >= 1.45 : id === 'rocket-launch' || id === 'rest-on-cart';
  const launch = id === 'rocket-launch' ? phase(0.45, 2.4) : id === 'rest-on-cart' ? 1 : 0;
  const notePosition = actor ? lerpPosition(actor.from, actor.to ?? actor.from, progress) : [0, 0, 0] as Vec3;
  const atPlant = zone === 'recycling_plant' || zone === 'guard_post';

  return (
    <>
      {zone === 'bedroom' && <>
        <group position={[-1.82, 0, -0.87]}><Bed /></group>
        <group position={[0.63, 1.12, -2.56]}><DigitalClock time={id === 'midnight' && seconds < 0.53 ? '23:59' : '00:00'} /></group>
        <Box size={[0.47, 0.12, 0.42]} position={charger} color="#bb8e35" />
        {id === 'reminder' && <Reminder
          position={seconds < 0.38 ? [0.91, 0.079, -0.1] : [notePosition[0] + 0.37, 1.16, notePosition[2] + 0.68]}
          rotation={seconds < 0.38 ? [-Math.PI / 2, 0, 0] : [0, -0.05, -0.12]} />}
      </>}
      {zone === 'bridge_village' && <PuppetStage on={stageOn} lift={launch}
        cheer={id === 'rocket-launch' ? hop * phase(0.6, 1.8) * 1.45 : 0}
        leaving={id === 'rest-on-cart' ? progress * 2.2 : 0} />}
      {atPlant && <>
        <Drain />
        <GuardBooth trayZ={trayZ} />
        {id === 'test-lamp' && <group position={[-0.83, 1.11, -1.39]} scale={0.88}><DigitalClock time="00:04" /></group>}
        {id === 'at-window' && <Lamp position={[0.64, 1.13, -1.29]} />}
      </>}
      {cart && <Cart position={cart.position} yaw={cart.yaw ?? 0} wheel={id === 'ride-home' ? -seconds * 9.4 : 0} />}
      {fridge && <group position={[fridge.position[0], fridge.position[1] + (fridge.bounce ?? 0), fridge.position[2]]}
        rotation={[0, fridge.yaw ?? 0, (fridge.bounce ?? 0) * 0.42]}>
        <Fridge note={false} />
        {carrying && <group position={[-0.35, 0.47, 0.67]} rotation={[0, 0, Math.sin(seconds * 8) * 0.16]}>
          <Battery tether />
        </group>}
        {id === 'midnight' && seconds < 2.21 && <Reminder position={[0.22, 1.15, 0.59]} rotation={[0, 0, -0.1]} />}
      </group>}
      {id === 'midnight' && seconds >= 2.21 && <Reminder position={move([3.02, 1.23, -1.0], [0.91, 0.079, -0.1], 2.21, 3.33)}
        rotation={[-phase(2.21, 3.33) * Math.PI / 2, 0, -0.12]} />}
      {car && <ToyCar position={car.position} yaw={car.yaw ?? 0} wheel={seconds * 9.8} />}
      {battery && <Battery {...battery} />}
      {lamp && <Lamp {...lamp} />}
      {guard && <RobloxR6Character shot={shot} actor={guard} face="neutral" guard />}
    </>
  );
};
