'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { processSteps } from '@/data/process';

export function Process() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="process" aria-labelledby="process-heading" className="scroll-mt-24 bg-bg py-[clamp(5rem,10vw,9rem)]">
      <Container>
        <SectionHeading eyebrow="PROCESS" title="From Idea to Intelligence." />
        <div className="relative mt-12">
          <div className="absolute bottom-4 left-[15px] top-0 w-px bg-border md:hidden">
            <motion.div
              initial={reduceMotion ? { scaleY: 1 } : { scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: 'easeInOut' }}
              style={{ originY: 0 }}
              className="h-full w-px bg-accent"
            />
          </div>
          <div className="absolute left-0 right-0 top-8 hidden h-px bg-border md:block">
            <motion.div
              initial={reduceMotion ? { scaleX: 1 } : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: 'easeInOut' }}
              style={{ originX: 0 }}
              className="h-px w-full bg-accent"
            />
          </div>
          <div className="grid gap-6 md:grid-cols-4">
            {processSteps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={reduceMotion ? false : { opacity: 0.6 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: reduceMotion ? 0 : 0.5, delay: reduceMotion ? 0 : index * 0.08 }}
                className="relative rounded-[1.5rem] border border-border bg-bg-elevated py-4 pl-10 pr-4 md:min-h-52 md:px-4 md:pt-12"
              >
                <motion.span
                  aria-hidden="true"
                  initial={reduceMotion ? false : { opacity: 0.45, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: reduceMotion ? 0 : 0.35, delay: reduceMotion ? 0 : index * 0.12 }}
                  className="absolute left-[7px] top-1.5 h-4 w-4 rounded-full border-2 border-accent bg-bg-elevated shadow-[0_0_0_4px_var(--bg)] md:left-4 md:top-6"
                />
                <p className="font-mono text-3xl font-medium tracking-[-0.05em] text-text-muted/50">0{index + 1}</p>
                <h3 className="mt-2 text-xl font-semibold tracking-[-0.04em] text-text">{step.title}</h3>
                <p className="mt-3 text-base text-text-muted">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
