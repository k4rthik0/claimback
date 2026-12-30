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

export function PaymentObject({ className = '' }: { className?: string }) {
  return (
    <div
      className={`rounded-2xl border border-black/10 bg-white/70 backdrop-blur-md p-4 shadow-editorial transition-transform hover:scale-105 duration-200 select-none ${className}`}
    >
      <div className="flex items-center justify-between gap-3 text-xs mb-2">
        <div className="flex items-center gap-1.5 font-bold text-dark-900">
          <CreditCard className="w-4 h-4 text-electric-indigo" />
          <span>PAYMENT VERIFIED</span>
        </div>
        <span className="font-mono text-[10px] font-bold px-1.5 py-0.5 rounded bg-electric-limeGlow text-dark-900 border border-dark-900">
          UPI DEBIT
        </span>
      </div>

      <div className="text-2xl font-black text-dark-900 tracking-tight">
        ₹4,999<span className="text-xs font-semibold text-slate-500">.00</span>
      </div>

      <div className="mt-2 pt-2 border-t border-slate-100 font-mono text-[10px] text-slate-500 flex items-center justify-between">
        <span>UTR: 622419284102</span>
        <span className="text-emerald-700 font-bold flex items-center gap-0.5">
          <CheckCircle2 className="w-3 h-3 text-emerald-600" /> Matched
        </span>
      </div>
    </div>
  );
}

export function OrderObject({ className = '' }: { className?: string }) {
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
      <div className="font-bold text-dark-900 text-sm">
        Sony Wireless Headphones
      </div>
      <div className="mt-2 text-[11px] text-slate-500 flex items-center gap-2">
        <span>Amazon India</span>
        <span>•</span>
        <span className="text-rose-600 font-semibold">Wrong model received</span>
      </div>
    </div>
  );
}

export function EvidenceStackObject({ className = '' }: { className?: string }) {
  return (
    <div
      className={`rounded-2xl border border-black/10 bg-white/70 backdrop-blur-md p-4 shadow-editorial-lime transition-transform hover:scale-105 duration-200 select-none ${className}`}
    >
      <div className="flex items-center justify-between text-xs mb-2 font-bold text-dark-900">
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
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
        </div>
        <div className="flex items-center justify-between p-1.5 rounded-lg bg-slate-50 border border-slate-200 text-[11px]">
          <span className="font-medium text-dark-900">2. Courier_AWB_Receipt.jpg</span>
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
        </div>
        <div className="flex items-center justify-between p-1.5 rounded-lg bg-slate-50 border border-slate-200 text-[11px]">
          <span className="font-medium text-dark-900">3. Support_Chat_Log.png</span>
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
        </div>
      </div>
    </div>
  );
}

export function TimelineObject({ className = '' }: { className?: string }) {
  return (
    <div
      className={`rounded-2xl border border-black/10 bg-white/70 backdrop-blur-md p-4 shadow-editorial transition-transform hover:scale-105 duration-200 select-none ${className}`}
    >
      <div className="flex items-center justify-between text-xs mb-2 font-bold text-dark-900">
        <span className="flex items-center gap-1.5">
          <Clock className="w-4 h-4 text-slate-800" />
          DISPUTE TIMELINE
        </span>
        <span className="text-[10px] font-bold text-amber-900 bg-amber-100 px-1.5 py-0.5 rounded border border-dark-900">
          OVERDUE
        </span>
      </div>

      <div className="space-y-1 text-[11px] font-medium text-slate-700">
        <div className="flex items-center justify-between">
          <span className="font-bold text-dark-900">12 AUG</span>
          <span>Order placed & paid</span>
        </div>
        <div className="flex items-center justify-between text-slate-500">
          <span className="font-bold text-dark-900">14 AUG</span>
          <span>Wrong item delivered</span>
        </div>
        <div className="flex items-center justify-between text-slate-500">
          <span className="font-bold text-dark-900">15 AUG</span>
          <span>Courier pickup completed</span>
        </div>
        <div className="flex items-center justify-between text-rose-700 font-bold bg-rose-50 p-1 rounded border border-rose-200">
          <span>18 AUG</span>
          <span>Refund deadline elapsed</span>
        </div>
      </div>
    </div>
  );
}

export function NextActionObject({ className = '' }: { className?: string }) {
  return (
    <div
      className={`rounded-2xl border border-black/10 bg-gradient-to-br from-dark-950 to-dark-900 text-white p-4 shadow-editorial-violet transition-transform hover:scale-105 duration-200 select-none ${className}`}
    >
      <div className="flex items-center justify-between text-[11px] font-mono text-electric-limeLight font-bold mb-1.5">
        <span>NEXT STATUTORY STEP</span>
        <span>RULE 5(3)</span>
      </div>
      <div className="font-bold text-white text-xs sm:text-sm leading-snug">
        Follow up with Resident Grievance Officer
      </div>
      <div className="mt-2 text-[10px] text-slate-300 flex items-center justify-between">
        <span>48h Acknowledgment Window</span>
        <span className="px-2 py-0.5 rounded bg-electric-lime text-dark-900 font-extrabold text-[10px]">
          READY
        </span>
      </div>
    </div>
  );
}

export function CaseReadyBadgeObject({ className = '' }: { className?: string }) {
  return (
    <div
      className={`rounded-2xl border border-black/10 bg-electric-limeGlow p-4 shadow-editorial transition-transform hover:scale-105 duration-200 select-none ${className}`}
    >
      <div className="flex items-center justify-between gap-3 text-xs mb-1 font-bold text-dark-900">
        <span className="flex items-center gap-1.5 font-black text-sm">
          <ShieldCheck className="w-4 h-4 text-dark-900" />
          CASE READY
        </span>
        <span className="font-mono text-xs font-black text-dark-900 bg-white px-2 py-0.5 rounded border border-dark-900">
          87/100
        </span>
      </div>
      <div className="text-[11px] font-semibold text-dark-900 flex items-center gap-2 pt-1">
        <span>Evidence ✓</span>
        <span>•</span>
        <span>Timeline ✓</span>
        <span>•</span>
        <span>Next step ✓</span>
      </div>
    </div>
  );
}
