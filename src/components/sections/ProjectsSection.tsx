'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ExternalLink,
  Github,
  FolderGit2,
  Zap,
  Layers,
  X,
  CheckCircle2,
  Cpu,
  Sparkles,
} from 'lucide-react';
import TiltCard from '@/components/ui/TiltCard';
import TechBadge from '@/components/ui/TechBadge';
import { PROJECTS, Project } from '@/data/portfolioData';
import { soundManager } from '@/lib/soundEffects';

type FilterType = 'all' | 'ai' | '3d' | 'fullstack';

export default function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<FilterType>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filterTabs: { id: FilterType; label: string }[] = [
    { id: 'all', label: 'Tutti i Progetti' },
    { id: 'ai', label: 'AI & Next.js' },
    { id: '3d', label: '3D & WebGL' },
    { id: 'fullstack', label: 'Full-Stack & Supabase' },
  ];

  const filteredProjects =
    activeFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter);

  return (
    <section id="projects" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Intestazione Sezione */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-cyber-cyan/30 bg-cyber-cyan/10 text-xs font-mono text-cyber-cyan">
            <FolderGit2 className="h-3.5 w-3.5" />
            <span>SHOWCASE INTERATTIVO 3D</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Architetture <span className="bg-gradient-to-r from-cyber-cyan via-sky-300 to-cyber-purple bg-clip-text text-transparent">AI, WebGL & Full-Stack</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Muovi il cursore sulle card per attivare la fisica prospettica <strong className="text-cyber-cyan">3D Tilt</strong> o clicca su <strong className="text-white">&ldquo;Ispeziona Architettura&rdquo;</strong> per approfondire le scelte ingegneristiche.
          </p>
        </div>

        {/* Tab di Filtraggio con Pillola Animata Framer Motion */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          <div className="inline-flex flex-wrap items-center justify-center gap-1.5 rounded-2xl border border-slate-800 bg-slate-950/80 p-1.5 backdrop-blur-md">
            {filterTabs.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setActiveFilter(tab.id);
                    soundManager.playClick();
                  }}
                  onMouseEnter={() => soundManager.playHover()}
                  className={`relative px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors ${
                    isActive ? 'text-slate-950 font-bold' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="projects-filter-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-cyber-cyan to-sky-400 shadow-[0_0_20px_rgba(0,245,255,0.4)] -z-10"
                    />
                  )}
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Griglia dei Progetti con Effetto Tilt 3D e Header Terminale */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-7 lg:gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project: Project, index: number) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.92, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.92, y: -10 }}
                transition={{ duration: 0.35, delay: index * 0.05 }}
              >
                <TiltCard
                  tiltIntensity={11}
                  className="h-full border border-slate-800/90 bg-[#070b19]/90 backdrop-blur-xl overflow-hidden shadow-2xl hover:border-cyber-cyan/50 transition-all flex flex-col justify-between group"
                >
                  {/* Barra Finestra Stile Terminale Cyber */}
                  <div className="flex items-center justify-between px-5 py-3 border-b border-slate-800/80 bg-slate-950/70">
                    <div className="flex items-center gap-2">
                      <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                      <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                      <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                      <span className="ml-2 text-[11px] font-mono text-slate-400">
                        ~/giuseppe/{project.id}.tsx
                      </span>
                    </div>
                    <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full border border-emerald-500/30 bg-emerald-950/30 text-[10px] font-mono text-emerald-400">
                      <Zap className="h-3 w-3" />
                      {project.metrics}
                    </div>
                  </div>

                  {/* Corpo Card */}
                  <div className="p-6 sm:p-7 space-y-4 flex-1 flex flex-col justify-between">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-mono uppercase tracking-widest text-cyber-purple font-bold">
                          {project.categoryLabel}
                        </span>
                        <span className="text-[10px] font-mono text-slate-500 group-hover:text-cyber-cyan transition-colors">
                          3D TILT ACTIVE
                        </span>
                      </div>

                      <div>
                        <h3 className="text-xl sm:text-2xl font-extrabold text-white group-hover:text-cyber-cyan transition-colors">
                          {project.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-sky-200/80 font-mono mt-1">
                          {project.tagline}
                        </p>
                      </div>

                      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                        {project.description}
                      </p>

                      {/* Badge Tecnologie */}
                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {project.tags.map((tag) => (
                          <TechBadge
                            key={tag}
                            name={tag}
                            variant={
                              tag.includes('Three') || tag.includes('3D')
                                ? 'cyan'
                                : tag.includes('AI') || tag.includes('Llama')
                                ? 'purple'
                                : 'default'
                            }
                          />
                        ))}
                      </div>
                    </div>

                    {/* Azioni Card */}
                    <div className="mt-6 pt-5 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => soundManager.playClick()}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-700 bg-slate-900/90 text-xs text-slate-300 hover:text-white hover:border-slate-500 transition-colors"
                          >
                            <Github className="h-3.5 w-3.5" />
                            <span>GitHub</span>
                          </a>
                        )}
                        {project.demoUrl && (
                          <a
                            href={project.demoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => soundManager.playClick()}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-cyber-cyan/10 border border-cyber-cyan/30 text-xs text-cyber-cyan hover:bg-cyber-cyan/20 transition-colors"
                          >
                            <ExternalLink className="h-3.5 w-3.5" />
                            <span>Live Demo</span>
                          </a>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          setSelectedProject(project);
                          soundManager.playClick();
                        }}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-cyber-purple/15 border border-cyber-purple/40 text-xs font-semibold text-cyber-purple hover:bg-cyber-purple hover:text-white transition-all"
                      >
                        <Layers className="h-3.5 w-3.5" />
                        <span>Ispeziona Architettura</span>
                      </button>
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Modal di Approfondimento Architetturale */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl rounded-3xl border border-cyber-cyan/40 bg-[#070b19] p-6 sm:p-8 shadow-[0_25px_80px_rgba(0,245,255,0.25)] space-y-6"
            >
              <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-4">
                <div>
                  <span className="text-xs font-mono uppercase text-cyber-cyan flex items-center gap-1.5">
                    <Cpu className="h-3.5 w-3.5" /> ARCHITETTURA DI SISTEMA // {selectedProject.categoryLabel}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-black text-white mt-1">
                    {selectedProject.title}
                  </h3>
                  <p className="text-xs sm:text-sm font-mono text-slate-400 mt-0.5">
                    {selectedProject.tagline}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="p-2 rounded-xl border border-slate-800 bg-slate-900 text-slate-400 hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="space-y-4 text-sm text-slate-300 leading-relaxed">
                <p>{selectedProject.description}</p>

                <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4 space-y-2.5">
                  <div className="text-xs font-mono text-cyber-purple uppercase font-semibold flex items-center gap-1.5">
                    <Sparkles className="h-3.5 w-3.5" /> Punti di Forza Ingegneristici
                  </div>
                  <ul className="space-y-2 text-xs sm:text-sm">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                      <span>Prestazioni certificate: <strong>{selectedProject.metrics}</strong></span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-cyber-cyan shrink-0" />
                      <span>Componentizzazione modulare con TypeScript strict mode</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-cyber-purple shrink-0" />
                      <span>UX progettata per accessibilità, chiarezza comunicativa e fluidità 60fps</span>
                    </li>
                  </ul>
                </div>

                <div>
                  <div className="text-xs font-mono text-slate-400 mb-2">STACK COMPLETO:</div>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tags.map((t) => (
                      <TechBadge key={t} name={t} variant="cyan" />
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800 flex items-center justify-end gap-3">
                {selectedProject.githubUrl && (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-700 bg-slate-900 text-xs font-semibold text-white hover:border-cyber-cyan"
                  >
                    <Github className="h-4 w-4" /> Esplora Repository
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="px-5 py-2.5 rounded-xl bg-cyber-cyan text-slate-950 font-bold text-xs"
                >
                  Chiudi Ispezione
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
