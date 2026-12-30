"use client";

import React, { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export type VillaViewMode = "render" | "blueprint";
export type VillaLightingMode = "night" | "day";

export interface DragRotationState {
  targetY: number;
  targetX: number;
  isDragging: boolean;
}

interface ModernVilla3DProps {
  viewMode: VillaViewMode;
  lightingMode: VillaLightingMode;
  dragRotationRef: React.MutableRefObject<DragRotationState>;
}

/**
 * Diorama architettonico 3D di una Mini Villa Moderna costruito in puro Three.js
 * (zero dipendenze da @react-three/drei per caricamento istantaneo e bundle leggero).
 */
export default function ModernVilla3D({
  viewMode,
  lightingMode,
  dragRotationRef,
}: ModernVilla3DProps) {
  const rootRef = useRef<THREE.Group>(null!);
  const poolMatRef = useRef<THREE.MeshStandardMaterial>(null!);
  const particlesRef = useRef<THREE.Points>(null!);

  const isBlueprint = viewMode === "blueprint";
  const isNight = lightingMode === "night";

  // Particelle orbitali leggere in puro THREE.BufferGeometry
  const particleGeometry = useMemo(() => {
    const count = 48;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2 * 3;
      const radius = 2.8 + (i % 5) * 0.36;
      const y = 0.25 + ((i * 7) % 10) * 0.22;
      positions[i * 3] = Math.cos(angle) * radius;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = Math.sin(angle) * radius;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return geo;
  }, []);

  // Palette materiali reattiva a Render/Blueprint e Notte/Giorno
  const wallColor = isBlueprint ? "#00f5ff" : isNight ? "#dbe4f0" : "#f5f1e8";
  const accentWallColor = isBlueprint
    ? "#8b5cf6"
    : isNight
      ? "#1e293b"
      : "#334155";
  const baseColor = isBlueprint ? "#00f5ff" : isNight ? "#0f172a" : "#1e293b";
  const stoneColor = isBlueprint ? "#38bdf8" : isNight ? "#334155" : "#cbd5e1";
  const grassColor = isBlueprint ? "#00f5ff" : isNight ? "#0f3d2e" : "#2f7d4e";
  const woodColor = isBlueprint ? "#a78bfa" : isNight ? "#8a5a36" : "#a96e3c";
  const treeFoliageMain = isBlueprint
    ? "#00f5ff"
    : isNight
      ? "#115e59"
      : "#2e8b57";
  const treeFoliageAlt = isBlueprint
    ? "#8b5cf6"
    : isNight
      ? "#0f766e"
      : "#3fa36a";
  const interiorEmissive = isNight ? "#ffb84d" : "#fff1d0";
  const interiorEmissiveIntensity = isBlueprint ? 0.1 : isNight ? 1.35 : 0.2;
  const glassColor = isBlueprint ? "#00f5ff" : isNight ? "#93c5fd" : "#bae6fd";
  const glassOpacity = isBlueprint ? 0.28 : isNight ? 0.42 : 0.34;
  const poolEmissiveIntensity = isBlueprint ? 0.45 : isNight ? 0.85 : 0.35;

  const wf = isBlueprint;
  const wfOpacity = isBlueprint ? 0.65 : 1;
  const wfTransparent = isBlueprint;

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();

    // Auto-rotazione dolce quando l'utente non sta trascinando
    if (!dragRotationRef.current.isDragging) {
      dragRotationRef.current.targetY += delta * 0.14;
    }

    if (rootRef.current) {
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        dragRotationRef.current.targetY,
        0.08,
      );
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        dragRotationRef.current.targetX,
        0.08,
      );
      rootRef.current.position.y = -0.35 + Math.sin(t * 0.9) * 0.055;
    }

    // Leggero shimmer sull'acqua della piscina
    if (poolMatRef.current) {
      const base = isBlueprint ? 0.45 : isNight ? 0.85 : 0.35;
      poolMatRef.current.emissiveIntensity =
        base + Math.sin(t * 2.2) * (isNight ? 0.14 : 0.06);
    }

    if (particlesRef.current) {
      particlesRef.current.rotation.y = t * 0.08;
    }
  });

  // Posizioni alberi mediterranei stilizzati
  const trees: [number, number, number][] = [
    [-2.05, 0.12, -1.55],
    [-2.15, 0.12, -0.35],
    [-1.95, 0.12, 1.45],
    [2.1, 0.12, -1.55],
  ];

  // Lampioncini da giardino (bollard) lungo il camminamento
  const bollards: [number, number, number][] = [
    [-0.95, 0.12, 1.72],
    [-0.1, 0.12, 1.72],
    [-1.35, 0.12, 0.95],
  ];

  // Lastre in pietra del camminamento
  const steppingStones: [number, number, number][] = [
    [-1.05, 0.145, 1.55],
    [-0.82, 0.145, 1.2],
    [-0.58, 0.145, 0.86],
  ];

  return (
    <group ref={rootRef} position={[0, -0.35, 0]}>
      {/* ================================================================
          1. GRIGLIA BLUEPRINT OLOGRAFICA SOTTO IL DIORAMA
      ================================================================ */}
      <gridHelper
        args={[
          9.2,
          20,
          isBlueprint ? "#00f5ff" : isNight ? "#0891b2" : "#64748b",
          isBlueprint ? "#4c1d95" : isNight ? "#1e293b" : "#94a3b8",
        ]}
        position={[0, -0.52, 0]}
      />

      {/* ================================================================
          2. BASE FLOTTANTE IN ARDESIA CON BORDO LUMINOSO
      ================================================================ */}
      {/* Gradino inferiore smussato */}
      <mesh position={[0, -0.22, 0]} castShadow receiveShadow>
        <boxGeometry args={[5.55, 0.14, 4.7]} />
        <meshStandardMaterial
          color={baseColor}
          wireframe={wf}
          transparent={wfTransparent}
          opacity={isBlueprint ? 0.45 : 1}
          roughness={0.7}
          metalness={0.3}
        />
      </mesh>

      {/* Striscia neon ciano perimetrale */}
      <mesh position={[0, -0.14, 0]}>
        <boxGeometry args={[5.42, 0.035, 4.58]} />
        <meshStandardMaterial
          color="#00f5ff"
          emissive="#00f5ff"
          emissiveIntensity={isBlueprint ? 1.0 : isNight ? 1.2 : 0.4}
          wireframe={wf}
          transparent={wfTransparent}
          opacity={isBlueprint ? 0.55 : 1}
          roughness={0.2}
        />
      </mesh>

      {/* Piattaforma principale */}
      <mesh position={[0, -0.02, 0]} castShadow receiveShadow>
        <boxGeometry args={[5.25, 0.24, 4.4]} />
        <meshStandardMaterial
          color={baseColor}
          wireframe={wf}
          transparent={wfTransparent}
          opacity={wfOpacity}
          roughness={0.65}
          metalness={0.2}
        />
      </mesh>

      {/* Prato / Giardino */}
      <mesh position={[0, 0.115, 0]} receiveShadow>
        <boxGeometry args={[5.0, 0.03, 4.15]} />
        <meshStandardMaterial
          color={grassColor}
          wireframe={wf}
          transparent={wfTransparent}
          opacity={isBlueprint ? 0.3 : 1}
          roughness={0.95}
          metalness={0.0}
        />
      </mesh>

      {/* Terrazza in pietra intorno alla piscina e sotto la villa */}
      <mesh position={[0.55, 0.138, 0.25]} receiveShadow>
        <boxGeometry args={[3.65, 0.04, 3.45]} />
        <meshStandardMaterial
          color={stoneColor}
          wireframe={wf}
          transparent={wfTransparent}
          opacity={isBlueprint ? 0.45 : 1}
          roughness={0.8}
          metalness={0.05}
        />
      </mesh>

      {/* Lastre del camminamento */}
      {steppingStones.map((pos, i) => (
        <mesh key={`stone-${i}`} position={pos} receiveShadow>
          <boxGeometry args={[0.42, 0.028, 0.26]} />
          <meshStandardMaterial
            color={stoneColor}
            wireframe={wf}
            transparent={wfTransparent}
            opacity={wfOpacity}
            roughness={0.75}
          />
        </mesh>
      ))}

      {/* ================================================================
          3. PISCINA INFINITY CON RIFLESSO CIANO & LETTINI
      ================================================================ */}
      {/* Bordo piscina */}
      <mesh position={[0.92, 0.155, 1.15]} receiveShadow>
        <boxGeometry args={[2.55, 0.06, 1.38]} />
        <meshStandardMaterial
          color={accentWallColor}
          wireframe={wf}
          transparent={wfTransparent}
          opacity={wfOpacity}
          roughness={0.5}
          metalness={0.3}
        />
      </mesh>

      {/* Superficie d'acqua luminosa */}
      <mesh position={[0.92, 0.188, 1.15]}>
        <boxGeometry args={[2.35, 0.018, 1.18]} />
        <meshStandardMaterial
          ref={poolMatRef}
          color={isNight ? "#00e5ff" : "#22d3ee"}
          emissive="#00e5ff"
          emissiveIntensity={poolEmissiveIntensity}
          wireframe={wf}
          transparent
          opacity={isBlueprint ? 0.55 : 0.88}
          roughness={0.1}
          metalness={0.35}
        />
      </mesh>

      {/* Luce subacquea dedicata (solo in modalità Notte + Render) */}
      {isNight && !isBlueprint && (
        <pointLight
          position={[0.92, 0.55, 1.15]}
          intensity={1.6}
          distance={3.6}
          color="#00f5ff"
        />
      )}

      {/* 2 Lettini prendisole minimalisti sul bordo piscina */}
      {[1.98, 1.56].map((x, idx) => (
        <group key={`lounger-${idx}`} position={[x, 0.21, 0.35]}>
          <mesh position={[0, 0, 0]}>
            <boxGeometry args={[0.3, 0.06, 0.68]} />
            <meshStandardMaterial
              color={isBlueprint ? "#00f5ff" : "#e2e8f0"}
              wireframe={wf}
              roughness={0.6}
            />
          </mesh>
          <mesh position={[0, 0.09, -0.24]} rotation={[0.45, 0, 0]}>
            <boxGeometry args={[0.28, 0.05, 0.24]} />
            <meshStandardMaterial
              color={isBlueprint ? "#8b5cf6" : "#f8fafc"}
              wireframe={wf}
              roughness={0.6}
            />
          </mesh>
        </group>
      ))}

      {/* ================================================================
          4. PIANO TERRA (LIVELLO 1)
      ================================================================ */}
      {/* Corpo principale chiuso (retro e sinistra) */}
      <mesh position={[-0.35, 0.68, -0.82]} castShadow receiveShadow>
        <boxGeometry args={[2.9, 1.05, 1.32]} />
        <meshStandardMaterial
          color={wallColor}
          wireframe={wf}
          transparent={wfTransparent}
          opacity={wfOpacity}
          roughness={0.6}
          metalness={0.05}
        />
      </mesh>

      {/* Parete laterale in legno caldo (rivestimento architettonico) */}
      <mesh position={[-1.42, 0.68, -0.18]} castShadow receiveShadow>
        <boxGeometry args={[0.76, 1.05, 1.55]} />
        <meshStandardMaterial
          color={woodColor}
          wireframe={wf}
          transparent={wfTransparent}
          opacity={wfOpacity}
          roughness={0.75}
        />
      </mesh>

      {/* Listelli verticali decorativi in legno sulla facciata */}
      {[-1.68, -1.52, -1.36, -1.2].map((x, i) => (
        <mesh key={`slat-${i}`} position={[x, 0.68, 0.61]}>
          <boxGeometry args={[0.06, 1.02, 0.05]} />
          <meshStandardMaterial
            color={isBlueprint ? "#a78bfa" : "#5c3b21"}
            wireframe={wf}
            roughness={0.8}
          />
        </mesh>
      ))}

      {/* Interno luminoso visibile dalle grandi vetrate al piano terra */}
      <mesh position={[0.08, 0.66, -0.18]}>
        <boxGeometry args={[1.95, 0.94, 1.1]} />
        <meshStandardMaterial
          color={isBlueprint ? "#8b5cf6" : "#fde68a"}
          emissive={interiorEmissive}
          emissiveIntensity={interiorEmissiveIntensity}
          wireframe={wf}
          transparent={wfTransparent}
          opacity={isBlueprint ? 0.3 : 1}
          roughness={0.5}
        />
      </mesh>

      {/* Luce interna calda piano terra */}
      {isNight && !isBlueprint && (
        <pointLight
          position={[0.1, 0.85, 0.45]}
          intensity={1.9}
          distance={3.8}
          color="#ffbe6b"
        />
      )}

      {/* Vetrata panoramica frontale piano terra */}
      <mesh position={[0.08, 0.66, 0.39]}>
        <boxGeometry args={[1.98, 0.96, 0.04]} />
        <meshStandardMaterial
          color={glassColor}
          wireframe={wf}
          transparent
          opacity={glassOpacity}
          roughness={0.08}
          metalness={0.6}
        />
      </mesh>

      {/* Montanti slim neri sulla vetrata frontale */}
      {[-0.88, -0.25, 0.38, 1.04].map((x, i) => (
        <mesh key={`mullion1-${i}`} position={[x, 0.66, 0.415]}>
          <boxGeometry args={[0.045, 0.98, 0.04]} />
          <meshStandardMaterial
            color={accentWallColor}
            wireframe={wf}
            roughness={0.4}
            metalness={0.6}
          />
        </mesh>
      ))}

      {/* Colonne in acciaio sottili a sostegno dello sbalzo destro */}
      {[
        [1.12, 0.68, 0.36],
        [1.82, 0.68, 0.36],
        [1.82, 0.68, -0.95],
      ].map((pos, i) => (
        <mesh key={`col-${i}`} position={pos as [number, number, number]}>
          <boxGeometry args={[0.07, 1.05, 0.07]} />
          <meshStandardMaterial
            color={accentWallColor}
            wireframe={wf}
            roughness={0.35}
            metalness={0.75}
          />
        </mesh>
      ))}

      {/* Soletta divisoria tra piano terra e primo piano */}
      <mesh position={[0.18, 1.24, -0.28]} castShadow receiveShadow>
        <boxGeometry args={[4.0, 0.14, 2.28]} />
        <meshStandardMaterial
          color={wallColor}
          wireframe={wf}
          transparent={wfTransparent}
          opacity={wfOpacity}
          roughness={0.55}
          metalness={0.05}
        />
      </mesh>

      {/* Fascia LED sottile sotto lo sbalzo del piano superiore */}
      <mesh position={[0.18, 1.16, 0.8]}>
        <boxGeometry args={[3.75, 0.025, 0.04]} />
        <meshStandardMaterial
          color={isBlueprint ? "#00f5ff" : "#fde68a"}
          emissive={isBlueprint ? "#00f5ff" : "#ffb84d"}
          emissiveIntensity={isBlueprint ? 1.1 : isNight ? 1.3 : 0.1}
        />
      </mesh>

      {/* ================================================================
          5. PIANO SUPERIORE (LIVELLO 2 A SBALZO)
      ================================================================ */}
      {/* Struttura portante superiore spostata a destra */}
      <mesh position={[0.55, 1.76, -0.58]} castShadow receiveShadow>
        <boxGeometry args={[2.55, 0.92, 1.48]} />
        <meshStandardMaterial
          color={wallColor}
          wireframe={wf}
          transparent={wfTransparent}
          opacity={wfOpacity}
          roughness={0.55}
          metalness={0.05}
        />
      </mesh>

      {/* Interno luminoso piano superiore */}
      <mesh position={[0.62, 1.74, -0.18]}>
        <boxGeometry args={[2.25, 0.8, 0.88]} />
        <meshStandardMaterial
          color={isBlueprint ? "#8b5cf6" : "#fde68a"}
          emissive={interiorEmissive}
          emissiveIntensity={interiorEmissiveIntensity * 0.92}
          wireframe={wf}
          transparent={wfTransparent}
          opacity={isBlueprint ? 0.3 : 1}
          roughness={0.5}
        />
      </mesh>

      {/* Luce interna calda piano superiore */}
      {isNight && !isBlueprint && (
        <pointLight
          position={[0.65, 1.9, 0.55]}
          intensity={1.5}
          distance={3.4}
          color="#ffd28a"
        />
      )}

      {/* Vetrata panoramica piano superiore */}
      <mesh position={[0.62, 1.74, 0.28]}>
        <boxGeometry args={[2.32, 0.82, 0.04]} />
        <meshStandardMaterial
          color={glassColor}
          wireframe={wf}
          transparent
          opacity={glassOpacity}
          roughness={0.08}
          metalness={0.65}
        />
      </mesh>

      {/* Montanti vetrata superiore */}
      {[-0.5, 0.25, 1.0, 1.74].map((x, i) => (
        <mesh key={`mullion2-${i}`} position={[x, 1.74, 0.305]}>
          <boxGeometry args={[0.045, 0.84, 0.04]} />
          <meshStandardMaterial
            color={accentWallColor}
            wireframe={wf}
            roughness={0.4}
            metalness={0.6}
          />
        </mesh>
      ))}

      {/* Tetto piatto moderno a sbalzo */}
      <mesh position={[0.55, 2.28, -0.45]} castShadow receiveShadow>
        <boxGeometry args={[2.95, 0.14, 1.96]} />
        <meshStandardMaterial
          color={wallColor}
          wireframe={wf}
          transparent={wfTransparent}
          opacity={wfOpacity}
          roughness={0.55}
        />
      </mesh>

      {/* Cornice scura sul tetto */}
      <mesh position={[0.55, 2.365, -0.45]}>
        <boxGeometry args={[2.98, 0.035, 1.99]} />
        <meshStandardMaterial
          color={accentWallColor}
          wireframe={wf}
          roughness={0.4}
          metalness={0.5}
        />
      </mesh>

      {/* Parapetto in vetro sul terrazzo laterale superiore */}
      <mesh position={[-1.08, 1.46, 0.84]}>
        <boxGeometry args={[1.45, 0.3, 0.03]} />
        <meshStandardMaterial
          color={glassColor}
          wireframe={wf}
          transparent
          opacity={isBlueprint ? 0.45 : 0.35}
          roughness={0.1}
        />
      </mesh>
      <mesh position={[-1.8, 1.46, -0.25]}>
        <boxGeometry args={[0.03, 0.3, 2.2]} />
        <meshStandardMaterial
          color={glassColor}
          wireframe={wf}
          transparent
          opacity={isBlueprint ? 0.45 : 0.35}
          roughness={0.1}
        />
      </mesh>

      {/* Pergola in legno sul terrazzo laterale superiore */}
      <group position={[-1.18, 1.32, -0.3]}>
        {/* Travi principali pergola */}
        {[-0.65, 0.65].map((x, i) => (
          <mesh key={`pcol-${i}`} position={[x, 0.42, 0.55]}>
            <boxGeometry args={[0.06, 0.84, 0.06]} />
            <meshStandardMaterial
              color={accentWallColor}
              wireframe={wf}
              roughness={0.4}
              metalness={0.6}
            />
          </mesh>
        ))}
        {/* Doghe orizzontali ombreggianti */}
        {[-0.45, -0.2, 0.05, 0.3, 0.55].map((z, i) => (
          <mesh key={`beam-${i}`} position={[0, 0.85, z]}>
            <boxGeometry args={[1.42, 0.045, 0.075]} />
            <meshStandardMaterial
              color={woodColor}
              wireframe={wf}
              roughness={0.75}
            />
          </mesh>
        ))}
      </group>

      {/* ================================================================
          6. ALBERI STILIZZATI & LAMPIONCINI DA GIARDINO
      ================================================================ */}
      {trees.map(([x, y, z], i) => (
        <group key={`tree-${i}`} position={[x, y, z]}>
          {/* Tronco */}
          <mesh position={[0, 0.24, 0]} castShadow>
            <cylinderGeometry args={[0.045, 0.065, 0.48, 6]} />
            <meshStandardMaterial
              color={woodColor}
              wireframe={wf}
              roughness={0.9}
            />
          </mesh>
          {/* Chioma principale sfaccettata */}
          <mesh position={[0, 0.64, 0]} castShadow>
            <dodecahedronGeometry args={[i % 2 === 0 ? 0.36 : 0.3, 0]} />
            <meshStandardMaterial
              color={i % 2 === 0 ? treeFoliageMain : treeFoliageAlt}
              wireframe={wf}
              transparent={wfTransparent}
              opacity={wfOpacity}
              roughness={0.85}
              flatShading
            />
          </mesh>
        </group>
      ))}

      {/* Lampioncini da giardino (bollard) */}
      {bollards.map(([x, y, z], i) => (
        <group key={`bollard-${i}`} position={[x, y, z]}>
          <mesh position={[0, 0.14, 0]}>
            <cylinderGeometry args={[0.025, 0.025, 0.28, 6]} />
            <meshStandardMaterial
              color={accentWallColor}
              wireframe={wf}
              roughness={0.4}
              metalness={0.6}
            />
          </mesh>
          <mesh position={[0, 0.29, 0]}>
            <cylinderGeometry args={[0.032, 0.032, 0.055, 6]} />
            <meshStandardMaterial
              color={isBlueprint ? "#00f5ff" : "#fde68a"}
              emissive={isBlueprint ? "#00f5ff" : "#ffb84d"}
              emissiveIntensity={isBlueprint ? 1.2 : isNight ? 1.8 : 0.15}
            />
          </mesh>
        </group>
      ))}

      {/* ================================================================
          7. PARTICELLE AMBIENTALI LEGGERE
      ================================================================ */}
      <points ref={particlesRef} geometry={particleGeometry}>
        <pointsMaterial
          color={isBlueprint ? "#00f5ff" : isNight ? "#38bdf8" : "#64748b"}
          size={isBlueprint ? 0.075 : 0.055}
          transparent
          opacity={isBlueprint ? 0.85 : isNight ? 0.65 : 0.28}
          sizeAttenuation
        />
      </points>
    </group>
  );
}
