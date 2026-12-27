import {type Vec3} from '../episode';
import {armJoints, type Look, type PersonPose} from './BazaarPeople';
import {lerpPosition} from './CameraRig';

const skin = '#da946c';
const hair = '#423039';
export const dimasLook: Look = {top: '#af8bd4', trim: '#9871be', bottoms: '#514653', skin, hair, shoes: '#f6ead8', style: 'dimas'};
export const fikriLook: Look = {top: '#a5c99d', trim: '#53775f', bottoms: '#bf9469', skin, hair, shoes: '#6d5853', style: 'fikri'};
export const riniLook: Look = {top: '#e48172', trim: '#bf665c', bottoms: '#584952', skin: '#d79c78', hair, shoes: '#79574c', style: 'rini'};
export const dediLook: Look = {top: '#688eb6', trim: '#5d7d9d', bottoms: '#57616b', skin: '#c58b68', hair, shoes: '#9d8568', style: 'cap'};
export const tatiLook: Look = {top: '#6eaa95', trim: '#f4cf9b', bottoms: '#6b6378', skin: '#d39873', hair, shoes: '#866f57', style: 'sunhat'};
export const childLook: Look = {top: '#efc566', trim: '#e0b45b', bottoms: '#8a7784', skin, hair, shoes: '#e6bb94', style: 'plain'};
export const customerColors = ['#d4846d', '#75aeb2', '#d0a063', '#9d90c2', '#799caa', '#c69090', '#8aa884', '#d4a36c'];

export const ease = (n: number) => {
  const value = Math.max(0, Math.min(1, n));
  return value * value * (3 - 2 * value);
};

function worldOf(pose: PersonPose, local: Vec3): Vec3 {
  const cos = Math.cos(pose.yaw), sin = Math.sin(pose.yaw), scale = pose.scale ?? 1;
  return [
    pose.at[0] + (local[0] * cos + local[2] * sin) * scale,
    pose.at[1] + local[1] * scale,
    pose.at[2] + (-local[0] * sin + local[2] * cos) * scale,
  ];
}

export function grip(pose: PersonPose, side: 'left' | 'right', target: Vec3, blend = 1) {
  const x = target[0] - pose.at[0], z = target[2] - pose.at[2];
  const cos = Math.cos(pose.yaw), sin = Math.sin(pose.yaw), scale = pose.scale ?? 1;
  const sign = side === 'right' ? 1 : -1;
  const local: Vec3 = [(x * cos - z * sin) / scale, (target[1] - pose.at[1]) / scale, (x * sin + z * cos) / scale];
  const at = lerpPosition([sign * 0.48, 1.2, 0.06], local, blend);
  pose[side] = {at};
  return worldOf(pose, armJoints(sign, at).hand);
}

export function localGrip(pose: PersonPose, side: 'left' | 'right', at: Vec3, item?: React.ReactNode, point = false) {
  pose[side] = {at, item, point};
  return worldOf(pose, armJoints(side === 'right' ? 1 : -1, at).hand);
}

export function walk(pose: PersonPose, from: Vec3, to: Vec3, progress: number, facing?: number) {
  const fraction = ease(progress);
  pose.at = lerpPosition(from, to, fraction);
  pose.gait = {
    distance: Math.hypot(to[0] - from[0], to[2] - from[2]) * fraction / (pose.scale ?? 1),
    weight: ease(progress * 7) * ease((1 - progress) * 6),
  };
  const heading = facing ?? Math.atan2(to[0] - from[0], to[2] - from[2]);
  const turn = Math.atan2(Math.sin(heading - pose.yaw), Math.cos(heading - pose.yaw));
  pose.yaw += turn * pose.gait.weight;
}
