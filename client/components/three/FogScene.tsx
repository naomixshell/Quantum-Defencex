import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

function FogLayer({ speed = 0.02, scale = 1.5, opacity = 0.25, color = new THREE.Color("#ffffff"), z = -2 }) {
  const materialRef = useRef<THREE.ShaderMaterial>(null!);
  const { viewport } = useThree();

  useFrame((state) => {
    if (materialRef.current) materialRef.current.uniforms.uTime.value = state.clock.elapsedTime;
  });

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uSpeed: { value: speed },
      uScale: { value: scale },
      uOpacity: { value: opacity },
      uColor: { value: color },
      uResolution: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) },
    }),
    [speed, scale, opacity, color]
  );

  const fragmentShader = /* glsl */ `
    precision highp float;
    uniform float uTime;
    uniform float uSpeed;
    uniform float uScale;
    uniform float uOpacity;
    uniform vec3 uColor;

    // 2D random
    float rand(vec2 n){
      return fract(sin(dot(n, vec2(12.9898, 4.1414))) * 43758.5453);
    }

    // 2D noise
    float noise(vec2 p){
      vec2 ip = floor(p);
      vec2 u = fract(p);
      u = u*u*(3.0-2.0*u);

      float res = mix(
        mix(rand(ip), rand(ip + vec2(1.0, 0.0)), u.x),
        mix(rand(ip + vec2(0.0, 1.0)), rand(ip + vec2(1.0, 1.0)), u.x), u.y);
      return res*res;
    }

    float fbm(vec2 x) {
      float v = 0.0;
      float a = 0.5;
      vec2 shift = vec2(100.0);
      for (int i = 0; i < 5; i++) {
        v += a * noise(x);
        x = x * 2.0 + shift;
        a *= 0.5;
      }
      return v;
    }

    void main() {
      vec2 uv = gl_FragCoord.xy / vec2(${Math.max(1, typeof window !== 'undefined' ? window.innerWidth : 1)}.0, ${Math.max(1, typeof window !== 'undefined' ? window.innerHeight : 1)}.0);
      vec2 p = (uv - 0.5) * uScale;
      float t = uTime * uSpeed;
      float n = fbm(p + vec2(t * 0.1, -t * 0.07));
      float fog = smoothstep(0.3, 0.9, n);
      gl_FragColor = vec4(uColor, fog * uOpacity);
    }
  `;

  const vertexShader = /* glsl */ `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `;

  return (
    <mesh position={[0, 0, z]}> 
      <planeGeometry args={[viewport.width * 1.2, viewport.height * 1.2]} />
      <shaderMaterial ref={materialRef} transparent depthWrite={false} blending={THREE.AdditiveBlending} vertexShader={vertexShader} fragmentShader={fragmentShader} uniforms={uniforms} />
    </mesh>
  );
}

function Particles({ count = 600 }) {
  const points = useRef<THREE.Points>(null!);
  const { pointer } = useThree();

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const x = (Math.random() - 0.5) * 8;
      const y = (Math.random() - 0.5) * 4.5;
      const z = Math.random() * -2;
      arr[i * 3] = x;
      arr[i * 3 + 1] = y;
      arr[i * 3 + 2] = z;
    }
    return arr;
  }, [count]);

  useFrame((state) => {
    if (!points.current) return;
    const t = state.clock.getElapsedTime();
    points.current.rotation.z = Math.sin(t * 0.05) * 0.05;
    const targetX = pointer.x * 0.6;
    const targetY = pointer.y * 0.3;
    points.current.position.x += (targetX - points.current.position.x) * 0.05;
    points.current.position.y += (targetY - points.current.position.y) * 0.05;
  });

  return (
    <points ref={points} position={[0, 0, -0.5]}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={positions.length / 3} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial color="#ffd700" size={0.04} sizeAttenuation transparent opacity={0.9} depthWrite={false} blending={THREE.AdditiveBlending} />
    </points>
  );
}

export default function FogScene() {
  return (
    <>
      <FogLayer speed={0.02} scale={1.8} opacity={0.18} color={new THREE.Color("#ffffff")} z={-3} />
      <FogLayer speed={0.035} scale={1.4} opacity={0.22} color={new THREE.Color("#e8e8e8")} z={-2} />
      <FogLayer speed={0.05} scale={1.2} opacity={0.28} color={new THREE.Color("#ffd700")} z={-1.2} />
      <Particles count={700} />
    </>
  );
}

export function FogCanvas() {
  return (
    <Canvas gl={{ antialias: true, alpha: true }} dpr={[1, 1.8]} camera={{ position: [0, 0, 5], fov: 50 }}>
      <FogScene />
    </Canvas>
  );
}
