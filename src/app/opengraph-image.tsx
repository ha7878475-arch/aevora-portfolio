import { ImageResponse } from 'next/og';

export const runtime = 'nodejs';

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#0A0A0C', color: '#F5F5F7', fontFamily: 'sans-serif' }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
          <div style={{ fontSize: 64, fontWeight: 700, letterSpacing: -3 }}>AEVORA</div>
          <div style={{ fontSize: 28, color: '#A1A1AA' }}>AI Developer & Automation Engineer</div>
        </div>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
