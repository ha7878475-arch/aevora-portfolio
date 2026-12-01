'use client';

import { ArrowRight, ArrowUpRight, GitBranch, Globe } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ProjectVisual } from '@/components/visuals/ProjectVisual';
import { projects } from '@/data/projects';
import { site } from '@/data/site';

export function Projects() {
  const [activeProject, setActiveProject] = useState<(typeof projects)[number] | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!activeProject) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveProject(null);
        return;
      }
      if (event.key !== 'Tab' || !dialogRef.current) return;
      const focusable = Array.from(dialogRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'));
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    closeButtonRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
      returnFocusRef.current?.focus();
    };
  }, [activeProject]);

  return (
    <>
      <section id="projects" aria-labelledby="projects-heading" aria-hidden={Boolean(activeProject)} className="scroll-mt-24 bg-bg py-[clamp(5rem,10vw,9rem)]">
        <Container>
          <SectionHeading eyebrow="PROJECTS" title="Selected Work." description="Ideas transformed into intelligent digital solutions." />
          {site.showProjectDisclaimer ? <p className="mb-8 text-sm text-text-muted">Example concepts are marked as examples. Replace them with real projects in <span className="font-medium text-text">src/data/projects.ts</span>.</p> : null}
          <div className="grid gap-6 lg:grid-cols-2">
            {projects.map((project, index) => {
              const isLarge = index === 0;
              return (
                <article key={project.slug} className={`group rounded-[1.8rem] border border-border bg-bg-elevated p-4 transition-shadow duration-300 hover:shadow-soft md:p-6 ${isLarge ? 'lg:col-span-2 md:p-7' : ''}`}>
                  <div className={`grid gap-5 ${isLarge ? 'xl:grid-cols-[1.15fr_0.85fr]' : ''}`}>
                    <div className={isLarge ? 'order-2 xl:order-1' : 'order-2'}>
                      <div className="mb-4 flex items-center gap-3">
                        <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-text-muted">{project.category}</span>
                        {project.isExample ? <span className="text-[10px] uppercase tracking-[0.14em] text-accent">Example</span> : null}
                      </div>
                      <h3 className="text-[clamp(1.7rem,3vw,3rem)] font-semibold tracking-[-0.04em] text-text">{project.title}</h3>
                      <p className="mt-4 max-w-lg text-lg text-text-muted">{project.description}</p>
                      <div className="mt-5 flex flex-wrap gap-2">
                        {project.tags.map((tag) => (
                          <span key={tag} className="rounded-full border border-border bg-bg-subtle px-2.5 py-1 text-[10px] uppercase tracking-[0.12em] text-text-muted">{tag}</span>
                        ))}
                      </div>
                      <div className="mt-6 flex flex-wrap gap-3">
                        {project.caseStudyPath ? (
                          <Link href={project.caseStudyPath} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-accent px-4 py-2.5 text-sm font-medium text-white hover:bg-accent/90">
                            Explore Case Study <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                          </Link>
                        ) : project.links.project ? (
                          <a href={project.links.project} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-accent px-4 py-2.5 text-sm font-medium text-white hover:bg-accent/90">View Project <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" /></a>
                        ) : (
                          <button
                            type="button"
                            onClick={(event) => {
                              returnFocusRef.current = event.currentTarget;
                              setActiveProject(project);
                            }}
                            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-accent px-4 py-2.5 text-sm font-medium text-white hover:bg-accent/90"
                          >
                            View Project <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                          </button>
                        )}
                        {project.liveDashboardUrl ? (
                          <a
                            href={project.liveDashboardUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border px-4 py-2.5 text-sm font-medium text-text transition-colors hover:border-accent hover:text-accent"
                          >
                            Open Live Dashboard <ArrowUpRight size={16} />
                          </a>
                        ) : null}
                        {project.links.github ? <a href={project.links.github} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border px-4 py-2.5 text-sm font-medium text-text"><GitBranch size={16} /> GitHub</a> : null}
                        {project.links.demo ? <a href={project.links.demo} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border px-4 py-2.5 text-sm font-medium text-text"><Globe size={16} /> Live Demo</a> : null}
                      </div>
                    </div>
                    <div className={isLarge ? 'order-1 xl:order-2' : 'order-1'}>
                      <div className="overflow-hidden rounded-[1.4rem]">
                        <ProjectVisual project={project} className="transition-transform duration-500 group-hover:scale-[1.03]" />
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      {activeProject ? (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-4 backdrop-blur-sm md:items-center"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setActiveProject(null);
          }}
        >
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-dialog-title"
            className="w-full max-w-xl rounded-[1.8rem] border border-border bg-bg-elevated p-6 text-text shadow-soft"
          >
            <div className="mb-5 flex items-center justify-between gap-3">
              <div>
                <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-text-muted">{activeProject.category}</p>
                <h2 id="project-dialog-title" className="mt-2 text-2xl font-semibold tracking-[-0.04em]">{activeProject.title}</h2>
              </div>
              <button ref={closeButtonRef} type="button" onClick={() => setActiveProject(null)} className="min-h-11 rounded-full border border-border px-3 py-2 text-sm">Close</button>
            </div>
            <p className="text-base text-text-muted">{activeProject.description}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {activeProject.tags.map((tag) => (
                <span key={tag} className="rounded-full border border-border bg-bg-subtle px-2.5 py-1 text-[10px] uppercase tracking-[0.14em] text-text-muted">{tag}</span>
              ))}
            </div>
            <div className="mt-6 rounded-2xl border border-dashed border-border bg-bg-subtle p-4 text-sm text-text-muted">
              {activeProject.isExample ? 'Project details are coming soon. This example is a placeholder until real content is added.' : 'More project details are coming soon.'}
            </div>
            <div className="mt-6 flex justify-end">
              <button type="button" onClick={() => setActiveProject(null)} className="min-h-11 rounded-full bg-accent px-4 py-2.5 text-sm font-medium text-white">Close</button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
