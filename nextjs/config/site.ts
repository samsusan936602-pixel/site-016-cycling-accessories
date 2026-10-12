export const siteConfig = {
  name: 'Chainline Supply',
  tagline: 'Ride Further. Carry Less Worry.',
  description: 'Premium cycling accessories — phone mounts, locks, bags, pumps, care products, and precision components for road, gravel, and commuter bikes.',
  url: 'https://chainlinesupply.com',
  email: 'support@chainlinesupply.com',
  phone: '1-800-CHAINLN',
  address: {
    line1: '500 Madison Ave, Suite 20',
    city: 'New York',
    state: 'NY',
    zip: '10022',
    country: 'United States',
  },
  returnsWindowDays: 7,
  shipping: {
    freeThreshold: 75,
    standardRate: 6.99,
    expressRate: 14.99,
  },
  legal: {
    entityName: 'Chainline Supply LLC',
    jurisdiction: 'New York, NY',
  },
};

export const categories = [
  { slug: 'mounts-accessories', name: 'Mounts & Device Holders', description: 'Phone mounts, computer mounts, and action camera holders for every bar and stem.' },
  { slug: 'bike-locks', name: 'Locks & Security', description: 'U-locks, folding locks, seat locks, and anti-theft accessories that hold up to city riding.' },
  { slug: 'bike-bags', name: 'Bags & Storage', description: 'Saddle bags, handlebar rolls, frame packs, and tool rolls built for all-day rides.' },
  { slug: 'pumps-tools', name: 'Pumps & Repair Tools', description: 'Floor pumps, mini pumps, tire repair kits, multi-tools, and torque wrenches.' },
  { slug: 'care-maintenance', name: 'Care & Protection', description: 'Cleaners, chain lubes, frame protection film, and rust preventatives for year-round rides.' },
  { slug: 'components-bits', name: 'Components & Spares', description: 'Chainrings, grips, pedals, valves, bolts, and spare parts for precise drivetrains.' },
];

export const navLinks = [
  { label: 'Shop All', href: '/shop' },
  { label: 'Mounts', href: '/shop?cat=mounts-accessories' },
  { label: 'Locks', href: '/shop?cat=bike-locks' },
  { label: 'Bags', href: '/shop?cat=bike-bags' },
  { label: 'Pumps & Tools', href: '/shop?cat=pumps-tools' },
  { label: 'Care', href: '/shop?cat=care-maintenance' },
  { label: 'Components', href: '/shop?cat=components-bits' },
  { label: 'About', href: '/about' },
];