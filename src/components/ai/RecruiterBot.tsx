"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MessageSquare,
  X,
  Send,
  Sparkles,
  Bot,
  User,
  RotateCcw,
  Zap,
} from "lucide-react";
import { QUICK_PROMPTS } from "@/data/portfolioData";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}

function isSafeUrl(url: string): boolean {
  return (
    url.startsWith("https://") ||
    url.startsWith("http://") ||
    url.startsWith("mailto:")
  );
}

/**
 * Renderizza in sicurezza un sottoinsieme di Markdown (**grassetto**, `codice`, [link](url))
 * senza dipendenze esterne né dangerouslySetInnerHTML.
 */
function renderMessageContent(content: string, isUser: boolean): React.ReactNode {
  const tokenRegex =
    /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\(([^)\s]+)\))/g;
  const parts: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = tokenRegex.exec(content)) !== null) {
    if (match.index > lastIndex) {
      parts.push(content.slice(lastIndex, match.index));
    }

    const token = match[0];
    const key = `md-${match.index}`;

    if (token.startsWith("**") && token.endsWith("**")) {
      parts.push(
        <strong
          key={key}
          className={isUser ? "font-semibold" : "font-semibold text-white"}>
          {token.slice(2, -2)}
        </strong>,
      );
    } else if (token.startsWith("`") && token.endsWith("`")) {
      parts.push(
        <code
          key={key}
          className={
            isUser
              ? "rounded bg-white/15 px-1 py-0.5 font-mono text-[0.85em]"
              : "rounded bg-slate-900/90 px-1 py-0.5 font-mono text-[0.85em] text-cyber-cyan"
          }>
          {token.slice(1, -1)}
        </code>,
      );
    } else if (token.startsWith("[")) {
      const closeBracket = token.indexOf("](");
      const label = token.slice(1, closeBracket);
      const url = match[2];
      if (url && isSafeUrl(url)) {
        parts.push(
          <a
            key={key}
            href={url}
            target={url.startsWith("mailto:") ? undefined : "_blank"}
            rel={url.startsWith("mailto:") ? undefined : "noopener noreferrer"}
            className="underline text-cyber-cyan hover:text-white transition-colors">
            {label}
          </a>,
        );
      } else {
        parts.push(label);
      }
    }

    lastIndex = match.index + token.length;
  }

  if (lastIndex < content.length) {
    parts.push(content.slice(lastIndex));
  }

  return parts;
}

