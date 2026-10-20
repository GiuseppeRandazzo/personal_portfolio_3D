'use client';

import React, { useState, useEffect, useCallback } from 'react';

interface TextScrambleProps {
  text: string;
  className?: string;
  speed?: number;
  scrambleOnHover?: boolean;
}

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*<>/_';

/**
 * Componente tipografico con effetto di decodifica cibernetica (Text Scramble)
 * Rende l'ingresso dei titoli dinamico e memorabile.
 */
export default function TextScramble({
  text,
  className = '',
  speed = 28,
  scrambleOnHover = true,
}: TextScrambleProps) {
  const [displayText, setDisplayText] = useState(text);
  const [isScrambling, setIsScrambling] = useState(false);

  const triggerScramble = useCallback(() => {
    if (isScrambling) return;
    setIsScrambling(true);

    let iteration = 0;
    const interval = setInterval(() => {
      setDisplayText(
        text
          .split('')
          .map((char, index) => {
            if (char === ' ') return ' ';
            if (index < iteration) {
              return text[index];
            }
            return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          })
          .join('')
      );

      if (iteration >= text.length) {
        clearInterval(interval);
        setDisplayText(text);
        setIsScrambling(false);
      }

      iteration += 1 / 2.2;
    }, speed);

    return () => clearInterval(interval);
  }, [text, speed, isScrambling]);

  useEffect(() => {
    const cleanup = triggerScramble();
    return cleanup;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text]);

  return (
    <span
      onMouseEnter={scrambleOnHover ? triggerScramble : undefined}
      className={`inline-block cursor-default ${className}`}
    >
      {displayText}
    </span>
  );
}

