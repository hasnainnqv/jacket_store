"use client";

import { ContactShadows, OrbitControls } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { useEffect, useState } from "react";
import type { Jacket } from "@/lib/jackets";

function Cloth({ color }: { color: string }) {
  return <meshStandardMaterial color={color} roughness={0.72} metalness={0.02} />;
}

function Sleeve({ side, jacket }: { side: 1 | -1; jacket: Jacket }) {
  return (
    <group position={[side * 0.68, 0.48, 0]} rotation={[0.08, 0, side * -0.42]}>
      <mesh position={[0, -0.52, 0]} castShadow>
        <boxGeometry args={[0.3, 1.02, 0.3]} />
        <Cloth color={jacket.panel} />
      </mesh>
      <mesh position={[side * 0.16, -0.22, 0]}>
        <boxGeometry args={[0.04, 0.72, 0.32]} />
        <meshStandardMaterial color={jacket.shell} roughness={0.55} />
      </mesh>
      <mesh position={[0, -1.05, 0]}>
        <boxGeometry args={[0.32, 0.12, 0.32]} />
        <meshStandardMaterial color={jacket.rib} roughness={0.9} />
      </mesh>
    </group>
  );
}

function JacketModel({ jacket }: { jacket: Jacket }) {
  return (
    <group position={[0, -0.05, 0]} rotation={[0, 0.45, 0]} scale={0.82}>
      <mesh position={[0, -0.28, 0]} castShadow>
        <boxGeometry args={[1.16, 0.86, 0.34]} />
        <Cloth color={jacket.panel} />
      </mesh>
      <mesh position={[0, 0.32, 0.01]} castShadow>
        <boxGeometry args={[1.18, 0.42, 0.36]} />
        <Cloth color={jacket.shell} />
      </mesh>
      <mesh position={[0, 0.62, 0]} castShadow>
        <boxGeometry args={[1.48, 0.28, 0.38]} />
        <Cloth color={jacket.panel} />
      </mesh>
      <mesh position={[0, 1.02, -0.04]} castShadow>
        <boxGeometry args={[0.72, 0.4, 0.46]} />
        <Cloth color={jacket.panel} />
      </mesh>
      <mesh position={[0.34, 0.32, 0.2]} rotation={[0, 0, -0.35]}>
        <boxGeometry args={[0.28, 0.045, 0.02]} />
        <meshStandardMaterial color="#1a1a1a" roughness={0.4} />
      </mesh>
      <mesh position={[0, 0.98, 0.16]}>
        <boxGeometry args={[0.42, 0.22, 0.08]} />
        <meshStandardMaterial color={jacket.rib} roughness={0.9} />
      </mesh>
      <mesh position={[0, 0.72, 0.16]}>
        <boxGeometry args={[0.78, 0.1, 0.1]} />
        <meshStandardMaterial color={jacket.rib} roughness={0.88} />
      </mesh>
      <mesh position={[0, 0.02, 0.18]}>
        <boxGeometry args={[0.035, 1.15, 0.02]} />
        <meshStandardMaterial color={jacket.zipper} metalness={0.7} roughness={0.28} />
      </mesh>
      <mesh position={[0, 0.42, 0.2]}>
        <boxGeometry args={[0.08, 0.12, 0.03]} />
        <meshStandardMaterial color={jacket.zipper} metalness={0.75} roughness={0.25} />
      </mesh>
      <mesh position={[-0.28, -0.18, 0.18]} rotation={[0, 0, 0.7]}>
        <boxGeometry args={[0.32, 0.03, 0.02]} />
        <meshStandardMaterial color={jacket.rib} />
      </mesh>
      <mesh position={[0.28, -0.18, 0.18]} rotation={[0, 0, -0.7]}>
        <boxGeometry args={[0.32, 0.03, 0.02]} />
        <meshStandardMaterial color={jacket.rib} />
      </mesh>
      <mesh position={[0, -0.7, 0]}>
        <boxGeometry args={[1.18, 0.14, 0.36]} />
        <meshStandardMaterial color={jacket.rib} roughness={0.92} />
      </mesh>
      <Sleeve side={-1} jacket={jacket} />
      <Sleeve side={1} jacket={jacket} />
    </group>
  );
}

export default function JacketStage({ jacket }: { jacket: Jacket }) {
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReduceMotion(media.matches);
    apply();
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, []);

  return (
    <Canvas camera={{ position: [1.7, 0.15, 5.4], fov: 32 }} dpr={[1, 1.75]}>
      <color attach="background" args={["#101114"]} />
      <ambientLight intensity={0.85} />
      <directionalLight position={[3, 4, 4]} intensity={2.1} />
      <directionalLight position={[-3, 2, -2]} intensity={0.7} />
      <JacketModel jacket={jacket} />
      <ContactShadows position={[0, -1.35, 0]} opacity={0.38} scale={6} blur={2.4} far={2.4} />
      <OrbitControls
        target={[0, 0.1, 0]}
        autoRotate={!reduceMotion}
        autoRotateSpeed={0.7}
        enablePan={false}
        minPolarAngle={Math.PI / 2.8}
        maxPolarAngle={Math.PI / 1.75}
        minDistance={3.6}
        maxDistance={7.2}
      />
    </Canvas>
  );
}
