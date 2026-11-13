import { ArrowRight } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { site } from '@/data/site';
import { HeroOrb } from '@/components/visuals/HeroOrb';

export function Hero() {
  return (
    <section id="home" aria-labelledby="hero-heading" className="scroll-mt-24 bg-bg">
      <Container className="min-h-[100svh] pt-5 pb-8 lg:pt-12">
        <div className="grid min-h-[calc(100svh-72px)] items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
          <div className="max-w-[620px]">
            {site.availability.show ? (
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-bg-elevated px-3 py-2 text-sm text-text-muted shadow-soft max-[359px]:mb-4 lg:mb-7">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 shadow-[0_0_0_4px_rgba(16,185,129,0.15)]" />
                {site.availability.text}
              </div>
            ) : null}
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-text-muted">AI DEVELOPER · AUTOMATION ENGINEER</p>
            <h1 id="hero-heading" className="mt-4 text-[clamp(2.5rem,7vw,6rem)] font-semibold leading-[1.02] tracking-[-0.04em] text-text max-[359px]:mt-3 lg:mt-5">
              I Build <span className="bg-gradient-to-r from-accent to-accent-2 bg-clip-text text-transparent">Intelligent Systems</span> That Make Work Feel Effortless.
            </h1>
            <p className="mt-4 max-w-xl text-pretty text-base text-text-muted max-[359px]:text-[15px] max-[359px]:leading-[1.45] sm:text-lg">
              Transforming ideas into intelligent AI solutions, autonomous agents, and seamless automation systems that help businesses and people work smarter.
            </p>
            <div className="mt-4 flex flex-col gap-2 sm:mt-8 sm:flex-row sm:gap-3">
              <Button as="link" href="#projects" className="h-11 px-6 text-sm font-medium">Explore My Work <ArrowRight size={16} /></Button>
              <Button as="link" href="#contact" variant="secondary" className="h-11 px-6 text-sm font-medium">Let&apos;s Build Something</Button>
            </div>
          </div>

          <div className="flex justify-center lg:justify-end">
            <HeroOrb />
          </div>
        </div>
      </Container>
    </section>
  );
}
