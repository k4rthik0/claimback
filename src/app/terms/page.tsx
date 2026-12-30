import React from 'react';
import Link from 'next/link';

export default function TermsPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8 text-dark-900 text-xs sm:text-sm">
      <div className="space-y-2 text-left">
        <span className="text-xs font-mono font-bold uppercase tracking-wider text-electric-indigo">
          LEGAL & TERMS
        </span>
        <h1 className="text-4xl sm:text-5xl font-black text-dark-900 tracking-tight">
          Terms of Service
        </h1>
        <p className="text-slate-500 text-xs font-mono">
          Last Updated: 24 August 2026 • Governed by the Laws of India
        </p>
      </div>

      <div className="rounded-3xl border border-black/10 bg-white/70 backdrop-blur-md p-7 shadow-editorial space-y-5 text-slate-700 leading-relaxed font-medium">
        <div>
          <h2 className="text-base font-black text-dark-900">1. Nature of the Service</h2>
          <p className="mt-1">
            Disputiq is a software-enabled consumer dispute organization, evidence extraction, and documentation tool. Disputiq is NOT a law firm and does not provide legal representation, legal advice, or court appearances.
          </p>
        </div>

        <div>
          <h2 className="text-base font-black text-dark-900">2. User Responsibility</h2>
          <p className="mt-1">
            You represent that all information, documents, and statements provided in your claim file are accurate and truthful. You are solely responsible for reviewing and approving all generated complaint drafts before transmitting them to third parties or official bodies.
          </p>
        </div>

        <div>
          <h2 className="text-base font-black text-dark-900">3. No Guarantee of Dispute Outcome</h2>
          <p className="mt-1">
            Dispute resolution and refund approvals depend entirely on platform policies, factual evidence merits, and decisions by statutory authorities. Disputiq makes no warranty or guarantee of dispute outcome.
          </p>
        </div>
      </div>
    </div>
  );
}
