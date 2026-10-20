'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Mic,
  Cpu,
  Layers,
  Users,
  Compass,
  CheckCircle2,
  Sparkles,
  ArrowLeftRight,
  Terminal,
  AudioWaveform,
} from 'lucide-react';
import { PERSONAL_INFO } from '@/data/portfolioData';
import { soundManager } from '@/lib/soundEffects';

const SYNERGY_POINTS = [
  {
    codeTitle: 'Clean Architecture & TypeScript',
    voiceTitle: 'Dizione & Articolazione Fonetica',
    result: 'Zero ambiguità: codice autodocumentato e spiegazioni tecniche limpidissime con team e clienti.',
    badge: 'Chiarezza 100%',
  },
  {
    codeTitle: 'React Three Fiber & 60 FPS UI',
    voiceTitle: 'Interpretazione & Doppiaggio',
    result: 'Prodotti digitali che non sono solo funzionali, ma trasmettono emozione, ritmo e memorabilità.',
    badge: 'Impatto Emotivo',
  },
  {
    codeTitle: 'Agile Sprint & Code Review',
    voiceTitle: 'Ascolto Attivo & Controllo Vocale',
    result: 'Leadership empatica, gestione costruttiva dei feedback e presentazioni stakeholder persuasive.',
    badge: 'Team Synergy',
  },
];

