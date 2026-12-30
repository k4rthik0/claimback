import React from 'react';
import Link from 'next/link';
import { ShieldCheck, HeartHandshake, Scale, ArrowRight } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10 text-dark-900">
      <div className="space-y-2 text-left">
        <span className="text-xs font-mono font-bold uppercase tracking-wider text-electric-indigo">
          MISSION & PHILOSOPHY
        </span>
        <h1 className="text-4xl sm:text-5xl font-black text-dark-900 tracking-tight">
          Empowering Indian consumers with structured evidence.
        </h1>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
          Disputiq was created to solve a widespread systemic problem: Indian consumers lose crores of rupees each year to delayed refunds, wrong deliveries, and circular customer support bots.
        </p>
      </div>

      <div className="rounded-3xl border border-black/10 bg-white/70 backdrop-blur-md p-7 shadow-editorial space-y-4 text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
        <h2 className="text-lg font-black text-dark-900">Why Disputiq Exists</h2>
        <p>
          India&apos;s digital commerce market handles tens of millions of packages every single day. When an order goes wrong, consumers are forced through rigid chatbot decision trees, repetitive verification questions, and passing of blame between platforms, sellers, and courier providers.
        </p>
        <p>
          Most consumers already have the necessary documentation: tax invoices, UPI debit receipts, doorstep pickup slips, and chat logs. However, without structured organization, their legitimate claims are easily ignored.
        </p>
        <p>
          Disputiq provides the software bridge: turning fragmented screenshots into clear, audit-ready case dossiers that demand attention from authorized Grievance Officers and pre-litigation mediation desks.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
        <div className="p-5 rounded-2xl bg-white/70 backdrop-blur-md border border-black/10 shadow-editorial space-y-2">
          <Scale className="w-5 h-5 text-electric-indigo" />
          <h3 className="font-black text-dark-900 text-sm">Consumer Focus</h3>
          <p className="text-slate-600 leading-relaxed font-medium">Built exclusively for consumer rights and transparent dispute resolution.</p>
        </div>
        <div className="p-5 rounded-2xl bg-white/70 backdrop-blur-md border border-black/10 shadow-editorial space-y-2">
          <ShieldCheck className="w-5 h-5 text-electric-indigo" />
          <h3 className="font-black text-dark-900 text-sm">Statutory Grounding</h3>
          <p className="text-slate-600 leading-relaxed font-medium">Referencing actual Indian consumer protection frameworks without fabricating laws.</p>
        </div>
        <div className="p-5 rounded-2xl bg-white/70 backdrop-blur-md border border-black/10 shadow-editorial space-y-2">
          <HeartHandshake className="w-5 h-5 text-electric-indigo" />
          <h3 className="font-black text-dark-900 text-sm">Factual & Professional</h3>
          <p className="text-slate-600 leading-relaxed font-medium">No aggressive threats. Objective facts and structured evidence.</p>
        </div>
      </div>
    </div>
  );
}
