import React from "react";

interface TechBadgeProps {
  name: string;
  variant?: "cyan" | "purple" | "emerald" | "default";
  className?: string;
}

export default function TechBadge({
  name,
  variant = "default",
  className = "",
}: TechBadgeProps) {
  const variantStyles = {
    cyan: "bg-cyan-950/40 text-cyber-cyan border-cyber-cyan/30 shadow-[0_0_10px_rgba(0,245,255,0.15)]",
    purple:
      "bg-purple-950/40 text-cyber-purple border-cyber-purple/30 shadow-[0_0_10px_rgba(139,92,246,0.15)]",
    emerald:
      "bg-emerald-950/40 text-emerald-400 border-emerald-500/30 shadow-[0_0_10px_rgba(16,185,129,0.15)]",
    default:
      "bg-slate-800/50 text-slate-300 border-slate-700/60 hover:border-slate-500",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-medium border transition-colors ${variantStyles[variant]} ${className}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-current opacity-80" />
      {name}
    </span>
  );
}
