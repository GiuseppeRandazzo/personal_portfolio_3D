"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Send,
  CheckCircle,
  AlertCircle,
  MapPin,
  Linkedin,
  Github,
  Clock,
  Sparkles,
  Database,
} from "lucide-react";
import TiltCard from "@/components/ui/TiltCard";
import { PERSONAL_INFO } from "@/data/portfolioData";
import { sendContactMessage } from "@/lib/supabaseClient";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [statusMessage, setStatusMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.message.trim()
    ) {
      setStatus("error");
      setStatusMessage("Per favore compila tutti i campi richiesti.");
      return;
    }

    // Validazione email di base
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email.trim())) {
      setStatus("error");
      setStatusMessage("Inserisci un indirizzo email valido.");
      return;
    }

    setStatus("loading");
    setStatusMessage("");

    try {
      const result = await sendContactMessage({
        name: formData.name,
        email: formData.email,
        message: formData.message,
      });

      if (result.error) {
        throw new Error(
          result.error.message || "Errore nel salvataggio su Supabase",
        );
      }

      setStatus("success");
      setStatusMessage(
        result.isMock
          ? "Messaggio inviato in modalità simulata! (Per il salvataggio reale su PostgreSQL, configura le variabili Supabase)"
          : "Messaggio salvato con successo su Supabase! Ti risponderò al più presto.",
      );

      // Reset form
      setFormData({ name: "", email: "", message: "" });
    } catch (err: unknown) {
      console.error("Errore invio messaggio:", err);
      setStatus("error");
      setStatusMessage(
        err instanceof Error
          ? err.message
          : "Si è verificato un errore durante l’invio. Puoi contattarmi direttamente via email.",
      );
    }
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      {/* Glow ambientale */}
      <div className="pointer-events-none absolute -bottom-32 right-1/4 h-96 w-96 rounded-full bg-cyber-cyan/10 blur-[130px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Intestazione Sezione */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyber-cyan/30 bg-cyber-cyan/10 text-xs font-mono text-cyber-cyan">
            <Mail className="h-3.5 w-3.5" />
            <span>Mettiti in Contatto</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Iniziamo una{" "}
            <span className="bg-gradient-to-r from-cyber-cyan to-cyber-purple bg-clip-text text-transparent">
              Nuova Conversazione
            </span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Sei un recruiter, un engineering lead o hai un progetto ambizioso?
            Scrivimi per approfondire una collaborazione o concordare un
            colloquio tecnico.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Colonna Sinistra: Informazioni e Dettagli */}
          <motion.div
            initial={{ opacity: 0.92, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 space-y-6">
            <TiltCard
              disableTilt
              glareColor="rgba(0, 245, 255, 0.12)"
              className="rounded-3xl border border-slate-800 bg-slate-900/60 p-7 backdrop-blur-md space-y-6 hover:border-cyber-cyan/35 transition-colors">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <span>Canali Diretti</span>
                <Sparkles className="h-4 w-4 text-cyber-cyan" />
              </h3>

              <div className="space-y-4">
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="flex items-center gap-3.5 p-3.5 rounded-xl border border-slate-800 bg-slate-950/60 hover:border-cyber-cyan/40 hover:bg-slate-800/40 transition-colors group">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-cyber-cyan/10 text-cyber-cyan">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-mono text-slate-400">
                      Email Ufficiale
                    </span>
                    <p className="text-sm font-semibold text-white group-hover:text-cyber-cyan transition-colors">
                      {PERSONAL_INFO.email}
                    </p>
                  </div>
                </a>

                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 p-3.5 rounded-xl border border-slate-800 bg-slate-950/60 hover:border-cyber-purple/40 hover:bg-slate-800/40 transition-colors group">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-cyber-purple/10 text-cyber-purple">
                    <Linkedin className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-mono text-slate-400">
                      LinkedIn Network
                    </span>
                    <p className="text-sm font-semibold text-white group-hover:text-cyber-purple transition-colors">
                      linkedin.com/in/randazzo-giuseppe
                    </p>
                  </div>
                </a>

                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 p-3.5 rounded-xl border border-slate-800 bg-slate-950/60 hover:border-slate-700 hover:bg-slate-800/40 transition-colors group">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-800 text-slate-300">
                    <Github className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-mono text-slate-400">
                      GitHub Repository
                    </span>
                    <p className="text-sm font-semibold text-white group-hover:text-white transition-colors">
                      github.com/GiuseppeRandazzo
                    </p>
                  </div>
                </a>
              </div>

              {/* Dettagli operativi */}
              <div className="pt-4 border-t border-slate-800/80 space-y-3">
                <div className="flex items-center gap-2.5 text-xs text-slate-300">
                  <MapPin className="h-4 w-4 text-cyber-cyan" />
                  <span>{PERSONAL_INFO.location}</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs text-slate-300">
                  <Clock className="h-4 w-4 text-emerald-400" />
                  <span>Tempo medio di risposta: entro 24 ore</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs text-slate-300">
                  <Database className="h-4 w-4 text-cyber-purple" />
                  <span>
                    Messaggi archiviati in sicurezza su PostgreSQL Supabase
                  </span>
                </div>
              </div>
            </TiltCard>
          </motion.div>

          {/* Colonna Destra: Form di Contatto Supabase */}
          <motion.div
            initial={{ opacity: 0.92, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7">
            <TiltCard
              disableTilt
              glareColor="rgba(139, 92, 246, 0.12)"
              className="rounded-3xl border border-slate-800 bg-slate-900/60 backdrop-blur-md shadow-2xl hover:border-cyber-purple/35 transition-colors">
              <form
                onSubmit={handleSubmit}
                className="relative z-10 p-7 sm:p-8 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="name"
                    className="text-xs font-mono text-slate-300">
                    Nome e Cognome *
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    placeholder="Mario Rossi"
                    className="w-full rounded-xl border border-slate-700 bg-slate-950/70 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-cyber-cyan focus:outline-none focus:ring-1 focus:ring-cyber-cyan transition-colors"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="email"
                    className="text-xs font-mono text-slate-300">
                    Indirizzo Email *
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    placeholder="mario.rossi@azienda.it"
                    className="w-full rounded-xl border border-slate-700 bg-slate-950/70 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-cyber-cyan focus:outline-none focus:ring-1 focus:ring-cyber-cyan transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="message"
                  className="text-xs font-mono text-slate-300">
                  Messaggio o Opportunità di Lavoro *
                </label>
                <textarea
                  id="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  placeholder="Descrivi la posizione aperta, il progetto o la proposta..."
                  className="w-full rounded-xl border border-slate-700 bg-slate-950/70 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-cyber-cyan focus:outline-none focus:ring-1 focus:ring-cyber-cyan transition-colors resize-none"
                />
              </div>

              {/* Feedback Alert */}
              {status === "success" && (
                <div className="flex items-start gap-2.5 p-3.5 rounded-xl border border-emerald-500/40 bg-emerald-950/30 text-emerald-300 text-xs leading-relaxed">
                  <CheckCircle className="h-4 w-4 shrink-0 mt-0.5 text-emerald-400" />
                  <div>{statusMessage}</div>
                </div>
              )}

              {status === "error" && (
                <div className="flex items-start gap-2.5 p-3.5 rounded-xl border border-rose-500/40 bg-rose-950/30 text-rose-300 text-xs leading-relaxed">
                  <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-rose-400" />
                  <div>{statusMessage}</div>
                </div>
              )}

              {/* Bottone di Invio */}
              <button
                type="submit"
                disabled={status === "loading"}
                className="w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-gradient-to-r from-cyber-cyan via-blue-500 to-cyber-purple text-slate-950 font-bold text-sm hover:brightness-110 shadow-[0_0_20px_rgba(0,245,255,0.3)] disabled:opacity-50 disabled:cursor-not-allowed transition-all">
                {status === "loading" ? (
                  <>
                    <span className="h-4 w-4 rounded-full border-2 border-slate-950 border-t-transparent animate-spin" />
                    <span>Salvataggio su Supabase...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    <span>Invia Messaggio Diretto</span>
                  </>
                )}
              </button>

              <div className="flex items-center justify-between text-[11px] font-mono text-slate-500 pt-1">
                <span>🔒 Dati protetti da Supabase RLS</span>
                <span>Spam-free & riservatezza garantita</span>
              </div>
              </form>
            </TiltCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
