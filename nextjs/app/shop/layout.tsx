import type { Metadata } from 'next';

export const metadata: Metadata = {
  alternates: { canonical: 'https://chainlinesupply.com/shop' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
