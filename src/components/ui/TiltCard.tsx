"use client";

import React, { useRef, useState } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { cn } from "@/lib/utils";

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  tiltIntensity?: number;
  glareColor?: string;
  disableTilt?: boolean;
}

/**
 * Card con effetto Tilt 3D fluido e bagliore speculare prospettico.
 * Il wrapper esterno statico gestisce il puntatore per evitare oscillazioni
 * durante la rotazione 3D del nodo interno (senza conflitti con transition-all).
 * Con `disableTilt` mantiene solo il riflesso luminoso che segue il cursore.
 */
export default function TiltCard({
  children,
  className = "",
  tiltIntensity = 8,
  glareColor = "rgba(0, 245, 255, 0.14)",
  disableTilt = false,
}: TiltCardProps) {
  const boundsRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  // Coordinate normalizzate del mouse (-0.5 a +0.5)
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Molla morbida e vellutata per eliminare qualsiasi micro-scatto
  const springConfig = { stiffness: 120, damping: 24, mass: 0.8 };
  const mouseXSpring = useSpring(x, springConfig);
  const mouseYSpring = useSpring(y, springConfig);

  // Trasformazione in gradi di rotazione 3D
  const rotateX = useTransform(
    mouseYSpring,
    [-0.5, 0.5],
    [tiltIntensity, -tiltIntensity],
  );
  const rotateY = useTransform(
    mouseXSpring,
    [-0.5, 0.5],
    [-tiltIntensity, tiltIntensity],
  );

  // Coordinate del riflesso di luce in percentuale
  const glareX = useTransform(mouseXSpring, [-0.5, 0.5], ["0%", "100%"]);
  const glareY = useTransform(mouseYSpring, [-0.5, 0.5], ["0%", "100%"]);
  const glareBackground = useMotionTemplate`radial-gradient(circle at ${glareX} ${glareY}, ${glareColor} 0%, transparent 60%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!boundsRef.current) return;
    const rect = boundsRef.current.getBoundingClientRect();
    const nx = Math.max(
      -0.5,
      Math.min(0.5, (e.clientX - rect.left) / rect.width - 0.5),
    );
    const ny = Math.max(
      -0.5,
      Math.min(0.5, (e.clientY - rect.top) / rect.height - 0.5),
    );

    x.set(nx);
    y.set(ny);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    x.set(0);
    y.set(0);
  };

  return (
    <div
      ref={boundsRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="h-full w-full">
      <motion.div
        style={
          disableTilt
            ? undefined
            : {
                transformPerspective: 1000,
                rotateX,
                rotateY,
                willChange: "transform",
                backfaceVisibility: "hidden",
              }
        }
        className={cn(
          "relative rounded-2xl transition-colors duration-300",
          className,
        )}>
        {/* Contenuto della Card */}
        {children}

        {/* Riflesso di luce olografico (Glare) sempre montato per evitare scatti */}
        <motion.div
          className={cn(
            "pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300",
            isHovered ? "opacity-100" : "opacity-0",
          )}
          style={{
            background: glareBackground,
          }}
        />
      </motion.div>
    </div>
  );
}
