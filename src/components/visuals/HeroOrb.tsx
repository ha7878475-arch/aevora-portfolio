'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { Cpu, Sparkles, Workflow } from 'lucide-react';

export function HeroOrb() {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={reduceMotion ? false : { y: 10, opacity: 0 }}
      animate={reduceMotion ? { opacity: 1 } : { y: [0, -8, 0], opacity: 1 }}
      transition={reduceMotion ? undefined : { duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      className="relative mx-auto flex aspect-square w-[min(78vw,420px)] items-center justify-center"
    >
      <div className="absolute inset-10 rounded-full bg-accent/10 blur-3xl" />
      <div className="absolute inset-0 rounded-full border border-border/70" />
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 400 400" aria-hidden="true">
        <ellipse cx="200" cy="310" rx="130" ry="34" fill="rgba(17,17,20,0.12)" />
        <ellipse cx="200" cy="200" rx="150" ry="150" fill="url(#orbGradient)" opacity="0.96" />
        <ellipse cx="200" cy="200" rx="114" ry="114" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.25)" />
        <ellipse cx="160" cy="150" rx="70" ry="60" fill="rgba(255,255,255,0.25)" transform="rotate(-30 160 150)" />
        <ellipse className="orb-ring" cx="200" cy="200" rx="146" ry="146" fill="none" stroke="rgba(93,105,255,0.35)" strokeWidth="1.2" transform="rotate(16 200 200)" />
        <ellipse cx="200" cy="200" rx="118" ry="172" fill="none" stroke="rgba(93,105,255,0.28)" strokeWidth="1.2" transform="rotate(-18 200 200)" />
        <circle cx="276" cy="121" r="6" fill="#6C86FF" />
        <circle cx="110" cy="258" r="5" fill="#6C86FF" opacity="0.7" />
        <defs>
          <radialGradient id="orbGradient" cx="30%" cy="28%" r="80%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.9)" />
            <stop offset="18%" stopColor="rgba(190,198,255,0.9)" />
            <stop offset="40%" stopColor="rgba(130,143,255,0.62)" />
            <stop offset="72%" stopColor="rgba(34,42,80,0.9)" />
            <stop offset="100%" stopColor="rgba(17,17,20,0.9)" />
          </radialGradient>
        </defs>
      </svg>

      <div aria-hidden="true" className="absolute left-0 top-12 rounded-2xl border border-white/20 bg-white/10 px-3 py-2 backdrop-blur-sm shadow-soft dark:bg-white/5">
        <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-text-muted">
          <Workflow size={12} className="text-accent" />
          Workflow
        </div>
      </div>
      <div aria-hidden="true" className="absolute right-4 top-20 rounded-2xl border border-white/20 bg-white/10 px-3 py-2 backdrop-blur-sm dark:bg-white/5">
        <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-text-muted">
          <Cpu size={12} className="text-accent" />
          Agent
        </div>
      </div>
      <div aria-hidden="true" className="absolute bottom-12 left-8 rounded-2xl border border-white/20 bg-white/10 px-3 py-2 backdrop-blur-sm dark:bg-white/5">
        <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-text-muted">
          <Sparkles size={12} className="text-accent" />
          API
        </div>
      </div>
    </motion.div>
  );
}
