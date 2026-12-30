"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Mic,
  Cpu,
  Layers,
  Users,
  Compass,
  CheckCircle2,
} from "lucide-react";
import TiltCard from "@/components/ui/TiltCard";
import { PERSONAL_INFO } from "@/data/portfolioData";

export default function AboutSection() {
  const engineeringPillars = [
    "Next.js 14+ App Router, Server Components & Streaming",
    "Grafica 3D interattiva con React Three Fiber e Three.js",
    "Type Safety rigoroso con TypeScript e architetture modulari",
    "Database scalabili su Supabase (PostgreSQL, RLS)",
    "Integrazioni AI in tempo reale tramite Google Gemini AI e modelli LLM",
  ];

  const communicationPillars = [
    "Dizione e articolazione fonetica per comunicazioni cristalline",
    "Esperienza nel doppiaggio e nel controllo timbrico ed emotivo",
    "Capacità di tradurre requisiti di business complessi in task chiari",
    "Leadership empatica e facilitazione dei meeting e sprint review",
    "Public speaking e presentazioni tecniche d’impatto per clienti e team",
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      {/* Glow decorativo laterale */}
      <div className="pointer-events-none absolute top-1/2 left-0 -translate-y-1/2 h-96 w-96 rounded-full bg-cyber-purple/10 blur-[130px]" />
      <div className="pointer-events-none absolute top-1/2 right-0 -translate-y-1/2 h-96 w-96 rounded-full bg-cyber-cyan/10 blur-[130px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Intestazione Sezione */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyber-purple/30 bg-cyber-purple/10 text-xs font-mono text-cyber-purple">
            <Compass className="h-3.5 w-3.5" />
            <span>Visione & Background</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Codice che crea.{" "}
            <span className="bg-gradient-to-r from-cyber-cyan to-cyber-purple bg-clip-text text-transparent">
              Voce che connette.
            </span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            In un panorama tecnologico in cui spesso l’ingegneria software e le
            abilità relazionali viaggiano separate, il mio profilo fonde logica
            computazionale e maestria comunicativa.
          </p>
        </div>

        {/* Layout a Due Colonne */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
          {/* Colonna 1: L'Ingegnere del Software */}
          <motion.div
            initial={{ opacity: 0.92, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.6 }}
            className="h-full">
            <TiltCard
              tiltIntensity={6}
              glareColor="rgba(0, 245, 255, 0.14)"
              className="h-full rounded-3xl border border-cyber-cyan/30 bg-slate-900/50 p-8 relative overflow-hidden backdrop-blur-md shadow-[0_10px_35px_-10px_rgba(0,245,255,0.12)] hover:border-cyber-cyan/60 transition-colors flex flex-col justify-between">
              <div className="pointer-events-none absolute -top-20 -right-20 h-52 w-52 rounded-full bg-cyber-cyan/15 blur-3xl" />

            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyber-cyan/10 border border-cyber-cyan/40 text-cyber-cyan shadow-[0_0_15px_rgba(0,245,255,0.2)]">
                  <Cpu className="h-6 w-6" />
                </div>
                <div>
                  <span className="text-xs font-mono text-cyber-cyan uppercase tracking-wider">
                    Dimensione Ingegneristica
                  </span>
                  <h3 className="text-2xl font-bold text-white">
                    Full-Stack & 3D WebGL
                  </h3>
                </div>
              </div>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                {PERSONAL_INFO.bioDetailed.engineering}
              </p>

              <div className="space-y-3 pt-2">
                <h4 className="text-xs font-mono text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                  <Layers className="h-3.5 w-3.5 text-cyber-cyan" /> Punti
                  Chiave di Sviluppo
                </h4>
                <ul className="space-y-2.5">
                  {engineeringPillars.map((pillar, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                      <CheckCircle2 className="h-4 w-4 text-cyber-cyan shrink-0 mt-0.5" />
                      <span>{pillar}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-800 flex items-center justify-between text-xs font-mono text-slate-400">
              <span>Next.js • React • Three.js</span>
              <span className="text-cyber-cyan">60 FPS WebGL</span>
            </div>
            </TiltCard>
          </motion.div>

          {/* Colonna 2: Il Professionista della Voce */}
          <motion.div
            initial={{ opacity: 0.92, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="h-full">
            <TiltCard
              tiltIntensity={6}
              glareColor="rgba(139, 92, 246, 0.16)"
              className="h-full rounded-3xl border border-cyber-purple/30 bg-slate-900/50 p-8 relative overflow-hidden backdrop-blur-md shadow-[0_10px_35px_-10px_rgba(139,92,246,0.12)] hover:border-cyber-purple/60 transition-colors flex flex-col justify-between">
              <div className="pointer-events-none absolute -top-20 -right-20 h-52 w-52 rounded-full bg-cyber-purple/15 blur-3xl" />

            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyber-purple/10 border border-cyber-purple/40 text-cyber-purple shadow-[0_0_15px_rgba(139,92,246,0.2)]">
                  <Mic className="h-6 w-6" />
                </div>
                <div>
                  <span className="text-xs font-mono text-cyber-purple uppercase tracking-wider">
                    Dimensione Espressiva
                  </span>
                  <h3 className="text-2xl font-bold text-white">
                    Dizione, Doppiaggio & Comunicazione
                  </h3>
                </div>
              </div>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                {PERSONAL_INFO.bioDetailed.communication}
              </p>

              <div className="space-y-3 pt-2">
                <h4 className="text-xs font-mono text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                  <Users className="h-3.5 w-3.5 text-cyber-purple" /> Il Valore
                  nei Team Tecnologici
                </h4>
                <ul className="space-y-2.5">
                  {communicationPillars.map((pillar, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                      <CheckCircle2 className="h-4 w-4 text-cyber-purple shrink-0 mt-0.5" />
                      <span>{pillar}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Visualizzatore animato ad onde vocali (solo transform scaleY -> zero reflow) */}
            <div className="mt-8 pt-6 border-t border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-1 h-10">
                {[40, 75, 55, 90, 60, 80, 45, 95, 70, 50, 85, 60].map(
                  (h, i) => (
                    <motion.div
                      key={i}
                      animate={{
                        scaleY: [0.65, 1, 0.45],
                      }}
                      transition={{
                        duration: 1.2,
                        repeat: Infinity,
                        repeatType: "reverse",
                        delay: i * 0.08,
                      }}
                      className="w-1 rounded-full origin-center bg-gradient-to-t from-cyber-purple to-cyber-cyan"
                      style={{
                        height: `${Math.round(h * 0.38)}px`,
                        willChange: "transform",
                      }}
                    />
                  ),
                )}
              </div>
              <span className="text-xs font-mono text-cyber-purple">
                Articolazione & Public Speaking
              </span>
            </div>
            </TiltCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
