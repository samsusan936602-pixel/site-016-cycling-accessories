'use client';

import Link from 'next/link';
import { User, ShoppingBag, ArrowUpRight, LogOut } from 'lucide-react';
import { useAuthStore } from '@/lib/store/auth';
import { useCartStore } from '@/lib/store/cart';

export default function AccountPage() {
  const { user, isAuthenticated, logout } = useAuthStore();
  const { items } = useCartStore();
  if (!isAuthenticated) return <div className="site-container empty-state empty-page"><User size={40} strokeWidth={1.5} /><h1>Your account awaits.</h1><p>Sign in to view your profile and return to your ride kit.</p><Link href="/login" className="btn-brand">Sign in <ArrowUpRight size={16} /></Link><Link href="/shop" className="text-link">Continue shopping as a guest</Link></div>;
  return <div className="site-container account-page"><div className="page-masthead"><p className="eyebrow text-accent-dim mb-4">Chainline Supply</p><h1>Your account.</h1><p>Welcome back, {user?.name}.</p></div><div className="account-layout"><section><h2 className="text-2xl font-semibold mb-6">Profile</h2><dl className="account-profile"><div><dt>Name</dt><dd>{user?.name}</dd></div><div><dt>Email</dt><dd>{user?.email}</dd></div></dl><button onClick={logout} className="btn-outline mt-7"><LogOut size={16} />Sign out</button></section><section className="account-kit"><ShoppingBag size={28} strokeWidth={1.5} /><h2>Your ride kit</h2><p>{items.reduce((sum, item) => sum + item.quantity, 0)} items in your cart.</p><Link href="/cart" className="text-link">View cart <ArrowUpRight size={16} /></Link><Link href="/shop" className="text-link">Explore accessories <ArrowUpRight size={16} /></Link></section></div></div>;
}
