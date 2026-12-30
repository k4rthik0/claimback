'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
const LINKS = [
  { href: '/tools', label: 'Free Tools' },
  { href: '/tools/grievance-directory', label: 'Grievance Emails' },
  { href: '/tools/refund-letter', label: 'Refund Letter' },
  { href: '/tools/scam-checker', label: 'Scam Checker' },
  { href: '/playbooks', label: 'Playbooks' },
  { href: '/guides', label: 'Guides' },
];
export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  return <header className="sticky top-0 z-40 backdrop-blur-md bg-white/60 border-b border-black/5">
    <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
      <Link href="/" className="text-xl font-extrabold tracking-tight text-dark-900">Disputiq</Link>
      <nav className="hidden lg:flex items-center gap-1">
        {LINKS.map(l => <Link key={l.href} href={l.href}
          className={`px-3 py-2 rounded-full text-sm font-bold ${pathname === l.href ? 'bg-dark-900 text-white' : 'text-slate-700 hover:bg-slate-100'}`}>{l.label}</Link>)}
      </nav>
      <div className="flex items-center gap-2">
        <Link href="/tools/my-checklist" className="hidden sm:inline-block px-4 py-2 rounded-full bg-dark-900 text-white text-sm font-bold">My checklist</Link>
        <button aria-label="Toggle menu" onClick={() => setOpen(!open)} className="lg:hidden px-3 py-2 rounded-full border border-black/10 text-sm font-bold">Menu</button>
      </div>
    </div>
    {open && <nav className="lg:hidden px-4 pb-4 flex flex-col gap-1">
      {[...LINKS, { href: '/tools/my-checklist', label: 'My checklist' }, { href: '/platforms', label: 'Platforms' }, { href: '/about', label: 'About' }]
        .map(l => <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="px-3 py-2.5 rounded-2xl bg-white/70 border border-black/5 text-sm font-bold">{l.label}</Link>)}
    </nav>}
  </header>;
}
