'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, X } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { navItems, site } from '@/data/site';
import { cn } from '@/lib/utils';

export function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
        return;
      }
      if (event.key !== 'Tab' || !dialogRef.current) return;
      const focusables = Array.from(dialogRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'));
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    const timeout = window.setTimeout(() => {
      dialogRef.current?.querySelector<HTMLElement>('nav a[href]')?.focus();
    }, 20);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
      window.clearTimeout(timeout);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          id="mobile-menu"
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduceMotion ? undefined : { opacity: 0 }}
          className="fixed inset-0 z-50 bg-bg/90 backdrop-blur-xl"
        >
          <motion.div
            initial={reduceMotion ? false : { y: -24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={reduceMotion ? undefined : { y: -20, opacity: 0 }}
            transition={reduceMotion ? { duration: 0 } : { duration: 0.28 }}
            className="flex min-h-[100svh] flex-col"
          >
            <div className="flex items-center justify-between border-b border-border px-5 py-4">
              <span className="text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-text">AEVORA</span>
              <button type="button" aria-label="Close menu" onClick={onClose} className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-bg-elevated text-text">
                <X size={18} />
              </button>
            </div>
            <nav aria-label="Mobile navigation" className="flex flex-1 flex-col justify-center gap-3 px-6 py-10">
              {navItems.map((item, index) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onClose}
                  className={cn('group flex items-center justify-between rounded-2xl border border-transparent px-3 py-4 text-[clamp(1.8rem,7vw,2.5rem)] font-medium tracking-[-0.04em] text-text transition-colors hover:border-border hover:bg-bg-elevated', index % 2 === 1 && 'ml-4')}
                >
                  <span>{item.label}</span>
                  <ArrowRight size={22} className="opacity-50 transition-transform group-hover:translate-x-1" />
                </Link>
              ))}
              <a href="#contact" onClick={onClose} className="mt-8 inline-flex min-h-11 items-center justify-center rounded-full bg-accent px-5 py-4 text-sm font-medium text-white">Let&apos;s Talk</a>
              <div className="mt-4 flex flex-wrap gap-5 px-3 text-sm text-text-muted">
                {Object.entries(site.socials).filter(([, value]) => Boolean(value)).map(([name, url]) => (
                  <a key={name} href={url} target="_blank" rel="noopener noreferrer" className="capitalize hover:text-text">{name}</a>
                ))}
              </div>
            </nav>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
