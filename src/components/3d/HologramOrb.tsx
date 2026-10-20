"use client";

import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import {
  Float,
  MeshDistortMaterial,
  Sphere,
  Sparkles,
} from "@react-three/drei";
import * as THREE from "three";

/**
 * Componente 3D Core Olografico
 * Sfera poligonale con distorsione procedurale, anelli orbitali in wireframe e particelle
 * Reagisce fluidamente al movimento del mouse/touch tramite lerp.
 */
export default function HologramOrb() {
  const coreRef = useRef<THREE.Mesh>(null!);
  const ring1Ref = useRef<THREE.Mesh>(null!);
  const ring2Ref = useRef<THREE.Mesh>(null!);
  const groupRef = useRef<THREE.Group>(null!);

  useFrame((state, delta) => {
    // Coordinate del puntatore normalizzate (-1 to +1)
    const { x, y } = state.pointer;

    // Rotazione continua dolce
    if (coreRef.current) {
      coreRef.current.rotation.x += delta * 0.2;
      coreRef.current.rotation.y += delta * 0.3;
    }

    if (ring1Ref.current) {
      ring1Ref.current.rotation.x += delta * 0.4;
      ring1Ref.current.rotation.z += delta * 0.2;
    }

    if (ring2Ref.current) {
      ring2Ref.current.rotation.y -= delta * 0.35;
      ring2Ref.current.rotation.x -= delta * 0.15;
    }

    // Effetto Parallasse 3D reattivo al mouse con interpolazione fluida (lerp)
    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        x * 0.6,
        0.05,
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -y * 0.6,
        0.05,
      );
      groupRef.current.position.x = THREE.MathUtils.lerp(
        groupRef.current.position.x,
        x * 0.4,
        0.05,
      );
      groupRef.current.position.y = THREE.MathUtils.lerp(
        groupRef.current.position.y,
        y * 0.4,
        0.05,
      );
    }
  });

  return (
    <group ref={groupRef}>
      {/* Sfera Olografica Centrale con MeshDistortMaterial */}
      <Float speed={2} rotationIntensity={0.8} floatIntensity={1.2}>
        <Sphere ref={coreRef} args={[1.3, 64, 64]}>
          <MeshDistortMaterial
            color="#00f5ff"
            attach="material"
            distort={0.42}
            speed={2.2}
            roughness={0.2}
            metalness={0.85}
            wireframe={false}
          />
        </Sphere>
      </Float>

      {/* Sfera interna wireframe con glow violaceo */}
      <mesh scale={[1.38, 1.38, 1.38]}>
        <icosahedronGeometry args={[1, 3]} />
        <meshBasicMaterial
          color="#8b5cf6"
          wireframe
          transparent
          opacity={0.35}
        />
      </mesh>

      {/* Anello Orbitale Esterno 1 (Ciano) */}
      <mesh ref={ring1Ref}>
        <torusGeometry args={[2.0, 0.02, 16, 100]} />
        <meshStandardMaterial
          color="#00f5ff"
          emissive="#00f5ff"
          emissiveIntensity={0.8}
          roughness={0.1}
          metalness={0.9}
        />
      </mesh>

      {/* Anello Orbitale Esterno 2 (Viola/Magenta) */}
      <mesh ref={ring2Ref} rotation={[Math.PI / 3, 0, 0]}>
        <torusGeometry args={[2.3, 0.025, 16, 100]} />
        <meshStandardMaterial
          color="#a855f7"
          emissive="#a855f7"
          emissiveIntensity={0.7}
          roughness={0.2}
          metalness={0.8}
        />
      </mesh>

      {/* Particelle stellari fluttuanti */}
      <Sparkles
        count={70}
        scale={6}
        size={2.5}
        speed={0.4}
        opacity={0.7}
        color="#38bdf8"
      />
    </group>
  );
}
