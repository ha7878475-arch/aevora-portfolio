import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { invoiceFraudDashboardUrl } from '@/data/projects';

export const metadata: Metadata = {
  title: 'AI Invoice Fraud Detector — Case Study',
  description: 'Explore the AI Invoice Fraud Detector dashboard, its invoice review workflows, fraud alerts, human review queue, and audit history.',
  alternates: { canonical: '/projects/ai-invoice-fraud-detector' }
};

const dashboardScreens = [
  {
    title: 'Overview',
    image: '/invoice-fraud-detector/overview.png',
    alt: 'AI Invoice Fraud Detector dashboard overview with invoice and review summaries.',
    width: 1432,
    height: 1066
  },
  {
    title: 'Review Queue',
    image: '/invoice-fraud-detector/review-queue.png',
    alt: 'AI Invoice Fraud Detector review queue with invoice records awaiting human decisions.',
    width: 1432,
    height: 1001
  },
  {
    title: 'Audit Trail',
    image: '/invoice-fraud-detector/audit-trail.png',
    alt: 'AI Invoice Fraud Detector audit trail showing human review history.',
    width: 1432,
    height: 1199
  }
];

const supportingEvidence = [
  {
    title: 'Fraud alert email',
    image: '/invoice-fraud-detector/fraud-alert-email.png',
    alt: 'Example invoice fraud alert email associated with the project.',
    width: 1432,
    height: 776
  },
  {
    title: 'Automation workflow',
    image: '/invoice-fraud-detector/automation-workflow.png',
    alt: 'n8n workflow diagram for invoice intake, analysis, and review routing.',
    width: 1432,
    height: 776
  }
];

function LiveDashboardLink({ className = '' }: { className?: string }) {
  return (
    <a
      href={invoiceFraudDashboardUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-accent/90 ${className}`}
    >
      Open Live Dashboard <ArrowUpRight size={17} />
    </a>
  );
}

export default function InvoiceFraudDetectorCaseStudy() {
  return (
    <main id="main-content" className="bg-bg text-text">
      <section aria-labelledby="case-study-title" className="pt-32 pb-16 md:pt-40 md:pb-24">
        <Container>
          <Link href="/#projects" className="inline-flex min-h-11 items-center gap-2 text-sm text-text-muted transition-colors hover:text-text">
            <ArrowLeft size={16} /> Back to selected work
          </Link>

          <div className="mt-10 max-w-4xl">
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-text-muted">AI &amp; FINANCE OPERATIONS</p>
            <h1 id="case-study-title" className="mt-4 text-[clamp(2.6rem,7vw,5.8rem)] font-semibold leading-[1.02] tracking-[-0.05em] text-balance">
              AI Invoice Fraud Detector
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-text-muted md:text-xl">
              A deployed dashboard for monitoring invoice records, reviewing suspicious activity, managing pending human reviews, and inspecting audit history.
            </p>
            <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
              <LiveDashboardLink />
              <p className="text-sm text-text-muted">Administrator sign-in required. Demo access can be requested.</p>
            </div>
          </div>
        </Container>
      </section>

      <section aria-labelledby="live-dashboard-heading" className="bg-bg-subtle py-[clamp(4rem,8vw,7rem)]">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-text-muted">LIVE APPLICATION</p>
              <h2 id="live-dashboard-heading" className="mt-3 text-[clamp(2rem,4.5vw,3.75rem)] font-semibold leading-[1.05] tracking-[-0.04em]">
                Explore the Live Dashboard
              </h2>
            </div>
            <div>
              <p className="text-base leading-relaxed text-text-muted md:text-lg">
                Explore the deployed dashboard interface used to monitor invoice records, review suspicious activity, manage pending human reviews and inspect audit history.
              </p>
              <div className="mt-6 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
                <LiveDashboardLink />
                <Link
                  href="/#contact"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-border px-5 py-3 text-sm font-medium text-text transition-colors hover:border-accent hover:text-accent"
                >
                  Request a Guided Demo <ArrowRight size={16} />
                </Link>
              </div>
              <p className="mt-3 text-sm text-text-muted">Administrator sign-in required. Demo access can be requested.</p>
            </div>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {dashboardScreens.map((screen) => (
              <figure key={screen.title} className="overflow-hidden rounded-[1.5rem] border border-border bg-bg-elevated">
                <div className="flex aspect-[4/3] items-center justify-center bg-[#F3F5F9] p-2">
                  <Image
                    src={screen.image}
                    alt={screen.alt}
                    width={screen.width}
                    height={screen.height}
                    sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 33vw"
                    className="h-full w-full object-contain"
                  />
                </div>
                <figcaption className="px-4 py-3 text-sm font-medium text-text">{screen.title}</figcaption>
              </figure>
            ))}
          </div>
          <p className="mt-4 text-sm text-text-muted">
            The supplied dashboard screenshots cover Overview, Review Queue, and Audit Trail. Invoices and in-dashboard Fraud Alerts screenshots were not included.
          </p>
        </Container>
      </section>

      <section aria-labelledby="workflow-evidence-heading" className="py-[clamp(4rem,8vw,7rem)]">
        <Container>
          <div className="max-w-2xl">
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-text-muted">SUPPORTING MATERIAL</p>
            <h2 id="workflow-evidence-heading" className="mt-3 text-[clamp(2rem,4.5vw,3.25rem)] font-semibold leading-[1.05] tracking-[-0.04em]">
              Related project evidence
            </h2>
            <p className="mt-4 text-base leading-relaxed text-text-muted">
              These are supporting workflow artifacts, not additional dashboard screens.
            </p>
          </div>
          <div className="mt-8 grid gap-5 lg:grid-cols-2">
            {supportingEvidence.map((item) => (
              <figure key={item.title} className="overflow-hidden rounded-[1.5rem] border border-border bg-bg-elevated">
                <div className="flex aspect-video items-center justify-center bg-[#F3F5F9] p-2">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    width={item.width}
                    height={item.height}
                    sizes="(max-width: 1023px) 100vw, 50vw"
                    className="h-full w-full object-contain"
                  />
                </div>
                <figcaption className="px-4 py-3 text-sm font-medium text-text">{item.title}</figcaption>
              </figure>
            ))}
          </div>
        </Container>
      </section>

      <section aria-labelledby="case-study-end-heading" className="bg-[#0A0A0C] py-[clamp(4rem,8vw,7rem)] text-white">
        <Container>
          <div className="flex flex-col gap-7 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-white/60">TAKE A CLOSER LOOK</p>
              <h2 id="case-study-end-heading" className="mt-3 text-[clamp(2rem,4.5vw,3.75rem)] font-semibold leading-[1.05] tracking-[-0.04em]">
                See the deployed experience.
              </h2>
              <p className="mt-4 text-base text-white/70">Administrator sign-in required. Demo access can be requested.</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <LiveDashboardLink />
              <Link
                href="/#contact"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/20 px-5 py-3 text-sm font-medium text-white transition-colors hover:border-white/50"
              >
                Request a Guided Demo <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
