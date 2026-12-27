import {useEffect, useMemo} from 'react';
import {type Episode, type Face, type Shot, type Vec3} from '../episode';
import {BazaarPerson, createBazaarFaces, type Look, type PersonPose} from './BazaarPeople';
import {BazaarSet, IcePop, Phone, Slip, Tote, flavors} from './BazaarSet';
import {lerpPosition, useShotTime} from './CameraRig';
import {Box} from './Shapes';
import {childLook, customerColors, dediLook, dimasLook, ease, fikriLook, grip, localGrip, riniLook, tatiLook, walk} from './BazaarCast';

const backRow: Vec3[] = [
  [-3.84, 0, -2.03], [-4.75, 0, -2.28], [-2.96, 0, -3.77], [1.53, 0, -3.42],
  [2.23, 0, -2.81], [3.76, 0, -2.3], [4.32, 0, -1.43], [0.53, 0, -4.48],
];

const dimasHome: Vec3 = [-2.7, 0, 0.22];
const dimasCorner: Vec3 = [-2.65, 0, 0.78];
const fikriHome: Vec3 = [-0.88, 0, -0.89];
const fikriPacking: Vec3 = [-0.15, 0, -0.85];
const riniHome: Vec3 = [1.39, 0, 0.57];
const riniExit: Vec3 = [2.87, 0, 0.91];
const riniBack: Vec3 = [2.18, 0, 0.87];
const dediHome: Vec3 = [2.12, 0, 1.56];
const bagCounter: Vec3 = [0.35, 1.825, -0.06];
const bagDisplay: Vec3 = [0.33, 1.91, -0.01];
const bagGround: Vec3 = [1.93, 0.694, 0.67];
const iceBox: Vec3 = [-1.37, 1.69, -0.15];
const trayX = -0.66;
const flat: Vec3 = [-Math.PI / 2, 0, 0];

type Pop = {
  at: Vec3;
  flavor?: (typeof flavors)[number];
  flat?: boolean;
  unwrapped?: boolean;
  bitten?: boolean;
};

