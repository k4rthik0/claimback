'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import DisputiqLogo from '@/components/DisputiqLogo';
import {
  Menu,
  X,
  PlusCircle,
  LayoutDashboard,
  Building2,
  BookOpen,
  LogOut,
  Sparkles,
  Plus
} from 'lucide-react';

export default function Navbar() {
  const pathname = usePathname();
  const { user, logout, loginDemo } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: '/how-it-works', label: 'How It Works' },
    { href: '/playbooks', label: 'Playbooks' },
    { href: '/tools/scam-checker', label: 'Scam Checker' },
    { href: '/guides', label: 'Guides' },
    { href: '/pricing', label: 'Pricing' },
    { href: '/about', label: 'About' },
  ];

  const loggedInLinks = [
    { href: '/dashboard', label: 'My Cases', icon: LayoutDashboard },
    { href: '/start-claim', label: 'New Case', icon: PlusCircle },
    { href: '/platforms', label: 'Platforms', icon: Building2 },
    { href: '/guides', label: 'Guides', icon: BookOpen },
  ];

  return (
    <header className="sticky top-3 z-50 w-full px-3 sm:px-5 transition-all">
      {/* Full-width container removing edge gaps on start and end */}
      <div className="glass max-w-7xl mx-auto rounded-full pl-5 pr-3 sm:pl-7 sm:pr-4 h-16 flex items-center justify-between">
        {/* Reverted Disputiq Logo Badge */}
        <div className="flex items-center">
          <DisputiqLogo variant="full" size="md" withLink={true} />
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-1.5 lg:gap-2">
          {user ? (
            <>
              {loggedInLinks.map((link) => {
                const Icon = link.icon;
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`flex items-center gap-2 px-3.5 py-2 text-sm font-bold rounded-full transition-all ${
                      isActive
                        ? 'bg-dark-900 text-white shadow-editorial-sm'
                        : 'text-slate-700 hover:text-dark-900 hover:bg-slate-100'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {link.label}
                  </Link>
                );
              })}
            </>
          ) : (
            <>
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.label}
                    href={link.href}
                    className={`px-3.5 py-2 text-sm font-bold rounded-full transition-colors ${
                      isActive
                        ? 'text-dark-900 bg-slate-100 font-black'
                        : 'text-slate-600 hover:text-dark-900 hover:bg-slate-50'
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </>
          )}
        </nav>

        {/* Right Action Buttons */}
        <div className="hidden md:flex items-center gap-3">
          {user ? (
            <div className="flex items-center gap-3">
              {user.is_demo && (
                <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-amber-100 text-amber-950 border border-amber-300 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
                  Demo mode
                </span>
              )}
              {user.role === 'admin' && (
                <Link
                  href="/admin"
                  className="text-xs font-bold px-3 py-1.5 rounded-lg bg-slate-100 text-dark-900 hover:bg-slate-200 border border-slate-300"
                >
                  Admin
                </Link>
              )}
              <div className="flex items-center gap-3 pl-3 border-l-2 border-slate-200">
                <span className="text-sm font-extrabold text-dark-900 tracking-tight">{user.name}</span>
                <button
                  onClick={logout}
                  className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-full transition-colors"
                  title="Log out"
                  aria-label="Log out"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <button
                onClick={loginDemo}
                className="text-xs sm:text-sm font-bold text-dark-900 hover:bg-slate-50 flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-black/10 shadow-editorial-sm transition-all hover:-translate-y-0.5"
              >
                <Sparkles className="w-4 h-4 text-electric-indigo" />
                Demo Case
              </button>

              <Link
                href="/login"
                className="text-xs sm:text-sm font-bold text-slate-700 hover:text-dark-900 px-3 py-2 rounded-full hover:bg-slate-100 transition-colors"
              >
                Sign In
              </Link>

              {/* High-contrast Black & Lime CTA */}
              <Link
                href="/start-claim"
                className="px-5 py-2.5 text-xs sm:text-sm font-black text-white bg-dark-900 hover:bg-slate-800 rounded-full border border-black/10 shadow-editorial-sm hover:-translate-y-0.5 transition-all flex items-center gap-1.5"
              >
                <Plus className="w-4 h-4 text-electric-lime" />
                Start a Case
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Hamburger */}
        <div className="md:hidden flex items-center gap-2">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-dark-900 hover:bg-slate-100 rounded-full border border-black/10 shadow-editorial-sm"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden glass max-w-7xl mx-auto mt-2 rounded-3xl px-5 pt-4 pb-6 space-y-4">
          <div className="flex flex-col space-y-1.5">
            {user ? (
              <>
                {loggedInLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-3 px-3.5 py-2.5 text-sm font-bold rounded-full text-slate-800 hover:bg-slate-100"
                  >
                    <link.icon className="w-4.5 h-4.5 text-slate-600" />
                    {link.label}
                  </Link>
                ))}
              </>
            ) : (
              <>
                {navLinks.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="px-3.5 py-2.5 text-sm font-bold text-slate-800 hover:text-dark-900 hover:bg-slate-100 rounded-full"
                  >
                    {link.label}
                  </Link>
                ))}
              </>
            )}
          </div>

          <div className="pt-3 border-t-2 border-slate-200 flex flex-col gap-2.5">
            {user ? (
              <div className="flex items-center justify-between p-3.5 bg-slate-50 rounded-2xl border border-slate-200">
                <div>
                  <div className="text-sm font-black text-dark-900">{user.name}</div>
                  <div className="text-xs text-slate-500 font-medium">{user.email}</div>
                </div>
                <button
                  onClick={() => {
                    logout();
                    setMobileMenuOpen(false);
                  }}
                  className="px-3.5 py-1.5 text-xs font-bold text-rose-700 bg-rose-50 border border-rose-200 rounded-full hover:bg-rose-100"
                >
                  Logout
                </button>
              </div>
            ) : (
              <>
                <button
                  onClick={() => {
                    loginDemo();
                    setMobileMenuOpen(false);
                  }}
                  className="w-full py-3 px-3 text-center font-bold text-xs bg-electric-limeGlow text-dark-900 rounded-full border border-black/10 shadow-editorial-sm flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-4 h-4 text-dark-900" />
                  View Demo Dispute Case
                </button>
                <div className="grid grid-cols-2 gap-2.5">
                  <Link
                    href="/login"
                    onClick={() => setMobileMenuOpen(false)}
                    className="py-3 px-3 text-center font-bold text-xs text-dark-900 bg-slate-100 border border-slate-300 rounded-full"
                  >
                    Sign In
                  </Link>
                  <Link
                    href="/start-claim"
                    onClick={() => setMobileMenuOpen(false)}
                    className="py-3 px-3 text-center font-black text-xs text-white bg-dark-900 border border-black/10 rounded-full shadow-editorial-sm"
                  >
                    Start a Case
                  </Link>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
