import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'FAQ — Chainline Supply',
  description: 'Answers about cycling accessories, compatibility, shipping, returns, accounts, and checkout.',
  alternates: { canonical: '/faq' },
};

export default function FAQLayout({ children }: { children: ReactNode }) {
  return children;
}
