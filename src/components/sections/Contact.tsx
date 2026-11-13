'use client';

import { ArrowRight, CheckCircle2, Mail, LoaderCircle } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Container } from '@/components/ui/Container';
import { site } from '@/data/site';
import { contactSchema, formatZodErrors } from '@/lib/validation';

const initialForm = {
  name: '',
  email: '',
  projectType: '',
  budget: '',
  message: '',
  website: ''
};

type ContactField = keyof typeof initialForm;
type ContactResponse = {
  ok?: boolean;
  code?: string;
  errors?: Record<string, string>;
  message?: string;
};

function getFieldError(field: ContactField, form: typeof initialForm) {
  const result = contactSchema.safeParse(form);
  if (result.success) return '';
  return formatZodErrors(result.error)[field] ?? '';
}

export function Contact() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error' | 'not-configured'>('idle');
  const [message, setMessage] = useState('');
  const errorSummaryRef = useRef<HTMLDivElement>(null);

  const socialLinks = useMemo(
    () => Object.entries(site.socials).filter(([, value]) => Boolean(value)),
    []
  );

  useEffect(() => {
    const handleServiceSelection = (event: Event) => {
      const serviceTitle = (event as CustomEvent<string>).detail;
      if (typeof serviceTitle !== 'string') return;
      setForm((current) => ({ ...current, projectType: serviceTitle }));
      setErrors((current) => ({ ...current, projectType: '' }));
    };
    window.addEventListener('aevora:select-project-type', handleServiceSelection);
    return () => window.removeEventListener('aevora:select-project-type', handleServiceSelection);
  }, []);

  const mailtoUrl = useMemo(() => {
    const subject = encodeURIComponent(`AEVORA inquiry: ${form.projectType || 'New project'}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nProject Type: ${form.projectType}\nBudget: ${form.budget || 'Not sure yet'}\n\nMessage:\n${form.message}`
    );
    return `mailto:${site.email}?subject=${subject}&body=${body}`;
  }, [form]);

  const handleChange = (field: ContactField, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: '' }));
  };

  const handleBlur = (field: ContactField) => {
    setErrors((current) => ({ ...current, [field]: getFieldError(field, form) }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const parsed = contactSchema.safeParse(form);
    if (!parsed.success) {
      setErrors(formatZodErrors(parsed.error));
      setStatus('error');
      setMessage('Please review the highlighted fields and try again.');
      errorSummaryRef.current?.focus();
      return;
    }

    setStatus('submitting');
    setMessage('');
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 15_000);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Request-Id': window.crypto.randomUUID()
        },
        body: JSON.stringify(parsed.data),
        signal: controller.signal
      });
      const data = (await response.json().catch(() => null)) as ContactResponse | null;

      if (response.status === 200 && data?.ok) {
        setStatus('success');
        setForm(initialForm);
        setErrors({});
        setMessage(site.contact.successMessage);
        return;
      }

      if (response.status === 422 && data?.errors) {
        setStatus('error');
        setErrors(data.errors);
        setMessage('Please review the highlighted fields and try again.');
        errorSummaryRef.current?.focus();
        return;
      }

      if (response.status === 501) {
        setStatus('not-configured');
        setMessage('Direct sending is not set up yet. Use the email fallback below.');
        return;
      }

      if (response.status === 429) {
        const retryAfter = Number(response.headers.get('Retry-After'));
        const wait = Number.isFinite(retryAfter) && retryAfter > 0
          ? ` Try again in about ${Math.max(1, Math.ceil(retryAfter / 60))} minute(s).`
          : '';
        setStatus('error');
        setMessage(`${data?.message || 'Too many attempts.'}${wait}`);
        return;
      }

      setStatus('error');
      setMessage(data?.message || 'Something went wrong. Please try again or email directly.');
    } catch (error) {
      setStatus('error');
      setMessage(error instanceof DOMException && error.name === 'AbortError'
        ? 'The request timed out. Please try again or email directly.'
        : 'The message could not be sent. Please try again or email directly.');
    } finally {
      window.clearTimeout(timeout);
    }
  };

  const showMailtoFallback = status === 'not-configured' || (status === 'error' && !Object.values(errors).some(Boolean));

  return (
    <section id="contact" aria-labelledby="contact-heading" className="scroll-mt-24 bg-[#0A0A0C] py-[clamp(5rem,10vw,9rem)] text-white">
      <Container>
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-white/60">CONTACT</p>
            <h2 id="contact-heading" className="mt-4 text-[clamp(2rem,4vw,3.6rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-white">Have an Idea? Let&apos;s Make It Intelligent.</h2>
            <p className="mt-5 max-w-md text-lg text-white/70">Whether you need an AI-powered solution, a smarter workflow, or a custom digital system, I&apos;d love to hear about your project.</p>
            <div className="mt-8 space-y-4 text-white/75">
              <a href={`mailto:${site.email}`} className="inline-flex items-center gap-3"><Mail size={18} /> {site.email}</a>
              {socialLinks.map(([key, value]) => (
                <a key={key} href={value} target="_blank" rel="noopener noreferrer" className="block capitalize text-white/75 hover:text-white">{key}</a>
              ))}
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-5 md:p-6">
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <div className="grid gap-5 md:grid-cols-2">
                <label className="block text-sm text-white/70">
                  Name
                  <input
                    value={form.name}
                    onChange={(event) => handleChange('name', event.target.value)}
                    onBlur={() => handleBlur('name')}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'name-error' : undefined}
                    className="mt-2 min-h-11 w-full rounded-xl border border-white/10 bg-[#111114] px-3.5 py-3 text-white placeholder:text-white/35"
                    placeholder="Your name"
                    minLength={2}
                    maxLength={80}
                    autoComplete="name"
                    required
                  />
                  {errors.name ? <span id="name-error" className="mt-1 block text-xs text-rose-300">{errors.name}</span> : null}
                </label>
                <label className="block text-sm text-white/70">
                  Email
                  <input
                    value={form.email}
                    onChange={(event) => handleChange('email', event.target.value)}
                    onBlur={() => handleBlur('email')}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                    className="mt-2 min-h-11 w-full rounded-xl border border-white/10 bg-[#111114] px-3.5 py-3 text-white placeholder:text-white/35"
                    placeholder="name@email.com"
                    type="email"
                    maxLength={120}
                    autoComplete="email"
                    required
                  />
                  {errors.email ? <span id="email-error" className="mt-1 block text-xs text-rose-300">{errors.email}</span> : null}
                </label>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <label className="block text-sm text-white/70">
                  Project Type
                  <select
                    value={form.projectType}
                    onChange={(event) => handleChange('projectType', event.target.value)}
                    onBlur={() => handleBlur('projectType')}
                    aria-invalid={Boolean(errors.projectType)}
                    aria-describedby={errors.projectType ? 'projectType-error' : undefined}
                    className="mt-2 min-h-11 w-full rounded-xl border border-white/10 bg-[#111114] px-3.5 py-3 text-white"
                    required
                  >
                    <option value="">Select a type</option>
                    {contactSchema.shape.projectType.options.map((option) => <option key={option} value={option}>{option}</option>)}
                  </select>
                  {errors.projectType ? <span id="projectType-error" className="mt-1 block text-xs text-rose-300">{errors.projectType}</span> : null}
                </label>
                <label className="block text-sm text-white/70">
                  Budget Range
                  <select
                    value={form.budget}
                    onChange={(event) => handleChange('budget', event.target.value)}
                    onBlur={() => handleBlur('budget')}
                    aria-invalid={Boolean(errors.budget)}
                    aria-describedby={errors.budget ? 'budget-error' : undefined}
                    className="mt-2 min-h-11 w-full rounded-xl border border-white/10 bg-[#111114] px-3.5 py-3 text-white"
                  >
                    <option value="">Select a range</option>
                    {site.contact.budgetOptions.map((option) => <option key={option} value={option}>{option}</option>)}
                  </select>
                  {errors.budget ? <span id="budget-error" className="mt-1 block text-xs text-rose-300">{errors.budget}</span> : null}
                </label>
              </div>

              <label className="block text-sm text-white/70">
                Message
                <textarea
                  value={form.message}
                  onChange={(event) => handleChange('message', event.target.value)}
                  onBlur={() => handleBlur('message')}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'message-error' : undefined}
                  className="mt-2 min-h-[160px] w-full rounded-xl border border-white/10 bg-[#111114] px-3.5 py-3 text-white placeholder:text-white/35"
                  placeholder="Tell me about your idea..."
                  minLength={20}
                  maxLength={2000}
                  required
                />
                {errors.message ? <span id="message-error" className="mt-1 block text-xs text-rose-300">{errors.message}</span> : null}
              </label>

              <div aria-hidden="true" className="absolute -left-[10000px] h-px w-px overflow-hidden">
                <label htmlFor="website">Leave this field empty</label>
                <input id="website" type="text" name="website" value={form.website} onChange={(event) => handleChange('website', event.target.value)} tabIndex={-1} autoComplete="off" />
              </div>

              <div
                ref={errorSummaryRef}
                tabIndex={-1}
                aria-live="polite"
                aria-atomic="true"
                className="min-h-[24px] text-sm focus-visible:outline-none"
              >
                {status === 'success' ? <div className="flex items-center gap-2 text-emerald-300"><CheckCircle2 size={18} /> {message}</div> : null}
                {status === 'error' ? (
                  <div className="space-y-2 text-rose-300">
                    <p>{message}</p>
                    {showMailtoFallback ? <a href={mailtoUrl} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/20 px-4 py-2.5 text-sm font-medium text-white">Email directly</a> : null}
                  </div>
                ) : null}
                {status === 'not-configured' ? (
                  <div className="space-y-2 text-white/75">
                    <p>{message}</p>
                    <a href={mailtoUrl} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-medium text-[#111114]">Open in my email app</a>
                  </div>
                ) : null}
                {status === 'submitting' ? <div className="flex items-center gap-2 text-white/75"><LoaderCircle size={16} className="animate-spin" /> Sending...</div> : null}
              </div>

              <button type="submit" disabled={status === 'submitting'} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-accent px-5 py-3.5 text-sm font-medium text-white transition-opacity hover:bg-accent/90 disabled:cursor-not-allowed disabled:opacity-70">
                Send Message <ArrowRight size={16} />
              </button>
            </form>
          </div>
        </div>
      </Container>
    </section>
  );
}
