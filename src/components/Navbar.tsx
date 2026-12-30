'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, LayoutGrid, Mail, FileText, ShieldCheck, BookOpen, ClipboardCheck, Menu, X } from 'lucide-react';
const LINKS = [
  { href: '/tools', label: 'Free Tools' },
  { href: '/tools/grievance-directory', label: 'Grievance Emails' },
  { href: '/tools/refund-letter', label: 'Refund Letter' },
  { href: '/tools/scam-checker', label: 'Scam Checker' },
  { href: '/playbooks', label: 'Playbooks' },
  { href: '/guides', label: 'Guides' },
];
const RAIL = [
  { href: '/', label: 'Home', Icon: Home },
  { href: '/tools', label: 'Free tools', Icon: LayoutGrid },
  { href: '/tools/grievance-directory', label: 'Grievance emails', Icon: Mail },
  { href: '/tools/refund-letter', label: 'Refund letter', Icon: FileText },
  { href: '/tools/scam-checker', label: 'Scam checker', Icon: ShieldCheck },
  { href: '/playbooks', label: 'Playbooks', Icon: BookOpen },
];
export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const active = (href: string) => href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(href + '/');
  return <>
    {/* Floating glass pill nav, full viewport width */}
    <header className="sticky top-3 sm:top-5 z-40 px-3 sm:px-5 lg:pl-[6.25rem] lg:pr-5">
      <div className="glass-panel nav-notch rounded-full pl-2 pr-2 py-2 flex items-center justify-between gap-3">
        <Link href="/" className="shrink-0 rounded-full bg-white px-5 py-2.5 text-lg font-extrabold tracking-tight text-dark-900 shadow-editorial-sm">Disputiq</Link>
        <nav className="hidden xl:flex items-center gap-1 rounded-full bg-white/50 px-2 py-1">
          {LINKS.map(l => <Link key={l.href} href={l.href}
            className={`px-3.5 py-2 rounded-full text-sm font-bold whitespace-nowrap ${pathname === l.href ? 'bg-dark-900 text-white' : 'text-slate-700 hover:bg-white'}`}>{l.label}</Link>)}
        </nav>
        <div className="flex items-center gap-2 shrink-0">
          <Link href="/tools/my-checklist" className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-dark-900 text-white text-sm font-bold">
            <ClipboardCheck size={16} /> My checklist</Link>
          <button aria-label="Toggle menu" onClick={() => setOpen(!open)} className="xl:hidden w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-editorial-sm">
            {open ? <X size={18} /> : <Menu size={18} />}</button>
        </div>
      </div>
      {open && <nav className="xl:hidden mt-2 glass-panel rounded-[1.75rem] p-2 flex flex-col gap-1">
        {[...LINKS, { href: '/tools/my-checklist', label: 'My checklist' }, { href: '/platforms', label: 'Platforms' }, { href: '/about', label: 'About' }]
          .map(l => <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="px-4 py-3 rounded-2xl bg-white/70 text-sm font-bold">{l.label}</Link>)}
      </nav>}
    </header>

    {/* Left vertical glass icon rail (desktop) */}
    <nav aria-label="Quick tools" className="hidden lg:flex fixed left-5 top-1/2 -translate-y-1/2 z-40 flex-col items-center gap-1.5 glass-panel rounded-full p-2">
      {RAIL.map(({ href, label, Icon }) => <Link key={href} href={href} title={label} aria-label={label}
        className={`rail-btn w-11 h-11 rounded-full flex items-center justify-center ${active(href) && href !== '/tools' || pathname === href ? 'bg-dark-900 text-white' : 'bg-white/60 text-dark-900'}`}>
        <Icon size={19} /></Link>)}
      <span className="w-6 border-t border-black/10 my-1" />
      <Link href="/tools/my-checklist" title="My checklist" aria-label="My checklist"
        className={`rail-btn w-11 h-11 rounded-full flex items-center justify-center ${pathname === '/tools/my-checklist' ? 'bg-dark-900 text-white' : 'bg-white/60 text-dark-900'}`}>
        <ClipboardCheck size={19} /></Link>
    </nav>

    {/* Bottom glass icon bar (mobile / tablet) */}
    <nav aria-label="Quick tools" className="lg:hidden fixed bottom-[max(0.75rem,env(safe-area-inset-bottom))] left-1/2 -translate-x-1/2 z-40 flex items-center gap-1 glass-panel rounded-full p-1.5">
      {RAIL.slice(0, 5).map(({ href, label, Icon }) => <Link key={href} href={href} title={label} aria-label={label}
        className={`rail-btn w-11 h-11 rounded-full flex items-center justify-center ${pathname === href ? 'bg-dark-900 text-white' : 'bg-white/60 text-dark-900'}`}>
        <Icon size={19} /></Link>)}
      <Link href="/tools/my-checklist" title="My checklist" aria-label="My checklist"
        className={`rail-btn w-11 h-11 rounded-full flex items-center justify-center ${pathname === '/tools/my-checklist' ? 'bg-dark-900 text-white' : 'bg-white/60 text-dark-900'}`}>
        <ClipboardCheck size={19} /></Link>
    </nav>
  </>;
}
