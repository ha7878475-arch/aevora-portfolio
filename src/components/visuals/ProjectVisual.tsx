import Image from 'next/image';
import type { Project } from '@/data/projects';
import { cn } from '@/lib/utils';

export function ProjectVisual({ project, className }: { project: Project; className?: string }) {
  const common = cn('relative h-64 w-full overflow-hidden rounded-[1.4rem] border border-border bg-bg-subtle', className);

  if (project.image) {
    return (
      <div className={common}>
        <Image src={project.image} alt={`${project.title} project visual`} fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px" className="object-cover" />
      </div>
    );
  }

  switch (project.visual) {
    case 'orbit':
      return (
        <div className={common}>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(59,91,255,0.2),_transparent_58%)]" />
          <svg viewBox="0 0 400 260" className="h-full w-full" aria-hidden="true">
            <ellipse cx="200" cy="130" rx="120" ry="70" fill="none" stroke="rgba(59,91,255,0.35)" strokeWidth="1.2" />
            <ellipse cx="200" cy="130" rx="84" ry="98" fill="none" stroke="rgba(59,91,255,0.25)" strokeWidth="1.2" transform="rotate(32 200 130)" />
            <circle cx="275" cy="95" r="7" fill="#6C86FF" />
            <circle cx="201" cy="130" r="52" fill="rgba(255,255,255,0.12)" stroke="rgba(255,255,255,0.2)" />
          </svg>
        </div>
      );
    case 'flow':
      return (
        <div className={common}>
          <svg viewBox="0 0 400 260" className="h-full w-full" aria-hidden="true">
            <path d="M30 180 C 70 120, 120 150, 180 120 S 290 80, 370 170" fill="none" stroke="rgba(59,91,255,0.55)" strokeWidth="2" />
            <circle cx="30" cy="180" r="10" fill="#3B5BFF" />
            <circle cx="180" cy="120" r="10" fill="#6C86FF" />
            <circle cx="370" cy="170" r="10" fill="#3B5BFF" />
            <rect x="110" y="38" width="100" height="54" rx="16" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.18)" />
            <rect x="200" y="138" width="110" height="52" rx="18" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.18)" />
          </svg>
        </div>
      );
    case 'chat':
      return (
        <div className={common}>
          <svg viewBox="0 0 400 260" className="h-full w-full" aria-hidden="true">
            <rect x="80" y="48" width="240" height="140" rx="20" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.18)" />
            <rect x="108" y="76" width="120" height="12" rx="6" fill="rgba(59,91,255,0.45)" />
            <rect x="108" y="106" width="160" height="10" rx="5" fill="rgba(255,255,255,0.2)" />
            <rect x="108" y="128" width="142" height="10" rx="5" fill="rgba(255,255,255,0.16)" />
            <circle cx="300" cy="90" r="18" fill="rgba(59,91,255,0.65)" />
            <path d="M296 84 L308 90 L296 96" stroke="white" strokeWidth="2" fill="none" />
          </svg>
        </div>
      );
    case 'nodes':
      return (
        <div className={common}>
          <svg viewBox="0 0 400 260" className="h-full w-full" aria-hidden="true">
            <path d="M70 80 L155 80 L155 160 L235 160 L235 80 L330 80" stroke="rgba(59,91,255,0.4)" strokeWidth="2" fill="none" />
            <circle cx="70" cy="80" r="10" fill="#6C86FF" />
            <circle cx="155" cy="80" r="10" fill="#3B5BFF" />
            <circle cx="155" cy="160" r="10" fill="#6C86FF" />
            <circle cx="235" cy="160" r="10" fill="#3B5BFF" />
            <circle cx="235" cy="80" r="10" fill="#6C86FF" />
            <circle cx="330" cy="80" r="10" fill="#3B5BFF" />
          </svg>
        </div>
      );
    default:
      return (
        <div className={common}>
          <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(59,91,255,0.18),rgba(124,108,242,0.08),rgba(255,255,255,0.02))]" />
          <svg viewBox="0 0 400 260" className="h-full w-full" aria-hidden="true">
            <rect x="70" y="56" width="260" height="150" rx="24" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.2)" />
            <path d="M92 170H220M92 142H258M92 112H300" stroke="rgba(59,91,255,0.38)" strokeWidth="2" />
          </svg>
        </div>
      );
  }
}
