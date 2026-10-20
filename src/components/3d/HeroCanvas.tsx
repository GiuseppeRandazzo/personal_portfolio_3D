'use client';

import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import HologramOrb from './HologramOrb';

/**
 * Scheletro di caricamento mostrato durante l'inizializzazione del motore WebGL
 */
function CanvasSkeleton() {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <div className="relative flex items-center justify-center">
        <div className="h-48 w-48 rounded-full border border-cyber-cyan/30 animate-ping opacity-25" />
        <div className="absolute h-36 w-36 rounded-full border-2 border-dashed border-cyber-purple/50 animate-spin" />
        <div className="absolute h-24 w-24 rounded-full bg-gradient-to-tr from-cyber-cyan/25 to-cyber-purple/25 blur-xl" />
        <span className="absolute text-xs tracking-widest text-cyber-cyan/90 uppercase font-mono">
          BOOT 3D CORE...
        </span>
      </div>
    </div>
  );
}

/**
 * Canvas 3D principale per la Hero Section
 * Include luci direzionali, point light tricolori (ciano, viola, ambra) e telecamera ottimizzata
 */
export default function HeroCanvas() {
  return (
    <div className="relative h-full w-full min-h-[400px] lg:min-h-[540px]">
      <Suspense fallback={<CanvasSkeleton />}>
        <Canvas
          camera={{ position: [0, 0, 5.9], fov: 45 }}
          dpr={[1, 2]}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
          className="cursor-pointer active:scale-[0.99] transition-transform"
        >
          {/* Illuminazione volumetrica multilivello */}
          <ambientLight intensity={0.65} />
          <directionalLight position={[10, 10, 6]} intensity={1.8} color="#ffffff" />
          <pointLight position={[-7, -5, -3]} intensity={2.8} color="#a855f7" />
          <pointLight position={[6, 7, 4]} intensity={3.2} color="#00f5ff" />
          <pointLight position={[0, -6, 3]} intensity={1.6} color="#f59e0b" />

          {/* Cybernetic Voice & Code Core */}
          <HologramOrb />
        </Canvas>
      </Suspense>
    </div>
  );
}
