'use client';

/** Shown when even the layout fails (e.g. LaunchKit is down and the site settings can't load). */
export default function GlobalError({ reset }: { error: Error; reset: () => void }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: 'system-ui, sans-serif', display: 'grid', placeItems: 'center', minHeight: '100vh', margin: 0, textAlign: 'center' }}>
        <div>
          <h1 style={{ fontSize: 28, fontWeight: 600 }}>We&apos;ll be right back</h1>
          <p style={{ color: '#52525b' }}>The site is temporarily unavailable.</p>
          <button onClick={reset} style={{ marginTop: 16, padding: '10px 18px', borderRadius: 8, border: '1px solid #d4d4d8', background: '#fff', cursor: 'pointer' }}>
            Try again
          </button>
        </div>
      </body>
    </html>
  );
}
