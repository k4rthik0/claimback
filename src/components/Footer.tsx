import React from 'react';
import Link from 'next/link';
import DisputiqLogo from '@/components/DisputiqLogo';
import { ShieldCheck, ExternalLink } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-slate-100 bg-white text-slate-600 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 text-left">
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-3.5">
            <DisputiqLogo variant="full" size="lg" withLink={true} showTagline={true} />
            <p className="text-slate-600 leading-relaxed max-w-sm font-normal text-xs pt-1">
              Organize scattered evidence from purchases and services into structured, audit-ready case files.
            </p>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-50 border border-slate-200 text-[11px] font-mono font-medium text-dark-900">
              <ShieldCheck className="w-3.5 h-3.5 text-dark-900" />
              <span>INDIA CONSUMER REDRESSAL OS</span>
            </div>
          </div>

          {/* Product Col */}
          <div className="space-y-2.5">
            <h4 className="font-bold text-dark-900 text-xs uppercase tracking-wider">Product</h4>
            <ul className="space-y-1.5 text-slate-600 font-medium">
              <li><Link href="/start-claim" className="hover:text-dark-900 transition-colors">Start a Case</Link></li>
              <li><Link href="/dashboard" className="hover:text-dark-900 transition-colors">My Cases</Link></li>
              <li><Link href="/how-it-works" className="hover:text-dark-900 transition-colors">How It Works</Link></li>
              <li><Link href="/platforms" className="hover:text-dark-900 transition-colors">Supported Platforms</Link></li>
            </ul>
          </div>

          {/* Resources Col */}
          <div className="space-y-2.5">
            <h4 className="font-bold text-dark-900 text-xs uppercase tracking-wider">Resources</h4>
            <ul className="space-y-1.5 text-slate-600 font-medium">
              <li><Link href="/guides" className="hover:text-dark-900 transition-colors">Dispute Guides</Link></li>
              <li><Link href="/guides/how-to-file-consumer-complaint-india" className="hover:text-dark-900 transition-colors">Consumer Court Filing</Link></li>
              <li>
                <a href="https://consumerhelpline.gov.in" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-dark-900 transition-colors">
                  NCH 1915 <ExternalLink className="w-3 h-3 text-slate-400" />
                </a>
              </li>
              <li>
                <a href="https://edaakhil.nic.in" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-dark-900 transition-colors">
                  e-Daakhil Commission <ExternalLink className="w-3 h-3 text-slate-400" />
                </a>
              </li>
            </ul>
          </div>

          {/* Company & Legal */}
          <div className="space-y-2.5">
            <h4 className="font-bold text-dark-900 text-xs uppercase tracking-wider">Company & Legal</h4>
            <ul className="space-y-1.5 text-slate-600 font-medium">
              <li><Link href="/about" className="hover:text-dark-900 transition-colors">About</Link></li>
              <li><Link href="/contact" className="hover:text-dark-900 transition-colors">Contact</Link></li>
              <li><Link href="/privacy" className="hover:text-dark-900 transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-dark-900 transition-colors">Terms of Service</Link></li>
              <li><Link href="/disclaimer" className="hover:text-dark-900 transition-colors">Disclaimer</Link></li>
            </ul>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-10 pt-6 border-t border-slate-100 space-y-3 text-left">
          <p className="text-[11px] text-slate-500 leading-relaxed font-normal">
            <strong className="text-dark-900 font-semibold">Statutory Disclaimer: </strong>
            Disputiq is an informational and organizational consumer-assistance platform. It is <strong>NOT</strong> a law firm and does <strong>NOT</strong> provide legal representation, legal opinions, or guarantee outcomes. References to the Consumer Protection Act 2019 and E-Commerce Rules 2020 are informational.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2 text-[11px] text-slate-400">
            <p>© 2026 Disputiq Technologies India. All rights reserved.</p>
            <div className="flex items-center gap-4">
              <Link href="/privacy" className="hover:text-dark-900 transition-colors">Privacy</Link>
              <Link href="/terms" className="hover:text-dark-900 transition-colors">Terms</Link>
              <Link href="/disclaimer" className="hover:text-dark-900 transition-colors">Disclaimer</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
