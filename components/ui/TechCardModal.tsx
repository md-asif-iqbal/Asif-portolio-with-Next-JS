"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, CheckCircle2, Terminal } from "lucide-react";
import { TechCardData } from "@/data/techCards";

interface TechCardModalProps {
  card: TechCardData | null;
  onClose: () => void;
}

export default function TechCardModal({ card, onClose }: TechCardModalProps) {
  if (!card) return null;

  return (
    <AnimatePresence>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="tech-modal-title"
        className="fixed inset-0 z-[150] flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92, y: 20 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full max-w-xl rounded-3xl bg-[#0E1226] border border-white/15 p-6 sm:p-8 shadow-2xl overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close button */}
          <button
            onClick={onClose}
            aria-label="Close tech details modal"
            className="absolute top-5 right-5 p-2 rounded-full bg-white/10 hover:bg-white/20 text-[#F4F6FF] hover:text-[#7CF2D4] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Header */}
          <div className="flex items-center gap-3.5 mb-5">
            <div className="w-12 h-12 rounded-2xl bg-[#151A33] border border-[#7CF2D4]/40 flex items-center justify-center text-xl font-bold font-mono text-[#7CF2D4]">
              {card.front.tag}
            </div>
            <div>
              <div className="text-xs font-mono text-[#7CF2D4] uppercase tracking-wider">
                CORE TECHNOLOGY STACK
              </div>
              <h3
                id="tech-modal-title"
                className="text-2xl font-bold font-heading text-[#F4F6FF]"
              >
                {card.front.name} &amp; {card.back.name}
              </h3>
            </div>
          </div>

          {/* Interactive Terminal Snippet */}
          <div className="p-4 rounded-xl bg-[#0A0F1C] border border-[#7CF2D4]/30 mb-6 font-mono text-xs">
            <div className="flex items-center gap-2 text-[#7CF2D4] mb-2 font-bold">
              <Terminal className="w-4 h-4" />
              <span>TERMINAL DISPATCH COMMAND</span>
            </div>
            <div className="text-[#F4F6FF] mb-1">
              $ {card.back.terminalCommand}
            </div>
            <div className="text-[#C9CEE0]/60 text-[11px]">
              {"// Role: "}{card.front.role}
            </div>
          </div>

          {/* Real Resume Projects Where Deployed */}
          <div className="space-y-4 mb-6">
            <h4 className="text-xs font-mono uppercase text-[#C9CEE0] tracking-wider">
              VERIFIED RESUME PRODUCTION DEPLOYMENTS:
            </h4>
            <div className="space-y-2.5">
              {[...card.front.usedInProjects, ...card.back.usedInProjects].map((proj, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-2.5 p-3 rounded-xl bg-[#151A33] border border-white/10 text-xs sm:text-sm text-[#F4F6FF]"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#7CF2D4] shrink-0 mt-0.5" />
                  <span>{proj}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Close Action */}
          <button
            onClick={onClose}
            className="w-full py-3 rounded-xl bg-[#7CF2D4] text-[#07080F] font-bold text-xs uppercase tracking-wider hover:bg-[#8FF6DC] transition-colors cursor-pointer"
          >
            Return to Orbital View
          </button>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
