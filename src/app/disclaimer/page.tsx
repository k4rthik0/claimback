import React from 'react';
import Link from 'next/link';
import { AlertCircle, ShieldCheck } from 'lucide-react';

export default function DisclaimerPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8 text-dark-900 text-xs sm:text-sm">
      <div className="space-y-2 text-left">
        <span className="text-xs font-mono font-bold uppercase tracking-wider text-electric-indigo">
          STATUTORY COMPLIANCE
        </span>
        <h1 className="text-4xl sm:text-5xl font-black text-dark-900 tracking-tight">
          Statutory Disclaimer
        </h1>
        <p className="text-slate-500 text-xs font-mono">
          Notice regarding the nature and scope of services provided by Disputiq Technologies India.
        </p>
      </div>

      <div className="rounded-3xl border border-black/10 bg-white/70 backdrop-blur-md p-7 shadow-editorial space-y-5 text-slate-700 leading-relaxed font-medium">
        <div className="p-4 rounded-2xl bg-amber-100 border border-black/10 text-dark-900 font-bold text-xs leading-relaxed flex items-start gap-3 shadow-editorial-sm">
          <AlertCircle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
          <div>
            <strong>Disputiq is NOT a law firm and is NOT an AI lawyer. </strong>
            We do not provide legal representation, legal opinions, or court advocacy, and we never guarantee dispute outcomes.
          </div>
        </div>

        <div>
          <h2 className="text-base font-black text-dark-900">1. Software Assistance Only</h2>
          <p className="mt-1">
            Disputiq provides document organisation, timeline visualisation, and informational complaint drafts based on details you enter. It does not extract or verify facts from your documents for you. No attorney-client relationship is formed by using Disputiq.
          </p>
        </div>

        <div>
          <h2 className="text-base font-black text-dark-900">2. Statutory Framework References</h2>
          <p className="mt-1">
            References to the Consumer Protection Act 2019, the Consumer Protection (E-Commerce) Rules 2020, and the National Consumer Helpline (NCH 1915) are strictly informational to help users understand official dispute resolution avenues available in India.
          </p>
        </div>

        <div>
          <h2 className="text-base font-black text-dark-900">3. Independent Verification</h2>
          <p className="mt-1">
            Users must verify all generated facts, order IDs, and correspondence drafts prior to submission to any merchant, grievance officer, or government portal. If you require legal advice or representation before a Consumer Disputes Redressal Commission, please consult a qualified advocate registered with the Bar Council of India.
          </p>
        </div>
      </div>
    </div>
  );
}
