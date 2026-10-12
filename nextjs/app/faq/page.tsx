'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ChevronDown, ArrowUpRight, Search } from 'lucide-react';

const FAQS = [
  { cat: 'Orders', q: 'How long does shipping take?', a: 'Standard shipping takes 3–5 business days. Express shipping takes 1–2 business days within the contiguous US. Read the shipping policy for destination-specific conditions.' },
  { cat: 'Orders', q: 'Do you ship internationally?', a: 'We currently ship within the United States, including APO/FPO addresses. International shipping is not available.' },
  { cat: 'Orders', q: 'How can I check an order?', a: 'Contact support with your order number and the email address used at checkout.' },
  { cat: 'Products', q: 'Do you sell complete bikes?', a: 'The catalog focuses on accessories, mounts, bags, locks, tools, care products, and smaller components.' },
  { cat: 'Products', q: 'Where can I find product details?', a: 'Open a product to see its image gallery, description, available options, and listed specifications.' },
  { cat: 'Products', q: 'What materials are used?', a: 'Materials vary by product. Check the description for source-supported details, or contact us if the material you need is not listed.' },
  { cat: 'Returns', q: 'What is your return policy?', a: 'The return window is 7 days from delivery. Items must meet the condition and packaging requirements in our Returns Policy.' },
  { cat: 'Returns', q: 'How do I request a return label?', a: 'Contact support with your order number before sending an item back. Read the Returns Policy for label charges and eligibility.' },
  { cat: 'Returns', q: 'Can I exchange an item?', a: 'Contact us within the 7-day window if you need another size or option. Exchanges are subject to availability and the return conditions.' },
  { cat: 'Shipping', q: 'Do you ship to PO Boxes?', a: 'PO Box and APO/FPO shipping is available via USPS, subject to the restrictions in the Shipping Policy.' },
  { cat: 'Shipping', q: 'Is free shipping available?', a: 'Standard shipping is free on orders of $75 or more before tax within the contiguous US.' },
  { cat: 'Shipping', q: 'Do you ship to Hawaii and Alaska?', a: 'Standard shipping is available. The free-shipping offer and express shipping do not apply to Hawaii or Alaska. See the Shipping Policy for details.' },
  { cat: 'Payment', q: 'Where do I enter payment details?', a: 'The third checkout step contains the cardholder, card number, expiry, and CVC fields.' },
  { cat: 'Payment', q: 'Are card details saved in my cart?', a: 'The saved cart contains product options, quantities, and prices. Card details are kept out of the saved cart.' },
  { cat: 'Account', q: 'Do I need an account to order?', a: 'You can add products to your cart and continue through checkout as a guest.' },
  { cat: 'Account', q: 'How do I get help signing in?', a: 'Contact support from the Contact page if you need help with your account or password.' },
  { cat: 'Compatibility', q: 'Will a particular accessory fit my bike?', a: 'Fit depends on the product, mounting points, and your bike or device. Compare the product details with your setup before ordering.' },
  { cat: 'Compatibility', q: 'What if a measurement is not listed?', a: 'Send us the product name, your bike or device model, and the measurement you need. Check compatibility before placing an order.' },
];

export default function FAQPage() {
  const [open, setOpen] = useState<number | null>(0);
  const [query, setQuery] = useState('');
  const cats = [...new Set(FAQS.map(faq => faq.cat))];
  const matches = FAQS.filter(faq => `${faq.q} ${faq.a} ${faq.cat}`.toLowerCase().includes(query.toLowerCase()));
  return <div className="site-container support-page"><div className="page-masthead"><nav className="breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><span>Help</span></nav><h1>A few useful answers.</h1><p>Details on the parts, the process, and what comes next.</p></div><div className="support-layout"><aside className="faq-sidebar"><label htmlFor="faq-search" className="field-label">Search the FAQ</label><div className="relative"><input id="faq-search" type="search" value={query} onChange={e => setQuery(e.target.value)} placeholder="Try shipping or fit" className="input-brand pr-10" /><Search size={17} className="absolute right-3 top-4 pointer-events-none" /></div><nav aria-label="Help topics" className="faq-topic-nav">{cats.filter(cat => matches.some(faq => faq.cat === cat)).map(cat => <a key={cat} href={`#faq-${cat.toLowerCase()}`}>{cat}<ArrowUpRight size={14} /></a>)}</nav><Link href="/contact" className="text-link mt-5">Still a question? <ArrowUpRight size={16} /></Link></aside><div><p className="sr-only" role="status">{matches.length} questions found</p>{cats.map(cat => { const questions = FAQS.map((faq, index) => ({ ...faq, index })).filter(faq => faq.cat === cat && matches.includes(FAQS[faq.index])); return questions.length ? <section key={cat} id={`faq-${cat.toLowerCase()}`} className="faq-group"><h2>{cat}</h2>{questions.map(faq => <div key={faq.index} className="faq-item"><h3><button id={`faq-trigger-${faq.index}`} onClick={() => setOpen(open === faq.index ? null : faq.index)} aria-expanded={open === faq.index} aria-controls={`faq-answer-${faq.index}`}><span>{faq.q}</span><ChevronDown size={18} className={open === faq.index ? 'rotate-180' : ''} /></button></h3><div id={`faq-answer-${faq.index}`} hidden={open !== faq.index} aria-labelledby={`faq-trigger-${faq.index}`}><p>{faq.a}</p></div></div>)}</section> : null; })}{!matches.length && <div className="empty-state"><h2>No matching questions.</h2><p>Try another word, or contact us with your question.</p><button onClick={() => setQuery('')} className="btn-outline">Clear search</button></div>}</div></div></div>;
}
