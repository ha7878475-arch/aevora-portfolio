import { cn } from '@/lib/utils';

export function Tag({ children, className }: { children: string; className?: string }) {
  return <span className={cn('inline-flex items-center rounded-full border border-border bg-bg-subtle px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.12em] text-text-muted', className)}>{children}</span>;
}
