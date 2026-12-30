"use client";

import React from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Code2,
  Sparkles,
  MapPin,
  AudioWaveform,
} from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolioData";

// Caricamento dinamico del Canvas 3D con SSR disabilitato per garantire massime performance e zero hydration mismatch
const HeroCanvas = dynamic(() => import("@/components/3d/HeroCanvas"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full min-h-[400px] items-center justify-center">
      <div className="relative flex items-center justify-center">
        <div className="h-32 w-32 rounded-full border border-cyber-cyan/30 animate-ping opacity-30" />
        <div className="absolute h-24 w-24 rounded-full border-2 border-dashed border-cyber-purple/50 animate-spin" />
        <span className="absolute text-xs font-mono text-cyber-cyan tracking-wider">
          INIT 3D...
        </span>
      </div>
    </div>
  ),
});

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-[92vh] flex items-center justify-center pt-24 pb-16 overflow-hidden">
      {/* Background glow cosmico */}
      <div className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 h-[550px] w-[900px] rounded-full bg-hero-glow blur-3xl opacity-70" />
      <div className="pointer-events-none absolute top-1/3 -left-48 h-96 w-96 rounded-full bg-cyber-purple/10 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-10 -right-48 h-96 w-96 rounded-full bg-cyber-cyan/10 blur-[120px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="flex flex-col items-center gap-10 lg:gap-12">
          {/* Blocco Superiore: Testo di Presentazione e CTA centrati */}
          <motion.div
            initial={{ opacity: 0.92, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="max-w-3xl mx-auto space-y-5 text-center">
            {/* Pill di localizzazione e status */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-cyber-cyan/30 bg-cyber-cyan/10 text-xs font-mono text-cyber-cyan shadow-[0_0_15px_rgba(0,245,255,0.15)]">
              <MapPin className="h-3.5 w-3.5 text-cyber-cyan" />
              <span>{PERSONAL_INFO.location} • Full-Remote Ready</span>
            </div>

            {/* Titolo e Nome */}
            <div className="space-y-2">
              <h2 className="text-sm sm:text-base font-mono uppercase tracking-widest text-cyber-purple font-semibold">
                {PERSONAL_INFO.role}
              </h2>
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.1]">
                {PERSONAL_INFO.name}
              </h1>
            </div>

            {/* Tagline con enfasi grafica */}
            <div className="relative inline-block">
              <p className="text-xl sm:text-2xl lg:text-3xl font-medium bg-gradient-to-r from-cyber-cyan via-slate-100 to-cyber-purple bg-clip-text text-transparent italic">
                &ldquo;{PERSONAL_INFO.tagline}&rdquo;
              </p>
            </div>

            {/* Descrizione sintetica del profilo */}
            <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed mx-auto">
              Unisco l’architettura web moderna su{" "}
              <strong className="text-white">Next.js 14</strong> e la grafica
              interattiva in{" "}
              <strong className="text-cyber-cyan">3D WebGL</strong> con un
              background professionale in{" "}
              <strong className="text-cyber-purple">
                dizione e doppiaggio
              </strong>
              . <br />
              Creando prodotti che comunicano valore ad ogni interazione.
            </p>

            {/* Feature Pills */}
            <div className="flex flex-wrap items-center justify-center gap-2 pt-1 font-mono text-xs">
              <span className="flex items-center gap-1.5 px-3 py-1 rounded-lg border border-slate-700 bg-slate-900/60 text-slate-300">
                <Code2 className="h-3.5 w-3.5 text-cyber-cyan" /> Next.js 14 App
                Router
              </span>
              <span className="flex items-center gap-1.5 px-3 py-1 rounded-lg border border-slate-700 bg-slate-900/60 text-slate-300">
                <Sparkles className="h-3.5 w-3.5 text-cyber-purple" /> Three.js
                & R3F
              </span>
              <span className="flex items-center gap-1.5 px-3 py-1 rounded-lg border border-slate-700 bg-slate-900/60 text-slate-300">
                <AudioWaveform className="h-3.5 w-3.5 text-emerald-400" />{" "}
                Dizione & Voice Over
              </span>
            </div>

            {/* Bottoni di Azione Principali */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-3">
              <a
                href="#projects"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyber-cyan via-blue-500 to-cyber-accent text-slate-950 font-bold text-sm hover:brightness-110 shadow-[0_0_25px_rgba(0,245,255,0.35)] transition-all group">
                Esplora i Progetti
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>

              <a
                href="#contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border border-slate-700 hover:border-cyber-purple bg-slate-900/80 hover:bg-slate-800/80 text-white font-semibold text-sm transition-all shadow-[0_0_15px_rgba(139,92,246,0.15)]">
                Contattami
              </a>
            </div>
          </motion.div>

          {/* Blocco Inferiore: Card rettangolare ampia per la Mini Villa 3D */}
          <motion.div
            initial={{ opacity: 0.92, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
            className="w-full max-w-6xl mx-auto relative flex items-center justify-center">
            {/* Cornice decorativa neon */}
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-cyber-cyan/15 via-transparent to-cyber-purple/15 blur-2xl" />

            <div className="relative w-full h-[420px] sm:h-[520px] lg:h-[600px] min-h-[420px] rounded-3xl border border-slate-800/80 bg-slate-950/40 backdrop-blur-sm overflow-hidden flex items-center justify-center">
              <HeroCanvas />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
