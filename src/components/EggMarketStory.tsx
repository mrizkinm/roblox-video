import {useEffect, useMemo} from 'react';
import {type Face, type Shot, type Vec3} from '../episode';
import {BazaarPerson, createBazaarFaces, type Look, type PersonPose} from './BazaarPeople';
import {customerColors, dediLook, dimasLook, ease, fikriLook, grip, localGrip, riniLook, tatiLook, walk} from './BazaarCast';
import {IcePop, Phone, Tote} from './BazaarSet';
import {lerpPosition, useShotTime} from './CameraRig';
import {
  bulkPlate, Cash, Carton, cashierX, counterTop, Egg, eggCenter, EggMarketSet, eggPlate, kioskX,
  kitchenPlate, Marker, MealStack, OilBottle, Pan, panAt, Paper, receiptAt, RiceBox, Shell, tatiPlate,
} from './EggMarketSet';

const atSale: Vec3 = [-3.27, 0, 0.88];
const atQueue: Vec3 = [-4.62, 0, 0.83];
const atKiosk: Vec3 = [2.76, 0, 0.85];
const aisleWest: Vec3 = [-0.03, 0, 1.79];
const aisleEast: Vec3 = [2.41, 0, 1.5];
const atKitchen: Vec3 = [0.17, 0, 0.98];
const noteInKitchen: Vec3 = [0.49, counterTop + 0.015, 0.21];
const dimasMoney: Vec3 = [-3.18, counterTop + 0.018, 0.35];
const tatiMoney: Vec3 = [-4.38, counterTop + 0.018, 0.33];
const sellerLook: Look = {...dediLook, top: '#d59968', trim: '#9e714f', style: 'plain'};

const person = (at: Vec3, yaw: number, scale = 1, face: Face = 'neutral'): PersonPose => ({at, yaw, scale, face});
const clamp = (n: number, max = 1) => Math.max(-max, Math.min(max, n));
const offset = ([x, y, z]: Vec3, [dx, dy, dz]: Vec3): Vec3 => [x + dx, y + dy, z + dz];

function watch(actor: PersonPose, target: Vec3, amount = 1) {
  const dx = target[0] - actor.at[0];
  const dz = target[2] - actor.at[2];
  const yaw = Math.atan2(dx, dz) - actor.yaw;
  actor.look = clamp(Math.atan2(Math.sin(yaw), Math.cos(yaw)), 0.68) * amount;
  actor.nod = clamp(Math.atan2(actor.at[1] + 2.25 * (actor.scale ?? 1) - target[1], Math.hypot(dx, dz)), 0.51) * amount;
}

const eyeLine = (pose: PersonPose): Vec3 => offset(pose.at, [0, (pose.scale ?? 1) * 2.28, 0]);

type CastMember = {look: Look; pose: PersonPose; seed: number};

