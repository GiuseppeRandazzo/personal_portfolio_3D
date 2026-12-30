"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Github, FolderGit2, Zap } from "lucide-react";
import TiltCard from "@/components/ui/TiltCard";
import TechBadge from "@/components/ui/TechBadge";
import { PROJECTS, Project } from "@/data/portfolioData";

type FilterType = "all" | "ai" | "3d" | "fullstack";

export default function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<FilterType>("all");

  const filterTabs: { id: FilterType; label: string }[] = [
    { id: "all", label: "Tutti i Progetti" },
    { id: "ai", label: "AI & Next.js" },
    { id: "3d", label: "3D & WebGL" },
    { id: "fullstack", label: "Full-Stack & Supabase" },
  ];

  const isSingleProject = PROJECTS.length === 1;
  const filteredProjects =
    isSingleProject || activeFilter === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter);

  return (
    <section id="projects" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Intestazione Sezione */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyber-cyan/30 bg-cyber-cyan/10 text-xs font-mono text-cyber-cyan">
            <FolderGit2 className="h-3.5 w-3.5" />
            <span>Showcase Selezionato</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            {isSingleProject ? (
              <>
                Progetto{" "}
                <span className="bg-gradient-to-r from-cyber-cyan via-blue-400 to-cyber-purple bg-clip-text text-transparent">
                  3D in Evidenza
                </span>
              </>
            ) : (
              <>
                Progetti{" "}
                <span className="bg-gradient-to-r from-cyber-cyan via-blue-400 to-cyber-purple bg-clip-text text-transparent">
                  3D, AI & Full-Stack
                </span>
              </>
            )}
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            {isSingleProject ? "La card è dotata" : "Ogni card è dotata"} di fisica d&apos;inclinazione{" "}
            <strong className="text-cyber-cyan">3D Tilt</strong> interattiva.
            Passa il cursore per esplorare l&apos;esperienza live e il codice sorgente su GitHub.
          </p>
        </div>

        {/* Tab di Filtraggio (mostrati quando ci sono più progetti) */}
        {!isSingleProject && (
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-12">
            {filterTabs.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`relative px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                    isActive
                      ? "text-slate-950 font-bold bg-cyber-cyan shadow-[0_0_20px_rgba(0,245,255,0.4)]"
                      : "text-slate-300 bg-slate-900/70 border border-slate-800 hover:border-slate-700 hover:text-white"
                  }`}>
                  {tab.label}
                </button>
              );
            })}
          </div>
        )}

        {/* Griglia dei Progetti con Effetto Tilt 3D */}
        <div
          className={
            isSingleProject
              ? "max-w-3xl mx-auto"
              : "grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8"
          }>
          <AnimatePresence initial={false}>
            {filteredProjects.map((project: Project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}>
                <TiltCard
                  tiltIntensity={12}
                  className="h-full border border-slate-800/90 bg-[#0a0f1e]/85 backdrop-blur-md p-6 sm:p-7 shadow-xl hover:border-cyber-cyan/50 transition-all flex flex-col justify-between group">
                  <div className="space-y-4">
                    {/* Header Card: Categoria e Badge Metrico */}
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-mono uppercase tracking-wider text-cyber-purple font-semibold">
                        {project.categoryLabel}
                      </span>
                      <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border border-emerald-500/30 bg-emerald-950/20 text-[11px] font-mono text-emerald-400">
                        <Zap className="h-3 w-3" />
                        {project.metrics}
                      </div>
                    </div>

                    {/* Titolo e Tagline */}
                    <div>
                      <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-cyber-cyan transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-400 font-mono mt-1">
                        {project.tagline}
                      </p>
                    </div>

                    {/* Descrizione Completa */}
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {project.description}
                    </p>

                    {/* Badge Tecnologie Utilizzate */}
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {project.tags.map((tag) => (
                        <TechBadge
                          key={tag}
                          name={tag}
                          variant={
                            tag.includes("Three") || tag.includes("3D")
                              ? "cyan"
                              : tag.includes("AI") || tag.includes("Llama")
                                ? "purple"
                                : "default"
                          }
                        />
                      ))}
                    </div>
                  </div>

                  {/* Footer Card: Link GitHub e Demo */}
                  <div className="mt-6 pt-5 border-t border-slate-800/80 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-700 bg-slate-800/80 text-xs text-slate-300 hover:text-white hover:border-slate-500 transition-colors">
                          <Github className="h-3.5 w-3.5" />
                          <span>Codice GitHub</span>
                        </a>
                      )}
                      {project.demoUrl && (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyber-cyan/10 border border-cyber-cyan/30 text-xs text-cyber-cyan hover:bg-cyber-cyan/20 transition-colors">
                          <ExternalLink className="h-3.5 w-3.5" />
                          <span>Apri Demo Live</span>
                        </a>
                      )}
                    </div>

                    <span className="text-[11px] font-mono text-slate-500">
                      Tilt 3D Active
                    </span>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
