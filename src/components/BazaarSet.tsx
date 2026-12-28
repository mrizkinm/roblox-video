import {type Vec3} from '../episode';
import {Box, TextPanel} from './Shapes';

const ink = '#263752';
const wood = '#b88056';

export const flavors = ['mangga', 'stroberi', 'cokelat'] as const;
type Flavor = (typeof flavors)[number];
const fruit = {mangga: '#ffcb4e', stroberi: '#f68d9e', cokelat: '#996050'};

export const IcePop = ({position, rotation, flavor = 'mangga', unwrapped = false, bitten = false}: {
  position?: Vec3; rotation?: Vec3; flavor?: Flavor; unwrapped?: boolean; bitten?: boolean;
}) => (
  <group position={position} rotation={rotation}>
    {!unwrapped && <Box size={[0.22, 0.36, 0.075]} position={[0, 0.077, 0]}
      color="#fff0c8" radius={0.023} />}
    <Box size={[0.156, bitten ? 0.163 : 0.242, 0.084]} position={[0, bitten ? 0.071 : 0.111, 0.014]}
      color={fruit[flavor]} radius={0.033} castShadow />
    <Box size={[0.044, 0.131, 0.043]} position={[0, -0.065, 0.01]} color="#d4a36e" radius={0.016} />
    {!unwrapped && <>
      <Box size={[0.228, 0.023, 0.081]} position={[0, 0.244, 0]} color="#fff9ed" radius={0.009} />
      <TextPanel text={flavor.toUpperCase()} position={[0, 0.051, 0.059]} width={0.198} height={0.069}
        color={ink} font="900 112px sans-serif" />
    </>}
  </group>
);

export const Tote = ({position, rotation, filled = false, clip, prize = false}: {
  position?: Vec3; rotation?: Vec3; filled?: boolean; clip?: 'yellow' | 'blue'; prize?: boolean;
}) => (
  <group position={position} rotation={rotation}>
    <Box size={[0.61, 0.47, 0.35]} position={[0, -0.435, 0]} color="#f2d6a5" radius={0.089} castShadow />
    <Box size={[0.52, 0.021, 0.27]} position={[0, -0.197, 0]} color="#99754f" radius={0.017} />
    {clip && <>
      <Box size={[0.157, 0.198, 0.07]} position={[0.193, -0.225, 0.174]} rotation={[0, 0, -0.13]}
        color={clip === 'yellow' ? '#ffd047' : '#397fd9'} radius={0.02} castShadow />
      <Box size={[0.107, 0.022, 0.013]} position={[0.197, -0.202, 0.218]} color="#fff1c7" radius={0.008} />
    </>}
    {prize && <>
      <Box size={[0.49, 0.197, 0.023]} position={[0, -0.418, 0.179]} rotation={[0, 0, -0.03]} color="#fff1cf" />
      <TextPanel text="HADIAH" position={[0, -0.413, 0.193]} width={0.455} height={0.178}
        color={ink} font="900 145px sans-serif" />
    </>}
    {[-0.148, 0.148].map((z) => (
      <group key={z} position={[0, 0, z]}>
        <Box size={[0.037, 0.31, 0.042]} position={[-0.129, -0.17, 0]} rotation={[0, 0, -0.31]} color="#fff0ca" />
        <Box size={[0.037, 0.31, 0.042]} position={[0.129, -0.17, 0]} rotation={[0, 0, 0.31]} color="#fff0ca" />
        <Box size={[0.19, 0.043, 0.046]} position={[0, -0.03, 0]} color="#fff0ca" />
      </group>
    ))}
    {filled && <>
      <IcePop position={[-0.128, -0.201, -0.04]} rotation={[0.28, 0, 0.41]} flavor="cokelat" />
      <IcePop position={[0.09, -0.224, -0.015]} rotation={[0.34, 0.05, -0.38]} flavor="stroberi" />
    </>}
  </group>
);

