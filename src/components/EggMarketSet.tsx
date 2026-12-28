import {DoubleSide} from 'three';
import {type Vec3} from '../episode';
import {BazaarSet, Canopy} from './BazaarSet';
import {Box, TextPanel} from './Shapes';

const ink = '#304259';
const cream = '#fff2cd';
export const counterTop = 1.16;
export const cashierX = -4.04;
export const kioskX = 3.18;
export const receiptAt: Vec3 = [-3.04, counterTop + 0.015, 0.372];
export const eggPlate: Vec3 = [-3.65, counterTop, 0.11];
export const bulkPlate: Vec3 = [-4.66, counterTop, -0.08];
export const tatiPlate: Vec3 = [-4.72, counterTop, 0.18];
export const kitchenPlate: Vec3 = [-0.03, counterTop, 0.44];
export const panAt: Vec3 = [-0.64, 1.35, 0.02];

const eggColors = ['#c98952', '#dda16b', '#e7ac79', '#c8814b', '#d5955f'];
export const eggCenter = (base: Vec3, index: number, columns = 6, rows = 2): Vec3 => [
  base[0] + (index % columns - (columns - 1) / 2) * 0.154,
  base[1] + 0.091,
  base[2] + (Math.floor(index / columns) - (rows - 1) / 2) * 0.158,
];

export const Egg = ({at, color = 0, roll = 0}: {at: Vec3; color?: number; roll?: number}) => (
  <mesh position={at} rotation={[0, 0, roll]} scale={[0.064, 0.083, 0.064]} castShadow>
    <sphereGeometry args={[1, 14, 12]} />
    <meshStandardMaterial color={eggColors[color % eggColors.length]} roughness={0.48} metalness={0.05} />
  </mesh>
);

export const Carton = ({at, rows = 2, count = 0, skip = [], yaw = 0}: {
  at: Vec3; rows?: number; count?: number; skip?: readonly number[]; yaw?: number;
}) => (
  <group position={at} rotation={[0, yaw, 0]}>
    <Box size={[0.976, 0.04, rows * 0.158 + 0.045]} position={[0, 0.025, 0]}
      color="#ad8c74" radius={0.024} />
    {Array.from({length: rows * 6}, (_, index) => {
      const [x, y, z] = eggCenter([0, 0, 0], index, 6, rows);
      return (
        <group key={index}>
          <Box size={[0.136, 0.017, 0.136]} position={[x, 0.052, z]} color="#755b51" radius={0.008} />
          {index < count && !skip.includes(index) && <Egg at={[x, y, z]} color={index} />}
        </group>
      );
    })}
  </group>
);

const Label = ({text, at, width, height, color = cream}: {
  text: string; at: Vec3; width: number; height: number; color?: string;
}) => (
  <group position={at}>
    <Box size={[width, height, 0.045]} color={color} radius={0.025} castShadow />
    <TextPanel text={text} position={[0, 0, 0.026]} width={width - 0.066} height={height * 0.89} color={ink} font="Fredoka" />
  </group>
);

export const Paper = ({at, text, subtext, width = 0.58, flat = false}: {
  at: Vec3; text: string; subtext?: string; width?: number; flat?: boolean;
}) => (
  <group position={at} rotation={flat ? [-Math.PI / 2, 0, 0] : undefined}>
    <Box size={[width, flat ? 0.168 : 0.28, 0.012]} color="#fff6d7" radius={0.008} />
    <TextPanel text={text} position={[0, subtext ? (flat ? 0.025 : 0.04) : 0, 0.009]} width={width - 0.032}
      height={flat ? (subtext ? 0.093 : 0.135) : (subtext ? 0.147 : 0.235)} color={ink} font="Fredoka" />
    {subtext && <TextPanel text={subtext} position={[0, flat ? -0.041 : -0.08, 0.009]} width={width - 0.035}
      height={flat ? 0.058 : 0.093}
      color="#59757a" font="Fredoka" />}
  </group>
);

export const Cash = ({at, large = false}: {at: Vec3; large?: boolean}) => (
  <group position={at} rotation={[-Math.PI / 2, 0, 0]}>
    {[0, 1, 2].map((index) => (
      <Box key={index} size={[0.294, 0.158, 0.009]} position={[index * 0.034, index * 0.019, index * 0.011]}
        rotation={[0, 0, index * 0.08]} color={large ? '#91bca4' : '#c592b1'} radius={0.005} />
    ))}
    <TextPanel text={large ? '45.000' : '30.000'} position={[0.072, 0.039, 0.028]}
      width={0.272} height={0.112} color="#472e4c" font="Fredoka" />
  </group>
);

export const Marker = ({at, flat = false}: {at: Vec3; flat?: boolean}) => (
  <group position={at} rotation={flat ? [0, 0, Math.PI / 2] : undefined}>
    <Box size={[0.039, 0.195, 0.039]} color="#554060" radius={0.009} />
    <Box size={[0.045, 0.057, 0.045]} position={[0, -0.096, 0]} color="#a58fc5" radius={0.012} />
  </group>
);

export const OilBottle = ({at}: {at: Vec3}) => (
  <group position={at}>
    <Box size={[0.17, 0.27, 0.125]} color="#f4ba5f" radius={0.035} />
    <Box size={[0.1, 0.066, 0.1]} position={[0, 0.142, 0]} color="#f4ba5f" />
    <Box size={[0.096, 0.045, 0.099]} position={[0, 0.185, 0]} color="#e77851" />
    <Box size={[0.17, 0.091, 0.012]} position={[0, 0.002, 0.067]} color="#ffefbd" />
  </group>
);

