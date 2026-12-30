'use client';

import React from 'react';
import {
  CreditCard,
  ShoppingBag,
  FileText,
  Clock,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  ShieldCheck,
  Zap,
  Sparkles
} from 'lucide-react';

export function DisputiqPaymentObject({ className = '' }: { className?: string }) {
  return (
    <div
      className={`rounded-2xl border border-black/10 bg-white/70 backdrop-blur-md p-4 shadow-editorial transition-transform hover:scale-105 duration-200 select-none ${className}`}
    >
      <div className="flex items-center justify-between gap-3 text-xs mb-2">
        <div className="flex items-center gap-1.5 font-black text-dark-900">
          <CreditCard className="w-4 h-4 text-electric-indigo" />
          <span>PAYMENT PROOF</span>
        </div>
        <span className="font-mono text-[10px] font-black px-1.5 py-0.5 rounded bg-electric-limeGlow text-dark-900 border border-dark-900">
          ₹4,999 PAID
        </span>
      </div>

      <div className="text-2xl font-black text-dark-900 tracking-tight">
        ₹4,999<span className="text-xs font-semibold text-slate-500">.00</span>
      </div>

      <div className="mt-2 pt-2 border-t border-slate-100 font-mono text-[10px] text-slate-500 flex items-center justify-between">
        <span>UTR: 622419284102</span>
        <span className="text-emerald-700 font-bold flex items-center gap-0.5">
          <CheckCircle2 className="w-3 h-3 text-emerald-600 stroke-[2.5]" /> Verified
        </span>
      </div>
    </div>
  );
}

export function DisputiqOrderObject({ className = '' }: { className?: string }) {
  return (
    <div
      className={`rounded-2xl border border-black/10 bg-white/70 backdrop-blur-md p-4 shadow-editorial transition-transform hover:scale-105 duration-200 select-none ${className}`}
    >
      <div className="flex items-center justify-between gap-3 text-xs mb-1.5">
        <span className="font-mono text-xs font-bold text-slate-500">ORDER #CB-4821</span>
        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-dark-900 border border-dark-900">
          DELIVERED
        </span>
      </div>
      <div className="font-black text-dark-900 text-sm">
        Sony Wireless Headphones
      </div>
      <div className="mt-2 text-[11px] text-slate-600 flex items-center gap-2">
        <span>Amazon India</span>
        <span>•</span>
        <span className="text-rose-600 font-bold">Wrong product received</span>
      </div>
    </div>
  );
}

export function DisputiqEvidenceObject({ className = '' }: { className?: string }) {
  return (
    <div
      className={`rounded-2xl border border-black/10 bg-white/70 backdrop-blur-md p-4 shadow-editorial-lime transition-transform hover:scale-105 duration-200 select-none ${className}`}
    >
      <div className="flex items-center justify-between text-xs mb-2 font-black text-dark-900">
        <span className="flex items-center gap-1.5">
          <FileText className="w-4 h-4 text-electric-violet" />
          EVIDENCE VAULT
        </span>
        <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-dark-900 text-white font-bold">
          4 EXHIBITS
        </span>
      </div>

      <div className="space-y-1.5 text-xs">
        <div className="flex items-center justify-between p-1.5 rounded-lg bg-slate-50 border border-slate-200 text-[11px]">
          <span className="font-medium text-dark-900">1. Tax_Invoice_403.pdf</span>
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 stroke-[2.5]" />
        </div>
        <div className="flex items-center justify-between p-1.5 rounded-lg bg-slate-50 border border-slate-200 text-[11px]">
          <span className="font-medium text-dark-900">2. Courier_Pickup_Slip.jpg</span>
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 stroke-[2.5]" />
        </div>
        <div className="flex items-center justify-between p-1.5 rounded-lg bg-slate-50 border border-slate-200 text-[11px]">
          <span className="font-medium text-dark-900">3. Support_Chat_Log.png</span>
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 stroke-[2.5]" />
        </div>
      </div>
    </div>
  );
}

export function DisputiqTimelineObject({ className = '' }: { className?: string }) {
  return (
    <div
      className={`rounded-2xl border border-black/10 bg-white/70 backdrop-blur-md p-4 shadow-editorial transition-transform hover:scale-105 duration-200 select-none ${className}`}
    >
      <div className="flex items-center justify-between text-xs mb-2 font-black text-dark-900">
        <span className="flex items-center gap-1.5">
          <Clock className="w-4 h-4 text-slate-800" />
          DISPUTE TIMELINE
        </span>
        <span className="text-[10px] font-bold text-amber-950 bg-amber-100 px-1.5 py-0.5 rounded border border-dark-900">
          OVERDUE
        </span>
      </div>

      <div className="space-y-1 text-[11px] font-medium text-slate-700">
        <div className="flex items-center justify-between">
          <span className="font-bold text-dark-900 font-mono">12 AUG</span>
          <span>Order placed & paid</span>
        </div>
        <div className="flex items-center justify-between text-slate-500">
          <span className="font-bold text-dark-900 font-mono">14 AUG</span>
          <span>Product delivered</span>
        </div>
        <div className="flex items-center justify-between text-slate-500">
          <span className="font-bold text-dark-900 font-mono">15 AUG</span>
          <span>Return pickup completed</span>
        </div>
        <div className="flex items-center justify-between text-rose-700 font-bold bg-rose-50 p-1 rounded border border-rose-200">
          <span className="font-mono">18 AUG</span>
          <span>Refund promised (Pending)</span>
        </div>
      </div>
    </div>
  );
}

export function DisputiqActionObject({ className = '' }: { className?: string }) {
  return (
    <div
      className={`rounded-2xl border border-black/10 bg-gradient-to-br from-dark-950 to-dark-900 text-white p-4 shadow-editorial-violet transition-transform hover:scale-105 duration-200 select-none ${className}`}
    >
      <div className="flex items-center justify-between text-[11px] font-mono text-electric-limeLight font-bold mb-1.5">
        <span>NEXT ACTION</span>
        <span>RULE 5(3)</span>
      </div>
      <div className="font-bold text-white text-xs sm:text-sm leading-snug">
        Follow up with Resident Grievance Officer
      </div>
      <div className="mt-2 text-[10px] text-slate-300 flex items-center justify-between">
        <span>48h Statutory Acknowledgment</span>
        <span className="px-2 py-0.5 rounded bg-electric-lime text-dark-900 font-black text-[10px]">
          READY
        </span>
      </div>
    </div>
  );
}

export function DisputiqCaseObject({ className = '' }: { className?: string }) {
  return (
    <div
      className={`rounded-2xl border border-black/10 bg-electric-limeGlow p-4 shadow-editorial transition-transform hover:scale-105 duration-200 select-none ${className}`}
    >
      <div className="flex items-center justify-between gap-3 text-xs mb-1 font-bold text-dark-900">
        <span className="flex items-center gap-1.5 font-black text-sm">
          <ShieldCheck className="w-4 h-4 text-dark-900" />
          DISPUTIQ CASE
        </span>
        <span className="font-mono text-xs font-black text-dark-900 bg-white px-2 py-0.5 rounded border border-dark-900">
          87/100
        </span>
      </div>
      <div className="text-[11px] font-bold text-dark-900 flex items-center gap-2 pt-1">
        <span>Evidence ✓</span>
        <span>•</span>
        <span>Timeline ✓</span>
        <span>•</span>
        <span>Next step ✓</span>
      </div>
    </div>
  );
}
