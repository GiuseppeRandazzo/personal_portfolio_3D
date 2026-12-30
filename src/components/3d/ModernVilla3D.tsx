"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

export type VillaViewMode = "render" | "blueprint";
export type VillaLightingMode = "night" | "day";
export type VillaTourMode = "exterior" | "interior";
export type VillaRoomId = "living" | "kitchen" | "bedroom" | "terrace";

export interface RoomWaypoint {
  id: VillaRoomId;
  label: string;
  /** Coordinate camera in world space (root villa a [0, -0.35, 0]) */
  pos: [number, number, number];
  yaw: number;
  pitch: number;
  /** Limiti camminamento libero WASD in world space */
  bounds: { minX: number; maxX: number; minZ: number; maxZ: number };
}

export const VILLA_ROOMS: RoomWaypoint[] = [
  {
    id: "living",
    label: "Soggiorno",
    pos: [-0.18, 0.4, -1.14],
    yaw: -2.76,
    pitch: -0.06,
    bounds: { minX: -0.92, maxX: 0.92, minZ: -1.28, maxZ: 0.24 },
  },
  {
    id: "kitchen",
    label: "Cucina",
    pos: [0.38, 0.42, 0.08],
    yaw: 1.02,
    pitch: -0.08,
    bounds: { minX: -0.82, maxX: 0.92, minZ: -1.26, maxZ: 0.24 },
  },
  {
    id: "bedroom",
    label: "Suite",
    pos: [1.34, 1.44, -0.08],
    yaw: 1.0,
    pitch: -0.1,
    bounds: { minX: -0.52, maxX: 1.6, minZ: -1.12, maxZ: 0.12 },
  },
  {
    id: "terrace",
    label: "Terrazza",
    pos: [-1.46, 1.46, 0.42],
    yaw: -1.22,
    pitch: -0.1,
    bounds: { minX: -1.68, maxX: -0.78, minZ: -1.1, maxZ: 0.68 },
  },
];

export interface DragRotationState {
  targetY: number;
  targetX: number;
  isDragging: boolean;
}

export interface InteriorLookState {
  yaw: number;
  pitch: number;
  isDragging: boolean;
}

interface ModernVilla3DProps {
  viewMode: VillaViewMode;
  lightingMode: VillaLightingMode;
  tourMode: VillaTourMode;
  activeRoom: VillaRoomId;
  dragRotationRef: React.MutableRefObject<DragRotationState>;
  lookRef: React.MutableRefObject<InteriorLookState>;
  keysRef: React.MutableRefObject<Record<string, boolean>>;
}

const EXTERIOR_CAM_POS = new THREE.Vector3(5.4, 3.6, 6.0);
const EXTERIOR_TARGET = new THREE.Vector3(0, 0.35, 0);
const EXTERIOR_FOV = 36;
const INTERIOR_FOV = 64;

/**
 * Diorama architettonico 3D con interni completi esplorabili in prima persona
 * (puro Three.js + React Three Fiber, zero dipendenze da @react-three/drei).
 */