export default function AboutSection() {
  const [activeTab, setActiveTab] = useState<'both' | 'code' | 'voice'>('both');

  const engineeringPillars = [
    'Next.js 14+ App Router, Server Components & Streaming UI',
    'Grafica 3D interattiva a 60 FPS con React Three Fiber e Three.js',
    'Type Safety rigoroso con TypeScript e pattern modulari scalabili',
    'Database PostgreSQL e sicurezza Row Level Security su Supabase',
    'Orchestrazione AI a bassa latenza tramite Groq Cloud e Llama 3',
  ];

  const communicationPillars = [
    'Dizione italiana impeccabile per comunicazioni chiare e autorevoli',
    'Doppiaggio e recitazione: gestione del ritmo, del tono e dell’intenzione',
    'Traduzione immediata di architetture complesse per stakeholder non tecnici',
    'Facilitazione di sprint review, daily standup e demo ad alto coinvolgimento',
    'Scrittura tecnica ed espressiva per documentazione e UX microcopy efficaci',
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      {/* Luci soffuse laterali */}
      <div className="pointer-events-none absolute top-1/3 left-0 h-96 w-96 rounded-full bg-cyber-cyan/10 blur-[140px]" />
      <div className="pointer-events-none absolute bottom-1/4 right-0 h-96 w-96 rounded-full bg-cyber-purple/10 blur-[140px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Intestazione Sezione */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-cyber-purple/30 bg-cyber-purple/10 text-xs font-mono text-cyber-purple">
            <Compass className="h-3.5 w-3.5" />
            <span>IL VANTAGGIO COMPETITIVO UNICO</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            L&apos;Ingegnere che sa{' '}
            <span className="bg-gradient-to-r from-cyber-cyan via-sky-200 to-amber-300 bg-clip-text text-transparent">
              Dar Voce al Codice
            </span>
          </h2>

          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Nel mondo dello sviluppo moderno, scrivere ottimo codice è solo metà dell&apos;opera: saper comunicare visioni, allineare il team e presentare soluzioni fa la differenza tra un buon progetto e un prodotto straordinario.
          </p>

          {/* Selettore Modalità di Esplorazione */}
          <div className="pt-2 flex items-center justify-center">
            <div className="inline-flex rounded-2xl border border-slate-800 bg-slate-950/80 p-1.5 backdrop-blur-md">
              {[
                { id: 'both', label: '⚡ Sinergia Completa' },
                { id: 'code', label: '💻 L’Ingegnere Full-Stack' },
                { id: 'voice', label: '🎙️ La Voce & Il Doppiaggio' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(tab.id as 'both' | 'code' | 'voice');
                    soundManager.playClick();
                  }}
                  className={`relative px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                    activeTab === tab.id
                      ? 'bg-gradient-to-r from-cyber-cyan to-sky-400 text-slate-950 font-bold shadow-[0_0_20px_rgba(0,245,255,0.3)]'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Griglia Principale a 2 Colonne */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-14">
          {/* Colonna 1: Dimensione Ingegneristica */}
          <motion.div
            layout
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className={`rounded-3xl border p-7 sm:p-8 relative overflow-hidden backdrop-blur-xl transition-all duration-500 flex flex-col justify-between ${
              activeTab === 'voice'
                ? 'border-slate-800/60 bg-slate-950/40 opacity-50 scale-[0.98]'
                : 'border-cyber-cyan/40 bg-[#080d1e]/85 shadow-[0_15px_50px_-15px_rgba(0,245,255,0.18)]'
            }`}
          >
            <div className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full bg-cyber-cyan/15 blur-3xl" />

            <div className="space-y-6">
              {/* Header Stile Terminale */}
              <div className="flex items-center justify-between border-b border-slate-800/80 pb-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyber-cyan/15 border border-cyber-cyan/40 text-cyber-cyan shadow-[0_0_20px_rgba(0,245,255,0.2)]">
                    <Cpu className="h-6 w-6" />
                  </div>
                  <div>
                    <span className="text-[11px] font-mono text-cyber-cyan uppercase tracking-widest">
                      CORE 01 // HARD SKILLS
                    </span>
                    <h3 className="text-2xl font-extrabold text-white">
                      Architettura Full-Stack & 3D
                    </h3>
                  </div>
                </div>
                <Terminal className="h-5 w-5 text-slate-600 hidden sm:block" />
              </div>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                {PERSONAL_INFO.bioDetailed.engineering}
              </p>

              <div className="space-y-3 pt-1">
                <h4 className="text-xs font-mono text-cyber-cyan uppercase tracking-wider flex items-center gap-1.5">
                  <Layers className="h-3.5 w-3.5" /> Pilastri Tecnologici
                </h4>
                <ul className="space-y-2.5">
                  {engineeringPillars.map((pillar, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200 rounded-xl bg-slate-900/60 border border-slate-800/70 px-3.5 py-2.5"
                    >
                      <CheckCircle2 className="h-4 w-4 text-cyber-cyan shrink-0 mt-0.5" />
                      <span>{pillar}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-7 pt-5 border-t border-slate-800/80 flex items-center justify-between text-xs font-mono">
              <span className="text-slate-400">STACK: NEXT.JS 14 • TS • R3F</span>
              <span className="px-2.5 py-1 rounded-full bg-cyber-cyan/10 text-cyber-cyan border border-cyber-cyan/30">
                100% Clean Code
              </span>
            </div>
          </motion.div>

          {/* Colonna 2: Dimensione Espressiva & Vocale */}
          <motion.div
            layout
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className={`rounded-3xl border p-7 sm:p-8 relative overflow-hidden backdrop-blur-xl transition-all duration-500 flex flex-col justify-between ${
              activeTab === 'code'
                ? 'border-slate-800/60 bg-slate-950/40 opacity-50 scale-[0.98]'
                : 'border-amber-500/40 bg-[#080d1e]/85 shadow-[0_15px_50px_-15px_rgba(245,158,11,0.16)]'
            }`}
          >
            <div className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full bg-amber-500/15 blur-3xl" />

            <div className="space-y-6">
              {/* Header Stile Studio Doppiaggio */}
              <div className="flex items-center justify-between border-b border-slate-800/80 pb-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-500/15 border border-amber-500/40 text-amber-400 shadow-[0_0_20px_rgba(245,158,11,0.2)]">
                    <Mic className="h-6 w-6" />
                  </div>
                  <div>
                    <span className="text-[11px] font-mono text-amber-400 uppercase tracking-widest">
                      CORE 02 // VOICE & HUMAN EDGE
                    </span>
                    <h3 className="text-2xl font-extrabold text-white">
                      Dizione, Doppiaggio & Empatia
                    </h3>
                  </div>
                </div>
                <AudioWaveform className="h-5 w-5 text-slate-600 hidden sm:block" />
              </div>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                {PERSONAL_INFO.bioDetailed.communication}
              </p>

              <div className="space-y-3 pt-1">
                <h4 className="text-xs font-mono text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
                  <Users className="h-3.5 w-3.5" /> Impatto nel Team e col Cliente
                </h4>
                <ul className="space-y-2.5">
                  {communicationPillars.map((pillar, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200 rounded-xl bg-slate-900/60 border border-slate-800/70 px-3.5 py-2.5"
                    >
                      <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
                      <span>{pillar}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-7 pt-5 border-t border-slate-800/80 flex items-center justify-between text-xs font-mono">
              <span className="text-slate-400">VOICE: DIZIONE • DUBBING • PITCH</span>
              <span className="px-2.5 py-1 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/30">
                Comunicazione Efficace
              </span>
            </div>
          </motion.div>
        </div>

        {/* Matrice di Convergenza: Come Codice e Voce si Potenziano a Vicenda */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="rounded-3xl border border-slate-800/90 bg-[#060a17]/90 p-6 sm:p-8 backdrop-blur-xl"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-800/80">
            <div>
              <span className="text-xs font-mono text-cyber-purple uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5 text-cyber-cyan" />
                LA MATRICE DELLA SINERGIA
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-white mt-1">
                Perché unire Sviluppo Software e Doppiaggio?
              </h3>
            </div>
            <span className="text-xs font-mono text-slate-400 bg-slate-900 px-3 py-1.5 rounded-xl border border-slate-800">
              Ingegneria × Comunicazione = Risultato Esponenziale
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {SYNERGY_POINTS.map((item, idx) => (
              <div
                key={idx}
                onMouseEnter={() => soundManager.playHover()}
                className="rounded-2xl border border-slate-800/90 bg-slate-900/50 p-5 hover:border-cyber-cyan/40 transition-all group"
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-cyber-cyan/10 text-cyber-cyan border border-cyber-cyan/30">
                    {item.badge}
                  </span>
                  <ArrowLeftRight className="h-3.5 w-3.5 text-slate-500 group-hover:text-cyber-cyan transition-colors" />
                </div>

                <div className="space-y-1.5 text-xs font-mono mb-3">
                  <div className="text-cyber-cyan font-semibold">💻 {item.codeTitle}</div>
                  <div className="text-amber-400 font-semibold">🎙️ {item.voiceTitle}</div>
                </div>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed pt-2 border-t border-slate-800/70">
                  {item.result}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
