import Link from 'next/link';
import { Mail, Phone, MapPin, ArrowUpRight } from 'lucide-react';
import { siteConfig, categories } from '@/config/site';
import { PaymentIcons } from '@/components/ui/PaymentIcons';

const support = [['About us', '/about'], ['Contact', '/contact'], ['FAQ', '/faq'], ['Shipping', '/shipping'], ['Returns', '/returns']];
const legal = [['Terms', '/terms'], ['Privacy', '/privacy'], ['Refund policy', '/refund'], ['Warranty', '/warranty'], ['Accessibility', '/accessibility'], ['Cookie policy', '/cookie-policy'], ['Prop 65', '/prop65']];

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-container">
        <div className="footer-heading"><p className="font-display">Set up.<br />Head out.</p><Link href="/shop" className="text-link">Find your next part <ArrowUpRight size={18} /></Link></div>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-x-8 gap-y-10">
          <div className="col-span-2 footer-brand"><Link href="/" className="brand-wordmark" aria-label="Chainline Supply home">CHAIN<span>LINE</span><small>SUPPLY</small></Link><p className="mt-5 mb-6 max-w-sm text-sm text-text-secondary">Cycling accessories for your daily route and the long way home.</p><address className="not-italic text-sm space-y-3 text-text-secondary"><p className="flex gap-3 items-start"><MapPin size={17} className="shrink-0 mt-1" /><span>{siteConfig.address.line1}<br />{siteConfig.address.city}, {siteConfig.address.state} {siteConfig.address.zip}</span></p><p className="flex gap-3 items-center"><Phone size={17} /><a href="tel:+18002424565" className="link-underline">{siteConfig.phone}</a></p><p className="flex gap-3 items-center"><Mail size={17} /><a href={`mailto:${siteConfig.email}`} className="link-underline break-all">{siteConfig.email}</a></p></address></div>
          <nav aria-label="Shop categories"><h2 className="footer-label">Shop</h2><ul><li><Link href="/shop">All products</Link></li>{categories.map(category => <li key={category.slug}><Link href={`/shop?cat=${category.slug}`}>{category.name.split(' & ')[0]}</Link></li>)}</ul></nav>
          <nav aria-label="Customer support"><h2 className="footer-label">Support</h2><ul>{support.map(([label, href]) => <li key={href}><Link href={href}>{label}</Link></li>)}</ul></nav>
          <nav aria-label="Legal information"><h2 className="footer-label">Information</h2><ul>{legal.map(([label, href]) => <li key={href}><Link href={href}>{label}</Link></li>)}</ul></nav>
        </div>
        <div className="footer-bottom"><PaymentIcons /><Link href="/privacy" className="link-underline text-xs">Do Not Sell My Info</Link><p className="text-xs">© {new Date().getFullYear()} {siteConfig.legal.entityName}</p></div>
      </div>
    </footer>
  );
}
