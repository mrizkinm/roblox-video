import {useEffect,useMemo} from 'react';
import {BackSide,Color,ShaderMaterial} from 'three';
import {Box} from './Shapes';
import type {Vec3} from '../episode';

/** Procedural afternoon light and distant scenery. All motion is a function of the video frame. */
export const OutdoorSky=()=>{
 const material=useMemo(()=>new ShaderMaterial({
  side:BackSide,depthWrite:false,fog:false,
  uniforms:{
   horizon:{value:new Color('#f1d9ba')},
   middle:{value:new Color('#9ccfea')},
   zenith:{value:new Color('#65a3d5')},
  },
  vertexShader:`
   varying vec3 direction;
   void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    direction = world.xyz - cameraPosition;
    gl_Position = projectionMatrix * viewMatrix * world;
   }
  `,
  fragmentShader:`
   uniform vec3 horizon;
   uniform vec3 middle;
   uniform vec3 zenith;
   varying vec3 direction;
   void main() {
    float h = normalize(direction).y;
    vec3 c = mix(horizon, middle, smoothstep(-0.06, 0.22, h));
    c = mix(c, zenith, smoothstep(0.18, 0.82, h));
    gl_FragColor = vec4(c, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }
  `,
 }),[]);
 useEffect(()=>()=>material.dispose(),[material]);
 return <mesh material={material} renderOrder={-100} frustumCulled={false}>
  <sphereGeometry args={[75,32,20]}/>
 </mesh>;
};

const Cloud=({at,time,seed,scale=1}:{at:Vec3;time:number;seed:number;scale?:number})=>{
 const material=useMemo(()=>new ShaderMaterial({
  transparent:true,depthWrite:false,fog:false,
  uniforms:{light:{value:new Color('#fff1db')},shade:{value:new Color('#c6cbd0')},seed:{value:seed}},
  vertexShader:`
   varying vec2 vUv;
   void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
  `,
  fragmentShader:`
   varying vec2 vUv;
   uniform vec3 light;
   uniform vec3 shade;
   uniform float seed;
   float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
   float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f*f*(3.0-2.0*f);
    return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),
     mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);
   }
   float lobe(vec2 p, vec2 center, vec2 size) {
    return 1.0-length((p-center)/size);
   }
   void main() {
    vec2 p = vUv;
    float d = lobe(p,vec2(.5,.39),vec2(.47,.18));
    d = max(d,lobe(p,vec2(.28,.47),vec2(.19,.23)));
    d = max(d,lobe(p,vec2(.47,.55),vec2(.20,.32)));
    d = max(d,lobe(p,vec2(.64,.50),vec2(.19,.26)));
    d = max(d,lobe(p,vec2(.79,.42),vec2(.18,.17)));
    float n = noise(p*12.0+seed)*.10 + noise(p*28.0+seed)*.035;
    float edge = min(min(p.x,1.0-p.x),min(p.y,1.0-p.y));
    float alpha = smoothstep(-.12,.21,d+n-.07)*smoothstep(0.0,.07,edge)*.89;
    vec3 col = mix(shade,light,smoothstep(.27,.68,p.y+n*.3));
    gl_FragColor = vec4(col,alpha);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }
  `,
 }),[seed]);
 useEffect(()=>()=>material.dispose(),[material]);
 return <mesh material={material} position={[at[0]+Math.sin(time*.13+seed)*.8,at[1],at[2]]} scale={scale}>
  <planeGeometry args={[10,3.2]}/>
 </mesh>;
};