export const RiceBox = ({at, open = false}: {at: Vec3; open?: boolean}) => (
  <group position={at}>
    <Box size={[0.245, 0.082, 0.188]} position={[0, 0.044, 0]} color="#dbb27f" radius={0.012} />
    {open ? <>
      <Box size={[0.216, 0.034, 0.156]} position={[0, 0.089, 0]} color="#fff4cf" radius={0.016} />
      <Box size={[0.246, 0.027, 0.188]} position={[0, 0.164, -0.102]} rotation={[1.33, 0, 0]}
        color="#f0cf9e" radius={0.012} />
    </> : <Box size={[0.258, 0.034, 0.201]} position={[0, 0.098, 0]} color="#eed2a1" radius={0.012} />}
  </group>
);

export const MealStack = ({at}: {at: Vec3}) => (
  <group position={at}>
    {Array.from({length: 6}, (_, index) => (
      <group key={index} position={[0, index * 0.09, 0]} scale={[1, 0.73, 1]}>
        <RiceBox at={[0, 0, 0]} />
      </group>
    ))}
  </group>
);

export const Shell = ({at, upsideDown = false}: {at: Vec3; upsideDown?: boolean}) => (
  <mesh position={at} rotation={[0, 0, upsideDown ? 2.15 : 0.78]} scale={[0.064, 0.083, 0.064]} castShadow>
    <sphereGeometry args={[1, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2]} />
    <meshStandardMaterial color="#dfaa75" roughness={0.52} side={DoubleSide} />
  </mesh>
);

export const Pan = ({cooking}: {cooking: number}) => (
  <group position={panAt}>
    <Box size={[0.66, 0.135, 0.53]} position={[0, -0.118, 0]} color="#67798a" radius={0.026} castShadow />
    <Box size={[0.06, 0.055, 0.028]} position={[0.21, -0.114, 0.267]} color="#dead76" radius={0.014} />
    <mesh position={[0, -0.016, 0]} castShadow receiveShadow>
      <cylinderGeometry args={[0.292, 0.274, 0.068, 28]} />
      <meshStandardMaterial color="#364351" roughness={0.58} />
    </mesh>
    <Box size={[0.252, 0.05, 0.067]} position={[-0.38, 0.004, 0]} color="#3b4554" radius={0.023} />
    {cooking > 0 && <group position={[0.075, 0.023, 0.02]} scale={[cooking, 1, cooking]}>
      <mesh scale={[0.129, 0.012, 0.108]}>
        <sphereGeometry args={[1, 16, 12]} />
        <meshStandardMaterial color="#fff4d4" roughness={0.72} />
      </mesh>
      <mesh position={[0.021, 0.009, -0.011]} scale={[0.049, 0.018, 0.049]}>
        <sphereGeometry args={[1, 16, 12]} />
        <meshStandardMaterial color="#ffa737" roughness={0.54} />
      </mesh>
    </group>}
  </group>
);

const Stand = ({at, name, colors}: {at: number; name: string; colors: [string, string]}) => (
  <group position={[at, 0, 0]}>
    <Canopy width={2.85} dark={colors[0]} light={colors[1]} />
    <Box size={[2.75, 0.135, 0.95]} position={[0, counterTop - 0.0675, 0]} color="#edc89b" radius={0.025} castShadow />
    <Box size={[2.63, 0.79, 0.055]} position={[0, 0.52, 0.458]} color={colors[0]} radius={0.026} />
    {[-1.22, 1.22].flatMap((x) => [-0.39, 0.39].map((z) => (
      <Box key={x + ':' + z} size={[0.095, 1.06, 0.096]} position={[x, 0.53, z]} color="#ad7d5c" radius={0.014} />
    )))}
    <Label text={name} at={[0, 2.874, 0.941]} width={1.88} height={0.33} />
  </group>
);

export const EggMarketSet = ({stock, clock}: {stock: 'retail' | 'bulk' | 'none'; clock: string}) => (
  <>
    <BazaarSet festival stockIce={false} />
    <Stand at={cashierX} name="WARUNG TELUR" colors={['#c57951', '#f4cc92']} />
    <Stand at={kioskX} name="KIOS SEMBAKO" colors={['#72a28a', '#d8e2a5']} />
    {stock !== 'none' && <Label text={stock === 'retail' ? 'ECER Rp3.000' : '30 BUTIR · Rp75.000'}
      at={[-4.67, 1.43, 0.21]} width={stock === 'retail' ? 0.89 : 1.06} height={0.248} />}
    <Label text={clock} at={[-1.86, 2.67, 0.63]} width={0.58} height={0.28} color="#ffdfaa" />
    <Label text="NASI TELUR" at={[-0.72, 2.84, 0.75]} width={1.53} height={0.33} />
    <Box size={[2.42, 0.09, 0.13]} position={[1.53, 0.045, 1.68]} color="#d1ad79" radius={0.012} />
    <Label text="BAZAR RT" at={[0.97, 2.63, -2.35]} width={1.25} height={0.32} />
    <Box size={[0.083, 2.49, 0.086]} position={[0.97, 1.245, -2.38]} color="#b98b65" radius={0.015} />
  </>
);