export const EggMarketStory = ({shot}: {shot: Shot}) => {
  const {seconds: t} = useShotTime(shot);
  const time = shot.start + t;
  const faces = useMemo(createBazaarFaces, []);
  useEffect(() => () => {
    for (const art of Object.values(faces)) {
      art.eyes.dispose();
      art.mouth.dispose();
    }
  }, [faces]);

  const phase = (start: number, end: number) => ease((t - start) / (end - start));
  const accent = (start: number, peak: number, leave: number, end: number) => phase(start, peak) - phase(leave, end);
  const move = (from: Vec3, to: Vec3, start: number, end: number) => lerpPosition(from, to, phase(start, end));
  const dimas = person(atSale, -2.1, 0.81);
  const dedi = person([-3.89, 0, -0.66], 0.16, 0.91);
  const fikri = person([-0.65, 0, -0.61], 0.14, 0.92);
  const tati = person(atQueue, 2.15, 0.88);
  const rini = person([1.08, 0, 0.98], -1.51, 0.89);
  const seller = person([kioskX, 0, -0.57], -0.23, 0.92);
  const cast: CastMember[] = [];
  const props: React.ReactNode[] = [];
  let stock: 'retail' | 'bulk' | 'none' = 'none';
  let clock = '08:50';

  const add = (look: Look, pose: PersonPose, seed: number) => cast.push({look, pose, seed});
  const set = (node: React.ReactNode) => props.push(node);
  const marketCast = () => {
    add(dimasLook, dimas, 0);
    add(dediLook, dedi, 3);
  };
  const kitchenCast = (withDimas = true, withRini = false) => {
    add(fikriLook, fikri, 1);
    if (withDimas) add(dimasLook, dimas, 0);
    if (withRini) add(riniLook, rini, 2);
  };

  const go = (actor: PersonPose, from: Vec3, to: Vec3, start: number, end: number, facing: number) => {
    walk(actor, from, to, clamp((t - start) / (end - start)), facing);
  };

  const pass = (
    actor: PersonPose, side: 'left' | 'right', from: Vec3, to: Vec3,
    touch: number, depart: number, drop: number, release: number,
  ): Vec3 => {
    if (t < touch) {
      if (t >= touch - 0.35) grip(actor, side, from, phase(touch - 0.35, touch));
      return from;
    }
    if (t > drop) {
      if (t < release) grip(actor, side, to, 1 - phase(drop, release));
      return to;
    }
    const at = move(from, to, depart, drop);
    const lift = 0.077 * Math.sin(Math.PI * phase(depart, drop));
    return offset(grip(actor, side, offset(at, [0, lift + 0.048, 0])), [0, -0.048, 0]);
  };

  const carryCarton = (actor: PersonPose, base: Vec3, yaw: number, blend: number) => {
    const edge: Vec3 = [Math.cos(yaw) * 0.43, 0, -Math.sin(yaw) * 0.43];
    const left = grip(actor, 'left', offset(base, [edge[0], 0.058, edge[2]]), blend);
    const right = grip(actor, 'right', offset(base, [-edge[0], 0.058, -edge[2]]), blend);
    return blend === 1 ? offset(lerpPosition(left, right, 0.5), [0, -0.058, 0]) : base;
  };

  const cartonCarryPosition = (actor: PersonPose, height = 1.17, reach = 0.37): Vec3 =>
    offset(actor.at, [reach * Math.sin(actor.yaw), height, reach * Math.cos(actor.yaw)]);

  const rice = (count = 12) => {
    for (let index = 0; index < count; index++) {
      set(<RiceBox key={'rice' + index} at={[-1.91 + (index % 6) * 0.276, counterTop, -0.08 + Math.floor(index / 6) * 0.28]} open />);
    }
  };

  const bringBag = (actor: PersonPose, raised = 0, filled = false) => {
    const hand = localGrip(actor, 'left', [-0.49, 1.24 + raised, 0.22]);
    set(<Tote key="rini-bag" position={hand} rotation={[0, actor.yaw, 0]} filled={filled} />);
  };

  switch (shot.id) {
    case 'two-eggs-short': {
      stock = 'retail';
      dedi.at = [-3.65, 0, -0.46];
      const orderPhone: Vec3 = [-3.1, counterTop + 0.029, 0.18];
      grip(dimas, 'left', offset(orderPhone, [0, 0.113, 0]), accent(0, 0.29, 0.41, 0.87));
      dimas.face = t < 1.47 ? 'happy' : t < 2.58 ? 'surprised' : 'worried';
      const initialLook = move(orderPhone, eggPlate, 0.54, 1.2);
      watch(dimas, move(initialLook, eyeLine(dedi), 2.62, 3.3));
      dimas.tilt = 0.08 * accent(1.48, 1.79, 2.81, 3.5);
      watch(dedi, eggPlate, 0.73);
      const first = eggCenter(eggPlate, 1);
      const second = eggCenter(eggPlate, 7);
      const returnFirst = eggCenter(bulkPlate, 5, 6, 5);
      const returnSecond = eggCenter(bulkPlate, 11, 6, 5);
      const eggA = pass(dedi, 'left', first, returnFirst, 0.89, 1.07, 1.48, 1.62);
      const eggB = pass(dedi, 'left', second, returnSecond, 1.97, 2.1, 2.58, 2.89);
      set(<Carton key="retail" at={eggPlate} count={12} skip={[1, 7]} />);
      set(<Carton key="bulk" at={bulkPlate} count={18} rows={5} skip={[5, 11]} />);
      set(<Egg key="first-egg" at={eggA} color={5} />);
      set(<Egg key="second-egg" at={eggB} color={11} />);
      set(<Cash key="cash" at={dimasMoney} />);
      set(<Phone key="order-phone" position={orderPhone} rotation={[-Math.PI / 2, 0, -Math.PI / 2]} lit={t >= 0.3} />);
      marketCast();
      break;
    }
    case 'new-price': {
      stock = 'retail';
      dimas.face = t < 0.9 ? 'worried' : 'surprised';
      watch(dimas, move(eggPlate, [-4.84, 1.43, 0.21], 0.38, 0.95));
      dimas.tilt = -0.13 * accent(0.61, 0.99, 2.71, 3.5);
      const list = localGrip(dimas, 'left', [-0.36, 1.5 + 0.34 * phase(1.1, 1.6), 0.39]);
      localGrip(dimas, 'right', [0.43, 1.43 + 0.16 * accent(2.04, 2.42, 3, 3.55), 0.27], undefined, true);
      watch(dedi, eyeLine(dimas));
      dedi.nod = 0.19 * accent(2.78, 3.1, 3.22, 3.58);
      localGrip(dedi, 'left', [-0.54, 1.42 + 0.29 * accent(2.42, 2.85, 3.32, 3.89), 0.3], undefined, true);
      set(<Paper key="old-price" at={offset(list, [-0.07, 0.12, 0.06])} text="12 × Rp2.500" width={0.43} />);
      set(<Carton key="retail" at={eggPlate} count={12} skip={[1, 7]} />);
      set(<Carton key="bulk" at={bulkPlate} count={18} rows={5} />);
      set(<Cash key="cash" at={dimasMoney} />);
      marketCast();
      break;
    }
    case 'twelve-orders': {
      const raised = phase(1.32, 2.34);
      fikri.face = t < 0.52 ? 'neutral' : 'worried';
      watch(fikri, move([-1.86, 2.67, 0.63], [-0.28, 1.27, 0.2], 0.63, 1.46));
      const phone = localGrip(fikri, 'left', [-0.45, 1.52 + 0.52 * raised, 0.31 - 0.12 * raised]);
      grip(fikri, 'right', [-0.25, 1.27, 0.1], accent(2.2, 2.79, 2.9, 3.37));
      set(<Phone key="fikri-phone" position={offset(phone, [-0.02, 0.09, 0.06])} lit />);
      rice();
      kitchenCast(false);
      break;
    }
    case 'last-tray': {
      stock = 'bulk';
      watch(dedi, bulkPlate);
      localGrip(dedi, 'left', [-0.51, 1.48 + 0.25 * accent(0.35, 0.83, 2.25, 2.78), 0.39], undefined, true);
      dimas.face = 'worried';
      watch(dimas, move([-4.84, 1.42, 0.21], dimasMoney, 1.76, 2.31));
      dimas.tilt = -0.12 * phase(2.09, 2.54);
      set(<Carton key="bulk" at={bulkPlate} rows={5} count={30} />);
      set(<Carton key="empty-retail" at={eggPlate} />);
      set(<Cash key="cash" at={dimasMoney} />);
      marketCast();
      break;
    }
    case 'cross-the-aisle': {
      stock = 'bulk';
      go(dimas, atSale, aisleWest, 1.57, 3.98, 1.3);
      dimas.face = 'worried';
      watch(dimas, move(dimasMoney, eyeLine(seller), 1.23, 1.71));
      const pocket = offset(dimas.at, [0, 1.06, 0.13]);
      const cash = pass(dimas, 'left', dimasMoney, pocket, 0.58, 0.82, 1.46, 1.66);
      if (t < 1.46) set(<Cash key="cash" at={cash} />);
      dedi.nod = 0.16 * accent(0.76, 1.04, 1.22, 1.58);
      set(<Carton key="bulk" at={bulkPlate} rows={5} count={30} />);
      if (t < 1.55) {
        set(<Carton key="empty-retail" at={eggPlate} />);
      } else {
        const yaw = dimas.yaw + Math.PI;
        const base = lerpPosition(eggPlate, cartonCarryPosition(dimas), phase(1.55, 2.06));
        set(<Carton key="carried-retail" at={carryCarton(dimas, base, yaw, 1)} yaw={yaw} />);
      }
      marketCast();
      break;
    }
    case 'sold-out': {
      go(dimas, aisleWest, atKiosk, -0.12, 1.91, 1.88);
      dimas.face = t < 2.05 ? 'neutral' : 'surprised';
      watch(dimas, t < 2.02 ? eyeLine(seller) : [-4.05, 1.48, 0.19]);
      dimas.tilt = -0.15 * accent(2.17, 2.49, 2.86, 3.28);
      if (t >= 3.12) go(dimas, atKiosk, aisleEast, 3.12, 3.98, -0.48);
      const shelf: Vec3 = [kioskX - 0.12, counterTop, 0.14];
      const emptyCarton = move(shelf, [kioskX - 0.16, 1.43, -0.21], 1.06, 2.01);
      grip(seller, 'left', offset(emptyCarton, [-0.42, 0.055, 0]));
      grip(seller, 'right', offset(emptyCarton, [0.42, 0.055, 0]));
      seller.face = 'worried';
      seller.tilt = 0.1;
      set(<Carton key="empty-carton" at={emptyCarton} />);
      const offer = accent(1.12, 1.74, 2.12, 2.6);
      set(<Carton key="carried-retail"
        at={carryCarton(dimas, cartonCarryPosition(dimas, 1.15 + offer * 0.14, 0.36 + offer * 0.096), dimas.yaw + Math.PI, 1)}
        yaw={dimas.yaw + Math.PI} />);
      if (t > 1.86) set(<Paper key="sold-out" at={[kioskX + 0.4, 1.39, 0.47]} text="TELUR HABIS" width={0.65} />);
      add(sellerLook, seller, 5);
      add(dimasLook, dimas, 0);
      break;
    }
    case 'last-customer': {
      stock = 'bulk';
      dimas.yaw = -1.2;
      go(dimas, aisleEast, atSale, -0.1, 3.08, -1.68);
      dimas.face = 'worried';
      dimas.lean = 0.13 * accent(0.12, 0.84, 2.71, 3.55);
      watch(dimas, eyeLine(tati));
      watch(tati, bulkPlate);
      set(<Carton key="carried-retail" at={carryCarton(dimas, cartonCarryPosition(dimas), dimas.yaw + Math.PI, 1)}
        yaw={dimas.yaw + Math.PI} />);
      localGrip(tati, 'left', [-0.39, 1.29 + 0.32 * accent(0.27, 0.94, 2.3, 3.55), 0.36]);
      set(<Carton key="bulk" at={bulkPlate} rows={5} count={30} />);
      marketCast();
      add(tatiLook, tati, 4);
      break;
    }
    case 'needs-eighteen':
    case 'do-the-math':
    case 'pool-the-cash': {
      stock = 'bulk';
      marketCast();
      add(tatiLook, tati, 4);
      watch(dedi, eyeLine(dimas), 0.68);
      set(<Carton key="bulk" at={bulkPlate} rows={5} count={30} />);
      if (shot.id === 'needs-eighteen') {
        dimas.yaw = -1.08;
        tati.yaw = 0.79;
        dimas.face = t < 2.83 ? 'worried' : 'surprised';
        tati.tilt = 0.16 * accent(0.08, 0.37, 1.64, 2.06);
        watch(tati, eyeLine(dimas));
        const list = localGrip(tati, 'left', [-0.4, 1.4 + 0.36 * phase(0.49, 1.21), 0.39]);
        set(<Paper key="tati-list" at={offset(list, [-0.027, 0.13, 0.03])} text="18 TELUR" subtext="BAHAN BOLU" width={0.37} />);
        const putDown = phase(2.53, 3.3);
        const cartonYaw = (dimas.yaw + Math.PI) * (1 - putDown);
        const place = lerpPosition(cartonCarryPosition(dimas), eggPlate, putDown);
        set(<Carton key="carried-retail" at={carryCarton(dimas, place, cartonYaw, 1 - phase(3.3, 3.78))} yaw={cartonYaw} />);
        watch(dimas, move(eyeLine(tati), list, 1.09, 1.49));
        dimas.tilt = -0.14 * phase(2.28, 2.76);
      } else if (shot.id === 'do-the-math') {
        dimas.face = t < 1.95 ? 'worried' : 'happy';
        watch(dimas, move(receiptAt, eyeLine(tati), 3.09, 3.65));
        watch(tati, receiptAt);
        tati.face = t < 2.66 ? 'neutral' : 'surprised';
        const writing = t < 3.01
          ? move(offset(receiptAt, [-0.18, 0.065, 0]), offset(receiptAt, [0.17, 0.065, 0]), 1.45, 2.98)
          : move(offset(receiptAt, [0.17, 0.065, 0]), offset(receiptAt, [0.18, 0.12, 0.14]), 3.01, 3.46);
        const marker = pass(dimas, 'left', [-3.16, 1.04, 0.72], writing, 0.4, 0.65, 1.48, 3.76);
        const label = t < 1.55 ? '12' : t < 2.09 ? '12 + 18' : t < 2.77 ? '12 + 18 =' : '12 + 18 = 30';
        set(<Paper key="calculation" at={receiptAt} text={label} flat />);
        set(<Carton key="empty-retail" at={eggPlate} />);
        set(<Marker key="marker" at={marker} />);
        if (t > 3.17) grip(dimas, 'right', [-3.57, 1.34, 0.13], accent(3.17, 3.62, 4.05, 4.6));
      } else {
        tati.yaw = 0.86;
        dimas.yaw = -1.3;
        dimas.face = 'happy';
        tati.face = t < 2.05 ? 'neutral' : 'happy';
        watch(dimas, eyeLine(tati));
        watch(tati, move(receiptAt, eyeLine(dimas), 2.01, 2.47));
        tati.nod = 0.24 * accent(2.16, 2.46, 2.53, 2.82);
        const first = pass(dimas, 'left', [-3.18, 1.2, 0.62], dimasMoney, 0.34, 0.55, 1.13, 1.42);
        const second = pass(tati, 'right', [-4.42, 1.23, 0.6], tatiMoney, 1.92, 2.27, 2.96, 3.39);
        set(<Paper key="calculation" at={receiptAt} text="12 + 18 = 30" flat />);
        set(<Carton key="empty-retail" at={eggPlate} />);
        if (t > 0.34) set(<Cash key="dimas-cash" at={first} />);
        if (t > 1.92) set(<Cash key="tati-cash" at={second} large />);
        grip(dedi, 'left', [-4.37, 1.25, -0.15], accent(3.33, 3.86, 4.4, 4.85));
      }
      break;
    }
    case 'save-the-egg': {
      marketCast();
      tati.at = [-4.98, 0, 1.54];
      add(tatiLook, tati, 4);
      const portion = phase(0.08, 1.34);
      const before = Math.floor(portion * 29);
      const busier = lerpPosition(bulkPlate, offset(bulkPlate, [-0.07, 0, -0.06]), portion);
      if (before < 29) set(<Carton key="bulk" at={busier} rows={5} count={30 - before} />);
      set(<Carton key="tati-carton" at={tatiPlate} rows={3} count={Math.min(18, Math.round(before * 18 / 29))} />);
      set(<Carton key="dimas-carton" at={eggPlate} count={Math.min(11, Math.floor(before * 11 / 29))} />);
      const seat = eggCenter(eggPlate, 11);
      const edge: Vec3 = [-3.31, counterTop + 0.08, 0.424];
      const wristOffset: Vec3 = [0, 0.132, 0.031];
      let egg = move(seat, edge, 1.44, 2.18);
      if (t < 2.18) {
        grip(dimas, 'left', offset(edge, wristOffset), phase(1.72, 2.18));
      } else if (t <= 3.18) {
        const transfer = phase(2.53, 3.18);
        const target = offset(lerpPosition(edge, seat, transfer), [0, Math.sin(Math.PI * transfer) * 0.071, 0]);
        const hand = grip(dimas, 'left', offset(target, wristOffset));
        egg = offset(hand, [0, -wristOffset[1], -wristOffset[2]]);
      } else {
        egg = seat;
        grip(dimas, 'left', offset(seat, wristOffset), 1 - phase(3.18, 3.6));
      }
      grip(dedi, 'right', move([-3.9, 1.28, -0.07], [-3.55, 1.35, 0.16], 0.42, 1.09), accent(0.16, 0.45, 1.14, 1.45));
      if (t > 1.31) set(<Egg key="rolling-egg" at={egg} roll={-2.4 * accent(1.45, 2.18, 2.58, 3.13)} color={11} />);
      watch(dimas, egg);
      watch(dedi, egg, 0.57);
      dimas.face = t < 1.61 ? 'neutral' : t < 2.55 ? 'surprised' : 'happy';
      dedi.face = t > 1.83 && t < 2.57 ? 'surprised' : 'happy';
      break;
    }
    case 'return-with-eggs': {
      go(dimas, [-2.64, 0, 1.36], atKitchen, 0, 2.47, 1.66);
      dimas.yaw += (-2.8 - dimas.yaw) * phase(1.79, 2.59);
      dimas.face = t < 2.5 ? 'happy' : 'worried';
      const carried = cartonCarryPosition(dimas, 1.18 + Math.sin(t * 11) * 0.011);
      const base = lerpPosition(carried, kitchenPlate, phase(2.3, 3.01));
      const yaw = (dimas.yaw + Math.PI) * (1 - phase(2.55, 3.01));
      set(<Carton key="dimas-carton" at={carryCarton(dimas, base, yaw, 1 - phase(3.02, 3.62))} yaw={yaw} count={12} />);
      go(rini, [1.64, 0, 2.32], rini.at, 1.83, 3.42, -2.57);
      bringBag(rini);
      watch(dimas, move(kitchenPlate, eyeLine(rini), 3.03, 3.54));
      watch(rini, eyeLine(dimas));
      rice(6);
      set(<Pan key="pan" cooking={0} />);
      kitchenCast(true, true);
      break;
    }
    case 'tell-rini': {
      dimas.at = offset(atKitchen, [0.43, 0, 0]);
      dimas.yaw = 0.88;
      dimas.face = t < 2.59 ? 'worried' : 'neutral';
      watch(dimas, eyeLine(rini));
      dimas.nod = 0.12 * accent(0.12, 0.49, 0.75, 1.24);
      localGrip(dimas, 'left', [-0.39, 1.45 + 0.23 * accent(0.72, 1.12, 1.57, 2.27), 0.35]);
      watch(rini, move(eyeLine(dimas), [-1.86, 2.67, 0.63], 1.49, 1.86));
      rini.nod = 0.21 * accent(2.73, 3.05, 3.27, 3.56);
      bringBag(rini, 0.15 * (1 - phase(1.8, 2.16)));
      grip(fikri, 'right', eggCenter(kitchenPlate, 0), accent(2.59, 3.26, 3.56, 3.98));
      set(<Carton key="dimas-carton" at={kitchenPlate} count={12} />);
      rice(6);
      set(<Pan key="pan" cooking={0} />);
      kitchenCast(true, true);
      break;
    }
    case 'cook-the-eggs': {
      clock = '08:54';
      dimas.at = atKitchen;
      dimas.yaw = -2.4;
      watch(dimas, [0.3, 1.17, 0.37]);
      const panEgg = offset(panAt, [0.075, 0.187, 0.02]);
      const egg = pass(fikri, 'right', eggCenter(kitchenPlate, 0), panEgg, 0.42, 0.75, 1.82, 2.29);
      watch(fikri, move(kitchenPlate, panAt, 0.67, 1.38));
      const spread = phase(2.2, 2.94);
      if (t < 2.24) set(<Egg key="pan-egg" at={egg} roll={0.72 * phase(1.22, 2.1)} />);
      if (t >= 1.81) {
        const opening = phase(1.81, 2.14);
        const retreat = phase(2.42, 3.58);
        const right = grip(fikri, 'right', offset(panEgg, [0.075 + opening * 0.058, 0.05 - retreat * 0.12, -retreat * 0.22]));
        const left = grip(fikri, 'left', offset(panEgg, [-0.075 - opening * 0.11, 0.05 - retreat * 0.12, -retreat * 0.23]));
        set(<Shell key="shell-right" at={offset(right, [-0.064, -0.018, 0.051])} />);
        set(<Shell key="shell-left" at={offset(left, [0.062, -0.018, 0.051])} upsideDown />);
      }
      set(<Pan key="pan" cooking={spread} />);
      set(<Carton key="dimas-carton" at={kitchenPlate} count={12} skip={t > 0.42 ? [0] : []} />);
      rice(5);
      grip(dimas, 'left', [0.24, 1.24, 0.4], accent(2.55, 3.18, 3.71, 4.44));
      if (spread) {
        [0, 1, 2].forEach((index) => {
          const age = (t - 2.2 + index * 0.31) % 1.28;
          set(<mesh key={'steam' + index} position={offset(panAt, [0.05 + index * 0.022, 0.09 + age * 0.31, 0])}
            scale={[0.019 + age * 0.035, 0.052 + age * 0.022, 0.021 + age * 0.027]}>
            <sphereGeometry args={[1, 9, 7]} />
            <meshBasicMaterial color="#fff7e8" transparent opacity={(1 - age / 1.28) * spread * 0.42} depthWrite={false} />
          </mesh>);
        });
      }
      kitchenCast();
      break;
    }
    case 'order-complete':
    case 'word-spreads':
    case 'ice-pop-punchline': {
      clock = '09:00';
      dimas.at = [0.45, 0, 0.93];
      dimas.yaw = -0.32;
      dimas.face = 'happy';
      fikri.face = 'happy';
      set(<Pan key="pan" cooking={0} />);

      if (shot.id === 'order-complete') {
        dimas.at = [0.38, 0, 0.96];
        dimas.yaw = -2.9 + Math.PI * phase(3.03, 3.73);
        rini.at = [1.09, 0, 0.91];
        rini.face = 'happy';
        watch(rini, [0.08, 1.42, 0.29]);
        watch(dimas, eyeLine(rini));
        const bagHand = grip(rini, 'left', [0.61, 1.47, 0.68]);
        set(<group key="rini-bag" position={bagHand} rotation={[0, rini.yaw, 0]} scale={[1.35, 1.22, 1.3]}><Tote /></group>);
        const firstBase: Vec3 = [0.16, counterTop, 0.41];
        const secondBase: Vec3 = [0.48, counterTop, 0.35];
        const first = pass(dimas, 'right', firstBase, offset(bagHand, [-0.14, -0.17, -0.06]), 0.52, 0.66, 1.72, 1.87);
        const second = pass(dimas, 'left', secondBase, offset(bagHand, [0.1, -0.17, -0.06]), 1.94, 2.07, 3.11, 3.27);
        if (t <= 1.72) set(<MealStack key="meal-stack-a" at={first} />);
        if (t <= 3.11) set(<MealStack key="meal-stack-b" at={second} />);
        const popStart: Vec3 = [-0.03, 1.42, 0.25];
        const popEnd: Vec3 = [0.07, 1.43, 0.49];
        const offered = move(popStart, popEnd, 3.14, 3.89);
        const pop = t < 4.13 ? grip(fikri, 'right', offered, phase(3.12, 3.47))
          : grip(dimas, 'left', offset(popEnd, [0.1, 0.041, 0.052]), phase(3.72, 4.13));
        if (t >= 3.2 && t < 4.13) grip(dimas, 'left', offset(popEnd, [0.1, 0.041, 0.052]), phase(3.72, 4.13));
        if (t > 3.12) set(<IcePop key="ice-pop" position={offset(pop, [0, 0.098, 0.03])} unwrapped />);
        if (t > 3.13) set(<Paper key="calculation" at={noteInKitchen} text="12 + 18 = 30" subtext="PESANAN SELESAI" flat />);
        kitchenCast(true, true);
        break;
      }

      const last = shot.id === 'ice-pop-punchline';
      const surprise = last ? accent(0.53, 0.9, 2.35, 2.78) : 0;
      const bite = last ? accent(2.64, 3.09, 3.23, 3.68) : 0;
      const pop = localGrip(dimas, 'left', [-0.33, 1.43 + bite * 0.63, 0.28 + bite * 0.02]);
      dimas.face = surprise > 0.27 ? 'surprised' : 'happy';
      dimas.mouthOpen = bite * 0.59;
      set(<IcePop key="ice-pop" position={offset(pop, [0, 0.11, 0.02])} rotation={[0, 0, -0.16 * bite]}
        unwrapped bitten={last && t >= 3.24} />);
      set(<Paper key="calculation" at={noteInKitchen} text="12 + 18 = 30" subtext="PESANAN SELESAI" flat />);
      const buyerA = person([-0.89, 0, 2.15], 1.15, 0.91, 'happy');
      const buyerB = person([1.88, 0, 2.11], -1.26, 0.89, 'surprised');
      if (last) {
        go(buyerA, buyerA.at, [-0.61, 0, 1.47], 0.04, 1.01, 2.52);
        go(buyerB, buyerB.at, [1.29, 0, 1.51], 0.27, 1.26, -2.38);
        watch(dimas, move(eyeLine(buyerA), pop, 2.23, 2.84));
        dimas.tilt = 0.15 * surprise;
        localGrip(dimas, 'right', [0.38, 1.18 + 0.16 * surprise, 0.15]);
      } else {
        tati.at = [-1.02, 0, 0.94];
        tati.yaw = 2.73;
        tati.face = 'happy';
        watch(tati, move(noteInKitchen, eyeLine(buyerA), 1.61, 2.21));
        const phone = localGrip(tati, 'right', [0.41, 1.62 + 0.32 * phase(1.38, 2.1), 0.44]);
        set(<Phone key="tati-phone" position={offset(phone, [0, 0.083, 0])} lit />);
        add(tatiLook, tati, 4);
        watch(dimas, eyeLine(tati));
      }
      set(<OilBottle key="oil" at={offset(localGrip(buyerA, 'left', [-0.46, 1.41 + 0.34 * phase(0.49, 1.1), 0.3]), [0, 0.083, 0.035])} />);
      set(<Paper key="groceries" at={offset(localGrip(buyerB, 'right', [0.43, 1.54, 0.33]), [0, 0.103, 0.056])}
        text="BELANJA" width={0.31} />);
      add({...riniLook, style: 'hijab', hair: '#738da8', top: '#879bba'}, buyerA, 6);
      add({...dediLook, style: 'plain', top: '#d0aa63'}, buyerB, 7);
      kitchenCast();
      break;
    }
  }

  const localCrowd: Vec3[] = [[-6.23, 0, -0.97], [-6.04, 0, 2.13], [1.54, 0, -1.34], [5.6, 0, -0.28], [6.18, 0, 2.02]];
  localCrowd.forEach((point, index) => {
    const actor = person(point, index % 2 ? 0.54 : -0.68, 0.75 + index % 3 * 0.057, 'happy');
    if (shot.id === 'cross-the-aisle' && index >= 2 && index <= 3) {
      go(actor, [-4.73 + index * 0.94, 0, 1.02], [-4.69 + index * 0.94, 0, 2.84], -0.42, 1.49, 0);
    }
    actor.look = 0.24 * Math.sin(time * 0.9 + index);
    actor.tilt = 0.07 * Math.sin(time * 1.3 + index);
    add({...dediLook, style: index % 2 ? 'hijab' : 'plain', top: customerColors[index],
      hair: index % 2 ? '#ad766d' : dediLook.hair}, actor, index + 20);
  });

  return (
    <>
      <EggMarketSet stock={stock} clock={clock} />
      {props}
      {cast.map(({look, pose, seed}) => <BazaarPerson key={seed} look={look} pose={pose} faces={faces} time={time} seed={seed} />)}
    </>
  );
};
