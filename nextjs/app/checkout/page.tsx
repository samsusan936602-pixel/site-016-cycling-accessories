'use client';

import { useEffect, useRef, useState, type InputHTMLAttributes } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Lock, ArrowRight, ArrowLeft, Check, ShoppingBag } from 'lucide-react';
import { useCartStore, type CartItem } from '@/lib/store/cart';
import { formatPrice } from '@/lib/format';
import { PaymentIcons } from '@/components/ui/PaymentIcons';
import { FormField } from '@/components/ui/FormField';
import { siteConfig } from '@/config/site';

const initialForm = { email: '', firstName: '', lastName: '', address: '', city: '', state: '', zip: '', cardName: '', cardNumber: '', cardExpiry: '', cardCvc: '' };
type Field = keyof typeof initialForm;
type Receipt = { items: CartItem[]; subtotal: number; shipping: number; tax: number; total: number };
const states = 'AL AK AZ AR CA CO CT DE DC FL GA HI ID IL IN IA KS KY LA ME MD MA MI MN MS MO MT NE NV NH NJ NM NY NC ND OH OK OR PA RI SC SD TN TX UT VT VA WA WV WI WY AA AE AP'.split(' ');

export default function CheckoutPage() {
  const { items, clearCart } = useCartStore();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [method, setMethod] = useState('standard');
  const [receipt, setReceipt] = useState<Receipt | null>(null);
  const [encrypted, setEncrypted] = useState(false);
  const stepTitle = useRef<HTMLHeadingElement>(null);
  const previousStep = useRef(step);
  useEffect(() => { setEncrypted(window.location.protocol === 'https:'); }, []);
  useEffect(() => { if (previousStep.current !== step) { stepTitle.current?.focus(); previousStep.current = step; } }, [step]);
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const nonContiguous = ['AK', 'HI', 'AA', 'AE', 'AP'].includes(form.state.toUpperCase());
  const shipping = method === 'express' && !nonContiguous ? siteConfig.shipping.expressRate : subtotal >= siteConfig.shipping.freeThreshold && !nonContiguous ? 0 : siteConfig.shipping.standardRate;
  const tax = Math.round(subtotal * 0.08 * 100) / 100;
  const total = subtotal + shipping + tax;
  const summary = receipt || { items, subtotal, shipping, tax, total };
  const update = (name: Field, value: string) => { setForm(previous => ({ ...previous, [name]: value })); setErrors(previous => ({ ...previous, [name]: undefined })); };
  const field = (name: Field, label: string, props: InputHTMLAttributes<HTMLInputElement> = {}) => <FormField id={name} name={name} label={label} required value={form[name]} error={errors[name]} onChange={event => update(name, event.target.value)} {...props} />;
  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const required: Field[] = step === 1 ? ['email', 'firstName', 'lastName'] : step === 2 ? ['address', 'city', 'state', 'zip'] : ['cardName', 'cardNumber', 'cardExpiry', 'cardCvc'];
    const nextErrors: Partial<Record<Field, string>> = {};
    required.forEach(name => { if (!form[name].trim()) nextErrors[name] = 'Please complete this field.'; });
    if (step === 1 && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) nextErrors.email = 'Enter a valid email address.';
    if (step === 2) {
      if (!states.includes(form.state.toUpperCase())) nextErrors.state = 'Enter a valid two-letter US state code.';
      if (!/^\d{5}(-\d{4})?$/.test(form.zip)) nextErrors.zip = 'Enter a 5-digit ZIP or ZIP+4.';
    }
    if (step === 3) {
      if (!/^\d{15,16}$/.test(form.cardNumber.replace(/\s/g, ''))) nextErrors.cardNumber = 'Enter a 15- or 16-digit card number.';
      const [month, year] = form.cardExpiry.split('/').map(Number);
      if (!/^\d{2}\/\d{2}$/.test(form.cardExpiry) || month < 1 || month > 12 || new Date(2000 + year, month, 1) <= new Date()) nextErrors.cardExpiry = 'Enter a valid future expiry date (MM/YY).';
      if (!/^\d{3,4}$/.test(form.cardCvc)) nextErrors.cardCvc = 'Enter a 3- or 4-digit CVC.';
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) { document.getElementById(Object.keys(nextErrors)[0])?.focus(); return; }
    if (step < 3) { setStep(step + 1); return; }
    setReceipt({ items: items.map(item => ({ ...item })), subtotal, shipping, tax, total });
    clearCart();
    setForm(previous => ({ ...previous, cardNumber: '', cardExpiry: '', cardCvc: '' }));
    setStep(4);
  };

  if (!items.length && step !== 4) return <div className="site-container empty-state empty-page"><ShoppingBag size={40} strokeWidth={1.5} /><h1>Your kit starts here.</h1><p>Add something to your cart before heading to checkout.</p><Link href="/shop" className="btn-brand">Start shopping <ArrowRight size={16} /></Link></div>;

  return <div className="site-container checkout-page"><div className="page-masthead"><nav className="breadcrumb" aria-label="Breadcrumb"><Link href="/cart">Your cart</Link><span>/</span><span>Checkout</span></nav><h1>One last check.</h1><p>Checkout as a guest. Fields marked * are required.</p></div>
    <ol className="checkout-steps" aria-label="Checkout progress">{['Contact', 'Shipping', 'Payment'].map((label, index) => <li key={label} aria-current={step === index + 1 ? 'step' : undefined} className={step >= index + 1 ? 'is-current' : ''}><span>{step > index + 1 ? <Check size={14} /> : `0${index + 1}`}</span>{label}</li>)}</ol>
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 xl:gap-14"><div className="lg:col-span-2">
      {step === 4 ? <section className="checkout-complete"><Check size={32} /><h2 ref={stepTitle} tabIndex={-1}>Checkout complete.</h2><p>Review the details you entered and your checkout summary.</p><dl className="mt-6 space-y-4"><div><dt className="field-label">Contact</dt><dd>{form.firstName} {form.lastName}<br />{form.email}</dd></div><div><dt className="field-label">Shipping address</dt><dd>{form.address}<br />{form.city}, {form.state} {form.zip}</dd></div></dl><Link href="/shop" className="btn-brand mt-8">Continue shopping <ArrowRight size={16} /></Link></section> : <form onSubmit={handleSubmit} noValidate className="checkout-form">
        <h2 ref={stepTitle} tabIndex={-1} className="form-section-title">{step === 1 ? 'Contact information' : step === 2 ? 'Shipping details' : 'Payment details'}</h2>
        {Object.values(errors).some(Boolean) && <p role="alert" className="form-error-summary">Please check the highlighted fields.</p>}
        {step === 1 && <>{field('email', 'Email address', { type: 'email', autoComplete: 'email' })}<div className="form-pair">{field('firstName', 'First name', { autoComplete: 'given-name' })}{field('lastName', 'Last name', { autoComplete: 'family-name' })}</div><p className="field-help">Already have an account? <Link href="/login" className="link-underline">Sign in</Link> or continue as a guest.</p></>}
        {step === 2 && <>{field('address', 'Street address', { autoComplete: 'street-address' })}<div className="form-pair">{field('city', 'City', { autoComplete: 'address-level2' })}{field('state', 'State code', { autoComplete: 'address-level1', maxLength: 2, placeholder: 'NY', onChange: event => { update('state', event.target.value.toUpperCase()); if (['AK', 'HI', 'AA', 'AE', 'AP'].includes(event.target.value.toUpperCase())) setMethod('standard'); } })}</div>{field('zip', 'ZIP code', { autoComplete: 'postal-code', inputMode: 'numeric', maxLength: 10 })}<p className="field-help">United States shipping only.</p><fieldset><legend className="field-label">Shipping method</legend><div className="shipping-methods"><label><input type="radio" name="shipping-method" value="standard" checked={method === 'standard' || nonContiguous} onChange={() => setMethod('standard')} /><span>Standard<small>{subtotal >= siteConfig.shipping.freeThreshold && !nonContiguous ? 'Free' : formatPrice(siteConfig.shipping.standardRate)}</small></span></label><label><input type="radio" name="shipping-method" value="express" disabled={nonContiguous} checked={method === 'express' && !nonContiguous} onChange={() => setMethod('express')} /><span>Express<small>{nonContiguous ? 'Contiguous US only' : formatPrice(siteConfig.shipping.expressRate)}</small></span></label></div></fieldset></>}
        {step === 3 && <><p className="field-help flex gap-2 items-center"><Lock size={15} />{encrypted ? 'Connection encrypted with HTTPS.' : 'Payment details are not stored in your cart.'}</p>{field('cardName', 'Cardholder name', { autoComplete: 'cc-name' })}{field('cardNumber', 'Card number', { autoComplete: 'cc-number', inputMode: 'numeric', maxLength: 19, placeholder: '1234 5678 9012 3456', onChange: event => update('cardNumber', event.target.value.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim()) })}<div className="form-pair">{field('cardExpiry', 'Expiry (MM/YY)', { autoComplete: 'cc-exp', inputMode: 'numeric', placeholder: 'MM/YY', maxLength: 5, onChange: event => { const digits = event.target.value.replace(/\D/g, '').slice(0, 4); update('cardExpiry', digits.length >= 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits); } })}{field('cardCvc', 'CVC', { autoComplete: 'cc-csc', inputMode: 'numeric', maxLength: 4, onChange: event => update('cardCvc', event.target.value.replace(/\D/g, '').slice(0, 4)) })}</div><PaymentIcons /></>}
        <div className="checkout-actions">{step > 1 && <button type="button" className="btn-outline" onClick={() => { setErrors({}); setStep(step - 1); }}><ArrowLeft size={15} />Back</button>}<button type="submit" className="btn-brand">{step === 3 ? 'Place order' : 'Continue'}<ArrowRight size={16} /></button></div>
      </form>}
    </div><aside className="order-summary"><h2>Order summary</h2><div className="checkout-summary-items">{summary.items.map(item => <div key={item.variantId}><Image src={item.image} alt="" width={56} height={56} className="object-contain mix-blend-multiply" /><div><p className="text-xs">{item.title}</p><p className="text-xs text-text-secondary mt-1">{item.quantity} × {formatPrice(item.price)}</p></div><span className="text-xs tabular">{formatPrice(item.price * item.quantity)}</span></div>)}</div><dl className="summary-totals"><div><dt>Subtotal</dt><dd>{formatPrice(summary.subtotal)}</dd></div><div><dt>Shipping</dt><dd>{summary.shipping === 0 ? 'Free' : formatPrice(summary.shipping)}</dd></div><div><dt>Tax (est.)</dt><dd>{formatPrice(summary.tax)}</dd></div><div className="summary-total"><dt>Total</dt><dd>{formatPrice(summary.total)}</dd></div></dl><p className="field-help mt-5">Questions before you finish? <Link href="/contact" className="link-underline">Contact us</Link>.</p></aside></div>
  </div>;
}