export const Phone = ({position, rotation, lit = false}: {position?: Vec3; rotation?: Vec3; lit?: boolean}) => (
  <group position={position} rotation={rotation}>
    <Box size={[0.16, 0.28, 0.048]} color="#494264" radius={0.026} />
    <Box size={[0.137, 0.234, 0.013]} position={[0, 0, 0.027]} color={lit ? '#d1edda' : '#433f61'} radius={0.012} glow={lit ? 0.14 : 0} />
    {lit && [-0.055, 0.014, 0.08].map((y, i) => <Box key={y} size={[0.078, 0.035, 0.014]}
      position={[i % 2 ? 0.018 : -0.018, y, 0.031]} color={i % 2 ? '#82be9a' : '#fff4dd'} radius={0.008} />)}
    <Box size={[0.039, 0.044, 0.017]} position={[-0.043, 0.086, -0.026]} color="#252338" radius={0.011} />
    <Box size={[0.045, 0.107, 0.044]} position={[0.045, -0.166, -0.018]} color="#b38dc5" radius={0.018} rotation={[0, 0, 0.26]} />
  </group>
);

export const Slip = ({position, rotation, list = false, checked = false, paid = false}: {
  position?: Vec3; rotation?: Vec3; list?: boolean; checked?: boolean; paid?: boolean;
}) => (
  <group position={position} rotation={rotation}>
    <Box size={[0.35, list ? 0.47 : 0.3, 0.015]} color="#ffefd4" radius={0.008} />
    <TextPanel text={list ? 'TITIPAN' : '2 ES'} position={[0, list ? 0.125 : paid ? 0.059 : 0.02, 0.009]}
      width={0.32} height={0.14} color={ink} font="900 130px sans-serif" />
    {paid && <TextPanel text="LUNAS" position={[0, -0.071, 0.009]}
      width={0.32} height={0.1} color="#467353" font="900 136px sans-serif" />}
    {list && [-0.145, -0.09, -0.035, 0.02].map((y, i) => (
      <group key={y}>
        <Box size={[0.19, 0.009, 0.016]} position={[-0.032, y, 0.01]} color="#a89687" radius={0} />
        {(checked || i < 2) && <TextPanel text="✓" position={[0.115, y + 0.001, 0.012]}
          width={0.08} height={0.065} color="#40765b" font="900 210px sans-serif" />}
      </group>
    ))}
  </group>
);

export const Canopy = ({width, dark, light}: {width: number; dark: string; light: string}) => (
  <group>
    {[-1, 1].flatMap((side) => [-0.97, 0.81].map((z) => <Box key={side + ':' + z}
      size={[0.105, 3.33, 0.105]} position={[side * (width / 2 - 0.16), 1.66, z]} color={wood} radius={0.015} />))}
    <Box size={[width + 0.23, 0.14, 0.15]} position={[0, 3.12, 0.82]} color={wood} />
    {Array.from({length: 8}, (_, i) => {
      const x = (i - 3.5) * ((width + 0.28) / 8);
      const color = i % 2 ? light : dark;
      return (
        <group key={i}>
          <Box size={[(width + 0.3) / 8, 0.073, 2.24]} position={[x, 3.385, -0.043]}
            rotation={[0.17, 0, 0]} color={color} radius={0.012} castShadow />
          <Box size={[(width + 0.29) / 8, 0.21, 0.055]} position={[x, 3.145, 1.07]}
            color={color} radius={0.024} />
        </group>
      );
    })}
  </group>
);

