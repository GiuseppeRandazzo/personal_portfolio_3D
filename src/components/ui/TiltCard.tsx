"use client";

import React, { useRef, useState } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  tiltIntensity?: number;
}

/**
 * Card con effetto Tilt 3D dinamico e bagliore speculare prospettico
 * Realizzato con Framer Motion con fisica elastica per massima fluidità
 */
export default function TiltCard({
  children,
  className = "",
  tiltIntensity = 15,
}: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  // Coordinate normalizzate del mouse (-0.5 a +0.5)
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Fisica a molla fluida per prevenire scatti
  const mouseXSpring = useSpring(x, { stiffness: 260, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 260, damping: 20 });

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
  const glareBackground = useMotionTemplate`radial-gradient(circle at ${glareX} ${glareY}, rgba(0, 245, 255, 0.14) 0%, transparent 60%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    x.set(mouseX / width - 0.5);
    y.set(mouseY / height - 0.5);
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
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        transformPerspective: 1000,
        rotateX,
        rotateY,
      }}
      className={`relative rounded-2xl transition-shadow duration-300 ${className}`}>
      {/* Contenuto della Card */}
      <div className="h-full w-full">{children}</div>

      {/* Riflesso di luce olografico (Glare) che segue il cursore */}
      {isHovered && (
        <motion.div
          className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300"
          style={{
            background: glareBackground,
          }}
        />
      )}
    </motion.div>
  );
}
