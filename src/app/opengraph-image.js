import { ImageResponse } from 'next/og';

export const alt = 'Zorvique Concept and Solutions — custom software, mobile apps, and AI for US businesses';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px 80px',
          background: 'radial-gradient(circle at 85% 20%, #2a2f3a 0%, #0a0c10 55%)',
          color: '#ffffff',
          fontFamily: 'serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
          <svg width="88" height="88" viewBox="0 0 48 48">
            <circle cx="24" cy="24" r="20.5" fill="none" stroke="#d5d9df" strokeWidth="3" />
            <path fill="#e9ebee" d="M15 13.5h18.6v2.4L19.6 32.2h13.2l1.4-3.6h1.3l-.6 5.9H14.4v-2.3l14-16.3H17.6l-1.3 3.3H15V13.5Z" />
          </svg>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: 40, letterSpacing: 10, color: '#e9ebee' }}>ZORVIQUE</span>
            <span style={{ fontSize: 18, letterSpacing: 5, color: '#8e96a3', fontFamily: 'sans-serif' }}>
              CONCEPTS & SOLUTIONS
            </span>
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <span style={{ fontSize: 72, lineHeight: 1.05, maxWidth: 940 }}>
            Software that fits the way your business actually works.
          </span>
          <span style={{ marginTop: 28, fontSize: 26, color: '#b6bcc6', fontFamily: 'sans-serif' }}>
            Custom software · Mobile apps · AI · eCommerce — for businesses across the US
          </span>
        </div>
      </div>
    ),
    size,
  );
}
