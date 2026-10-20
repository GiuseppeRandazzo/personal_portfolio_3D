'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mic, Volume2, Radio, Sparkles } from 'lucide-react';
import { soundManager } from '@/lib/soundEffects';

const VOICE_QUOTES = [
  {
    label: 'TIMBRO & ARCHITETTURA',
    quote: 'Un codice ben scritto ha il ritmo di una battuta doppiata alla perfezione: zero esitazioni, massima intenzione.',
    hz: '432 Hz • Chiarezza Esecutiva',
  },
  {
    label: 'ARTICOLAZIONE TECNICA',
    quote: 'La dizione elimina il rumore tra pensiero e parola; TypeScript elimina il rumore tra logica e runtime.',
    hz: '528 Hz • Precisione Sintattica',
  },
  {
    label: 'EMPATIA & SINERGIA',
    quote: 'Ascoltare il respiro di una scena in sala doppiaggio insegna ad ascoltare davvero le esigenze del team e del cliente.',
    hz: '639 Hz • Connessione Umana',
  },
];

export default function VoiceWaveVisualizer() {
  const [isActive, setIsActive] = useState(false);
  const [quoteIdx, setQuoteIdx] = useState(0);
  const [hoveredBar, setHoveredBar] = useState<number | null>(null);

  useEffect(() => {
    if (!isActive) return;
    const timer = setInterval(() => {
      setQuoteIdx((prev) => (prev + 1) % VOICE_QUOTES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [isActive]);

  const handleToggle = () => {
    const nextState = !isActive;
    setIsActive(nextState);
    if (nextState) {
      soundManager.playVoicePulse();
      setQuoteIdx((prev) => (prev + 1) % VOICE_QUOTES.length);
    } else {
      soundManager.playClick();
    }
  };

  // Array di 28 barre di frequenza per lo spettrogramma
  const bars = Array.from({ length: 28 }, (_, i) => i);

  return (
    <div className="relative rounded-2xl border border-slate-800/90 bg-[#070b18]/90 p-4 sm:p-5 backdrop-blur-xl shadow-[0_10px_40px_-15px_rgba(0,245,255,0.2)] overflow-hidden group">
      {/* Bagliore di stato */}
      <div
        className={`pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full blur-2xl transition-opacity duration-500 ${
          isActive ? 'bg-cyber-cyan/25 opacity-100' : 'bg-cyber-purple/15 opacity-60'
        }`}
      />

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        {/* Info e bottone di attivazione risonanza */}
        <div className="flex items-center gap-3.5">
          <button
            type="button"
            onClick={handleToggle}
            aria-label="Attiva simulazione frequenza vocale"
            className={`relative flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border transition-all duration-300 ${
              isActive
                ? 'border-cyber-cyan bg-cyber-cyan/20 text-cyber-cyan shadow-[0_0_20px_rgba(0,245,255,0.4)]'
                : 'border-slate-700 bg-slate-900/90 text-slate-300 hover:border-cyber-purple hover:text-cyber-purple'
            }`}
          >
            {isActive ? (
              <Volume2 className="h-5 w-5 animate-pulse" />
            ) : (
              <Mic className="h-5 w-5" />
            )}
            {isActive && (
              <span className="absolute -inset-1 rounded-xl border border-cyber-cyan/40 animate-ping opacity-40" />
            )}
          </button>

          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono uppercase tracking-widest text-cyber-cyan font-semibold flex items-center gap-1">
                <Radio className={`h-3 w-3 ${isActive ? 'text-emerald-400 animate-spin' : 'text-cyber-cyan'}`} />
                {VOICE_QUOTES[quoteIdx].label}
              </span>
              <span className="hidden sm:inline-block text-[10px] font-mono px-2 py-0.5 rounded-full bg-slate-800/90 text-amber-400 border border-amber-500/20">
                {VOICE_QUOTES[quoteIdx].hz}
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              {isActive
                ? 'Spettro Vocale Attivo • Tocca le barre per modulare'
                : 'Clicca sul microfono per attivare la Risonanza Vocale & Codice'}
            </p>
          </div>
        </div>

        {/* Visualizzatore Spettrogramma Interattivo */}
        <div
          className="flex items-center justify-center sm:justify-end gap-1 h-12 px-2 select-none"
          onMouseLeave={() => setHoveredBar(null)}
        >
          {bars.map((bar) => {
            const distance = hoveredBar !== null ? Math.abs(hoveredBar - bar) : 99;
            const hoverBoost = distance === 0 ? 36 : distance === 1 ? 26 : distance === 2 ? 16 : 0;
            const baseHeight = 8 + Math.sin(bar * 0.65) * 6;

            return (
              <motion.div
                key={bar}
                onMouseEnter={() => {
                  setHoveredBar(bar);
                  soundManager.playHover();
                }}
                animate={
                  isActive
                    ? {
                        height: [
                          Math.min(44, baseHeight + hoverBoost + 4),
                          Math.min(46, baseHeight + ((bar * 7) % 28) + 12 + hoverBoost),
                          Math.min(44, baseHeight + hoverBoost + 6),
                        ],
                      }
                    : {
                        height: Math.min(42, Math.max(6, baseHeight + hoverBoost)),
                      }
                }
                transition={
                  isActive
                    ? {
                        duration: 0.45 + (bar % 5) * 0.12,
                        repeat: Infinity,
                        repeatType: 'mirror',
                        ease: 'easeInOut',
                      }
                    : { type: 'spring', stiffness: 300, damping: 18 }
                }
                className={`w-1.5 rounded-full cursor-pointer transition-colors duration-200 ${
                  isActive
                    ? bar % 3 === 0
                      ? 'bg-cyber-cyan shadow-[0_0_8px_rgba(0,245,255,0.6)]'
                      : bar % 2 === 0
                      ? 'bg-cyber-purple'
                      : 'bg-amber-400'
                    : hoveredBar !== null && distance <= 2
                    ? 'bg-cyber-cyan'
                    : 'bg-slate-700/80 hover:bg-cyber-cyan'
                }`}
              />
            );
          })}
        </div>
      </div>

      {/* Citazione dinamica espandibile quando attivo */}
      <AnimatePresence mode="wait">
        {isActive && (
          <motion.div
            key={quoteIdx}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.3 }}
            className="mt-3.5 pt-3 border-t border-slate-800/80 flex items-start gap-2 text-xs text-slate-200 italic"
          >
            <Sparkles className="h-3.5 w-3.5 text-amber-400 shrink-0 mt-0.5" />
            <span>&ldquo;{VOICE_QUOTES[quoteIdx].quote}&rdquo;</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

