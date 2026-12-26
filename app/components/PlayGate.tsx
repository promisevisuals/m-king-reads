'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { isPlayApp } from '../../lib/playstore';

/** Pages for buying (Plus, support, adverts) are not part of the Google Play app. */
export default function PlayGate({ children }: { children: React.ReactNode }) {
  const [play, setPlay] = useState(false);
  useEffect(() => setPlay(isPlayApp()), []);
  if (!play) return <>{children}</>;
  return (
    <main className="container" style={{ minHeight: '60vh', display: 'grid', placeItems: 'center', textAlign: 'center' }}>
      <div>
        <h1 className="h2">This page isn&apos;t part of the app.</h1>
        <p><Link className="btn btnGold" href="/">Back to books</Link></p>
      </div>
    </main>
  );
}
