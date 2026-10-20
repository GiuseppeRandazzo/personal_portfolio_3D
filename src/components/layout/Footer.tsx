import React from "react";
import { Github, Linkedin, Mail, MapPin, Radio, Terminal } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolioData";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-800/80 bg-[#04060d] text-slate-400 py-12 relative overflow-hidden">
      {/* Glow decorativo sottostante */}
      <div className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 h-32 w-96 rounded-full bg-gradient-to-t from-cyber-cyan/10 to-transparent blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center pb-8 border-b border-slate-800/60">
          {/* Colonna 1: Bio / Tagline */}
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Terminal className="h-4 w-4 text-cyber-cyan" />
              <span className="font-bold text-white tracking-wide">
                {PERSONAL_INFO.name}
              </span>
            </div>
            <p className="text-xs text-slate-400 font-mono">
              &quot;{PERSONAL_INFO.tagline}&quot;
            </p>
            <div className="flex items-center gap-1.5 text-xs text-slate-500">
              <MapPin className="h-3.5 w-3.5 text-cyber-purple" />
              <span>{PERSONAL_INFO.location}</span>
            </div>
          </div>

          {/* Colonna 2: Stato dell'ecosistema */}
          <div className="flex flex-col items-start md:items-center justify-center space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-slate-800 bg-slate-900/60 text-xs font-mono">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span className="text-slate-300">Stato Sistema: Operativo</span>
            </div>
            <p className="text-[11px] text-slate-500 text-center font-mono">
              Next.js 14 • R3F Three.js • Groq Llama 3 • Supabase
            </p>
          </div>

          {/* Colonna 3: Social & Contatti */}
          <div className="flex flex-col items-start md:items-end space-y-3">
            <div className="flex items-center gap-2">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="p-2.5 rounded-xl border border-slate-800 bg-slate-900/80 text-slate-300 hover:text-cyber-cyan hover:border-cyber-cyan/50 hover:bg-slate-800 transition-all">
                <Github className="h-4 w-4" />
              </a>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="p-2.5 rounded-xl border border-slate-800 bg-slate-900/80 text-slate-300 hover:text-cyber-cyan hover:border-cyber-cyan/50 hover:bg-slate-800 transition-all">
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                aria-label="Email"
                className="p-2.5 rounded-xl border border-slate-800 bg-slate-900/80 text-slate-300 hover:text-cyber-cyan hover:border-cyber-cyan/50 hover:bg-slate-800 transition-all">
                <Mail className="h-4 w-4" />
              </a>
            </div>
            <span className="text-xs text-slate-500 font-mono">
              {PERSONAL_INFO.availability}
            </span>
          </div>
        </div>

        {/* Riga inferiore Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>
            © {currentYear} {PERSONAL_INFO.name}. Tutti i diritti riservati.
          </p>
          <p className="font-mono text-[11px]">
            Costruito con Next.js App Router & WebGL 3D • Pronto per Vercel
          </p>
        </div>
      </div>
    </footer>
  );
}
