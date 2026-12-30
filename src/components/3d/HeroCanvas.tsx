"use client";

import React, { Component, Suspense, useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { Box, Grid3X3, Moon, RotateCcw, Sun } from "lucide-react";
import ModernVilla3D, {
  DragRotationState,
  VillaLightingMode,
  VillaViewMode,
} from "./ModernVilla3D";

const INITIAL_ROTATION = { targetY: 0.2, targetX: 0.04 };

/**
 * Rileva lato client se il browser supporta WebGL senza lanciare eccezioni.
 */
function detectWebGLSupport(): boolean {
  try {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl2", { failIfMajorPerformanceCaveat: false }) ||
      canvas.getContext("webgl", { failIfMajorPerformanceCaveat: false }) ||
      canvas.getContext("experimental-webgl");
    return Boolean(gl);
  } catch {
    return false;
  }
}

/**
 * Scheletro di caricamento leggero
 */
function CanvasSkeleton() {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <div className="relative flex items-center justify-center">
        <div className="h-44 w-44 rounded-full border border-cyber-cyan/30 animate-ping opacity-25" />
        <div className="absolute h-36 w-36 rounded-full border-2 border-dashed border-cyber-purple/50 animate-spin" />
        <div className="absolute h-24 w-24 rounded-full bg-gradient-to-tr from-cyber-cyan/20 to-cyber-purple/20 blur-xl" />
        <span className="absolute text-xs tracking-widest text-cyber-cyan/80 uppercase font-mono">
          3D Villa...
        </span>
      </div>
    </div>
  );
}

/**
 * Fallback isometrico interattivo in SVG/CSS quando WebGL è disabilitato nel browser.
 */
function InteractiveVillaFallback({
  viewMode,
  lightingMode,
}: {
  viewMode: VillaViewMode;
  lightingMode: VillaLightingMode;
}) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const isBlueprint = viewMode === "blueprint";
  const isNight = lightingMode === "night";

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setTilt({
      x: (e.clientX - rect.left) / rect.width - 0.5,
      y: (e.clientY - rect.top) / rect.height - 0.5,
    });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      className="relative flex h-full w-full items-center justify-center overflow-hidden pb-12">
      <div
        style={{
          transform: `perspective(900px) rotateY(${tilt.x * 20}deg) rotateX(${-tilt.y * 14}deg)`,
          transition: "transform 180ms ease-out",
        }}
        className="relative w-[84%] max-w-[420px]">
        <svg viewBox="0 0 420 300" className="w-full h-auto drop-shadow-[0_24px_45px_rgba(0,245,255,0.22)]">
          {/* Piattaforma base isometrica */}
          <polygon
            points="210,255 380,175 210,95 40,175"
            fill={isBlueprint ? "rgba(0,245,255,0.08)" : isNight ? "#0f172a" : "#1e293b"}
            stroke="#00f5ff"
            strokeWidth={isBlueprint ? 1.8 : 1.2}
          />
          {/* Piscina */}
          <polygon
            points="215,232 325,180 265,152 155,204"
            fill={isBlueprint ? "rgba(0,245,255,0.18)" : "#06b6d4"}
            fillOpacity={isBlueprint ? 0.5 : 0.85}
            stroke="#00f5ff"
            strokeWidth="1.4"
          />
          {/* Piano terra */}
          <polygon
            points="95,165 205,113 295,155 185,207"
            fill={isBlueprint ? "rgba(139,92,246,0.14)" : isNight ? "#1e293b" : "#cbd5e1"}
            stroke={isBlueprint ? "#00f5ff" : "#334155"}
            strokeWidth="1.2"
          />
          <polygon
            points="95,165 95,120 185,162 185,207"
            fill={isBlueprint ? "rgba(0,245,255,0.12)" : isNight ? "#e2e8f0" : "#f8fafc"}
            stroke={isBlueprint ? "#00f5ff" : "#64748b"}
            strokeWidth="1.2"
          />
          <polygon
            points="185,207 185,162 295,110 295,155"
            fill={isBlueprint ? "rgba(139,92,246,0.22)" : isNight ? "#fbbf24" : "#bae6fd"}
            fillOpacity={isBlueprint ? 0.55 : isNight ? 0.72 : 0.8}
            stroke={isBlueprint ? "#00f5ff" : "#334155"}
            strokeWidth="1.2"
          />
          {/* Piano superiore */}
          <polygon
            points="135,115 245,63 325,101 215,153"
            fill={isBlueprint ? "rgba(0,245,255,0.18)" : isNight ? "#f1f5f9" : "#ffffff"}
            stroke={isBlueprint ? "#00f5ff" : "#475569"}
            strokeWidth="1.4"
          />
          <polygon
            points="135,115 135,76 215,114 215,153"
            fill={isBlueprint ? "rgba(0,245,255,0.12)" : isNight ? "#cbd5e1" : "#f1f5f9"}
            stroke={isBlueprint ? "#00f5ff" : "#64748b"}
            strokeWidth="1.2"
          />
          <polygon
            points="215,153 215,114 325,62 325,101"
            fill={isBlueprint ? "rgba(139,92,246,0.24)" : isNight ? "#fcd34d" : "#7dd3fc"}
            fillOpacity={isBlueprint ? 0.55 : isNight ? 0.78 : 0.85}
            stroke={isBlueprint ? "#00f5ff" : "#334155"}
            strokeWidth="1.2"
          />
        </svg>
      </div>
    </div>
  );
}

