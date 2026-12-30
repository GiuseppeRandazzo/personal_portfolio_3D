"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Code,
  Database,
  Cpu,
  Mic2,
  Sparkles,
  Layers,
} from "lucide-react";
import TiltCard from "@/components/ui/TiltCard";
import { SKILL_CATEGORIES } from "@/data/portfolioData";

export default function SkillsSection() {
  const categoryIcons = [
    <Code key="fe" className="h-5 w-5 text-cyber-cyan" />,
    <Database key="be" className="h-5 w-5 text-cyber-purple" />,
    <Cpu key="ai" className="h-5 w-5 text-emerald-400" />,
    <Mic2 key="voice" className="h-5 w-5 text-amber-400" />,
  ];

  const categoryGlares = [
    "rgba(0, 245, 255, 0.14)",
    "rgba(139, 92, 246, 0.16)",
    "rgba(16, 185, 129, 0.15)",
    "rgba(251, 191, 36, 0.14)",
  ];

  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      {/* Glow ambientale di sfondo */}
      <div className="pointer-events-none absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-cyber-purple/10 blur-[140px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Intestazione Sezione */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyber-cyan/30 bg-cyber-cyan/10 text-xs font-mono text-cyber-cyan">
            <Layers className="h-3.5 w-3.5" />
            <span>Stack & Competenze</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Padronanza{" "}
            <span className="bg-gradient-to-r from-cyber-cyan via-purple-300 to-cyber-purple bg-clip-text text-transparent">
              Tecnica & Relazionale
            </span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Dalla precisione dell’App Router di Next.js e dei calcoli vettoriali
            in Three.js, alla dizione articolata per una sinergia impeccabile
            con colleghi e stakeholder.
          </p>
        </div>

        {/* Griglia a 4 Colonne per Categoria */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SKILL_CATEGORIES.map((cat, idx) => (
            <motion.div
              key={cat.category}
              initial={{ opacity: 0.92, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="h-full">
              <TiltCard
                tiltIntensity={4}
                glareColor={categoryGlares[idx % categoryGlares.length]}
                className="h-full rounded-2xl border border-slate-800 bg-[#0a0f1d]/95 p-6 hover:border-cyber-cyan/40 transition-colors flex flex-col justify-between group shadow-lg">
              <div>
                {/* Header Categoria */}
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-800/80 border border-slate-700 group-hover:border-cyber-cyan/40 transition-colors">
                    {categoryIcons[idx % categoryIcons.length]}
                  </div>
                  <div>
                    <h3 className="font-bold text-base text-white group-hover:text-cyber-cyan transition-colors">
                      {cat.category}
                    </h3>
                  </div>
                </div>

                <p className="text-xs text-slate-400 leading-relaxed mb-5">
                  {cat.description}
                </p>

                {/* Lista Competenze */}
                <div className="space-y-3">
                  {cat.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="rounded-xl border border-slate-800/80 bg-slate-900/60 p-3 hover:border-slate-700 transition-colors">
                      <div className="flex items-start justify-between gap-2 text-xs font-semibold text-slate-200">
                        <span className="flex items-center gap-1.5">
                          {skill.highlight && (
                            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-cyber-cyan" />
                          )}
                          {skill.name}
                        </span>
                        <span className="shrink-0 text-[10px] font-mono text-cyber-purple text-right">
                          {skill.level}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-400 mt-1 leading-snug">
                        {skill.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Pill di conclusione */}
              <div className="mt-6 pt-4 border-t border-slate-800/60 flex items-center justify-between text-[11px] font-mono text-slate-500">
                <span className="flex items-center gap-1">
                  <Sparkles className="h-3 w-3 text-cyber-cyan" /> Alta resa
                </span>
                <span>Verified</span>
              </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
