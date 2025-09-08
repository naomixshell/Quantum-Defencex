import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useMemo, useRef } from "react";

function DoorParts({ open }: { open: boolean }) {
  const doorRef = useRef<THREE.Group>(null!);
  const handleRef = useRef<THREE.Mesh>(null!);

  // Materials are defined inline via JSX <meshStandardMaterial/> to work with react-three-fiber

  useFrame(() => {
    if (!doorRef.current || !handleRef.current) return;
    const target = open ? -1.2 : 0; // rotate around y
    doorRef.current.rotation.y += (target - doorRef.current.rotation.y) * 0.08;
    const handleTarget = open ? Math.PI * 1.25 : 0;
    handleRef.current.rotation.z += (handleTarget - handleRef.current.rotation.z) * 0.12;
  });

  return (
    <group>
      {/* Wall */}
      <mesh position={[0, 0, -0.2]}> 
        <boxGeometry args={[6, 4, 0.2]} />
        <meshStandardMaterial color="#0b0b0b" metalness={0.6} roughness={0.9} />
      </mesh>

      {/* Outer ring */}
      <mesh position={[0, 0, 0]}>
        <torusGeometry args={[1.8, 0.15, 16, 64]} />
        <meshStandardMaterial color="#b0b6bd" metalness={1} roughness={0.2} />
      </mesh>

      {/* Door disk */}
      <group ref={doorRef} position={[0, 0, 0]}>
        <mesh>
          <cylinderGeometry args={[1.6, 1.6, 0.3, 64]} />
          <meshStandardMaterial color="#9aa0a6" metalness={0.9} roughness={0.3} />
        </mesh>

        {/* Bolts */}
        {Array.from({ length: 12 }).map((_, i) => {
          const a = (i / 12) * Math.PI * 2;
          return (
            <mesh key={i} position={[Math.cos(a) * 1.2, Math.sin(a) * 1.2, 0.2]}>
              <cylinderGeometry args={[0.05, 0.05, 0.1, 12]} />
              <meshStandardMaterial color="#ffd700" emissive="#7a5f00" emissiveIntensity={0.4} metalness={1} roughness={0.2} />
            </mesh>
          );
        })}

        {/* Handle */}
        <mesh ref={handleRef} position={[0.0, 0.0, 0.25]}>
          <torusGeometry args={[0.5, 0.06, 12, 48]} />
          <meshStandardMaterial color="#ffd700" emissive="#7a5f00" emissiveIntensity={0.4} metalness={1} roughness={0.2} />
        </mesh>

        {/* Spokes */}
        {Array.from({ length: 4 }).map((_, i) => (
          <mesh key={i} rotation={[0, 0, (i * Math.PI) / 2]} position={[0, 0, 0.16]}>
            <boxGeometry args={[0.05, 1.0, 0.08]} />
            <meshStandardMaterial color="#9aa0a6" metalness={0.9} roughness={0.3} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

export default function VaultDoor({ open }: { open: boolean }) {
  return (
    <Canvas camera={{ position: [0, 0, 6], fov: 50 }} dpr={[1, 2]} gl={{ antialias: true, alpha: true }}>
      <ambientLight intensity={0.6} />
      <spotLight position={[4, 6, 6]} angle={0.35} penumbra={0.5} intensity={1.5} castShadow />
      <DoorParts open={open} />
      <mesh position={[0, -2.2, 0]}>
        <planeGeometry args={[10, 4]} />
        <meshBasicMaterial color="#000000" />
      </mesh>
    </Canvas>
  );
}
