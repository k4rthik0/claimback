import React from 'react';
import Link from 'next/link';
export default function PricingPage() {
  return <div className="max-w-3xl mx-auto px-4 sm:px-6 py-14 space-y-6 text-dark-900">
    <h1 className="text-4xl font-extrabold tracking-tight">Free. No account.</h1>
    <p className="text-slate-600">Every Disputiq tool is free and runs in your browser — grievance directory, refund letter generator, scam checker, playbooks, guides and your browser checklist. There is nothing to buy and no checkout.</p>
    <Link href="/tools" className="inline-block px-6 py-3 rounded-full bg-dark-900 text-white font-bold text-sm">Open the free tools</Link>
  </div>;
}