const SideStand = ({at, yaw, name, colors, produce}: {
  at: Vec3; yaw: number; name: string; colors: [string, string]; produce: [string, string, string];
}) => (
  <group position={at} rotation={[0, yaw, 0]}>
    <Canopy width={2.75} dark={colors[0]} light={colors[1]} />
    <Box size={[2.65, 0.9, 0.99]} position={[0, 0.46, 0.07]} color="#cf9a68" radius={0.035} castShadow />
    <Box size={[2.78, 0.15, 1.16]} position={[0, 0.98, 0.07]} color="#edc796" />
    <Box size={[1.95, 0.32, 0.13]} position={[0, 2.88, 0.85]} color="#fff2c9" />
    <TextPanel text={name} position={[0, 2.88, 0.922]} width={1.72} height={0.3} color={ink} font="900 120px sans-serif" />
    {[-0.82, 0, 0.82].map((x, column) => (
      <group key={x} position={[x, 1.08, 0.13]}>
        <Box size={[0.69, 0.09, 0.53]} color="#a96a4b" />
        {Array.from({length: 6}, (_, i) => (
          <Box key={i} size={[0.17, 0.15, 0.17]} position={[(i % 3 - 1) * 0.19, 0.115, (Math.floor(i / 3) - 0.5) * 0.19]}
            color={produce[column]} radius={0.063} />
        ))}
      </group>
    ))}
  </group>
);

const Roofline = ({x, cream, roof}: {x: number; cream: string; roof: string}) => (
  <group position={[x, 0, -7.05]}>
    <Box size={[4.35, 3.5, 2.75]} position={[0, 1.75, 0]} color={cream} radius={0.014} />
    <Box size={[4.54, 0.19, 1.76]} position={[0, 3.78, 0.79]} rotation={[0.32, 0, 0]} color={roof} />
    <Box size={[4.54, 0.18, 1.76]} position={[0, 3.78, -0.79]} rotation={[-0.32, 0, 0]} color={roof} />
    {[-1.35, 1.31].map((offset) => <Box key={offset} size={[0.66, 0.83, 0.08]}
      position={[offset, 2.28, 1.39]} color="#7b9aac" radius={0.027} />)}
    <Box size={[0.89, 1.8, 0.08]} position={[0, 0.94, 1.39]} color="#a97d67" />
  </group>
);

const Tree = ({position, scale}: {position: Vec3; scale: number}) => (
  <group position={position} scale={scale}>
    <Box size={[0.26, 4.28, 0.26]} position={[0, 2.14, 0]} color="#ba8d70" radius={0.065} />
    <Box size={[2.63, 1.62, 1.42]} position={[0, 4.44, 0]} color="#8db680" radius={0.56} />
    <Box size={[1.46, 1.55, 1.41]} position={[-0.68, 4.74, -0.13]} color="#a1c58a" radius={0.53} />
    <Box size={[1.55, 1.29, 1.32]} position={[0.73, 4.91, 0.14]} color="#a9cb88" radius={0.51} />
  </group>
);

