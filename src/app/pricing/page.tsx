'use client';

import React from 'react';
import Link from 'next/link';
import { Check, ArrowRight } from 'lucide-react';
import { useToast } from '@/context/ToastContext';

export default function PricingPage() {
  const { showToast } = useToast();

  const handleSimulateCheckout = (planName: string) => {
    showToast(`Disputiq ${planName} activated`, 'success');
  };

  return (
    <div className="text-slate-900 bg-white py-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto space-y-16">
      {/* Header */}
      <div className="space-y-3 text-left max-w-2xl">
        <span className="text-sm font-semibold text-blue-600 uppercase tracking-wider block">
          Pricing
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 tracking-tight">
          Simple, transparent pricing
        </h1>
        <p className="text-slate-600 text-base sm:text-lg leading-relaxed font-normal">
          No subscriptions, no ongoing retainers. Pay a small one-time fee only when you need full statutory grievance generation and downloadable case dossiers.
        </p>
      </div>

      {/* Pricing Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch text-left">
        {/* FREE */}
        <div className="rounded-2xl border border-slate-200 bg-white/70 backdrop-blur-md p-8 hover:border-slate-300 transition-all flex flex-col justify-between space-y-8 shadow-xs">
          <div className="space-y-4">
            <div>
              <span className="text-xs font-semibold uppercase text-slate-500 block">STARTER</span>
              <h2 className="font-bold text-slate-900 text-2xl">Free Tier</h2>
              <p className="text-xs text-slate-500 mt-1">For single small disputes</p>
            </div>
            <div className="text-4xl font-bold text-slate-900">₹0</div>
            <ul className="space-y-3 text-sm text-slate-600 font-normal">
              <li className="flex items-center gap-2.5"><Check className="w-4 h-4 text-blue-600 shrink-0" /> 1 Active Dispute Case</li>
              <li className="flex items-center gap-2.5"><Check className="w-4 h-4 text-blue-600 shrink-0" /> Basic Evidence Organization</li>
              <li className="flex items-center gap-2.5"><Check className="w-4 h-4 text-blue-600 shrink-0" /> Chronological Timeline</li>
              <li className="flex items-center gap-2.5"><Check className="w-4 h-4 text-blue-600 shrink-0" /> Level 1 Support Draft</li>
            </ul>
          </div>

          <Link
            href="/start-claim"
            className="w-full py-3 text-center rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-900 font-semibold text-sm transition-all"
          >
            Start Free
          </Link>
        </div>

        {/* CLAIM PACK (Standard ₹99) */}
        <div className="rounded-2xl border-2 border-blue-600 bg-white/70 backdrop-blur-md p-8 relative flex flex-col justify-between space-y-8 shadow-md">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-semibold uppercase text-blue-600 block">MOST POPULAR</span>
                <h2 className="font-bold text-slate-900 text-2xl">Single Case Dossier</h2>
                <p className="text-xs text-slate-500 mt-1">Complete resolution dossier for 1 claim</p>
              </div>
              <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-blue-50 text-blue-600">
                POPULAR
              </span>
            </div>
            <div className="text-4xl font-bold text-slate-900">
              ₹99 <span className="text-sm font-normal text-slate-500">/ one-time</span>
            </div>
            <ul className="space-y-3 text-sm text-slate-700 font-medium">
              <li className="flex items-center gap-2.5"><Check className="w-4 h-4 text-blue-600 shrink-0" /> Advanced OCR Document Extraction</li>
              <li className="flex items-center gap-2.5"><Check className="w-4 h-4 text-blue-600 shrink-0" /> Downloadable PDF Case File Dossier</li>
              <li className="flex items-center gap-2.5"><Check className="w-4 h-4 text-blue-600 shrink-0" /> Grievance Officer Formal Notice</li>
              <li className="flex items-center gap-2.5"><Check className="w-4 h-4 text-blue-600 shrink-0" /> National Consumer Helpline Form</li>
              <li className="flex items-center gap-2.5"><Check className="w-4 h-4 text-blue-600 shrink-0" /> 48-Hour Deadline Reminders</li>
            </ul>
          </div>

          <button
            onClick={() => handleSimulateCheckout('Single Case Pack (₹99)')}
            className="w-full py-3 text-center rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm shadow-sm transition-all flex items-center justify-center gap-2"
          >
            Get Single Case File <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* POWER PACK (₹299) */}
        <div className="rounded-2xl border border-slate-200 bg-white/70 backdrop-blur-md p-8 hover:border-slate-300 transition-all flex flex-col justify-between space-y-8 shadow-xs">
          <div className="space-y-4">
            <div>
              <span className="text-xs font-semibold uppercase text-slate-500 block">MULTI-CASE</span>
              <h2 className="font-bold text-slate-900 text-2xl">Dispute Power Pack</h2>
              <p className="text-xs text-slate-500 mt-1">Multi-claim bundle for active shoppers</p>
            </div>
            <div className="text-4xl font-bold text-slate-900">
              ₹299 <span className="text-sm font-normal text-slate-500">/ one-time</span>
            </div>
            <ul className="space-y-3 text-sm text-slate-600 font-normal">
              <li className="flex items-center gap-2.5"><Check className="w-4 h-4 text-blue-600 shrink-0" /> Up to 5 Active Dispute Cases</li>
              <li className="flex items-center gap-2.5"><Check className="w-4 h-4 text-blue-600 shrink-0" /> Unlimited PDF Case File Exports</li>
              <li className="flex items-center gap-2.5"><Check className="w-4 h-4 text-blue-600 shrink-0" /> Priority Grievance Notice Generation</li>
              <li className="flex items-center gap-2.5"><Check className="w-4 h-4 text-blue-600 shrink-0" /> e-Daakhil Commission Filing Summary</li>
            </ul>
          </div>

          <button
            onClick={() => handleSimulateCheckout('Dispute Power Pack (₹299)')}
            className="w-full py-3 text-center rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-900 font-semibold text-sm transition-all"
          >
            Get Power Pack
          </button>
        </div>
      </div>
    </div>
  );
}
