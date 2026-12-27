import {useEffect, useMemo} from 'react';
import {type Episode, type Face, type Shot, type Vec3} from '../episode';
import {BazaarPerson, createBazaarFaces, type Look, type PersonPose} from './BazaarPeople';
import {customerColors, dediLook, dimasLook, ease, fikriLook, grip, localGrip, riniLook, tatiLook} from './BazaarCast';
import {BazaarSet, IcePop, Phone, Tote, flavors} from './BazaarSet';
import {BazaarDirections, CouponBox, DancePost, Microphone, Stage, WetCounter, postX, stageX, stageY} from './BagMixupVenues';
import {lerpPosition, useShotTime} from './CameraRig';
import {Box} from './Shapes';
import {moveBag, passBag} from './BagHandling';

type Bag = {position: Vec3; clip?: 'yellow' | 'blue'; filled?: boolean; prize?: boolean; rotation?: Vec3};
type Pop = {position: Vec3; flavor: (typeof flavors)[number]; rotation?: Vec3};
type CastMember = {look: Look; pose: PersonPose; seed: number};
const dimasShop: Vec3 = [-2.61, 0, 0.75];
const fikriShop: Vec3 = [-0.69, 0, -0.81];
const leftBag: Vec3 = [-0.82, 1.839, 0.27];
const rightBag: Vec3 = [0.22, 1.839, 0.27];
const drySpot: Vec3 = [-0.73, 1.839, -0.329];
const riniAtPost: Vec3 = [postX - 0.95, 0, 0.97];
const riniAtStage: Vec3 = [stageX + 2.77, 0, 1.12];
const dediOnStage: Vec3 = [stageX - 0.31, stageY, -0.71];
const tableTote: Vec3 = [stageX - 0.68, stageY + 1.724, 0.02];
const dimasMic: Vec3 = [stageX + 0.39, stageY, 0.72];
const prizeSpot: Vec3 = [stageX - 0.46, stageY + 1.72, 0.12];

const person = (at: Vec3, yaw: number, scale = 1, face: Face = 'neutral'): PersonPose => ({at, yaw, scale, face});

export function along(pose: PersonPose, points: Vec3[], progress: number, duration: number) {
  const lengths = points.slice(1).map((end, index) => Math.hypot(end[0] - points[index][0], end[2] - points[index][2]));
  const total = lengths.reduce((sum, length) => sum + length, 0);
  const scale = pose.scale ?? 1;
  const walkingTime = Math.min(duration, total / (1.48 * scale));
  const elapsed = Math.max(0, progress) * duration;
  const traveled = Math.min(total, elapsed * total / Math.max(0.01, walkingTime));
  const weight = ease(elapsed / 0.13) * ease((walkingTime - elapsed) / 0.13);
  let startAt = 0;
  for (const [index, length] of lengths.entries()) {
    if (traveled <= startAt + length || index === lengths.length - 1) {
      const from = points[index], to = points[index + 1];
      pose.at = lerpPosition(from, to, length ? Math.min(1, (traveled - startAt) / length) : 1);
      pose.yaw = Math.atan2(to[0] - from[0], to[2] - from[2]);
      pose.gait = {distance: traveled / scale, weight};
      return;
    }
    startAt += length;
  }
}

