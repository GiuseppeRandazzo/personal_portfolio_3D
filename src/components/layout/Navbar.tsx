'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Github,
  Linkedin,
  Menu,
  X,
  Terminal,
  Volume2,
  VolumeX,
  Clock,
} from 'lucide-react';
import { PERSONAL_INFO } from '@/data/portfolioData';
import { soundManager } from '@/lib/soundEffects';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [palermoTime, setPalermoTime] = useState<string>('');
  const [activeNav, setActiveNav] = useState('#hero');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Orologio in tempo reale sul fuso orario di Palermo (Europe/Rome)
  useEffect(() => {
    const updateClock = () => {
      try {
        const now = new Date();
        const timeStr = now.toLocaleTimeString('it-IT', {
          timeZone: 'Europe/Rome',
          hour: '2-digit',
          minute: '2-digit',
        });
        setPalermoTime(timeStr);
      } catch {
        setPalermoTime('12:00');
      }
    };
    updateClock();
    const timer = setInterval(updateClock, 30000);
    return () => clearInterval(timer);
  }, []);

  // Sincronizzazione con il SoundController
  useEffect(() => {
    return soundManager.subscribe((enabled) => {
      setSoundEnabled(enabled);
    });
  }, []);

  const handleToggleSound = () => {
    soundManager.toggle();
  };

  const navLinks = [
    { name: 'Home', href: '#hero' },
    { name: 'Codice & Voce', href: '#about' },
    { name: 'Progetti 3D', href: '#projects' },
    { name: 'Stack', href: '#skills' },
    { name: 'Contatti', href: '#contact' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-40 px-3 sm:px-6 pt-3 sm:pt-4 transition-all duration-300 pointer-events-none">
      <div
        className={`max-w-7xl mx-auto pointer-events-auto rounded-2xl transition-all duration-500 ${
          scrolled
            ? 'bg-[#050814]/85 backdrop-blur-2xl border border-slate-800/90 shadow-[0_12px_40px_rgba(0,0,0,0.65)] px-4 sm:px-6 py-2.5'
            : 'bg-[#050814]/40 backdrop-blur-md border border-white/[0.06] px-4 sm:px-6 py-3.5'
        }`}
      >
        <div className="flex items-center justify-between">
          {/* Logo Brand + Orologio Palermo */}
          <div className="flex items-center gap-4">
            <Link
              href="#hero"
              onClick={() => {
                setActiveNav('#hero');
                soundManager.playClick();
              }}
              className="flex items-center gap-2.5 group"
            >
              <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-cyber-cyan/20 via-slate-900 to-cyber-purple/20 border border-cyber-cyan/40 group-hover:border-cyber-cyan transition-all shadow-[0_0_15px_rgba(0,245,255,0.15)]">
                <Terminal className="h-5 w-5 text-cyber-cyan transition-transform group-hover:scale-110" />
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-sm sm:text-base tracking-tight text-white flex items-center gap-1.5">
                  G. Randazzo
                  <span className="h-1.5 w-1.5 rounded-full bg-cyber-cyan animate-pulse" />
                </span>
                <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                  3D • AI • Voice Dev
                </span>
              </div>
            </Link>

            {palermoTime && (
              <div className="hidden xl:flex items-center gap-1.5 pl-3 border-l border-slate-800 text-[11px] font-mono text-slate-400">
                <Clock className="h-3 w-3 text-cyber-purple" />
                <span>PMO {palermoTime}</span>
              </div>
            )}
          </div>

          {/* Navigazione Centrale a Pillola */}
          <nav className="hidden md:flex items-center gap-1 rounded-xl bg-slate-950/70 p-1 border border-slate-800/80">
            {navLinks.map((link) => {
              const isActive = activeNav === link.href;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => {
                    setActiveNav(link.href);
                    soundManager.playClick();
                  }}
                  onMouseEnter={() => soundManager.playHover()}
                  className={`relative px-3.5 py-1.5 text-xs font-medium transition-colors rounded-lg ${
                    isActive ? 'text-slate-950 font-semibold' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="navbar-active-pill"
                      transition={{ type: 'spring', stiffness: 350, damping: 28 }}
                      className="absolute inset-0 rounded-lg bg-gradient-to-r from-cyber-cyan to-sky-400 shadow-[0_0_15px_rgba(0,245,255,0.35)] -z-10"
                    />
                  )}
                  {link.name}
                </a>
              );
            })}
          </nav>

          {/* Azioni Destra: Sound Toggle, Social & CTA */}
          <div className="hidden md:flex items-center gap-2.5">
            {/* Interruttore Effetti Sonori Web Audio */}
            <button
              type="button"
              onClick={handleToggleSound}
              title={soundEnabled ? 'Disattiva feedback sonoro UI' : 'Attiva feedback sonoro UI'}
              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border text-xs font-mono transition-all ${
                soundEnabled
                  ? 'border-cyber-cyan/50 bg-cyber-cyan/15 text-cyber-cyan shadow-[0_0_15px_rgba(0,245,255,0.2)]'
                  : 'border-slate-800 bg-slate-900/70 text-slate-400 hover:text-white hover:border-slate-700'
              }`}
            >
              {soundEnabled ? (
                <>
                  <Volume2 className="h-3.5 w-3.5 animate-pulse" />
                  <span className="hidden lg:inline text-[10px]">SFX ON</span>
                </>
              ) : (
                <>
                  <VolumeX className="h-3.5 w-3.5" />
                  <span className="hidden lg:inline text-[10px]">SFX</span>
                </>
              )}
            </button>

            <div className="flex items-center gap-1 border-l border-slate-800/80 pl-2">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                onMouseEnter={() => soundManager.playHover()}
                className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800/70 transition-colors"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                onMouseEnter={() => soundManager.playHover()}
                className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800/70 transition-colors"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            </div>

            <a
              href="#contact"
              onClick={() => soundManager.playClick()}
              onMouseEnter={() => soundManager.playHover()}
              className="relative inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-slate-950 rounded-xl bg-gradient-to-r from-cyber-cyan via-sky-400 to-cyber-purple hover:brightness-110 shadow-[0_0_20px_rgba(0,245,255,0.3)] transition-all"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-slate-950 animate-ping" />
              Assumimi / Parliamo
            </a>
          </div>

          {/* Pulsanti Mobile */}
          <div className="md:hidden flex items-center gap-2">
            <button
              type="button"
              onClick={handleToggleSound}
              aria-label="Toggle Sound"
              className={`p-2 rounded-lg border ${
                soundEnabled
                  ? 'border-cyber-cyan/50 bg-cyber-cyan/15 text-cyber-cyan'
                  : 'border-slate-800 bg-slate-900 text-slate-400'
              }`}
            >
              {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-300 hover:text-white bg-slate-900 border border-slate-800"
              aria-label="Apri menu"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Menu Mobile Espandibile */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden mt-3 pt-3 border-t border-slate-800/80 space-y-2"
            >
              <div className="flex flex-col space-y-1">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => {
                      setActiveNav(link.href);
                      setMobileMenuOpen(false);
                    }}
                    className="px-3 py-2 text-sm font-medium text-slate-200 hover:text-cyber-cyan hover:bg-slate-800/50 rounded-lg transition-colors"
                  >
                    {link.name}
                  </a>
                ))}
              </div>

              <div className="pt-2 border-t border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <a
                    href={PERSONAL_INFO.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg text-slate-300 bg-slate-800/70"
                  >
                    <Github className="h-4 w-4" />
                  </a>
                  <a
                    href={PERSONAL_INFO.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg text-slate-300 bg-slate-800/70"
                  >
                    <Linkedin className="h-4 w-4" />
                  </a>
                </div>
                <a
                  href="#contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-4 py-1.5 rounded-lg bg-cyber-cyan text-slate-950 font-bold text-xs"
                >
                  Contattami
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
