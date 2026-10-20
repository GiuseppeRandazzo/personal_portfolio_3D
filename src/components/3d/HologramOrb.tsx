'use client';

import React, { useRef, useState, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Sphere, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { soundManager } from '@/lib/soundEffects';

/**
 * Cybernetic Voice & Code Core 3D
 * Combina un nucleo olografico deformabile con un equalizzatore radiale 3D a 32 barre
 * che simula le frequenze della voce umana e reagisce al movimento e al clic del mouse.
 */
export default function HologramOrb() {
  const groupRef = useRef<THREE.Group>(null!);
  const coreRef = useRef<THREE.Mesh>(null!);
  const cageRef = useRef<THREE.Mesh>(null!);
  const ring1Ref = useRef<THREE.Mesh>(null!);
  const ring2Ref = useRef<THREE.Mesh>(null!);
  const ring3Ref = useRef<THREE.Mesh>(null!);
  const eqGroupRef = useRef<THREE.Group>(null!);

  const [hovered, setHovered] = useState(false);
  const pulseEnergy = useRef(0);

  // Pre-calcolo delle posizioni radiali per le 32 barre dell'equalizzatore vocale 3D
  const eqBars = useMemo(() => {
    const count = 32;
    const radius = 2.05;
    return Array.from({ length: count }, (_, i) => {
      const angle = (i / count) * Math.PI * 2;
      return {
        x: Math.cos(angle) * radius,
        y: Math.sin(angle) * radius,
        angle,
        phase: i * 0.35,
      };
    });
  }, []);

  const handlePointerDown = () => {
    pulseEnergy.current = 1.6;
    soundManager.playVoicePulse();
  };

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const { x, y } = state.pointer;

    // Decadimento morbido dell'impulso energetico al clic
    pulseEnergy.current = THREE.MathUtils.lerp(pulseEnergy.current, 0, delta * 3);

    const boost = 1 + pulseEnergy.current * 0.45 + (hovered ? 0.15 : 0);

    // Rotazione del nucleo centrale e gabbia geodetica
    if (coreRef.current) {
      coreRef.current.rotation.x += delta * 0.25 * boost;
      coreRef.current.rotation.y += delta * 0.35 * boost;
      const pulseScale = 1 + Math.sin(t * 2.5) * 0.04 + pulseEnergy.current * 0.18;
      coreRef.current.scale.setScalar(pulseScale);
    }

    if (cageRef.current) {
      cageRef.current.rotation.x -= delta * 0.18 * boost;
      cageRef.current.rotation.y -= delta * 0.22 * boost;
      const cageScale = 1.38 + Math.cos(t * 2) * 0.03 + pulseEnergy.current * 0.25;
      cageRef.current.scale.setScalar(cageScale);
    }

    // Anelli giroscopici su 3 assi
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z += delta * 0.35;
      ring1Ref.current.rotation.x = Math.sin(t * 0.5) * 0.3;
    }

    if (ring2Ref.current) {
      ring2Ref.current.rotation.y -= delta * 0.4;
      ring2Ref.current.rotation.x += delta * 0.15;
    }

    if (ring3Ref.current) {
      ring3Ref.current.rotation.z -= delta * 0.25;
      ring3Ref.current.rotation.y = Math.cos(t * 0.4) * 0.4;
    }

    // Animazione delle barre di frequenza vocale 3D
    if (eqGroupRef.current) {
      eqGroupRef.current.rotation.z = t * 0.12;
      eqGroupRef.current.children.forEach((child, idx) => {
        const bar = child as THREE.Mesh;
        const wave1 = Math.sin(t * 4.5 + idx * 0.45) * 0.5 + 0.5;
        const wave2 = Math.cos(t * 2.8 - idx * 0.3) * 0.5 + 0.5;
        const heightScale = 0.4 + (wave1 * 0.9 + wave2 * 0.6) * boost + pulseEnergy.current * 1.4;
        bar.scale.y = THREE.MathUtils.lerp(bar.scale.y, heightScale, 0.2);
      });
    }

    // Parallasse 3D reattivo al puntatore del mouse
    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        x * 0.65,
        0.06
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -y * 0.65,
        0.06
      );
      groupRef.current.position.x = THREE.MathUtils.lerp(
        groupRef.current.position.x,
        x * 0.35,
        0.06
      );
      groupRef.current.position.y = THREE.MathUtils.lerp(
        groupRef.current.position.y,
        y * 0.35,
        0.06
      );
    }
  });

  return (
    <group
      ref={groupRef}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
      onPointerDown={handlePointerDown}
    >
      {/* Nucleo Olografico Principale Reattivo */}
      <Float speed={2.2} rotationIntensity={0.6} floatIntensity={1.1}>
        <Sphere ref={coreRef} args={[1.18, 64, 64]}>
          <MeshDistortMaterial
            color={hovered ? '#22d3ee' : '#00f5ff'}
            emissive="#003b46"
            emissiveIntensity={0.5}
            distort={hovered ? 0.52 : 0.38}
            speed={hovered ? 3.5 : 2.2}
            roughness={0.15}
            metalness={0.9}
          />
        </Sphere>
      </Float>

      {/* Gabbia Geodetica Poligonale Wireframe */}
      <mesh ref={cageRef} scale={[1.38, 1.38, 1.38]}>
        <icosahedronGeometry args={[1, 2]} />
        <meshStandardMaterial
          color="#a855f7"
          emissive="#8b5cf6"
          emissiveIntensity={0.6}
          wireframe
          transparent
          opacity={0.45}
        />
      </mesh>

      {/* Equalizzatore Radiale 3D (Spettro della Voce) */}
      <group ref={eqGroupRef}>
        {eqBars.map((bar, idx) => (
          <mesh
            key={idx}
            position={[bar.x, bar.y, 0]}
            rotation={[0, 0, bar.angle - Math.PI / 2]}
          >
            <boxGeometry args={[0.045, 0.24, 0.045]} />
            <meshStandardMaterial
              color={idx % 3 === 0 ? '#00f5ff' : idx % 2 === 0 ? '#a855f7' : '#f59e0b'}
              emissive={idx % 3 === 0 ? '#00f5ff' : idx % 2 === 0 ? '#a855f7' : '#f59e0b'}
              emissiveIntensity={0.9}
            />
          </mesh>
        ))}
      </group>

      {/* Anello Giroscopico 1 - Ciano */}
      <mesh ref={ring1Ref}>
        <torusGeometry args={[1.75, 0.014, 16, 120]} />
        <meshStandardMaterial
          color="#00f5ff"
          emissive="#00f5ff"
          emissiveIntensity={0.9}
          roughness={0.1}
          metalness={0.9}
        />
      </mesh>

      {/* Anello Giroscopico 2 - Viola */}
      <mesh ref={ring2Ref} rotation={[Math.PI / 2.8, 0, 0]}>
        <torusGeometry args={[2.42, 0.016, 16, 120]} />
        <meshStandardMaterial
          color="#a855f7"
          emissive="#a855f7"
          emissiveIntensity={0.8}
          roughness={0.2}
          metalness={0.8}
        />
      </mesh>

      {/* Anello Giroscopico 3 - Ambra Vocale */}
      <mesh ref={ring3Ref} rotation={[-Math.PI / 3.2, Math.PI / 4, 0]}>
        <torusGeometry args={[2.68, 0.01, 16, 120]} />
        <meshStandardMaterial
          color="#f59e0b"
          emissive="#f59e0b"
          emissiveIntensity={0.7}
          transparent
          opacity={0.75}
        />
      </mesh>

      {/* Particelle Quantiche Fluttuanti */}
      <Sparkles
        count={90}
        scale={6.5}
        size={2.8}
        speed={0.5}
        opacity={0.8}
        color="#38bdf8"
      />
      <Sparkles
        count={45}
        scale={5.5}
        size={2.2}
        speed={0.35}
        opacity={0.6}
        color="#f59e0b"
      />
    </group>
  );
}
