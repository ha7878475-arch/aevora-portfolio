'use client';

export default function GlobalError({ retry }: { error: unknown; retry: () => void }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, minHeight: '100vh', background: '#FBFBFD', color: '#111114', fontFamily: 'Arial, sans-serif' }}>
        <main style={{ display: 'grid', minHeight: '100vh', placeItems: 'center', padding: '24px', textAlign: 'center' }}>
          <div style={{ maxWidth: '480px' }}>
            <p style={{ fontSize: '12px', letterSpacing: '0.18em' }}>AEVORA</p>
            <h1 style={{ fontSize: '40px', letterSpacing: '-0.05em' }}>Something went wrong.</h1>
            <p style={{ color: '#6B6B76', lineHeight: 1.6 }}>The page could not be displayed. Please try again.</p>
            <button type="button" onClick={retry} style={{ minHeight: '44px', marginTop: '24px', border: 0, borderRadius: '24px', background: '#3B5BFF', color: 'white', padding: '0 20px', cursor: 'pointer' }}>Try again</button>
          </div>
        </main>
      </body>
    </html>
  );
}
