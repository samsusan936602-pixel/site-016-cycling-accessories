'use client';

import { useEffect } from 'react';
import Link from 'next/link';

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="site-container empty-state empty-page">
      <p className="eyebrow text-accent-dim">Chainline Supply</p>
      <h1 className="font-[var(--display-font)] font-bold text-3xl text-[var(--text)]">Something went off track</h1>
      <p className="text-[var(--text-secondary)] font-[var(--body-font)] text-sm">
        An unexpected error occurred. Please try again — if the problem persists, contact support@chainlinesupply.com.
      </p>
      <button onClick={reset} className="btn-brand px-8 py-4 text-sm mt-2">
        Try Again
      </button>
      <Link href="/shop" className="text-link">Return to the shop</Link>
    </div>
  );
}
