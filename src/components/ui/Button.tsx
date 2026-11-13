import Link from 'next/link';
import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/utils';

export function Button({
  children,
  className,
  variant = 'primary',
  as = 'button',
  href,
  ...props
}: {
  children: ReactNode;
  className?: string;
  variant?: 'primary' | 'secondary' | 'ghost';
  as?: 'button' | 'link';
  href?: string;
} & ButtonHTMLAttributes<HTMLButtonElement>) {
  const base = 'inline-flex items-center justify-center gap-2 rounded-full border text-sm font-medium transition-all duration-300 ease-aevora focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/70 focus-visible:ring-offset-2 focus-visible:ring-offset-bg';

  const variants = {
    primary: 'border-transparent bg-accent text-white hover:bg-accent/90',
    secondary: 'border-border bg-bg-elevated text-text hover:border-accent/50 hover:text-accent',
    ghost: 'border-transparent bg-transparent text-text hover:bg-bg-subtle'
  };

  const shared = cn(base, variants[variant], className);

  if (as === 'link' && href) {
    return (
      <Link href={href} className={shared}>
        {children}
      </Link>
    );
  }

  return (
    <button className={shared} {...props}>
      {children}
    </button>
  );
}
