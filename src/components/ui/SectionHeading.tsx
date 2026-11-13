import { cn } from '@/lib/utils';

export function SectionHeading({ eyebrow, title, description, align = 'left', className }: {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  className?: string;
}) {
  const headingId = `${eyebrow.toLowerCase()}-heading`;
  return (
    <div className={cn('mb-10', align === 'center' && 'mx-auto max-w-2xl text-center', className)}>
      <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-text-muted">{eyebrow}</p>
      <h2 id={headingId} className="mt-4 text-balance text-[clamp(2rem,4.5vw,3.75rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-text">{title}</h2>
      {description ? <p className="mt-4 text-pretty text-base text-text-muted md:text-lg">{description}</p> : null}
    </div>
  );
}
