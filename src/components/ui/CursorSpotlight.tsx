'use client';

import React, { useEffect, useState } from 'react';
import { motion, useSpring } from 'framer-motion';

/**
 * Fascio di luce ambientale che segue dolcemente il cursore dell'utente
 * Dona profondità tridimensionale allo sfondo scuro in stile Linear / Vercel
 */
export default function CursorSpotlight() {
  const [mounted, setMounted] = useState(false);

  const mouseX = useSpring(0, { stiffness: 120, damping: 25 });
  const mouseY = useSpring(0, { stiffness: 120, damping: 25 });

  useEffect(() => {
    setMounted(true);
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  if (!mounted) return null;

  return (
    <motion.div
      className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
      aria-hidden="true"
    >
      <motion.div
        style={{
          x: mouseX,
          y: mouseY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        className="h-[620px] w-[620px] rounded-full bg-gradient-to-tr from-cyber-cyan/[0.07] via-cyber-purple/[0.05] to-transparent blur-[110px]"
      />
    </motion.div>
  );
}

