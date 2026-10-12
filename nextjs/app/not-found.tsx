import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '404 — Page Not Found | Chainline Supply',
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <div className="site-container empty-state error-page">
      <p className="error-number" aria-hidden="true">404</p>
      <h1>This route isn&rsquo;t on the map.</h1>
      <p className="text-[var(--text-secondary)] font-[var(--body-font)] text-sm">
        The page you&rsquo;re looking for doesn&rsquo;t exist or has been moved. Head back to the shop and keep riding.
      </p>
      <Link href="/shop" className="btn-brand mt-2">Back to shop</Link>
    </div>
  );
}