export const BazaarSet = ({lid = 0, trayX = -0.63, festival = false, stockIce = true}: {
  lid?: number; trayX?: number; festival?: boolean; stockIce?: boolean;
}) => (
  <>
    <color attach="background" args={['#a8dfff']} />
    <fog attach="fog" args={['#c6e8f2', 13, 34]} />
    <hemisphereLight args={['#fff6e3', '#bda992', 2.05]} />
    <directionalLight position={[-4, 8, 5]} color="#fff0d2" intensity={2.35} castShadow
      shadow-mapSize={[1024, 1024]} shadow-camera-left={festival ? -14 : -9} shadow-camera-right={festival ? 14 : 9}
      shadow-camera-top={8} shadow-camera-bottom={-8} shadow-normalBias={0.039} />
    <directionalLight position={[1, 3, 7]} color="#d4eaff" intensity={0.8} />
    <Box size={[27, 0.2, 26]} position={[0, -0.115, -1.7]} color="#d8b89c" radius={0} />
    {Array.from({length: 15}, (_, i) => <Box key={i} size={[24, 0.003, 0.018]}
      position={[0, -0.01, 6.6 - i * 0.83]} color="#b99d89" radius={0} />)}
    {Array.from({length: 12}, (_, i) => <Box key={i} size={[0.014, 0.003, 16]}
      position={[(i - 5.5) * 1.36, -0.009, -0.5]} color="#c3a991" radius={0} />)}
    <Tree position={[-2.73, 0, -9.1]} scale={1.09} />
    <Tree position={[2.15, 0, -9.68]} scale={1.04} />
    <Tree position={[6.08, 0, -8.94]} scale={1.19} />
    <Tree position={[-7.2, 0, -8.77]} scale={1.17} />
    <Roofline x={-5.2} cream="#ffe5be" roof="#c77f63" />
    <Roofline x={-0.7} cream="#f6e8d4" roof="#bf7456" />
    <Roofline x={3.81} cream="#f2d1aa" roof="#d68a65" />
    <Roofline x={8.32} cream="#f9e4ce" roof="#bb735a" />
    <SideStand at={[-4.65, 0, -3.34]} yaw={0.18} name="JAJAN PAGI" colors={['#ce7760', '#f4cf88']}
      produce={['#d9854e', '#caab65', '#a8695b']} />
    <SideStand at={[3.7, 0, -3.53]} yaw={-0.22} name="BUAH SEGAR" colors={['#8aaf78', '#f7db97']}
      produce={['#dd9e5e', '#a6b865', '#dc7b63']} />
    {!festival && <SideStand at={[6.75, 0, -2.23]} yaw={-0.44} name="PASAR PAGI" colors={['#8dadd4', '#f1d4aa']}
      produce={['#d39d76', '#edc268', '#9bb27d']} />}
    <group position={[-0.92, 0, -0.73]}>
      <Canopy width={3.62} dark="#6491d2" light="#86addb" />
    </group>
    <Box size={[3.05, 0.15, 1.08]} position={[-0.75, 1.084, 0.09]} color="#efcda3" radius={0.044} castShadow />
    {[-2.11, 0.61].flatMap((x) => [-0.34, 0.49].map((z) => <Box key={x + ':' + z}
      size={[0.127, 1, 0.126]} position={[x, 0.5, z]} color={wood} radius={0.016} />))}
    <Box size={[2.75, 0.62, 0.069]} position={[-0.75, 0.707, 0.575]} color="#80abd9" radius={0.018} />
    <Box size={[2.68, 0.064, 0.028]} position={[-0.75, 0.426, 0.616]} color="#f8d693" radius={0.014} />
    <TextPanel text="ES STIK" position={[-0.68, 0.72, 0.615]} width={1.34} height={0.43}
      color="#fff5da" font="900 163px sans-serif" />
    {[-1.78, 0.27].map((x, i) => <group key={x} position={[x, 0.68, 0.641]} rotation={[0, 0, i ? -0.21 : 0.19]}>
      <Box size={[0.16, 0.243, 0.022]} position={[0, 0.067, 0]} color={i ? '#f5b752' : '#f291a4'} radius={0.038} />
      <Box size={[0.042, 0.096, 0.02]} position={[0, -0.09, 0]} color="#ffdfab" radius={0.012} />
    </group>)}
    {stockIce && <>
    <Box size={[0.84, 0.49, 0.57]} position={[-1.52, 1.402, -0.042]} color="#f4dfbd" radius={0.07} castShadow />
    <Box size={[0.83, 0.078, 0.054]} position={[-1.52, 1.237, 0.246]} color="#c4ad8b" radius={0.013} />
    <Box size={[0.21, 0.09, 0.049]} position={[-1.52, 1.524, 0.251]} color="#ac957c" />
    <group position={[-1.52, 1.66, -0.331]} rotation={[-lid, 0, 0]}>
      <Box size={[0.888, 0.09, 0.61]} position={[0, 0.028, 0.292]} color="#ffeed0" radius={0.04} castShadow />
    </group>
    <group position={[trayX, 1.175, -0.174]}>
      <Box size={[0.87, 0.035, 0.43]} color="#829bc0" radius={0.014} />
      <Box size={[0.89, 0.059, 0.037]} position={[0, 0.014, 0.211]} color="#7387a7" radius={0.009} />
    </group>
    <Box size={[0.51, 0.03, 0.39]} position={[0.484, 1.177, 0.22]} color="#e8bb86" radius={0.014} />
    </>}
  </>
);