const Tree=({at,time,seed,scale=1}:{at:Vec3;time:number;seed:number;scale?:number})=>
 <group position={at} scale={scale}>
  <mesh position={[0,1.23,0]} castShadow>
   <cylinderGeometry args={[.12,.22,2.46,9]}/><meshStandardMaterial color="#997052" roughness={.9}/>
  </mesh>
  <group position={[0,2.18,0]} rotation={[Math.sin(time*.85+seed)*.018,0,Math.sin(time*.71+seed)*.028]}>
   <mesh position={[-.32,.12,0]} rotation={[0,0,.53]} castShadow>
    <cylinderGeometry args={[.07,.11,.95,8]}/><meshStandardMaterial color="#997052"/>
   </mesh>
   {[
    [-.72,.50,.04,.85,.71,.80], [.57,.55,-.05,.88,.76,.82],
    [-.03,1.0,-.14,.99,.82,.87],[-.25,.51,.46,.81,.62,.70],
   ].map(([x,y,z,a,b,c],i)=><mesh key={i} position={[x,y,z]} scale={[a,b,c]} castShadow>
    <dodecahedronGeometry args={[1,1]}/>
    <meshStandardMaterial color={['#80a765','#92b574','#a3bd7c','#86ad6a'][i]} roughness={.92} flatShading/>
   </mesh>)}
   {Array.from({length:8},(_,i)=>{
    const a=i*Math.PI/4;
    return <mesh key={i} position={[Math.cos(a)*.91,.54+Math.sin(i*2.3)*.24,Math.sin(a)*.72]}
     scale={[.35+(i%2)*.09,.36,.40]} castShadow>
     <dodecahedronGeometry args={[1,0]}/>
     <meshStandardMaterial color={['#91af69','#a2bb77','#7fa365'][i%3]} roughness={.95} flatShading/>
    </mesh>;
   })}
  </group>
 </group>;

const DistantHouse=({x,z,color,roof}:{x:number;z:number;color:string;roof:string})=>
 <group position={[x,0,z]}>
  <Box size={[3.8,2.9,2.8]} position={[0,1.45,0]} color={color} radius={.035}/>
  <Box size={[4.15,.17,3.10]} position={[0,2.91,0]} color={roof} radius={.025}/>
  {[-1,1].map(side=><Box key={side} size={[4.18,.15,1.85]} position={[0,3.21,side*.72]}
   rotation={[side*.32,0,0]} color={roof} radius={.025}/>)}
  {[-1.15,1.15].map(k=><group key={k}>
   <Box size={[.78,.87,.07]} position={[k,1.62,1.42]} color="#e6d4ad" radius={.025}/>
   <Box size={[.64,.72,.025]} position={[k,1.62,1.464]} color="#8eafba" radius={.012}/>
   <Box size={[.035,.72,.03]} position={[k,1.62,1.48]} color="#d2bf9e" radius={.005}/>
  </group>)}
 </group>;

export const OutdoorScenery=({time}:{time:number})=><>
 <OutdoorSky/>
 <fogExp2 attach="fog" args={['#e4d8c5',.017]}/>
 <Box size={[70,.14,70]} position={[0,-.23,-5]} color="#c1b99d" radius={0}/>
 <Cloud at={[-7,7.0,-21]} time={time} seed={1} scale={1.15}/>
 <Cloud at={[6,8.7,-27]} time={time} seed={3} scale={1.35}/>
 <Cloud at={[-16,5.9,-30]} time={time} seed={6} scale={.9}/>
 {[-15,-10,9,14].map((x,i)=><DistantHouse key={x} x={x} z={-9-(i%2)*1.8}
  color={['#d9bb93','#c7b2a0','#d8c6a4','#b6c2a1'][i]} roof={['#aa715f','#a77661','#9c7162','#b57e65'][i]}/>)}
 {[-7.1,-3.8,3.8,7.1].map((x,i)=><Tree key={x} at={[x,0,-4.5-(i%2)*.7]} time={time} seed={i*1.7} scale={.94+(i%3)*.13}/>)}
 <Tree at={[-9.2,0,-4.0]} time={time} seed={8} scale={1.25}/>
 <Tree at={[9.4,0,-4.3]} time={time} seed={9} scale={1.18}/>
</>;
