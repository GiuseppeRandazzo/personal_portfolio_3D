'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Sparkles,
  MapPin,
  Cpu,
  Mic2,
  Zap,
  ShieldCheck,
} from 'lucide-react';
import { PERSONAL_INFO } from '@/data/portfolioData';
import TextScramble from '@/components/ui/TextScramble';
import VoiceWaveVisualizer from '@/components/ui/VoiceWaveVisualizer';
import { soundManager } from '@/lib/soundEffects';

const HeroCanvas = dynamic(() => import('@/components/3d/HeroCanvas'), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full min-h-[420px] items-center justify-center">
      <div className="relative flex items-center justify-center">
        <div className="h-36 w-36 rounded-full border border-cyber-cyan/30 animate-ping opacity-30" />
        <div className="absolute h-28 w-28 rounded-full border-2 border-dashed border-cyber-purple/50 animate-spin" />
        <span className="absolute text-xs font-mono text-cyber-cyan tracking-wider">
          BOOT 3D...
        </span>
      </div>
    </div>
  ),
});

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-28 pb-16 overflow-hidden"
    >
      {/* Luci volumetriche ambientali */}
      <div className="pointer-events-none absolute -top-44 left-1/2 -translate-x-1/2 h-[600px] w-[1000px] rounded-full bg-hero-glow blur-3xl opacity-80" />
      <div className="pointer-events-none absolute top-1/4 -left-52 h-[420px] w-[420px] rounded-full bg-cyber-purple/15 blur-[130px]" />
      <div className="pointer-events-none absolute bottom-10 -right-52 h-[420px] w-[420px] rounded-full bg-cyber-cyan/15 blur-[130px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Colonna Sinistra: Identità, Voice Console & Azioni */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: 'easeOut' }}
            className="lg:col-span-7 space-y-6 text-center lg:text-left"
          >
            {/* Barra Telemetrica Superiore */}
            <div className="inline-flex flex-wrap items-center justify-center lg:justify-start gap-2">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-950/30 text-xs font-mono text-emerald-400 shadow-[0_0_20px_rgba(16,185,129,0.15)]">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                <span>AVAILABLE FOR HIRE</span>
              </div>

              <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-cyber-cyan/30 bg-cyber-cyan/10 text-xs font-mono text-cyber-cyan">
                <MapPin className="h-3.5 w-3.5" />
                <span>{PERSONAL_INFO.location} • Full-Remote</span>
              </div>
            </div>

            {/* Nome ed Effetto Scramble */}
            <div className="space-y-2">
              <div className="text-xs sm:text-sm font-mono uppercase tracking-[0.22em] text-cyber-purple font-semibold flex items-center justify-center lg:justify-start gap-2">
                <Sparkles className="h-3.5 w-3.5 text-cyber-cyan" />
                <TextScramble text=" ARCHITECT OF CODE & VOICE " speed={24} />
              </div>

              <h1 className="text-4xl sm:text-6xl xl:text-7xl font-black tracking-tight text-white leading-[1.06]">
                Giuseppe{' '}
                <span className="bg-gradient-to-r from-cyber-cyan via-sky-200 to-cyber-purple bg-clip-text text-transparent text-glow-cyan">
                  Randazzo
                </span>
              </h1>
            </div>

            {/* Tagline Distintiva in Evidenza */}
            <div className="relative inline-block rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-3 backdrop-blur-md">
              <p className="text-lg sm:text-2xl font-semibold bg-gradient-to-r from-cyber-cyan via-white to-amber-300 bg-clip-text text-transparent italic">
                &ldquo;{PERSONAL_INFO.tagline}&rdquo;
              </p>
            </div>

            {/* Bio Sintetica ad Alto Impatto */}
            <p className="text-sm sm:text-base lg:text-lg text-slate-300 max-w-2xl leading-relaxed mx-auto lg:mx-0">
              Sviluppatore <strong className="text-white">Front-End & Full-Stack</strong> specializzato in{' '}
              <span className="text-cyber-cyan font-medium">Next.js 14</span>, ambienti interattivi{' '}
              <span className="text-cyber-cyan font-medium">3D WebGL</span> e{' '}
              <span className="text-cyber-purple font-medium">AI Engineering</span>, con un background professionale unico in{' '}
              <span className="text-amber-400 font-medium">dizione, doppiaggio e comunicazione verbale</span>.
            </p>

            {/* Console Interattiva: Spettrogramma della Voce e del Codice */}
            <div className="pt-1">
              <VoiceWaveVisualizer />
            </div>

            {/* Pulsanti CTA Magnetici */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-2">
              <a
                href="#projects"
                onClick={() => soundManager.playClick()}
                onMouseEnter={() => soundManager.playHover()}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-2xl bg-gradient-to-r from-cyber-cyan via-sky-400 to-cyber-purple text-slate-950 font-extrabold text-sm hover:brightness-110 shadow-[0_0_30px_rgba(0,245,255,0.4)] transition-all group"
              >
                <span>Esplora Showcase 3D & AI</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1.5" />
              </a>

              <a
                href="#about"
                onClick={() => soundManager.playClick()}
                onMouseEnter={() => soundManager.playHover()}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl border border-slate-700/80 hover:border-cyber-cyan/60 bg-slate-900/70 hover:bg-slate-800/80 text-white font-semibold text-sm transition-all backdrop-blur-md"
              >
                <span>Scopri il Connubio Codice & Voce</span>
              </a>
            </div>
          </motion.div>

          {/* Colonna Destra: Core Olografico 3D con HUD Telemetrici Fluttuanti */}
          <motion.div
            initial={{ opacity: 0, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.15, ease: 'easeOut' }}
            className="lg:col-span-5 relative flex items-center justify-center"
          >
            {/* Bagliore Radiale Dietro il Canvas */}
            <div className="pointer-events-none absolute inset-0 rounded-[32px] bg-gradient-to-tr from-cyber-cyan/20 via-cyber-purple/10 to-amber-500/15 blur-2xl" />

            <div className="relative w-full h-[440px] sm:h-[510px] lg:h-[560px] rounded-[32px] border border-slate-800/90 bg-[#050814]/70 backdrop-blur-xl overflow-hidden flex items-center justify-center shadow-[0_20px_70px_-15px_rgba(0,245,255,0.2)]">
              {/* HUD Card Superiore Sinistra */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="pointer-events-none absolute top-4 left-4 z-20 flex items-center gap-2 rounded-xl border border-cyber-cyan/30 bg-[#060a17]/85 px-3 py-2 backdrop-blur-md shadow-lg"
              >
                <Cpu className="h-4 w-4 text-cyber-cyan" />
                <div>
                  <div className="text-[10px] font-mono text-slate-400">RENDER ENGINE</div>
                  <div className="text-xs font-bold text-white">R3F • 60 FPS WebGL</div>
                </div>
              </motion.div>

              {/* HUD Card Superiore Destra */}
              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                className="pointer-events-none absolute top-4 right-4 z-20 flex items-center gap-2 rounded-xl border border-amber-500/30 bg-[#060a17]/85 px-3 py-2 backdrop-blur-md shadow-lg"
              >
                <Mic2 className="h-4 w-4 text-amber-400" />
                <div>
                  <div className="text-[10px] font-mono text-slate-400">VOICE ARTICULATION</div>
                  <div className="text-xs font-bold text-amber-300">Dizione & Dubbing</div>
                </div>
              </motion.div>

              {/* HUD Card Inferiore Sinistra */}
              <motion.div
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                className="pointer-events-none absolute bottom-14 left-4 z-20 hidden sm:flex items-center gap-2 rounded-xl border border-cyber-purple/30 bg-[#060a17]/85 px-3 py-2 backdrop-blur-md shadow-lg"
              >
                <Zap className="h-4 w-4 text-cyber-purple" />
                <div>
                  <div className="text-[10px] font-mono text-slate-400">AI INFERENCE</div>
                  <div className="text-xs font-bold text-cyber-purple">Groq Llama 3 &lt; 800ms</div>
                </div>
              </motion.div>

              {/* HUD Card Inferiore Destra */}
              <motion.div
                animate={{ y: [0, 5, 0] }}
                transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
                className="pointer-events-none absolute bottom-14 right-4 z-20 hidden sm:flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-[#060a17]/85 px-3 py-2 backdrop-blur-md shadow-lg"
              >
                <ShieldCheck className="h-4 w-4 text-emerald-400" />
                <div>
                  <div className="text-[10px] font-mono text-slate-400">DATABASE</div>
                  <div className="text-xs font-bold text-emerald-300">Supabase RLS Ready</div>
                </div>
              </motion.div>

              {/* Scena 3D Interattiva */}
              <HeroCanvas />

              {/* Footer Telemetrico del Canvas */}
              <div className="pointer-events-none absolute bottom-3.5 left-1/2 -translate-x-1/2 flex items-center gap-2 px-3.5 py-1 rounded-full border border-slate-800 bg-[#050814]/90 backdrop-blur-md text-[11px] font-mono text-slate-300 whitespace-nowrap">
                <span className="h-2 w-2 rounded-full bg-cyber-cyan animate-ping" />
                <span>Muovi il mouse o clicca sul Nucleo 3D per l&apos;impulso sonoro</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
