'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuthStore } from '@/lib/store/auth';
import { useToast } from '@/components/ui/Toast';
import { FormField } from '@/components/ui/FormField';
import { ArrowRight } from 'lucide-react';

export default function RegisterPage() {
  const router = useRouter();
  const { login } = useAuthStore();
  const { notify } = useToast();
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (password.length < 6) { setError('Password must be at least 6 characters'); return; }
    if (password !== confirm) { setError('Passwords do not match'); return; }
    setLoading(true);
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, name }),
      });
      const data = await res.json();
      if (data.error) { setError(data.error); return; }
      login(data.user);
      notify('Account created');
      router.push('/account');
    } catch {
      setError('Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="site-container auth-shell">
      <div className="auth-intro"><p className="eyebrow text-accent-dim">Chainline Supply</p><h1>Your next<br /> starting point.</h1><p>Create an account for your Chainline Supply profile. You can also shop and check out as a guest.</p><Link href="/shop" className="text-link">Explore the catalog <ArrowRight size={16} /></Link></div>
      <div className="auth-form-panel"><h2>Create account</h2><p className="field-help mb-6">Fields marked * are required.</p>

      {error && <div role="alert" className="form-error-summary mb-5">{error}</div>}

      <form onSubmit={handleSubmit} className="space-y-4">
        <FormField id="register-name" label="Name" autoComplete="name" required value={name} onChange={e => setName(e.target.value)} />
        <FormField id="register-email" label="Email" type="email" autoComplete="email" required value={email} onChange={e => setEmail(e.target.value)} />
        <FormField id="register-password" label="Password" type="password" autoComplete="new-password" minLength={6} hint="Use at least 6 characters." required value={password} onChange={e => setPassword(e.target.value)} />
        <FormField id="register-confirm" label="Confirm password" type="password" autoComplete="new-password" required value={confirm} onChange={e => setConfirm(e.target.value)} />
        <button type="submit" disabled={loading} className="btn-brand w-full px-6 py-3 text-sm">
          {loading ? 'Creating account...' : 'Create Account'}
        </button>
      </form>

      <p className="text-sm text-[var(--text-secondary)] text-center mt-6">
        Already have an account? <Link href="/login" className="link-underline">Sign in</Link>
      </p>
      </div>
    </div>
  );
}