export const BazaarStory = ({shot, dimasFace, subtitle}: {
  shot: Shot; dimasFace: Face; subtitle?: Episode['subtitles'][number];
}) => {
  const {seconds, progress: p} = useShotTime(shot);
  const time = shot.start + seconds;
  const faces = useMemo(createBazaarFaces, []);
  useEffect(() => () => {
    for (const art of Object.values(faces)) {
      art.eyes.dispose();
      art.mouth.dispose();
    }
  }, [faces]);

  const phase = (a: number, b: number) => ease((p - a) / (b - a));
  const move = (from: Vec3, to: Vec3, a: number, b: number) => lerpPosition(from, to, phase(a, b));
  const pulse = (a: number, b: number, c: number, d: number) => phase(a, b) - phase(c, d);
  const traySpot = (i: number): Vec3 => [
    trayX + (i % 3 - 1) * 0.225, 1.221 + Math.floor(i / 3) * 0.084, -0.16 + Math.floor(i / 3) * 0.092,
  ];

  const dimas: PersonPose = {at: dimasHome, yaw: 0.72, scale: 0.83, face: dimasFace, look: 0.31};
  const fikri: PersonPose = {at: fikriHome, yaw: 0.22, face: 'neutral', look: 0.15};
  const rini: PersonPose = {at: riniHome, yaw: -0.63, scale: 0.92, face: 'neutral', look: -0.13};
  const dedi: PersonPose = {at: dediHome, yaw: -0.72, scale: 0.96, face: 'neutral'};
  const tati: PersonPose = {at: [2.56, 0, -0.56], yaw: -0.31, scale: 0.88, face: 'neutral'};
  const child: PersonPose = {at: [2.21, 0, 0.02], yaw: -0.2, scale: 0.59, face: 'happy'};
  const pops: Pop[] = [];
  let showDedi = false;
  let showTati = true;
  let tote: Vec3 | null = null;
  let riniCarries = true;
  let filled = false;
  let lid = 0;
  let list = false;
  let showPhone = true;
  let phoneDown = false;

  switch (shot.id) {
    case 'titip-satu': {
      lid = 0.74 * pulse(0.04, 0.18, 0.31, 0.47);
      const display: Vec3 = [-0.76, 1.72, -0.28];
      if (p > 0.11) {
        const at = grip(fikri, 'left', move(iceBox, display, 0.12, 0.4));
        pops.push({at: [at[0], at[1] + 0.079, at[2] + 0.05]});
      }
      fikri.face = p < 0.44 ? 'happy' : 'surprised';
      fikri.nod = -0.15 * phase(0.44, 0.58);
      dimas.look = 0.29 - 0.55 * phase(0.4, 0.78);
      dimas.tilt = -0.11 * phase(0.49, 0.75);
      rini.face = 'happy';
      if (p < 0.26) {
        showPhone = false;
        localGrip(rini, 'left', [-0.46, 1.83, 0.4], undefined, true);
      }
      break;
    }
    case 'change-flavor': {
      fikri.at = [-0.94, 0, -0.79];
      fikri.look = -0.26 + Math.sin(p * Math.PI * 6) * 0.17;
      fikri.nod = 0.22 + Math.sin(p * Math.PI * 6) * 0.1;
      lid = 1.02 * (1 - phase(0.89, 1));
      rini.nod = 0.21 - 0.25 * phase(0.63, 0.97);
      for (const [i, from, to] of [[0, 0.02, 0.25], [1, 0.34, 0.59], [2, 0.69, 0.93]]) {
        if (p < from) continue;
        const landing = traySpot(i);
        const flavor = i === 1 ? 'stroberi' : 'mangga';
        if (p >= to) {
          pops.push({at: landing, flat: true, flavor});
        } else {
          const at = move(iceBox, [landing[0], landing[1] + 0.05, landing[2]], from, to);
          at[1] += Math.sin(phase(from, to) * Math.PI) * 0.11;
          const gripAt = grip(fikri, 'left', at);
          pops.push({at: [gripAt[0], gripAt[1] + 0.039, gripAt[2]], flavor});
        }
      }
      break;
    }
    case 'one-person':
      fikri.at = [-0.94, 0, -0.79];
      fikri.face = p < 0.25 ? 'surprised' : 'worried';
      fikri.look = 0.31 * pulse(0, 0.19, 0.42, 0.74);
      fikri.nod = 0.2 * pulse(0.17, 0.46, 0.63, 0.9);
      pops.push({at: traySpot(0), flat: true});
      lid = 1.02 * pulse(0.13, 0.35, 0.73, 0.99);
      for (const [i, from, to] of [[1, 0.24, 0.52], [2, 0.55, 0.84]]) {
        if (p < from) pops.push({at: traySpot(i), flat: true, flavor: i === 1 ? 'stroberi' : 'mangga'});
        else if (p < to) {
          const at = grip(fikri, 'left', move(traySpot(i), iceBox, from, to));
          pops.push({at, flavor: i === 1 ? 'stroberi' : 'mangga'});
        }
      }
      if (p < 0.56) {
        showPhone = false;
        localGrip(rini, 'left', [-0.48, 1.78, 0.41], undefined, true);
        localGrip(child, 'right', [0.47, 1.23 + 0.58 * phase(0.22, 0.51), 0.27], undefined, p > 0.37);
      }
      break;
    case 'wrong-bag':
      showDedi = true;
      riniCarries = false;
      tote = bagCounter;
      filled = true;
      walk(dedi, [3.42, 0, 1.77], dediHome, Math.min(1, p / 0.58), -1.42);
      dedi.face = p > 0.52 ? 'surprised' : 'neutral';
      localGrip(dedi, 'left', [-0.44, 1.66 + 0.22 * phase(0.42, 0.7), 0.27],
        <Slip position={[-0.018, 0.138, 0.104]} rotation={[0.05, 0.22, -0.09]} paid />);
      walk(dimas, dimasHome, dimasCorner, Math.min(1, p / 0.5));
      walk(fikri, fikriHome, fikriPacking, Math.min(1, p / 0.39), 0.99);
      if (p > 0.39) tote = grip(fikri, 'right', move(bagCounter, bagDisplay, 0.39, 0.74));
      localGrip(dimas, 'right', [0.51, 1.2 + 0.56 * phase(0.43, 0.65), 0.13]);
      fikri.face = p > 0.65 ? 'surprised' : 'happy';
      fikri.tilt = -0.12 * phase(0.54, 0.87);
      break;
    case 'separate-orders':
      showDedi = true;
      riniCarries = false;
      filled = true;
      fikri.at = fikriPacking;
      dimas.at = dimasCorner;
      tote = p < 0.43 ? grip(fikri, 'right', move(bagDisplay, bagCounter, 0, 0.43)) : bagCounter;
      dimas.nod = 0.2 * pulse(0.38, 0.54, 0.69, 0.96);
      dimas.face = p < 0.67 ? 'worried' : 'neutral';
      fikri.face = p < 0.69 ? 'surprised' : 'neutral';
      fikri.nod = 0.24 * pulse(0.28, 0.44, 0.6, 0.81);
      localGrip(dimas, 'right', [0.52, 1.25 + 0.25 * pulse(0.08, 0.25, 0.57, 0.92), 0.22]);
      if (p < 0.8) {
        pops.push({at: [0.27, 1.23, 0.3], flavor: 'mangga', flat: true});
        pops.push({at: [0.51, 1.23, 0.3], flavor: 'cokelat', flat: true});
        localGrip(dedi, 'left', [-0.43, 1.47, 0.24], <Slip position={[0.01, 0.105, 0.102]} paid />);
      } else {
        walk(dedi, dediHome, [2.86, 0, 1.67], phase(0.8, 1), 1.49);
        localGrip(dedi, 'left', [-0.43, 1.36, 0.24], <>
          <IcePop position={[0, 0.13, 0.03]} flavor="mangga" />
          <IcePop position={[-0.11, 0.12, -0.07]} rotation={[0, 0, 0.27]} flavor="cokelat" />
        </>);
      }
      break;
    case 'read-the-list':
      riniCarries = false;
      tote = bagCounter;
      filled = true;
      list = true;
      dimas.at = dimasCorner;
      dimas.yaw = 1.0;
      dimas.look = -0.1 + 0.52 * phase(0.47, 0.69);
      dimas.nod = 0.28 - 0.31 * phase(0.49, 0.76);
      rini.face = p < 0.68 ? 'worried' : 'happy';
      fikri.face = p < 0.7 ? 'worried' : 'happy';
      if (p > 0.66) pops.push({at: traySpot(0), flat: true, flavor: 'stroberi'});
      grip(dimas, 'right', [-2.139 + Math.sin(time * 21) * 0.045, 1.249, 0.44]);
      if (dimas.right) dimas.right.item = <Box size={[0.042, 0.148, 0.042]}
        position={[0.031, -0.024, 0.059]} rotation={[0, 0, -0.28]} color="#7456ac" radius={0.013} />;
      walk(fikri, fikriPacking, fikriHome, Math.min(1, p / 0.39), -1.12);
      fikri.look = -0.27;
      rini.nod = 0.22 - 0.23 * pulse(0.56, 0.66, 0.84, 0.98);
      break;
    case 'count-seven': {
      list = true;
      dimas.at = dimasCorner;
      dimas.yaw = 0.89;
      localGrip(dimas, 'right', [0.48, 1.43, 0.26]);
      walk(fikri, fikriHome, fikriPacking, phase(0.39, 0.82), 0.99);
      riniCarries = false;
      filled = true;
      lid = 0.91 * (1 - phase(0.33, 0.62));
      tote = p < 0.65 ? bagCounter : move(bagCounter, [1.19, 1.63, 0.49], 0.65, 0.97);
      if (p >= 0.48 && p < 0.72) tote = grip(fikri, 'right', tote);
      if (p >= 0.72 && tote) tote = grip(rini, 'left', tote);
      // Show the last two pops being packed one at a time. The other five are already in the tote.
      for (const [index, start, end] of [[0, 0.17, 0.36], [1, 0.39, 0.58]]) {
        const at: Vec3 = [-0.34 + index * 0.18, 1.23, -0.18];
        const flavor = index === 0 ? 'stroberi' : 'cokelat';
        if (p < start) pops.push({at, flavor, flat: true});
        else if (p < end) {
          const held = grip(fikri, 'right', move(at, [0.34, 1.72, -0.12], start, end));
          pops.push({at: [held[0], held[1] + 0.08, held[2]], flavor});
        }
      }
      fikri.face = p > 0.51 ? 'happy' : 'neutral';
      break;
    }
    case 'leaving':
      filled = true;
      dimas.at = dimasCorner;
      walk(dimas, dimasCorner, dimasHome, phase(0.36, 1), 2.6);
      walk(rini, riniHome, riniExit, Math.min(1, p / 0.8), 1.42);
      rini.look = -0.47 * phase(0.7, 0.92);
      rini.nod = 0.19 * phase(0.68, 0.95);
      walk(fikri, fikriPacking, fikriHome, phase(0.13, 0.74), -1.25);
      walk(tati, [2.65, 0, -0.33], [1.71, 0, 0.36], phase(0.2, 1), -0.49);
      child.at = [2.39, 0, 0.17];
      break;
    case 'one-more':
      filled = true;
      showTati = false;
      walk(rini, riniBack, riniHome, Math.min(1, p / 0.33), -1.88);
      if (p > 0.27 && p < 0.62) {
        showPhone = false;
        localGrip(rini, 'left', [-0.46, 1.78, 0.41], undefined, true);
      }
      if (p > 0.28) {
        const at = localGrip(fikri, 'right', [0.49, 1.26 + 0.46 * phase(0.23, 0.55), 0.33]);
        tote = at;
      }
      fikri.face = p > 0.38 ? 'worried' : 'neutral';
      fikri.tilt = 0.17 * phase(0.24, 0.72);
      break;
    case 'for-herself': {
      filled = true;
      showTati = false;
      showPhone = p < 0.22;
      phoneDown = !showPhone;
      riniCarries = p < 0.43;
      if (!riniCarries) tote = move([1.76, 1.33, 0.91], bagGround, 0.43, 0.71);
      grip(fikri, 'right', [-0.55, 1.72, -0.47], 1 - phase(0.01, 0.26));
      walk(fikri, fikriHome, fikriPacking, phase(0.24, 0.68), 1.2);
      const receiving = p >= 0.77;
      if (p > 0.33) {
        const at = receiving
          ? localGrip(rini, 'left', [-0.43, 1.53, 0.33])
          : grip(fikri, 'right', move([-0.21, 1.27, -0.2], [0.66, 1.46, 0.2], 0.33, 0.74));
        pops.push({at: [at[0], at[1] + 0.08, at[2]], flavor: 'cokelat'});
      }
      dimas.face = 'happy';
      localGrip(dimas, 'right', [0.47, 1.19 + 0.28 * pulse(0.29, 0.53, 0.68, 0.93), 0.22]);
      break;
    }
    case 'eat-first': {
      filled = true;
      showTati = false;
      showPhone = false;
      phoneDown = true;
      riniCarries = false;
      tote = bagGround;
      fikri.at = fikriPacking;
      const up = pulse(0.24, 0.52, 0.68, 0.94);
      const at = localGrip(rini, 'left', [-0.36, 1.53 + 0.57 * up, 0.29 + 0.13 * up]);
      rini.look = -0.23 + 0.35 * phase(0.34, 0.63);
      rini.nod = 0.19 * pulse(0.23, 0.5, 0.58, 0.87);
      rini.face = p > 0.47 ? 'happy' : 'neutral';
      pops.push({at: [at[0], at[1] + 0.045, at[2] + 0.026], flavor: 'cokelat', unwrapped: p > 0.18, bitten: p > 0.55});
      localGrip(fikri, 'right', [0.49, 1.23 + 0.28 * pulse(0.22, 0.38, 0.58, 0.85), 0.22]);
      fikri.face = p < 0.48 ? 'worried' : 'happy';
      break;
    }
  }

  if (showPhone && !rini.left) {
    localGrip(rini, 'left', [-0.45, 1.67 + 0.062 * Math.sin(time * 3), 0.32],
      <Phone position={[0.022, 0.126, 0.025]} rotation={[0.28, -0.08, -0.09]} lit />);
  }
  const carried = riniCarries ? localGrip(rini, 'right', [0.49, 1.32 + 0.19 * pulse(0.2, 0.32, 0.59, 0.87), 0.34]) : null;
  dimas.speaking = subtitle?.speaker === 'Dimas';
  fikri.speaking = subtitle?.speaker === 'Fikri';
  rini.speaking = subtitle?.speaker === 'Bu Rini';
  dedi.speaking = subtitle?.speaker === 'Pak Dedi';

  return (
    <>
      <BazaarSet lid={lid} trayX={trayX} />
      {backRow.map((from, i) => {
        const drift = ease((time / 5.6 + i * 0.49) % 2 > 1 ? 2 - (time / 5.6 + i * 0.49) % 2 : (time / 5.6 + i * 0.49) % 2);
        const to: Vec3 = [from[0] + (i % 2 ? 0.64 : -0.72), 0, from[2] + (i % 3 ? 0.23 : -0.31)];
        const look: Look = {
          ...dediLook, top: customerColors[i], trim: '#dfb98b',
          hair: i === 2 || i === 7 ? customerColors[i] : dediLook.hair,
          style: i === 2 || i === 7 ? 'hijab' : i % 3 === 0 ? 'cap' : 'plain',
        };
        return <BazaarPerson key={i} look={look} faces={faces} time={time} seed={i + 3} background
          pose={{at: lerpPosition(from, to, drift), yaw: i % 2 ? 0.83 : -0.67, scale: 0.84 + i % 3 * 0.026,
            walk: Math.sin(drift * Math.PI * 4) * 0.32, look: Math.sin(time * 0.64 + i) * 0.22}} />;
      })}
      <BazaarPerson look={dimasLook} pose={dimas} faces={faces} time={time} />
      <BazaarPerson look={fikriLook} pose={fikri} faces={faces} time={time} seed={1} />
      <BazaarPerson look={riniLook} pose={rini} faces={faces} time={time} seed={2} />
      {showDedi && <BazaarPerson look={dediLook} pose={dedi} faces={faces} time={time} seed={3} />}
      {showTati && <>
        <BazaarPerson look={tatiLook} pose={tati} faces={faces} time={time} seed={4} />
        <BazaarPerson look={childLook} pose={child} faces={faces} time={time} seed={5} />
      </>}
      {carried && <Tote position={carried} rotation={[0, rini.yaw * 0.36, rini.gait ? Math.sin(time * 5) * 0.09 : 0.055]} filled={filled} />}
      {tote && <Tote position={tote} rotation={[0, 0.12, 0.035]} filled={filled} />}
      {list && <Slip position={[-2.076, 1.181, 0.427]} rotation={flat} list checked={shot.id === 'count-seven'} />}
      {phoneDown && <Phone position={[0.625, 1.222, 0.422]} rotation={[Math.PI / 2, 0, -0.16]} />}
      {pops.map(({at, flat: lying, ...pop}, index) =>
        <IcePop key={index} position={at} rotation={lying ? flat : [0, -0.12, -0.13]} {...pop} />)}
    </>
  );
};
