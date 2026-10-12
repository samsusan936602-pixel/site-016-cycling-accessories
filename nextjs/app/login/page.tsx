'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuthStore } from '@/lib/store/auth';
import { useToast } from '@/components/ui/Toast';
import { FormField } from '@/components/ui/FormField';
import { ArrowRight } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuthStore();
  const { notify } = useToast();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (data.error) { setError(data.error); return; }
      login(data.user);
      notify('Signed in');
      router.push('/account');
    } catch {
      setError('Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="site-container auth-shell">
      <div className="auth-intro"><p className="eyebrow text-accent-dim">Chainline Supply</p><h1>Welcome<br /> back.</h1><p>Sign in to your account, then pick up where your ride kit left off.</p><Link href="/shop" className="text-link">Back to the shop <ArrowRight size={16} /></Link></div>
      <div className="auth-form-panel"><h2>Sign in</h2><p className="field-help mb-6">Fields marked * are required.</p>

      {error && <div role="alert" id="login-error" className="form-error-summary mb-5">{error}</div>}

      <form onSubmit={handleSubmit} className="space-y-4">
        <FormField id="login-email" label="Email" type="email" autoComplete="email" required value={email} onChange={e => setEmail(e.target.value)} />
        <FormField id="login-password" label="Password" type="password" autoComplete="current-password" required value={password} onChange={e => setPassword(e.target.value)} />
        <button type="submit" disabled={loading} className="btn-brand w-full px-6 py-3 text-sm">
          {loading ? 'Signing in...' : 'Sign In'}
        </button>
      </form>

      <p className="text-sm text-[var(--text-secondary)] text-center mt-6">
        Don&apos;t have an account? <Link href="/register" className="link-underline">Create one</Link>
      </p>
      <p className="field-help text-center mt-3"><Link href="/contact" className="link-underline">Need help signing in?</Link></p>
      </div>
    </div>
  );
}