interface BoundaryProps {
  children: React.ReactNode;
  fallback: React.ReactNode;
}

interface BoundaryState {
  hasError: boolean;
}

class CanvasErrorBoundary extends Component<BoundaryProps, BoundaryState> {
  constructor(props: BoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): BoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error) {
    console.warn("[HeroCanvas] Fallback attivo per errore WebGL:", error.message);
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

/**
 * Canvas 3D interattivo della Mini Villa Architettonica
 * Include rotazione drag 360°, toggle Render/Blueprint, Notte/Giorno e fallback no-WebGL.
 */
export default function HeroCanvas() {
  const [webglStatus, setWebglStatus] = useState<
    "checking" | "supported" | "unsupported"
  >("checking");
  const [contextLost, setContextLost] = useState(false);
  const [viewMode, setViewMode] = useState<VillaViewMode>("render");
  const [lightingMode, setLightingMode] = useState<VillaLightingMode>("night");

  const dragRotationRef = useRef<DragRotationState>({
    targetY: INITIAL_ROTATION.targetY,
    targetX: INITIAL_ROTATION.targetX,
    isDragging: false,
  });
  const lastPointerRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    setWebglStatus(detectWebGLSupport() ? "supported" : "unsupported");
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragRotationRef.current.isDragging = true;
    lastPointerRef.current = { x: e.clientX, y: e.clientY };
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRotationRef.current.isDragging) return;
    const dx = e.clientX - lastPointerRef.current.x;
    const dy = e.clientY - lastPointerRef.current.y;
    lastPointerRef.current = { x: e.clientX, y: e.clientY };

    dragRotationRef.current.targetY += dx * 0.0085;
    dragRotationRef.current.targetX = Math.max(
      -0.25,
      Math.min(0.55, dragRotationRef.current.targetX + dy * 0.006),
    );
  };

  const handlePointerUp = () => {
    dragRotationRef.current.isDragging = false;
  };

  const resetView = () => {
    dragRotationRef.current.targetY = INITIAL_ROTATION.targetY;
    dragRotationRef.current.targetX = INITIAL_ROTATION.targetX;
  };

  const isDay = lightingMode === "day";

  return (
    <div
      className={`relative h-full w-full min-h-[480px] lg:min-h-[650px] transition-colors duration-500 ${
        isDay && viewMode === "render"
          ? "bg-gradient-to-b from-sky-900/50 via-slate-900/35 to-slate-950/60"
          : "bg-transparent"
      }`}>
      {/* Badge HUD discreto in alto a sinistra */}
      <div className="pointer-events-none absolute top-4 left-4 z-10 inline-flex items-center gap-2 rounded-full border border-slate-700/70 bg-[#060913]/75 px-3 py-1 text-[11px] font-mono text-slate-300 backdrop-blur-md">
        <span className="h-1.5 w-1.5 rounded-full bg-cyber-cyan animate-pulse" />
        <span>Interactive 3D Villa • WebGL</span>
      </div>

      {/* Area interattiva 3D con drag 360° */}
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onPointerLeave={handlePointerUp}
        className="h-full w-full touch-none select-none cursor-grab active:cursor-grabbing">
        {webglStatus === "checking" ? (
          <CanvasSkeleton />
        ) : webglStatus === "unsupported" || contextLost ? (
          <InteractiveVillaFallback
            viewMode={viewMode}
            lightingMode={lightingMode}
          />
        ) : (
          <CanvasErrorBoundary
            fallback={
              <InteractiveVillaFallback
                viewMode={viewMode}
                lightingMode={lightingMode}
              />
            }>
            <Suspense fallback={<CanvasSkeleton />}>
              <Canvas
                shadows
                camera={{ position: [5.9, 3.9, 6.6], fov: 37 }}
                dpr={[1, 2]}
                gl={{
                  antialias: true,
                  alpha: true,
                  powerPreference: "default",
                  failIfMajorPerformanceCaveat: false,
                }}
                onCreated={({ gl }) => {
                  gl.domElement.addEventListener(
                    "webglcontextlost",
                    (e) => {
                      e.preventDefault();
                      setContextLost(true);
                    },
                    false,
                  );
                }}>
                {/* Illuminazione adattiva Notte / Giorno */}
                <ambientLight intensity={isDay ? 1.15 : 0.65} />
                <hemisphereLight
                  args={
                    isDay
                      ? ["#e0f2fe", "#475569", 1.1]
                      : ["#38bdf8", "#3b0764", 0.55]
                  }
                />
                <directionalLight
                  position={isDay ? [7, 10, 6] : [-6, 8, 5]}
                  intensity={isDay ? 2.1 : 1.0}
                  color={isDay ? "#fff7ed" : "#cbd5e1"}
                  castShadow
                />
                <pointLight
                  position={[-6, 3, -5]}
                  intensity={isDay ? 0.6 : 1.8}
                  color="#8b5cf6"
                />
                <pointLight
                  position={[6, 2, 4]}
                  intensity={isDay ? 0.8 : 1.6}
                  color="#00f5ff"
                />

                {/* Diorama Mini Villa Architettonica 3D */}
                <ModernVilla3D
                  viewMode={viewMode}
                  lightingMode={lightingMode}
                  dragRotationRef={dragRotationRef}
                />
              </Canvas>
            </Suspense>
          </CanvasErrorBoundary>
        )}
      </div>

      {/* Barra comandi interattiva in basso */}
      <div className="absolute bottom-3.5 left-1/2 -translate-x-1/2 z-10 flex items-center gap-1.5 rounded-2xl border border-slate-700/80 bg-[#060913]/85 px-2.5 py-1.5 backdrop-blur-md shadow-[0_8px_30px_rgba(0,0,0,0.45)] whitespace-nowrap">
        <button
          type="button"
          onClick={() =>
            setViewMode((m) => (m === "render" ? "blueprint" : "render"))
          }
          aria-pressed={viewMode === "blueprint"}
          className={`inline-flex items-center gap-1.5 rounded-xl px-2.5 py-1 text-[11px] font-mono font-medium transition-colors ${
            viewMode === "blueprint"
              ? "bg-cyber-cyan text-slate-950 font-semibold"
              : "text-slate-300 hover:bg-slate-800 hover:text-cyber-cyan"
          }`}>
          {viewMode === "blueprint" ? (
            <>
              <Box className="h-3.5 w-3.5" />
              <span>Render</span>
            </>
          ) : (
            <>
              <Grid3X3 className="h-3.5 w-3.5" />
              <span>Blueprint</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={() =>
            setLightingMode((l) => (l === "night" ? "day" : "night"))
          }
          aria-pressed={lightingMode === "day"}
          className={`inline-flex items-center gap-1.5 rounded-xl px-2.5 py-1 text-[11px] font-mono font-medium transition-colors ${
            lightingMode === "day"
              ? "bg-amber-400/90 text-slate-950 font-semibold"
              : "text-slate-300 hover:bg-slate-800 hover:text-amber-300"
          }`}>
          {lightingMode === "day" ? (
            <>
              <Moon className="h-3.5 w-3.5" />
              <span>Notte</span>
            </>
          ) : (
            <>
              <Sun className="h-3.5 w-3.5" />
              <span>Giorno</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={resetView}
          title="Reimposta vista 3D"
          aria-label="Reimposta vista 3D"
          className="inline-flex h-7 w-7 items-center justify-center rounded-xl text-slate-400 hover:bg-slate-800 hover:text-white transition-colors">
          <RotateCcw className="h-3.5 w-3.5" />
        </button>

        <span className="hidden sm:inline-block border-l border-slate-700/80 pl-2 text-[10px] font-mono text-slate-400">
          Trascina 360°
        </span>
      </div>
    </div>
  );
}
