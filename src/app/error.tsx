'use client';

export default function ErrorPage({ retry }: { error: unknown; retry: () => void }) {
  return (
    <main className="flex min-h-[60vh] items-center justify-center bg-bg px-6 text-text">
      <div className="max-w-lg text-center">
        <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-text-muted">AEVORA</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-[-0.05em]">Something went wrong.</h1>
        <p className="mt-4 text-text-muted">The page could not be displayed. Please try again.</p>
        <button type="button" onClick={retry} className="mt-8 min-h-11 rounded-full bg-accent px-5 py-3 text-sm font-medium text-white">Try again</button>
      </div>
    </main>
  );
}
