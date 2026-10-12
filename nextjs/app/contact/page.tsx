'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Mail, Phone, ArrowUpRight } from 'lucide-react';
import { FormField } from '@/components/ui/FormField';
import { siteConfig } from '@/config/site';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState<Partial<Record<keyof typeof form, string>>>({});
  const [draft, setDraft] = useState('');
  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const next: typeof errors = {};
    if (!form.name.trim()) next.name = 'Enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'Enter a valid email address.';
    if (!form.message.trim()) next.message = 'Tell us what you need help with.';
    setErrors(next);
    if (Object.keys(next).length) { document.getElementById(`contact-${Object.keys(next)[0]}`)?.focus(); return; }
    setDraft(`mailto:${siteConfig.email}?subject=${encodeURIComponent(`Chainline Supply question from ${form.name}`)}&body=${encodeURIComponent(`${form.message}\n\nFrom: ${form.name}\nReply to: ${form.email}`)}`);
  };
  return <div className="site-container support-page"><div className="page-masthead"><nav className="breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><span>Contact</span></nav><h1>Let’s talk details.</h1><p>A question about fit, a product, or an order? Start here.</p></div><div className="support-layout"><aside className="contact-details"><h2>Bring your questions.</h2><p>For compatibility questions, include the product name, bike model, and any measurements you already have.</p><a href={`mailto:${siteConfig.email}`}><Mail size={18} />{siteConfig.email}</a><a href="tel:+18002424565"><Phone size={18} />{siteConfig.phone}</a><address className="not-italic text-sm text-text-secondary mt-6">{siteConfig.address.line1}<br />{siteConfig.address.city}, {siteConfig.address.state} {siteConfig.address.zip}</address><Link href="/faq" className="text-link mt-6">Browse the FAQ <ArrowUpRight size={16} /></Link></aside><div>
      <form noValidate onSubmit={submit} className="space-y-5"><p className="field-help">This form prepares an email in your email app. Fields marked * are required.</p>{Object.keys(errors).length > 0 && <p role="alert" className="form-error-summary">Please check the highlighted fields.</p>}<FormField id="contact-name" label="Your name" required autoComplete="name" value={form.name} error={errors.name} onChange={e => { setDraft(''); setForm({ ...form, name: e.target.value }); }} /><FormField id="contact-email" label="Email address" required type="email" autoComplete="email" value={form.email} error={errors.email} onChange={e => { setDraft(''); setForm({ ...form, email: e.target.value }); }} /><div><label htmlFor="contact-message" className="field-label">Your question *</label><textarea id="contact-message" required aria-required="true" aria-invalid={!!errors.message} aria-describedby={errors.message ? 'message-error' : undefined} rows={6} value={form.message} onChange={e => { setDraft(''); setForm({ ...form, message: e.target.value }); }} className="input-brand resize-y" />{errors.message && <p id="message-error" className="field-error">{errors.message}</p>}</div><button type="submit" className="btn-brand">Prepare email <ArrowUpRight size={16} /></button></form>
      {draft && <div className="contact-draft" role="status"><h2>Your message is ready.</h2><p>Open your email app to review and send it.</p><a href={draft} className="text-link">Open email app <ArrowUpRight size={16} /></a></div>}
    </div></div></div>;
}
