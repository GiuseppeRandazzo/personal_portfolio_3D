"use client";

import React, { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import HologramOrb from "./HologramOrb";

/**
 * Scheletro di caricamento leggero mostrato in Suspense per ottimizzare i Web Vitals
 */
function CanvasSkeleton() {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <div className="relative flex items-center justify-center">
        <div className="h-44 w-44 rounded-full border border-cyber-cyan/30 animate-ping opacity-25" />
        <div className="absolute h-36 w-36 rounded-full border-2 border-dashed border-cyber-purple/50 animate-spin" />
        <div className="absolute h-24 w-24 rounded-full bg-gradient-to-tr from-cyber-cyan/20 to-cyber-purple/20 blur-xl" />
        <span className="absolute text-xs tracking-widest text-cyber-cyan/80 uppercase font-mono">
          3D Engine...
        </span>
      </div>
    </div>
  );
}

/**
 * Canvas 3D principale per la Hero Section
 * Integra luci ambientali, point light dinamica e telecamera prospettica tarata
 */
export default function HeroCanvas() {
  return (
    <div className="relative h-full w-full min-h-[380px] lg:min-h-[500px]">
      <Suspense fallback={<CanvasSkeleton />}>
        <Canvas
          camera={{ position: [0, 0, 5], fov: 45 }}
          dpr={[1, 2]} // Limita il DPR a 2 per massimizzare la resa su schermi Retina senza cali di FPS
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: "high-performance",
          }}
          className="cursor-grab active:cursor-grabbing">
          {/* Illuminazione della scena */}
          <ambientLight intensity={0.7} />
          <directionalLight
            position={[10, 10, 5]}
            intensity={1.5}
            color="#ffffff"
          />
          <pointLight position={[-8, -5, -4]} intensity={2.5} color="#8b5cf6" />
          <pointLight position={[5, 8, 3]} intensity={3.0} color="#00f5ff" />

          {/* Scultura Olografica 3D */}
          <HologramOrb />
        </Canvas>
      </Suspense>
    </div>
  );
}
