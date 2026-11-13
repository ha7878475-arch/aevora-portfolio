'use client';

import { Menu, X } from 'lucide-react';
import Link from 'next/link';
import { useCallback, useRef, useState } from 'react';
import { navItems } from '@/data/site';
import { useScrollSpy } from '@/hooks/useScrollSpy';
import { useScrolled } from '@/hooks/useScrolled';
import { cn } from '@/lib/utils';
import { MobileMenu } from './MobileMenu';
import { ThemeToggle } from './ThemeToggle';

const sectionIds = ['home', 'about', 'expertise', 'projects', 'services', 'contact'];

export function Navbar() {
  const scrolled = useScrolled();
  const activeId = useScrollSpy(sectionIds);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeMenu = useCallback(() => {
    setMenuOpen(false);
    window.requestAnimationFrame(() => menuButtonRef.current?.focus());
  }, []);

  return (
    <>
      <header className={cn('sticky top-0 z-40 border-b border-transparent transition-all duration-300', scrolled && 'border-border/80 bg-bg/70 backdrop-blur-xl')}>
        <nav aria-label="Primary navigation" className="mx-auto flex h-[72px] max-w-[1320px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <Link href="#home" className="flex items-center gap-2 text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-text">
            <span>AEVORA</span>
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          </Link>

          <div className="hidden items-center gap-7 lg:flex">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'relative text-sm text-text-muted transition-colors duration-300 hover:text-text',
                  activeId === item.href.replace('#', '') && 'text-text'
                )}
                aria-current={activeId === item.href.replace('#', '') ? 'location' : undefined}
              >
                <span className="after:absolute after:-bottom-2 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-accent after:transition-transform after:duration-300 hover:after:scale-x-100" />
                {item.label}
              </Link>
            ))}
          </div>

          <div className="hidden items-center gap-3 lg:flex">
            <ThemeToggle />
            <a href="#contact" className="inline-flex items-center justify-center rounded-full bg-accent px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent/90">Let’s Talk</a>
          </div>

          <div className="flex items-center gap-3 lg:hidden">
            <ThemeToggle />
            <button
              ref={menuButtonRef}
              type="button"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen((v) => !v)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-bg-elevated text-text"
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </nav>
      </header>
      <MobileMenu open={menuOpen} onClose={closeMenu} />
    </>
  );
}
