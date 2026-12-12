"use client";

import { useEffect, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import gsap from "gsap";
import type { Group } from "three";

const FRAME_COUNT = 12;
const RADIUS = 3;

// Placeholder ring of photo frames. Swap the meshStandardMaterial for
// textures (drei's useTexture) once real photos are added.
function Ring() {
  const group = useRef<Group>(null);

  // Intro: grow in from nothing with GSAP.
  useEffect(() => {
    if (!group.current) return;
    gsap.from(group.current.scale, {
      x: 0,
      y: 0,
      z: 0,
      duration: 1.6,
      ease: "power3.out",
    });
  }, []);

  // Slow continuous spin.
  useFrame((_, delta) => {
    if (group.current) group.current.rotation.y += delta * 0.15;
  });

  return (
    <group ref={group}>
      {Array.from({ length: FRAME_COUNT }, (_, i) => {
        const angle = (i / FRAME_COUNT) * Math.PI * 2;
        return (
          <mesh
            key={i}
            position={[Math.sin(angle) * RADIUS, 0, Math.cos(angle) * RADIUS]}
            rotation={[0, angle, 0]}
          >
            <planeGeometry args={[1.2, 1.6]} />
            <meshStandardMaterial color="#d4d4d8" side={2} />
          </mesh>
        );
      })}
    </group>
  );
}

export default function HeroRing() {
  return (
    <Canvas camera={{ position: [0, 1.5, 8], fov: 45 }}>
      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 5, 5]} intensity={1} />
      <Ring />
      <OrbitControls enableZoom={false} enablePan={false} />
    </Canvas>
  );
}
