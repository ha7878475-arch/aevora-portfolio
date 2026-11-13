import { Bot, Cpu, Globe, Layers3, Sparkles, Workflow } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { expertiseItems } from '@/data/expertise';

const icons = {
  sparkles: Sparkles,
  bot: Bot,
  workflow: Workflow,
  api: Layers3,
  assistant: Cpu,
  globe: Globe
};

export function Expertise() {
  return (
    <section id="expertise" aria-labelledby="expertise-heading" className="scroll-mt-24 bg-[#0A0A0C] py-[clamp(5rem,10vw,9rem)] text-white">
      <Container>
        <SectionHeading eyebrow="EXPERTISE" title="What I Do." description="I help ideas become clearer systems, smoother workflows, and better digital experiences." className="text-white" />
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {expertiseItems.map((item, index) => {
            const Icon = icons[item.icon];
            return (
              <div key={item.title} className={`group relative overflow-hidden rounded-[1.6rem] border border-white/10 bg-white/[0.02] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.04] focus-within:border-white/30 ${index === 0 || index === 4 ? 'xl:col-span-2' : ''}`}>
                <div className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" style={{ background: 'radial-gradient(circle at top left, rgba(108,134,255,0.18), transparent 50%)' }} />
                <div className="relative flex items-start justify-between gap-3">
                  <span className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-white/45">0{index + 1}</span>
                  <Icon className="h-5 w-5 text-white/70 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
                <h3 className="relative mt-8 text-2xl font-semibold tracking-[-0.04em] text-white">{item.title}</h3>
                <p className="relative mt-3 text-base text-white/70">{item.description}</p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
