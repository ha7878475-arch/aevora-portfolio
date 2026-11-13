'use client';

import { ArrowRight } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { services } from '@/data/services';

export function Services() {
  return (
    <section id="services" aria-labelledby="services-heading" className="scroll-mt-24 bg-bg py-[clamp(5rem,10vw,9rem)]">
      <Container>
        <SectionHeading eyebrow="SERVICES" title="How I Can Help." />
        <div className="divide-y divide-border border-y border-border">
          {services.map((service, index) => (
            <a
              key={service.title}
              href="#contact"
              onClick={() => window.dispatchEvent(new CustomEvent('aevora:select-project-type', { detail: service.title }))}
              className="group flex min-h-14 flex-col gap-3 py-5 transition-[padding] duration-300 hover:pl-2 md:flex-row md:items-center md:justify-between md:gap-6"
            >
              <div className="flex items-start gap-4 md:gap-6">
                <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-text-muted">{String(index + 1).padStart(2, '0')}</span>
                <div>
                  <h3 className="text-[clamp(1.5rem,3vw,2.4rem)] font-semibold tracking-[-0.04em] text-text">{service.title}</h3>
                  <p className="mt-2 max-w-2xl text-base text-text-muted">{service.description}</p>
                </div>
              </div>
              <span className="inline-flex items-center gap-2 text-sm font-medium text-text group-hover:text-accent">
                Discuss this <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </span>
            </a>
          ))}
        </div>
      </Container>
    </section>
  );
}
