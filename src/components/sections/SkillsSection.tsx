'use client';

import React from 'react';
import { motion } from 'framer-motion';
import {
  Code,
  Database,
  Cpu,
  Mic2,
  Sparkles,
  Layers,
} from 'lucide-react';
import { SKILL_CATEGORIES } from '@/data/portfolioData';
import { soundManager } from '@/lib/soundEffects';

export default function SkillsSection() {
  const categoryIcons = [
    <Code key="fe" className="h-5 w-5 text-cyber-cyan" />,
    <Database key="be" className="h-5 w-5 text-cyber-purple" />,
    <Cpu key="ai" className="h-5 w-5 text-emerald-400" />,
    <Mic2 key="voice" className="h-5 w-5 text-amber-400" />,
  ];

  const getProgressPercent = (level: string) => {
    if (level.includes('Esperto') || level.includes('Professionale')) return '98%';
    if (level.includes('Avanzato')) return '92%';
    return '84%';
  };

  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      <div className="pointer-events-none absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-cyber-purple/10 blur-[140px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Intestazione Sezione */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-cyber-cyan/30 bg-cyber-cyan/10 text-xs font-mono text-cyber-cyan">
            <Layers className="h-3.5 w-3.5" />
            <span>MATRICE DELLE COMPETENZE</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Padronanza <span className="bg-gradient-to-r from-cyber-cyan via-purple-300 to-amber-300 bg-clip-text text-transparent">Tecnica & Vocale</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Dalla reattività dell&apos;App Router di Next.js e dei calcoli vettoriali in Three.js, alla dizione professionale per una sinergia impeccabile con team e stakeholder.
          </p>
        </div>

        {/* Griglia a 4 Colonne per Categoria */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SKILL_CATEGORIES.map((cat, idx) => (
            <motion.div
              key={cat.category}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              onMouseEnter={() => soundManager.playHover()}
              className="rounded-3xl border border-slate-800/90 bg-[#070b18]/90 p-6 backdrop-blur-xl hover:border-cyber-cyan/50 transition-all flex flex-col justify-between group shadow-xl"
            >
              <div>
                {/* Header Categoria */}
                <div className="flex items-center gap-3 mb-4 pb-3 border-b border-slate-800/80">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-slate-900 border border-slate-700/80 group-hover:border-cyber-cyan/50 transition-colors shadow-inner">
                    {categoryIcons[idx % categoryIcons.length]}
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-slate-500 uppercase">
                      MODULO 0{idx + 1}
                    </span>
                    <h3 className="font-bold text-sm sm:text-base text-white group-hover:text-cyber-cyan transition-colors leading-snug">
                      {cat.category}
                    </h3>
                  </div>
                </div>

                <p className="text-xs text-slate-400 leading-relaxed mb-5">
                  {cat.description}
                </p>

                {/* Lista Competenze con Barra di Padronanza */}
                <div className="space-y-3">
                  {cat.skills.map((skill) => {
                    const widthPct = getProgressPercent(skill.level);
                    return (
                      <div
                        key={skill.name}
                        className="rounded-2xl border border-slate-800/90 bg-slate-950/60 p-3.5 hover:border-slate-700 transition-colors"
                      >
                        <div className="flex items-center justify-between text-xs font-bold text-slate-100">
                          <span className="flex items-center gap-1.5">
                            {skill.highlight && (
                              <span className="h-1.5 w-1.5 rounded-full bg-cyber-cyan shadow-[0_0_8px_#00f5ff]" />
                            )}
                            {skill.name}
                          </span>
                          <span className="text-[10px] font-mono text-cyber-cyan">
                            {skill.level}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-400 mt-1 leading-snug">
                          {skill.description}
                        </p>

                        {/* Barra di Progresso Animata */}
                        <div className="mt-2.5 h-1 w-full rounded-full bg-slate-800 overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: widthPct }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, delay: 0.2, ease: 'easeOut' }}
                            className={`h-full rounded-full ${
                              idx === 3
                                ? 'bg-gradient-to-r from-amber-400 to-cyber-purple'
                                : 'bg-gradient-to-r from-cyber-cyan to-cyber-purple'
                            }`}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-800/70 flex items-center justify-between text-[11px] font-mono text-slate-500">
                <span className="flex items-center gap-1 text-slate-400">
                  <Sparkles className="h-3 w-3 text-cyber-cyan" /> Production Ready
                </span>
                <span className="text-emerald-400">● Active</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
