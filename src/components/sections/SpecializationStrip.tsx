import { Container } from '@/components/ui/Container';

const items = ['Artificial Intelligence', 'AI Agents', 'Workflow Automation', 'API Integration', 'Intelligent Systems', 'Web Technologies'];

export function SpecializationStrip() {
  return (
    <section aria-label="Focus areas" className="border-y border-border bg-bg-subtle/70">
      <Container className="py-5">
        <div className="grid gap-3 md:grid-cols-[auto_1fr] md:items-center md:gap-8">
          <p className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-text-muted">FOCUS AREAS</p>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs font-medium text-text-muted sm:grid-cols-3 md:flex md:flex-wrap md:justify-between md:gap-4">
            {items.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </div>
      </Container>
    </section>
  );
}