export const BagMixupStory = ({shot, dimasFace, subtitle}: {
  shot: Shot; dimasFace: Face; subtitle?: Episode['subtitles'][number];
}) => {
  const {seconds, progress: p} = useShotTime(shot);
  const time = shot.start + seconds;
  const faces = useMemo(createBazaarFaces, []);
  useEffect(() => () => {
    for (const face of Object.values(faces)) {
      face.eyes.dispose();
      face.mouth.dispose();
    }
  }, [faces]);
  const ratio = (a: number, b: number) => Math.max(0, Math.min(1, (p - a) / (b - a)));
  const phase = (a: number, b: number) => ease(ratio(a, b));
  const move = (from: Vec3, to: Vec3, a: number, b: number) => lerpPosition(from, to, phase(a, b));
  const pulse = (a: number, b: number, c: number, d: number) => phase(a, b) - phase(c, d);
  const dimas = person(dimasShop, 0.57, 0.83, dimasFace);
  const fikri = person(fikriShop, 0.12, 1, 'happy');
  const rini = person([1.28, 0, 0.61], -0.64, 0.92, 'happy');
  const dedi = person([1.05, 0, -0.54], -0.6, 0.96);
  const bag: Bag[] = [];
  const pops: Pop[] = [];
  const cast: CastMember[] = [];
  let coupon: {position: Vec3; rotation?: Vec3; draw?: boolean} | undefined;
  let microphone: Vec3 | undefined;
  let lid = 0;
  let wet = 0;
  let showDimas = true, showFikri = false, showRini = false, showDedi = false;
  let crowd: 'shop' | 'stage' | 'none' = 'none';
  let dancers: 'post' | 'walk' | 'stage' | 'none' = 'none';
  const cream = (position: Vec3, clip?: Bag['clip'], filled = false, prize = false) => bag.push({position, clip, filled, prize});
  const phone = (actor: PersonPose, side: 'left' | 'right', raised = false) => localGrip(actor, side,
    [side === 'right' ? 0.48 : -0.48, raised ? 1.96 : 1.54, raised ? 0.35 : 0.29],
    <Phone position={[0.014, 0.13, 0.041]} rotation={[0.25, -0.09, 0.07]} lit />);
  const iceAt = (position: Vec3, flavor: Pop['flavor'] = 'stroberi') => pops.push({position, flavor});
  const tuck = (where: Vec3): Vec3 => [where[0], where[1] - 0.22, where[2] - 0.05];
  const heldIce = (at: Vec3): Vec3 => [at[0], at[1] + 0.08, at[2] + 0.04];

  switch (shot.id) {
    case 'two-bags': {
      showFikri = showDedi = true;
      crowd = 'shop';
      dimas.at = [-1.68, 0, 0.8];
      dimas.yaw = 0.94;
      dimas.look = 0.17;
      lid = 0.61 * pulse(0, 0.18, 0.47, 0.81);
      cream(leftBag, p >= 0.73 ? 'yellow' : undefined, p > 0.45);
      cream(rightBag, p >= 0.54 ? 'blue' : undefined);
      if (p < 0.48) {
        const at = move([0.6, 1.92, 0.14], tuck(rightBag), 0.06, 0.48);
        coupon = {position: at};
        grip(dedi, 'left', [at[0] + 0.09, at[1] + 0.105, at[2]]);
      }
      if (p < 0.45) {
        const at = grip(fikri, 'left', move([-1.31, 1.74, -0.29], [-0.83, 1.74, -0.03], 0.12, 0.44));
        for (let i = 0; i < 6; i++) pops.push({position: [at[0] + (i % 3 - 1) * 0.105, at[1] + 0.09 + Math.floor(i / 3) * 0.055, at[2] - Math.floor(i / 3) * 0.06], flavor: flavors[i % 3]});
      }
      if (p > 0.44) {
        along(dimas, [[-1.68, 0, 0.8], [-1.35, 0, 0.96], [-0.46, 0, 0.91]], ratio(0.44, 0.85), 1.64);
        dimas.yaw += (2.44 - dimas.yaw) * phase(0.62, 0.89);
        const target: Vec3 = p < 0.64 ? [0.306, 1.615, 0.244] : [-0.49, 1.615, 0.235];
        grip(dimas, p < 0.64 ? 'right' : 'left', target, pulse(0.44, 0.54, 0.83, 0.97));
      }
      break;
    }
    case 'bazaar-crossing': {
      showDedi = showRini = showFikri = true;
      dancers = 'post';
      crowd = 'shop';
      cream(leftBag, 'yellow', true);
      cream(rightBag, 'blue');
      dimas.at = [0.78, 0, 0.89];
      dimas.yaw = -0.5;
      rini.at = move([2.73, 0, 0.92], [1.47, 0, 0.84], 0.03, 0.46);
      rini.yaw = -0.88;
      localGrip(rini, 'right', [0.46, 1.23 + 0.65 * pulse(0.1, 0.24, 0.45, 0.65), 0.29], undefined, p < 0.5);
      if (p > 0.52) {
        const cash = grip(rini, 'left', [1.08, 1.18, 0.7], phase(0.52, 0.75));
        cast.push({look: tatiLook, pose: person([2.4, 0, 1.96], -0.65, 0.88), seed: 8});
        grip(dimas, 'right', cash, pulse(0.65, 0.74, 0.85, 0.98));
      }
      along(dedi, [[-1.8, 0, 2.5], [-4.1, 0, 2.78], [-5.18, 0, 2.05]], ratio(0, 0.89), 5.34);
      localGrip(dedi, 'right', [0.31, 1.52, 0.38],
        <Box size={[0.49, 0.37, 0.36]} position={[-0.059, 0.114, 0.072]} color="#f5c478" radius={0.031} />);
      break;
    }
    case 'switch-the-bags': {
      showFikri = true;
      crowd = 'shop';
      dimas.at = [0.77, 0, 0.98];
      dimas.yaw = 0.82;
      wet = phase(0.03, 0.3);
      fikri.at = [-0.32, 0, -0.38];
      fikri.yaw = 0;
      const blue = p < 0.48
        ? moveBag({pose: fikri, side: 'right'}, rightBag, drySpot, ratio(0.1, 0.46))
        : moveBag({pose: fikri, side: 'left'}, drySpot, leftBag, ratio(0.73, 0.99));
      const yellow = p < 0.47 ? leftBag : p >= 0.73 ? rightBag
        : moveBag({pose: fikri, side: 'right'}, leftBag, rightBag, ratio(0.47, 0.73));
      cream(blue, 'blue');
      cream(yellow, 'yellow', true);
      fikri.nod = 0.12 + Math.sin(p * Math.PI * 3) * 0.07;
      fikri.look = p < 0.46 ? 0.13 - phase(0.18, 0.44) * 0.4 : -0.27 + phase(0.48, 0.73) * 0.43;
      break;
    }
    case 'wrong-handoff': {
      showFikri = showDedi = showRini = true;
      crowd = 'shop';
      wet = 0.42;
      dimas.at = [-0.3, 0, 0.83];
      dimas.yaw = Math.PI;
      const riniStart: Vec3 = [-1.55, 0, 0.96];
      const dediStart: Vec3 = [1.13, 0, 0.88];
      rini.at = riniStart;
      rini.yaw = 0.95;
      dedi.at = dediStart;
      dedi.yaw = -0.85;
      if (p > 0.58) along(rini, [riniStart, [-0.9, 0, 1.8], [2.53, 0, 1.94]], ratio(0.58, 1), 2.52);
      if (p > 0.76) along(dedi, [dediStart, [0.31, 0, 2.48], [-2.91, 0, 2.5]], ratio(0.76, 1), 1.44);
      const blue = p < 0.07 ? leftBag : p < 0.58
        ? passBag({pose: dimas, side: 'right'}, {pose: rini, side: 'right'}, leftBag,
          [-0.96, 1.54, 0.8], [-0.97, 1.32, 1.15], ratio(0.07, 0.58))
        : localGrip(rini, 'right', [0.5, 1.22, 0.25]);
      const yellow = p < 0.37 ? rightBag : p < 0.76
        ? passBag({pose: dimas, side: 'left'}, {pose: dedi, side: 'left'}, rightBag,
          [0.39, 1.54, 0.8], [0.63, 1.31, 1.11], ratio(0.37, 0.76))
        : localGrip(dedi, 'left', [-0.51, 1.22, 0.21]);
      dimas.look = -0.28 + 0.61 * phase(0.37, 0.55);
      dimas.nod = 0.11 * pulse(0.12, 0.22, 0.3, 0.38) + 0.11 * pulse(0.47, 0.56, 0.65, 0.76);
      rini.look = -0.16;
      dedi.look = 0.19 * phase(0.38, 0.56);
      cream(blue, 'blue');
      cream(yellow, 'yellow', true);
      break;
    }
    case 'wrong-at-post': {
      showDimas = false;
      showRini = true;
      dancers = 'post';
      rini.at = riniAtPost;
      rini.yaw = 0.64;
      rini.face = p < 0.33 ? 'happy' : 'surprised';
      rini.nod = 0.18 * pulse(0.14, 0.34, 0.52, 0.73);
      const at = localGrip(rini, 'right', [0.48, 1.2, 0.37]);
      cream(at, 'blue');
      if (p > 0.18 && p < 0.71) {
        const lift = localGrip(rini, 'left', [-0.46, 1.4 + 0.39 * phase(0.23, 0.41), 0.37]);
        coupon = {position: [lift[0] - 0.039, lift[1] + 0.04, lift[2] + 0.08]};
      }
      if (p > 0.72) phone(rini, 'left', true);
      break;
    }
    case 'phone-call':
      showFikri = true;
      crowd = 'shop';
      wet = 0.6;
      dimas.at = [0.97, 0, 0.91];
      dimas.yaw = -0.46;
      dimas.face = p < 0.45 ? 'surprised' : 'worried';
      if (p < 0.72) phone(dimas, 'right', true);
      localGrip(fikri, 'right', [0.47, 1.24 + 0.3 * pulse(0.16, 0.33, 0.57, 0.88), 0.31],
        <Box size={[0.17, 0.045, 0.22]} position={[0, 0, 0.083]} color="#edddbc" radius={0.022} />);
      if (p > 0.68) along(dimas, [[0.97, 0, 0.91], [2.48, 0, 1.72]], ratio(0.68, 1), 1.92);
      break;
    case 'empty-post': {
      along(dimas, [[2.48, 0, 1.72], [4.75, 0, 1.69], [6.31, 0, 1.18], [6.65, 0, 0.4]], ratio(0, 0.77), 4.62);
      dimas.face = 'worried';
      dimas.look = -0.32 * phase(0.54, 0.77);
      dimas.yaw -= 2.4 * phase(0.79, 1);
      const neighbor = person([4.56 + 0.68 * p, 0, 2.57], 0.7, 0.87);
      localGrip(neighbor, 'right', [0.32, 1.41, 0.4],
        <Box size={[0.45, 0.035, 0.3]} position={[-0.047, 0.08, 0.087]} color="#eaae81" />);
      cast.push({look: tatiLook, pose: neighbor, seed: 9});
      cast.push({look: {...dimasLook, top: '#7697b6', trim: '#677c91', style: 'plain'},
        pose: person([3.77 - 0.54 * p, 0, 0.98], -0.92, 0.89), seed: 11});
      dancers = p > 0.59 ? 'walk' : 'none';
      break;
    }
    case 'stage-reveal': {
      showDimas = false;
      showDedi = true;
      crowd = 'stage';
      dedi.at = dediOnStage;
      dedi.yaw = 0.04;
      dedi.face = p < 0.46 ? 'neutral' : 'surprised';
      dedi.nod = 0.24 * pulse(0.24, 0.47, 0.64, 0.92);
      cream(tableTote, 'yellow', p < 0.64);
      microphone = localGrip(dedi, 'right', [0.37, 1.99, 0.42]);
      if (p > 0.34) {
        const hold = localGrip(dedi, 'left', [-0.48, 1.4 + 0.55 * phase(0.35, 0.66), 0.42]);
        iceAt(heldIce(hold));
      }
      break;
    }
    case 'come-to-stage':
      showDedi = true;
      crowd = 'stage';
      cream(tableTote, 'yellow', true);
      dedi.at = dediOnStage;
      dedi.yaw = 0.42;
      dedi.look = 0.22;
      microphone = localGrip(dedi, 'right', [0.42, 1.72, 0.38]);
      along(dimas, [[stageX + 4, 0, -1.12], [stageX + 3.28, 0.15, 0.39],
        [stageX + 2.95, 0.3, 0.4], [stageX + 2.6, stageY, 0.42], dimasMic], ratio(0, 0.69), 4.83);
      dimas.yaw += Math.atan2(Math.sin(-0.79 - dimas.yaw), Math.cos(-0.79 - dimas.yaw)) * phase(0.66, 0.86);
      dimas.face = p > 0.77 ? 'neutral' : 'worried';
      localGrip(dimas, 'left', [-0.47, 1.22 + 0.32 * pulse(0.38, 0.55, 0.84, 1), 0.34]);
      break;
    case 'look-for-rini': {
      showRini = showDedi = true;
      crowd = 'stage';
      cream(tableTote, 'yellow', true);
      dimas.at = dimasMic;
      dimas.yaw = 0.08;
      dimas.look = -0.24 + 0.72 * phase(0.48, 0.84);
      dedi.at = [stageX - 0.46, stageY, 0.22];
      dedi.yaw = 0.63;
      if (p < 0.19) microphone = grip(dedi, 'right', move([stageX - 0.23, 2.05, 0.52], [stageX + 0.26, 2.05, 0.74], 0, 0.19));
      else microphone = localGrip(dimas, 'left', [-0.35, 1.96, 0.4]);
      rini.at = riniAtStage;
      rini.yaw = -1.7;
      const handAt = localGrip(rini, 'right', [0.5, 1.23 + 0.61 * phase(0.66, 0.86), 0.32]);
      bag.push({position: handAt, clip: 'blue', rotation: [0, Math.PI, 0]});
      break;
    }
    case 'return-the-bags': {
      showDedi = showRini = true;
      crowd = 'stage';
      dedi.at = [stageX + 1.62, stageY, 0.61];
      dedi.yaw = 0.78;
      rini.at = [stageX + 2.1, 0, 1.23];
      rini.yaw = Math.PI / 2;
      rini.face = 'happy';
      along(dimas, [dimasMic, [stageX + 2.56, stageY, 0.39], [stageX + 2.87, 0.3, 0.39],
        [stageX + 3.19, 0.15, 0.4], [stageX + 3.27, 0, 1.02]], ratio(0, 0.52), 4.16);
      if (p > 0.47) dimas.yaw = -Math.PI / 2;
      const yellowFrom = localGrip(dimas, 'right', [0.48, 1.23, 0.37]);
      const yellow = p < 0.48 ? yellowFrom : passBag(
        {pose: dimas, side: 'right'}, {pose: rini, side: 'right'}, yellowFrom,
        [stageX + 2.69, 1.48, 0.92], [stageX + 2.48, 1.26, 0.86], ratio(0.48, 0.84));
      cream(yellow, 'yellow', true);
      const blue = localGrip(rini, 'left', [-0.49, 1.25, 0.25]);
      cream(blue, 'blue');
      if (p > 0.84) {
        // Set down the empty tote before using the same hand for the coupon box.
        bag[bag.length - 1].position = [stageX + 2.08, 0.694, 1.29];
        const at = localGrip(dedi, 'right', [0.45, 1.37, 0.36]);
        coupon = {position: [at[0] - 0.1, at[1] - 0.04, at[2]]};
        rini.look = -0.29;
      }
      break;
    }
    case 'deliver-and-draw':
      showRini = showDedi = true;
      crowd = 'stage';
      dancers = 'stage';
      dimas.at = [stageX + 1.81, 0, 1.57];
      dimas.yaw = 0.64;
      rini.at = [stageX + 2.42, 0, 2.56];
      rini.yaw = -0.07;
      const coldBag = localGrip(rini, 'right', [0.47, 1.18, 0.19]);
      cream(coldBag, 'yellow', p < 0.77);
      if (p < 0.53) {
        const at = localGrip(rini, 'left', [-0.46, 1.37, 0.35 + 0.28 * phase(0.11, 0.49)]);
        iceAt(heldIce(at));
      }
      dedi.at = dediOnStage;
      dedi.yaw = 0.08;
      coupon = {position: [stageX - 0.24, stageY + 1.075, 0.12], draw: true};
      microphone = localGrip(dedi, 'right', [0.34, 1.98, 0.39]);
      if (p > 0.39) localGrip(dedi, 'left', [-0.44, 1.3 + 0.42 * phase(0.39, 0.73), 0.53],
        <Box size={[0.126, 0.109, 0.019]} position={[-0.018, 0.103, 0.051]} color="#fff4d2" radius={0.01} />);
      break;
    case 'first-prize':
    case 'label-the-prizes': {
      showDedi = true;
      crowd = 'stage';
      dancers = 'stage';
      dimas.at = [stageX + 0.49, stageY, 0.13];
      dimas.yaw = -0.54;
      dedi.at = dediOnStage;
      dedi.yaw = 0.17;
      coupon = {position: [stageX - 0.04, stageY + 1.075, 0.1], draw: true};
      const isEnding = shot.id === 'label-the-prizes';
      const rising = localGrip(dedi, 'left', [-0.51, 1.38 + 0.46 * phase(0.13, 0.49), 0.55]);
      if (!isEnding) cream(p < 0.6 ? rising : move(rising, prizeSpot, 0.6, 0.99));
      if (isEnding) {
        cream(prizeSpot, undefined, false, p > 0.23);
        if (p > 0.32) cream(move([stageX - 0.94, stageY + 0.8, -0.04], [stageX - 1.32, stageY + 1.72, 0.14], 0.32, 0.73));
        if (p > 0.49) cream(move([stageX - 0.9, stageY + 0.72, -0.08], [stageX + 0.21, stageY + 1.72, 0.065], 0.49, 0.88));
      }
      microphone = localGrip(dedi, 'right', [0.38, 1.99, 0.37]);
      if (p > 0.34 || isEnding) {
        localGrip(dimas, 'right', [0.45, 1.42 + 0.17 * pulse(0.1, 0.31, 0.66, 0.92), 0.35],
          <Box size={[0.036, 0.138, 0.038]} position={[0.03, 0.071, 0.042]} color="#7356a9" radius={0.014} />);
      }
      dimas.face = isEnding && p > 0.42 ? 'surprised' : 'happy';
      break;
    }
  }

  for (const [actor, speaker] of [[dimas, 'Dimas'], [fikri, 'Fikri'], [rini, 'Bu Rini'], [dedi, 'Pak Dedi']] as const) {
    actor.speaking = subtitle?.speaker === speaker;
  }

  if (showDimas) cast.push({look: dimasLook, pose: dimas, seed: 0});
  if (showFikri) cast.push({look: fikriLook, pose: fikri, seed: 1});
  if (showRini) cast.push({look: riniLook, pose: rini, seed: 2});
  if (showDedi) cast.push({look: dediLook, pose: dedi, seed: 3});

  if (dancers !== 'none') {
    const danceColors = ['#dd8e8e', '#8f9fcc', '#81aaad', '#d3a56f', '#aca0ca', '#8fbaa3'];
    const modes = dancers;
    for (let i = 0; i < 6; i++) {
      const kid = person(modes === 'post' ? [postX + (i - 2.5) * 0.637, 0, -0.49]
        : [stageX + 1.24 + (i % 3) * 0.7, 0, 3.19 + Math.floor(i / 3) * 0.82], modes === 'post' ? 0.08 : -0.43, 0.57, 'happy');
      kid.seated = modes === 'post';
      if (modes === 'walk') {
        if (i > 1) continue;
        along(kid, [[6.45 - i * 0.53, 0, -1.38], [4.75 - i * 0.51, 0, -1.55]], ratio(0.59, 1), 2.46);
      }
      if (shot.id === 'wrong-at-post' && i === 0) {
        localGrip(kid, 'right', [0.44, 1.26 + 0.48 * pulse(0.03, 0.24, 0.4, 0.76), 0.41]);
        kid.face = p > 0.43 ? 'surprised' : 'happy';
        kid.speaking = subtitle?.speaker === 'Anak';
      }
      if (shot.id === 'deliver-and-draw' && p > (i + 1) * 0.09) {
        const hand = localGrip(kid, 'left', [-0.43, 1.6, 0.32]);
        iceAt(heldIce(hand), flavors[i % 3 === 0 ? 1 : i % 3]);
      }
      cast.push({look: {...dimasLook, top: danceColors[i], trim: danceColors[i], style: 'plain', sash: '#f4cf54'}, pose: kid, seed: 14 + i});
    }
  }

  if (crowd !== 'none') {
    const points: Vec3[] = crowd === 'stage' ? [
      [stageX - 2.01, 0, 2.68], [stageX - 1.32, 0, 2.85], [stageX + 1.44, 0, 2.77],
      [stageX - 2.65, 0, 3.65], [stageX - 1.67, 0, 4.02], [stageX + 1.61, 0, 3.98],
      [stageX + 2.39, 0, 3.63], [stageX - 2.28, 0, 4.92],
    ] : [[-3.9, 0, -1.62], [-3.52, 0, -2.75], [1.15, 0, -2.93], [2.35, 0, -2.15],
      [3.63, 0, -1.68], [-0.47, 0, -3.44], [4.21, 0, 0.88], [-4.08, 0, 0.91]];
    points.forEach((at, i) => {
      const audience = person(at, crowd === 'stage' ? Math.PI + (i % 2 ? -0.16 : 0.16) : (i % 2 ? -0.56 : 0.68), 0.8 + i % 3 * 0.04, 'happy');
      audience.look = Math.sin(time * 0.93 + i) * 0.16;
      const raised = shot.id === 'look-for-rini' && i < 5 && p > 0.28;
      if (raised) {
        const up = phase(0.28 + i * 0.043, 0.53 + i * 0.033);
        const at = localGrip(audience, 'left', [-0.43, 1.25 + 0.86 * up, 0.35]);
        cream(at, undefined);
      }
      const look: Look = i === 0 ? tatiLook
        : {...dediLook, top: customerColors[i], trim: '#e2b686', style: i % 3 === 1 ? 'hijab' : i % 3 === 2 ? 'plain' : 'cap',
          hair: i % 3 === 1 ? customerColors[i] : dediLook.hair};
      cast.push({look, pose: audience, seed: 30 + i});
    });
  }

  return (
    <>
      <BazaarSet lid={lid} festival />
      <BazaarDirections />
      <Stage />
      <DancePost />
      <WetCounter amount={wet} seconds={seconds} />
      {cast.map(({look, pose, seed}) => <BazaarPerson key={seed} look={look} pose={pose} faces={faces} time={time} seed={seed} />)}
      {bag.map((item, index) => <Tote key={index} {...item} />)}
      {pops.map((ice, index) => <IcePop key={index} {...ice} />)}
      {coupon && <CouponBox {...coupon} />}
      {microphone && <Microphone position={microphone} rotation={[0.15, 0, -0.12]} />}
    </>
  );
};