export default function ModernVilla3D({
  viewMode,
  lightingMode,
  tourMode,
  activeRoom,
  dragRotationRef,
  lookRef,
  keysRef,
}: ModernVilla3DProps) {
  const rootRef = useRef<THREE.Group>(null!);
  const poolMatRef = useRef<THREE.MeshStandardMaterial>(null!);
  const particlesRef = useRef<THREE.Points>(null!);
  const { camera } = useThree();

  const desiredCamPos = useRef(new THREE.Vector3().copy(EXTERIOR_CAM_POS));
  const currentLookAt = useRef(new THREE.Vector3().copy(EXTERIOR_TARGET));
  const fwdVec = useRef(new THREE.Vector3());
  const rightVec = useRef(new THREE.Vector3());
  const moveVec = useRef(new THREE.Vector3());
  const euler = useRef(new THREE.Euler(0, 0, 0, "YXZ"));

  const isBlueprint = viewMode === "blueprint";
  const isNight = lightingMode === "night";
  const isInterior = tourMode === "interior";

  const roomConfig = useMemo(
    () => VILLA_ROOMS.find((r) => r.id === activeRoom) || VILLA_ROOMS[0],
    [activeRoom],
  );

  // Quando si entra nel tour interno o si cambia stanza, posiziona la camera
  // direttamente al waypoint (stile Matterport: zero attraversamenti di muri o solette)
  useEffect(() => {
    if (tourMode === "interior") {
      if (rootRef.current) {
        rootRef.current.rotation.set(0, 0, 0);
        rootRef.current.position.set(0, -0.35, 0);
      }
      desiredCamPos.current.set(...roomConfig.pos);
      lookRef.current.yaw = roomConfig.yaw;
      lookRef.current.pitch = roomConfig.pitch;
      camera.position.set(...roomConfig.pos);
      euler.current.set(roomConfig.pitch, roomConfig.yaw, 0, "YXZ");
      camera.quaternion.setFromEuler(euler.current);
      const perspCam = camera as THREE.PerspectiveCamera;
      perspCam.fov = INTERIOR_FOV;
      perspCam.updateProjectionMatrix();
    } else {
      desiredCamPos.current.copy(EXTERIOR_CAM_POS);
    }
  }, [tourMode, roomConfig, lookRef, camera]);

  // Particelle orbitali leggere in puro THREE.BufferGeometry
  const particleGeometry = useMemo(() => {
    const count = 48;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2 * 3;
      const radius = 3.1 + (i % 5) * 0.42;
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
  const innerWallColor = isBlueprint
    ? "#38bdf8"
    : isNight
      ? "#e2d9c8"
      : "#f8f4ec";
  const accentWallColor = isBlueprint
    ? "#8b5cf6"
    : isNight
      ? "#1e293b"
      : "#334155";
  const floorWoodColor = isBlueprint
    ? "#a78bfa"
    : isNight
      ? "#8c6239"
      : "#b88b5a";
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
  const sofaColor = isBlueprint ? "#00f5ff" : isNight ? "#334155" : "#64748b";
  const cushionColor = isBlueprint
    ? "#a78bfa"
    : isNight
      ? "#0ea5e9"
      : "#38bdf8";
  const glassColor = isBlueprint ? "#00f5ff" : isNight ? "#93c5fd" : "#bae6fd";
  const glassOpacity = isBlueprint ? 0.25 : isInterior ? 0.16 : isNight ? 0.34 : 0.28;
  const poolEmissiveIntensity = isBlueprint ? 0.45 : isNight ? 0.9 : 0.38;

  const wf = isBlueprint;
  const wfOpacity = isBlueprint ? 0.6 : 1;
  const wfTransparent = isBlueprint;

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const dt = Math.min(delta, 0.05);

    // 1. Stabilizza o anima il gruppo villa
    if (rootRef.current) {
      if (isInterior) {
        rootRef.current.rotation.y = THREE.MathUtils.lerp(
          rootRef.current.rotation.y,
          0,
          0.12,
        );
        rootRef.current.rotation.x = THREE.MathUtils.lerp(
          rootRef.current.rotation.x,
          0,
          0.12,
        );
        rootRef.current.position.y = THREE.MathUtils.lerp(
          rootRef.current.position.y,
          -0.35,
          0.12,
        );
      } else {
        if (!dragRotationRef.current.isDragging) {
          dragRotationRef.current.targetY += dt * 0.14;
        }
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
        rootRef.current.position.y = -0.35 + Math.sin(t * 0.9) * 0.05;
      }
    }

    // 2. Camera rig: Esterno orbitale vs Tour Interno 360° + WASD
    const perspCam = camera as THREE.PerspectiveCamera;
    const targetFov = isInterior ? INTERIOR_FOV : EXTERIOR_FOV;
    const smoothFast = 1 - Math.exp(-8 * dt);
    const smoothMedium = 1 - Math.exp(-5.5 * dt);
    if (Math.abs(perspCam.fov - targetFov) > 0.05) {
      perspCam.fov = THREE.MathUtils.lerp(perspCam.fov, targetFov, smoothFast);
      perspCam.updateProjectionMatrix();
    }

    if (isInterior) {
      // Movimento libero WASD / Frecce dentro i limiti della stanza attiva
      const keys = keysRef.current;
      let moveF = 0;
      let moveR = 0;
      if (keys["w"] || keys["arrowup"]) moveF += 1;
      if (keys["s"] || keys["arrowdown"]) moveF -= 1;
      if (keys["d"] || keys["arrowright"]) moveR += 1;
      if (keys["a"] || keys["arrowleft"]) moveR -= 1;

      if (moveF !== 0 || moveR !== 0) {
        const speed = 1.25 * dt;
        fwdVec.current.set(
          -Math.sin(lookRef.current.yaw),
          0,
          -Math.cos(lookRef.current.yaw),
        );
        rightVec.current.set(
          Math.cos(lookRef.current.yaw),
          0,
          -Math.sin(lookRef.current.yaw),
        );
        moveVec.current
          .set(0, 0, 0)
          .addScaledVector(fwdVec.current, moveF)
          .addScaledVector(rightVec.current, moveR);
        if (moveVec.current.lengthSq() > 0) {
          moveVec.current.normalize().multiplyScalar(speed);
          desiredCamPos.current.x = THREE.MathUtils.clamp(
            desiredCamPos.current.x + moveVec.current.x,
            roomConfig.bounds.minX,
            roomConfig.bounds.maxX,
          );
          desiredCamPos.current.z = THREE.MathUtils.clamp(
            desiredCamPos.current.z + moveVec.current.z,
            roomConfig.bounds.minZ,
            roomConfig.bounds.maxZ,
          );
        }
      }

      camera.position.lerp(desiredCamPos.current, smoothFast);
      euler.current.set(lookRef.current.pitch, lookRef.current.yaw, 0, "YXZ");
      const targetQuat = new THREE.Quaternion().setFromEuler(euler.current);
      camera.quaternion.slerp(targetQuat, smoothFast);
    } else {
      camera.position.lerp(EXTERIOR_CAM_POS, smoothMedium);
      currentLookAt.current.lerp(EXTERIOR_TARGET, smoothMedium);
      camera.lookAt(currentLookAt.current);
    }

    // 3. Leggero shimmer sull'acqua della piscina
    if (poolMatRef.current) {
      const base = isBlueprint ? 0.45 : isNight ? 0.9 : 0.38;
      poolMatRef.current.emissiveIntensity =
        base + Math.sin(t * 2.2) * (isNight ? 0.14 : 0.06);
    }

    if (particlesRef.current) {
      particlesRef.current.rotation.y = t * 0.08;
    }
  });

  const trees: [number, number, number][] = [
    [-2.05, 0.12, -1.55],
    [-2.15, 0.12, -0.35],
    [-1.95, 0.12, 1.45],
    [2.1, 0.12, -1.55],
  ];

  const bollards: [number, number, number][] = [
    [-0.95, 0.12, 1.72],
    [-0.1, 0.12, 1.72],
    [-1.35, 0.12, 0.95],
  ];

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
          15,
          30,
          isBlueprint ? "#00f5ff" : isNight ? "#0891b2" : "#64748b",
          isBlueprint ? "#4c1d95" : isNight ? "#1e293b" : "#94a3b8",
        ]}
        position={[0, -0.52, 0]}
      />

      {/* ================================================================
          2. BASE FLOTTANTE IN ARDESIA CON BORDO LUMINOSO
      ================================================================ */}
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

      <mesh position={[0, 0.115, 0]} receiveShadow>
        <boxGeometry args={[5.0, 0.03, 4.15]} />
        <meshStandardMaterial
          color={grassColor}
          wireframe={wf}
          transparent={wfTransparent}
          opacity={isBlueprint ? 0.3 : 1}
          roughness={0.95}
        />
      </mesh>

      <mesh position={[0.55, 0.138, 0.25]} receiveShadow>
        <boxGeometry args={[3.65, 0.04, 3.45]} />
        <meshStandardMaterial
          color={stoneColor}
          wireframe={wf}
          transparent={wfTransparent}
          opacity={isBlueprint ? 0.45 : 1}
          roughness={0.8}
        />
      </mesh>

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

      {isNight && !isBlueprint && (
        <pointLight
          position={[0.92, 0.55, 1.15]}
          intensity={1.7}
          distance={4.2}
          color="#00f5ff"
        />
      )}

      {[1.98, 1.56].map((x, idx) => (
        <group key={`lounger-${idx}`} position={[x, 0.21, 0.35]}>
          <mesh>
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
          4. PIANO TERRA — STANZA CAVA REALE (SOGGIORNO + CUCINA)
      ================================================================ */}
      {/* Pavimento interno in parquet rovere */}
      <mesh position={[0.02, 0.165, -0.52]} receiveShadow>
        <boxGeometry args={[2.12, 0.03, 1.88]} />
        <meshStandardMaterial
          color={floorWoodColor}
          wireframe={wf}
          transparent={wfTransparent}
          opacity={isBlueprint ? 0.4 : 1}
          roughness={0.65}
        />
      </mesh>

      {/* Blocco legno laterale esterno sinistro (volume chiuso architettonico) */}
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

      {/* Parete sinistra interna (separa open-space dal blocco legno) */}
      <mesh position={[-1.02, 0.68, -0.52]} receiveShadow>
        <boxGeometry args={[0.08, 1.05, 1.88]} />
        <meshStandardMaterial
          color={innerWallColor}
          wireframe={wf}
          transparent={wfTransparent}
          opacity={wfOpacity}
          roughness={0.75}
        />
      </mesh>

      {/* Parete posteriore piano terra con vetrata ampia centrale */}
      <mesh position={[-0.95, 0.68, -1.46]} castShadow receiveShadow>
        <boxGeometry args={[0.24, 1.05, 0.08]} />
        <meshStandardMaterial
          color={wallColor}
          wireframe={wf}
          transparent={wfTransparent}
          opacity={wfOpacity}
          roughness={0.6}
        />
      </mesh>
      <mesh position={[0.96, 0.68, -1.46]} castShadow receiveShadow>
        <boxGeometry args={[0.24, 1.05, 0.08]} />
        <meshStandardMaterial
          color={wallColor}
          wireframe={wf}
          transparent={wfTransparent}
          opacity={wfOpacity}
          roughness={0.6}
        />
      </mesh>
      {/* Architrave e muretto basso posteriore */}
      <mesh position={[0.0, 1.09, -1.46]}>
        <boxGeometry args={[1.7, 0.22, 0.08]} />
        <meshStandardMaterial
          color={wallColor}
          wireframe={wf}
          transparent={wfTransparent}
          opacity={wfOpacity}
          roughness={0.6}
        />
      </mesh>
      <mesh position={[0.0, 0.24, -1.46]}>
        <boxGeometry args={[1.7, 0.16, 0.08]} />
        <meshStandardMaterial
          color={wallColor}
          wireframe={wf}
          transparent={wfTransparent}
          opacity={wfOpacity}
          roughness={0.6}
        />
      </mesh>
      {/* Vetrata posteriore trasparente */}
      <mesh position={[0.0, 0.65, -1.46]}>
        <boxGeometry args={[1.68, 0.68, 0.025]} />
        <meshStandardMaterial
          color={glassColor}
          wireframe={wf}
          transparent
          opacity={glassOpacity}
          roughness={0.08}
          metalness={0.5}
        />
      </mesh>

      {/* Parete destra vetrata con telaio slim */}
      <mesh position={[1.07, 0.68, -0.52]}>
        <boxGeometry args={[0.03, 1.0, 1.84]} />
        <meshStandardMaterial
          color={glassColor}
          wireframe={wf}
          transparent
          opacity={glassOpacity}
          roughness={0.08}
          metalness={0.5}
        />
      </mesh>

      {/* Vetrata panoramica frontale affacciata sulla piscina */}
      <mesh position={[0.02, 0.66, 0.39]}>
        <boxGeometry args={[2.1, 0.96, 0.03]} />
        <meshStandardMaterial
          color={glassColor}
          wireframe={wf}
          transparent
          opacity={glassOpacity}
          roughness={0.08}
          metalness={0.55}
        />
      </mesh>
      {[-0.98, -0.32, 0.36, 1.05].map((x, i) => (
        <mesh key={`mullion1-${i}`} position={[x, 0.66, 0.415]}>
          <boxGeometry args={[0.042, 0.98, 0.038]} />
          <meshStandardMaterial
            color={accentWallColor}
            wireframe={wf}
            roughness={0.4}
            metalness={0.6}
          />
        </mesh>
      ))}

      {/* Striscia LED calda incassata nel soffitto del piano terra */}
      <mesh position={[0.02, 1.155, -0.45]}>
        <boxGeometry args={[1.55, 0.025, 0.08]} />
        <meshStandardMaterial
          color="#fff7ed"
          emissive={isBlueprint ? "#00f5ff" : "#ffcb77"}
          emissiveIntensity={isBlueprint ? 0.9 : isNight ? 1.8 : 0.35}
        />
      </mesh>

      {/* Luci interne piano terra */}
      {!isBlueprint && (
        <>
          <pointLight
            position={[0.25, 0.96, -0.35]}
            intensity={isNight ? 2.2 : 0.85}
            distance={4.5}
            color="#ffcb77"
          />
          <pointLight
            position={[-0.62, 0.96, -0.45]}
            intensity={isNight ? 1.6 : 0.6}
            distance={3.5}
            color="#ffe5b4"
          />
        </>
      )}

      {/* --- ARREDO SOGGIORNO (lato destro piano terra) --- */}
      {/* Tappeto moderno */}
      <mesh position={[0.35, 0.185, -0.22]} receiveShadow>
        <boxGeometry args={[1.05, 0.012, 0.78]} />
        <meshStandardMaterial
          color={isBlueprint ? "#8b5cf6" : isNight ? "#1e293b" : "#d6d3d1"}
          wireframe={wf}
          roughness={0.95}
        />
      </mesh>

      {/* Divano moderno affacciato verso la piscina (+Z) */}
      <group position={[0.34, 0.19, -0.68]}>
        {/* Base / seduta */}
        <mesh position={[0, 0.08, 0]} castShadow>
          <boxGeometry args={[0.92, 0.14, 0.38]} />
          <meshStandardMaterial color={sofaColor} wireframe={wf} roughness={0.85} />
        </mesh>
        {/* Schienale */}
        <mesh position={[0, 0.22, -0.15]} castShadow>
          <boxGeometry args={[0.92, 0.22, 0.08]} />
          <meshStandardMaterial color={sofaColor} wireframe={wf} roughness={0.85} />
        </mesh>
        {/* Braccioli */}
        {[-0.43, 0.43].map((x, i) => (
          <mesh key={`arm-${i}`} position={[x, 0.16, 0]}>
            <boxGeometry args={[0.07, 0.18, 0.38]} />
            <meshStandardMaterial color={sofaColor} wireframe={wf} roughness={0.85} />
          </mesh>
        ))}
        {/* Cuscini decorativi ciano */}
        {[-0.24, 0.24].map((x, i) => (
          <mesh key={`cush-${i}`} position={[x, 0.2, -0.07]} rotation={[-0.2, 0, 0]}>
            <boxGeometry args={[0.16, 0.12, 0.06]} />
            <meshStandardMaterial color={cushionColor} wireframe={wf} roughness={0.8} />
          </mesh>
        ))}
      </group>

      {/* Tavolino da caffè minimalista */}
      <group position={[0.34, 0.19, -0.22]}>
        <mesh position={[0, 0.13, 0]} castShadow>
          <boxGeometry args={[0.52, 0.03, 0.3]} />
          <meshStandardMaterial
            color={isBlueprint ? "#00f5ff" : "#5c3b21"}
            wireframe={wf}
            roughness={0.45}
          />
        </mesh>
        <mesh position={[0, 0.065, 0]}>
          <boxGeometry args={[0.42, 0.12, 0.2]} />
          <meshStandardMaterial color={accentWallColor} wireframe={wf} roughness={0.5} />
        </mesh>
      </group>

      {/* Lampada da terra di design */}
      <group position={[0.92, 0.18, -0.88]}>
        <mesh position={[0, 0.34, 0]}>
          <cylinderGeometry args={[0.015, 0.02, 0.68, 6]} />
          <meshStandardMaterial color={accentWallColor} wireframe={wf} metalness={0.7} />
        </mesh>
        <mesh position={[0, 0.68, 0]}>
          <cylinderGeometry args={[0.09, 0.12, 0.12, 8]} />
          <meshStandardMaterial
            color="#fef3c7"
            emissive={isBlueprint ? "#00f5ff" : "#ffb84d"}
            emissiveIntensity={isNight ? 1.6 : 0.3}
            wireframe={wf}
          />
        </mesh>
      </group>

      {/* Pianta da interno in vaso */}
      <group position={[0.88, 0.18, -0.05]}>
        <mesh position={[0, 0.09, 0]}>
          <cylinderGeometry args={[0.075, 0.06, 0.18, 8]} />
          <meshStandardMaterial color={isBlueprint ? "#8b5cf6" : "#d6d3d1"} wireframe={wf} />
        </mesh>
        <mesh position={[0, 0.25, 0]}>
          <dodecahedronGeometry args={[0.11, 0]} />
          <meshStandardMaterial color={treeFoliageAlt} wireframe={wf} flatShading />
        </mesh>
      </group>

      {/* --- ARREDO CUCINA (lato sinistro piano terra) --- */}
      {/* Mobili cucina lungo la parete sinistra */}
      <group position={[-0.86, 0.18, -0.46]}>
        <mesh position={[0, 0.18, 0]}>
          <boxGeometry args={[0.26, 0.36, 1.24]} />
          <meshStandardMaterial
            color={isBlueprint ? "#00f5ff" : "#1e293b"}
            wireframe={wf}
            roughness={0.5}
          />
        </mesh>
        {/* Top */}
        <mesh position={[0, 0.37, 0]}>
          <boxGeometry args={[0.28, 0.03, 1.26]} />
          <meshStandardMaterial color={stoneColor} wireframe={wf} roughness={0.35} />
        </mesh>
        {/* Pensili sospesi */}
        <mesh position={[-0.04, 0.72, 0]}>
          <boxGeometry args={[0.18, 0.28, 1.2]} />
          <meshStandardMaterial color={woodColor} wireframe={wf} roughness={0.7} />
        </mesh>
        {/* Striscia LED sottopensile */}
        <mesh position={[0.02, 0.56, 0]}>
          <boxGeometry args={[0.04, 0.02, 1.05]} />
          <meshStandardMaterial
            color="#fff7ed"
            emissive={isBlueprint ? "#00f5ff" : "#ffd28a"}
            emissiveIntensity={isNight ? 1.5 : 0.25}
          />
        </mesh>
      </group>

      {/* Isola cucina centrale con 2 sgabelli */}
      <group position={[-0.4, 0.18, -0.3]}>
        <mesh position={[0, 0.18, 0]} castShadow>
          <boxGeometry args={[0.32, 0.36, 0.78]} />
          <meshStandardMaterial
            color={isBlueprint ? "#8b5cf6" : "#334155"}
            wireframe={wf}
            roughness={0.5}
          />
        </mesh>
        <mesh position={[0, 0.375, 0]}>
          <boxGeometry args={[0.38, 0.035, 0.82]} />
          <meshStandardMaterial
            color={isBlueprint ? "#00f5ff" : "#f1f5f9"}
            wireframe={wf}
            roughness={0.25}
          />
        </mesh>
        {[-0.22, 0.22].map((z, i) => (
          <group key={`stool-${i}`} position={[0.24, 0, z]}>
            <mesh position={[0, 0.13, 0]}>
              <cylinderGeometry args={[0.015, 0.015, 0.26, 6]} />
              <meshStandardMaterial color={accentWallColor} wireframe={wf} />
            </mesh>
            <mesh position={[0, 0.26, 0]}>
              <cylinderGeometry args={[0.068, 0.068, 0.03, 10]} />
              <meshStandardMaterial color={woodColor} wireframe={wf} />
            </mesh>
          </group>
        ))}
      </group>

      {/* Scala moderna interna a gradini sospesi sul retro destro */}
      {[0, 1, 2, 3, 4].map((step) => (
        <mesh
          key={`stair-${step}`}
          position={[0.78, 0.28 + step * 0.19, -1.28 + step * 0.09]}>
          <boxGeometry args={[0.36, 0.04, 0.16]} />
          <meshStandardMaterial color={woodColor} wireframe={wf} roughness={0.65} />
        </mesh>
      ))}

      {/* Colonne esterne in acciaio a sostegno dello sbalzo destro */}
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
          5. PIANO SUPERIORE — MASTER SUITE CAVA E ARREDATA + TERRAZZA
      ================================================================ */}
      {/* Pavimento interno suite */}
      <mesh position={[0.55, 1.318, -0.5]} receiveShadow>
        <boxGeometry args={[2.46, 0.025, 1.56]} />
        <meshStandardMaterial
          color={floorWoodColor}
          wireframe={wf}
          transparent={wfTransparent}
          opacity={isBlueprint ? 0.4 : 1}
          roughness={0.65}
        />
      </mesh>

      {/* Parete destra chiusa */}
      <mesh position={[1.79, 1.76, -0.5]} castShadow receiveShadow>
        <boxGeometry args={[0.08, 0.92, 1.6]} />
        <meshStandardMaterial
          color={wallColor}
          wireframe={wf}
          transparent={wfTransparent}
          opacity={wfOpacity}
          roughness={0.55}
        />
      </mesh>

      {/* Parete sinistra verso terrazza (con ampia porta vetrata) */}
      <mesh position={[-0.68, 1.76, -0.5]}>
        <boxGeometry args={[0.035, 0.88, 1.54]} />
        <meshStandardMaterial
          color={glassColor}
          wireframe={wf}
          transparent
          opacity={glassOpacity}
          roughness={0.08}
        />
      </mesh>

      {/* Parete posteriore suite con finestra panoramica */}
      <mesh position={[-0.5, 1.76, -1.29]} castShadow>
        <boxGeometry args={[0.38, 0.92, 0.08]} />
        <meshStandardMaterial
          color={wallColor}
          wireframe={wf}
          transparent={wfTransparent}
          opacity={wfOpacity}
        />
      </mesh>
      <mesh position={[1.58, 1.76, -1.29]} castShadow>
        <boxGeometry args={[0.48, 0.92, 0.08]} />
        <meshStandardMaterial
          color={wallColor}
          wireframe={wf}
          transparent={wfTransparent}
          opacity={wfOpacity}
        />
      </mesh>
      <mesh position={[0.52, 2.12, -1.29]}>
        <boxGeometry args={[1.68, 0.2, 0.08]} />
        <meshStandardMaterial
          color={wallColor}
          wireframe={wf}
          transparent={wfTransparent}
          opacity={wfOpacity}
        />
      </mesh>
      <mesh position={[0.52, 1.42, -1.29]}>
        <boxGeometry args={[1.68, 0.22, 0.08]} />
        <meshStandardMaterial
          color={wallColor}
          wireframe={wf}
          transparent={wfTransparent}
          opacity={wfOpacity}
        />
      </mesh>
      {/* Vetro posteriore suite */}
      <mesh position={[0.52, 1.76, -1.29]}>
        <boxGeometry args={[1.66, 0.5, 0.025]} />
        <meshStandardMaterial
          color={glassColor}
          wireframe={wf}
          transparent
          opacity={glassOpacity}
          roughness={0.08}
        />
      </mesh>

      {/* Vetrata panoramica frontale piano superiore */}
      <mesh position={[0.56, 1.74, 0.28]}>
        <boxGeometry args={[2.46, 0.82, 0.03]} />
        <meshStandardMaterial
          color={glassColor}
          wireframe={wf}
          transparent
          opacity={glassOpacity}
          roughness={0.08}
          metalness={0.6}
        />
      </mesh>
      {[-0.65, 0.14, 0.95, 1.77].map((x, i) => (
        <mesh key={`mullion2-${i}`} position={[x, 1.74, 0.305]}>
          <boxGeometry args={[0.042, 0.84, 0.038]} />
          <meshStandardMaterial
            color={accentWallColor}
            wireframe={wf}
            roughness={0.4}
            metalness={0.6}
          />
        </mesh>
      ))}

      {/* Striscia LED soffitto Suite */}
      <mesh position={[0.55, 2.2, -0.5]}>
        <boxGeometry args={[1.6, 0.022, 0.07]} />
        <meshStandardMaterial
          color="#fff7ed"
          emissive={isBlueprint ? "#8b5cf6" : "#ffd28a"}
          emissiveIntensity={isBlueprint ? 0.9 : isNight ? 1.6 : 0.3}
        />
      </mesh>

      {/* Luci interne Suite */}
      {!isBlueprint && (
        <pointLight
          position={[0.55, 1.98, -0.38]}
          intensity={isNight ? 2.0 : 0.75}
          distance={4.2}
          color="#ffd28a"
        />
      )}

      {/* --- ARREDO MASTER SUITE --- */}
      {/* Letto matrimoniale moderno */}
      <group position={[0.28, 1.33, -0.78]}>
        {/* Testiera imbottita */}
        <mesh position={[0, 0.26, -0.36]}>
          <boxGeometry args={[0.98, 0.44, 0.07]} />
          <meshStandardMaterial color={accentWallColor} wireframe={wf} roughness={0.85} />
        </mesh>
        {/* Giroletto */}
        <mesh position={[0, 0.08, 0.04]} castShadow>
          <boxGeometry args={[0.88, 0.14, 0.78]} />
          <meshStandardMaterial color={woodColor} wireframe={wf} roughness={0.75} />
        </mesh>
        {/* Materasso + piumino chiaro */}
        <mesh position={[0, 0.17, 0.08]} castShadow>
          <boxGeometry args={[0.82, 0.1, 0.68]} />
          <meshStandardMaterial color={isBlueprint ? "#00f5ff" : "#f1f5f9"} wireframe={wf} />
        </mesh>
        {/* Coperta ciano ai piedi */}
        <mesh position={[0, 0.225, 0.25]}>
          <boxGeometry args={[0.84, 0.025, 0.3]} />
          <meshStandardMaterial color={cushionColor} wireframe={wf} />
        </mesh>
        {/* 2 cuscini */}
        {[-0.2, 0.2].map((x, i) => (
          <mesh key={`pillow-${i}`} position={[x, 0.24, -0.22]}>
            <boxGeometry args={[0.3, 0.07, 0.18]} />
            <meshStandardMaterial color={isBlueprint ? "#a78bfa" : "#e2e8f0"} wireframe={wf} />
          </mesh>
        ))}
      </group>

      {/* 2 Comodini con lampade da notte */}
      {[-0.32, 0.88].map((x, i) => (
        <group key={`nightstand-${i}`} position={[x, 1.33, -1.06]}>
          <mesh position={[0, 0.11, 0]}>
            <boxGeometry args={[0.24, 0.22, 0.22]} />
            <meshStandardMaterial color={woodColor} wireframe={wf} />
          </mesh>
          <mesh position={[0, 0.28, 0]}>
            <cylinderGeometry args={[0.055, 0.07, 0.1, 8]} />
            <meshStandardMaterial
              color="#fef3c7"
              emissive={isBlueprint ? "#00f5ff" : "#ffb84d"}
              emissiveIntensity={isNight ? 1.7 : 0.25}
              wireframe={wf}
            />
          </mesh>
        </group>
      ))}

      {/* Scrivania minimalista da developer con monitor acceso */}
      <group position={[1.48, 1.33, -0.45]}>
        <mesh position={[0, 0.24, 0]}>
          <boxGeometry args={[0.34, 0.03, 0.72]} />
          <meshStandardMaterial color={woodColor} wireframe={wf} />
        </mesh>
        {[-0.31, 0.31].map((z, i) => (
          <mesh key={`dleg-${i}`} position={[0, 0.12, z]}>
            <boxGeometry args={[0.3, 0.24, 0.03]} />
            <meshStandardMaterial color={accentWallColor} wireframe={wf} />
          </mesh>
        ))}
        {/* Monitor ultra-wide acceso */}
        <mesh position={[0.08, 0.4, 0]}>
          <boxGeometry args={[0.025, 0.2, 0.42]} />
          <meshStandardMaterial
            color="#0f172a"
            emissive={isBlueprint ? "#00f5ff" : "#00d4ff"}
            emissiveIntensity={isNight ? 1.0 : 0.55}
            wireframe={wf}
          />
        </mesh>
      </group>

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
      <mesh position={[0.55, 2.365, -0.45]}>
        <boxGeometry args={[2.98, 0.035, 1.99]} />
        <meshStandardMaterial
          color={accentWallColor}
          wireframe={wf}
          roughness={0.4}
          metalness={0.5}
        />
      </mesh>

      {/* Parapetti in vetro e arredo lounge sulla terrazza */}
      <mesh position={[-1.08, 1.46, 0.84]}>
        <boxGeometry args={[1.45, 0.3, 0.03]} />
        <meshStandardMaterial
          color={glassColor}
          wireframe={wf}
          transparent
          opacity={isBlueprint ? 0.45 : 0.32}
          roughness={0.1}
        />
      </mesh>
      <mesh position={[-1.8, 1.46, -0.25]}>
        <boxGeometry args={[0.03, 0.3, 2.2]} />
        <meshStandardMaterial
          color={glassColor}
          wireframe={wf}
          transparent
          opacity={isBlueprint ? 0.45 : 0.32}
          roughness={0.1}
        />
      </mesh>

      {/* Poltroncina lounge + tavolino sulla terrazza */}
      <group position={[-1.32, 1.32, -0.2]}>
        <mesh position={[0, 0.08, 0]}>
          <boxGeometry args={[0.38, 0.12, 0.38]} />
          <meshStandardMaterial color={sofaColor} wireframe={wf} />
        </mesh>
        <mesh position={[-0.15, 0.2, 0]}>
          <boxGeometry args={[0.07, 0.18, 0.38]} />
          <meshStandardMaterial color={sofaColor} wireframe={wf} />
        </mesh>
        <mesh position={[0.34, 0.06, 0.08]}>
          <cylinderGeometry args={[0.025, 0.035, 0.12, 8]} />
          <meshStandardMaterial color={accentWallColor} wireframe={wf} />
        </mesh>
        <mesh position={[0.34, 0.125, 0.08]}>
          <cylinderGeometry args={[0.14, 0.12, 0.03, 10]} />
          <meshStandardMaterial color={woodColor} wireframe={wf} />
        </mesh>
      </group>

      {/* Pergola in legno sul terrazzo laterale superiore */}
      <group position={[-1.18, 1.32, -0.3]}>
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
          <mesh position={[0, 0.24, 0]} castShadow>
            <cylinderGeometry args={[0.045, 0.065, 0.48, 6]} />
            <meshStandardMaterial
              color={woodColor}
              wireframe={wf}
              roughness={0.9}
            />
          </mesh>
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
