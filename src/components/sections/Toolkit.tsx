import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { toolkitCategories } from '@/data/toolkit';

export function Toolkit() {
  return (
    <section id="toolkit" aria-labelledby="toolkit-heading" className="scroll-mt-24 bg-[#0A0A0C] py-[clamp(5rem,10vw,9rem)] text-white">
      <Container>
        <SectionHeading eyebrow="TOOLKIT" title="My Technology Toolkit." description="A practical stack for building useful systems without unnecessary complexity." className="text-white" />
        <div className="grid gap-5 md:grid-cols-3">
          {toolkitCategories.map((category) => (
            <div key={category.title} className="rounded-[1.6rem] border border-white/10 bg-white/[0.02] p-5">
              <h3 className="text-xl font-semibold tracking-[-0.04em] text-white">{category.title}</h3>
              <div className="mt-5 flex flex-wrap gap-2">
                {category.items.map((item) => (
                  <span key={item} className="rounded-full border border-white/10 bg-transparent px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.08em] text-white/70">{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