export default function RecruiterBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [providerLabel, setProviderLabel] = useState("AI Assistant");
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      content:
        "Ciao! Sono **Ask Giuseppe AI**, l’assistente virtuale dedicato a recruiter e tech lead. Come posso aiutarti a conoscere meglio le competenze, i progetti e la disponibilità di Giuseppe?",
      timestamp: "Adesso",
    },
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleSendMessage = async (textToSend?: string) => {
    const messageContent = (textToSend || input).trim();
    if (!messageContent || isLoading) return;

    setHasInteracted(true);
    setInput("");

    const userMessage: Message = {
      id: "user-" + Date.now(),
      role: "user",
      content: messageContent,
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages, userMessage].map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });

      const data = await response.json();

      if (typeof data.provider === "string" && data.provider.trim()) {
        setProviderLabel(data.provider);
      }

      const assistantMessage: Message = {
        id: "assistant-" + Date.now(),
        role: "assistant",
        content:
          data.reply ||
          "Grazie per la domanda! Puoi contattare direttamente Giuseppe su LinkedIn o via email.",
        timestamp: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      console.error("Errore chiamata chat API:", error);
      const errorMessage: Message = {
        id: "error-" + Date.now(),
        role: "assistant",
        content:
          "Si è verificato un piccolo errore di rete. Puoi comunque contattare Giuseppe direttamente su LinkedIn (linkedin.com/in/randazzo-giuseppe)!",
        timestamp: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const resetChat = () => {
    setMessages([
      {
        id: "welcome-reset",
        role: "assistant",
        content:
          "Conversazione azzerata. Chiedimi pure qualsiasi informazione su Giuseppe!",
        timestamp: "Adesso",
      },
    ]);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {/* Finestra della Chat */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="mb-4 flex h-[min(560px,calc(100vh-7rem))] w-[92vw] max-w-[420px] flex-col rounded-2xl border border-cyber-cyan/30 bg-[#0b1021]/95 shadow-[0_20px_60px_-15px_rgba(0,245,255,0.25)] backdrop-blur-xl sm:w-[420px]">
            {/* Header del Bot */}
            <div className="flex items-center justify-between border-b border-slate-800/80 px-4 py-3 bg-gradient-to-r from-slate-900 via-surface-100 to-slate-900 rounded-t-2xl">
              <div className="flex items-center gap-3">
                <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-cyber-cyan/20 to-cyber-purple/20 border border-cyber-cyan/40">
                  <Bot className="h-5 w-5 text-cyber-cyan" />
                  <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-emerald-400 ring-2 ring-[#0b1021]" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <h3 className="font-semibold text-sm text-white">
                      Ask Giuseppe AI
                    </h3>
                    <span className="inline-flex items-center gap-0.5 rounded px-1.5 py-0.5 text-[10px] font-mono bg-cyber-cyan/10 text-cyber-cyan border border-cyber-cyan/20">
                      <Zap className="h-2.5 w-2.5" /> {providerLabel}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400">
                    Recruiter & Tech Assistant
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={resetChat}
                  title="Azzera chat"
                  className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white transition-colors">
                  <RotateCcw className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  title="Chiudi"
                  aria-label="Chiudi chat Ask Giuseppe AI"
                  className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white transition-colors">
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Area Messaggi */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3.5 text-sm">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex gap-2.5 ${
                    msg.role === "user" ? "justify-end" : "justify-start"
                  }`}>
                  {msg.role === "assistant" && (
                    <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-cyber-purple/20 border border-cyber-purple/40 text-cyber-purple mt-0.5">
                      <Sparkles className="h-3.5 w-3.5" />
                    </div>
                  )}

                  <div
                    className={`max-w-[82%] rounded-2xl px-3.5 py-2.5 leading-relaxed ${
                      msg.role === "user"
                        ? "bg-gradient-to-r from-cyber-cyan/90 to-blue-600 text-white shadow-md"
                        : "bg-slate-800/80 text-slate-200 border border-slate-700/60"
                    }`}>
                    <div className="whitespace-pre-wrap break-words">
                      {renderMessageContent(msg.content, msg.role === "user")}
                    </div>
                    <div
                      className={`text-[10px] mt-1 text-right font-mono ${
                        msg.role === "user"
                          ? "text-cyan-100/70"
                          : "text-slate-400"
                      }`}>
                      {msg.timestamp}
                    </div>
                  </div>

                  {msg.role === "user" && (
                    <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-cyber-cyan/20 border border-cyber-cyan/40 text-cyber-cyan mt-0.5">
                      <User className="h-3.5 w-3.5" />
                    </div>
                  )}
                </div>
              ))}

              {isLoading && (
                <div className="flex items-center gap-2 text-xs text-cyber-cyan animate-pulse pl-1">
                  <div className="h-2 w-2 rounded-full bg-cyber-cyan animate-bounce" />
                  <div className="h-2 w-2 rounded-full bg-cyber-cyan animate-bounce [animation-delay:0.2s]" />
                  <div className="h-2 w-2 rounded-full bg-cyber-cyan animate-bounce [animation-delay:0.4s]" />
                  <span className="text-slate-400 font-mono text-[11px] ml-1">
                    AI in elaborazione...
                  </span>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Action Chips */}
            <div className="px-3 pt-2 pb-1 border-t border-slate-800/60 bg-slate-900/40">
              <div className="text-[11px] font-mono text-slate-400 mb-1.5 flex items-center gap-1">
                <span>💡 Domande rapide per recruiter:</span>
              </div>
              <div className="flex gap-1.5 overflow-x-auto pb-1 no-scrollbar">
                {QUICK_PROMPTS.map((prompt, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleSendMessage(prompt)}
                    disabled={isLoading}
                    className="whitespace-nowrap rounded-full border border-slate-700 bg-slate-800/60 px-2.5 py-1 text-[11px] text-slate-300 transition-colors hover:border-cyber-cyan hover:text-cyber-cyan hover:bg-slate-800 disabled:opacity-50">
                    {prompt}
                  </button>
                ))}
              </div>
            </div>

            {/* Form di invio input */}
            <div className="p-3 border-t border-slate-800/80 bg-slate-950/70 rounded-b-2xl">
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Chiedimi di stack, disponibilità, progetti..."
                  disabled={isLoading}
                  className="flex-1 rounded-xl border border-slate-700 bg-slate-900/90 px-3.5 py-2 text-xs text-white placeholder-slate-500 focus:border-cyber-cyan focus:outline-none focus:ring-1 focus:ring-cyber-cyan transition-colors"
                />
                <button
                  type="button"
                  onClick={() => handleSendMessage()}
                  disabled={!input.trim() || isLoading}
                  aria-label="Invia messaggio"
                  className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-r from-cyber-cyan to-blue-500 text-slate-950 font-medium hover:brightness-110 disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-[0_0_15px_rgba(0,245,255,0.3)]">
                  <Send className="h-4 w-4 text-slate-950" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Action Button (Trigger) */}
      <motion.button
        type="button"
        aria-label={isOpen ? "Chiudi chat Ask Giuseppe AI" : "Apri chat Ask Giuseppe AI"}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen((prev) => !prev)}
        className="group relative flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-cyber-cyan via-blue-600 to-cyber-purple p-0.5 shadow-[0_0_25px_rgba(0,245,255,0.4)] transition-all hover:shadow-[0_0_35px_rgba(0,245,255,0.6)]">
        <div className="flex h-full w-full items-center justify-center rounded-[14px] bg-[#090e1d] group-hover:bg-[#090e1d]/80 transition-colors">
          {isOpen ? (
            <X className="h-6 w-6 text-cyber-cyan" />
          ) : (
            <div className="relative">
              <MessageSquare className="h-6 w-6 text-cyber-cyan transition-transform group-hover:scale-110" />
              <Sparkles className="absolute -top-1 -right-2 h-3.5 w-3.5 text-cyber-purple animate-pulse" />
            </div>
          )}
        </div>

        {/* Pulse ring animato se l'utente non ha ancora interagito */}
        {!hasInteracted && !isOpen && (
          <span className="pointer-events-none absolute -inset-1 -z-10 rounded-2xl bg-cyber-cyan/30 animate-ping opacity-60" />
        )}

        {/* Badge "AI Recruiter" visibile su desktop */}
        {!isOpen && (
          <span className="pointer-events-none absolute right-16 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-lg border border-cyber-cyan/40 bg-[#090e1d]/90 px-2.5 py-1 text-xs font-medium text-cyber-cyan shadow-lg opacity-0 transition-opacity duration-200 group-hover:opacity-100">
            Ask Giuseppe AI ✨
          </span>
        )}
      </motion.button>
    </div>
  );
}
