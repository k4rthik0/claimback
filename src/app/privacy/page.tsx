import React from 'react';
import Link from 'next/link';

export default function PrivacyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8 text-dark-900 text-xs sm:text-sm">
      <div className="space-y-2 text-left">
        <span className="text-xs font-mono font-bold uppercase tracking-wider text-electric-indigo">
          LEGAL & GOVERNANCE
        </span>
        <h1 className="text-4xl sm:text-5xl font-black text-dark-900 tracking-tight">
          Privacy Policy
        </h1>
        <p className="text-slate-500 text-xs font-mono">
          Last Updated: 24 August 2026 • Compliant with Digital Personal Data Protection (DPDP) Act, 2023
        </p>
      </div>

      <div className="rounded-3xl border border-black/10 bg-white/70 backdrop-blur-md p-7 shadow-editorial space-y-5 text-slate-700 leading-relaxed font-medium">
        <div>
          <h2 className="text-base font-black text-dark-900">1. Data Minimization & Isolation</h2>
          <p className="mt-1">
            Disputiq collects and processes only the personal data strictly required to organize your consumer dispute. This includes your name, email, order identifiers, transaction amounts, and documentary evidence files (such as tax invoices, courier slips, and chat transcripts).
          </p>
        </div>

        <div>
          <h2 className="text-base font-black text-dark-900">2. How Your Data is Used</h2>
          <p className="mt-1">
            Documentary evidence uploaded to Disputiq is parsed solely to extract factual metadata (order IDs, dates, GSTINs, UTR numbers) and generate structured timeline events and dispute letters. Your data is never sold, shared with data brokers, or used for third-party commercial advertising.
          </p>
        </div>

        <div>
          <h2 className="text-base font-black text-dark-900">3. Right to Erasure</h2>
          <p className="mt-1">
            In full alignment with the DPDP Act 2023, you maintain complete ownership of your case files and evidence. You can delete any uploaded document or entire dispute case at any time directly from your dashboard, which immediately purges all associated records.
          </p>
        </div>
      </div>
    </div>
  );
}
