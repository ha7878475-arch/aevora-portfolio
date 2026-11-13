import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-bg px-6 text-text">
      <div className="max-w-lg text-center">
        <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-text-muted">404</p>
        <h1 className="mt-4 text-5xl font-semibold tracking-[-0.06em]">Page not found</h1>
        <p className="mt-4 text-lg text-text-muted">The page you were looking for does not exist or has moved.</p>
        <Link href="/" className="mt-8 inline-flex rounded-full bg-accent px-5 py-3 text-sm font-medium text-white">Return home</Link>
      </div>
    </main>
  );
}
