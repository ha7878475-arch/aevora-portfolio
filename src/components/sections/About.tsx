'use client';

import { ChevronDown } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { site } from '@/data/site';

export function About() {
  const [open, setOpen] = useState(false);

  return (
    <section id="about" aria-labelledby="about-heading" className="scroll-mt-24 bg-bg py-[clamp(5rem,10vw,9rem)]">
      <Container>
        <SectionHeading eyebrow="ABOUT" title="Behind AEVORA." />
        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12">
          <div className="relative overflow-hidden rounded-[2rem] border border-border bg-gradient-to-br from-accent/8 via-bg-elevated to-accent-2/10 p-5 shadow-soft">
            <div className="relative flex min-h-[420px] items-center justify-center overflow-hidden rounded-[1.5rem] border border-border bg-[radial-gradient(circle_at_top_left,_rgba(59,91,255,0.12),_transparent_40%),linear-gradient(135deg,#f4f4f8,#e8eaf7)] dark:bg-[radial-gradient(circle_at_top_left,_rgba(108,134,255,0.18),_transparent_38%),linear-gradient(135deg,#17171d,#0f1016)]">
              {site.profileImage ? (
                <Image src={site.profileImage} alt="Hasan profile" fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" />
              ) : (
                <div aria-hidden="true" className="flex items-center justify-center text-[clamp(7rem,16vw,14rem)] font-semibold tracking-[-0.08em] text-text">H</div>
              )}
            </div>
          </div>

          <div>
            <div className="space-y-5 text-lg text-text-muted">
              <p className="text-pretty text-text">{site.about.intro}</p>
              <p className="text-pretty">{site.about.paragraphOne}</p>
              <p className="text-pretty">{site.about.paragraphTwo}</p>
            </div>

            <div className="mt-8 grid gap-3 md:grid-cols-3">
              {site.about.pillars.map((pillar) => (
                <div key={pillar.title} className="rounded-2xl border border-border bg-bg-elevated p-4">
                  <h3 className="text-sm font-semibold text-text">{pillar.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-text-muted">{pillar.description}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 border-t border-border pt-4">
              <button
                type="button"
                aria-expanded={open}
                aria-controls="about-more"
                className="inline-flex w-full items-center justify-between gap-3 rounded-full border border-border bg-bg-elevated px-4 py-3 text-left text-sm font-medium text-text"
                onClick={() => setOpen((v) => !v)}
              >
                <span>More About Me</span>
                <ChevronDown className={`transition-transform ${open ? 'rotate-180' : ''}`} size={16} />
              </button>
              <div id="about-more" aria-hidden={!open} className={`grid transition-[grid-template-rows] duration-300 ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                <div className="overflow-hidden">
                  <p className="pt-4 text-pretty text-base text-text-muted">{site.about.more}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
