'use client';

import React from 'react';
import Link from 'next/link';
import {
  FileText,
  UploadCloud,
  Cpu,
  Scale,
  Clock,
  ArrowRight,
  CheckCircle2,
  Sparkles
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

export default function HowItWorksPage() {
  const { loginDemo } = useAuth();

  const steps = [
    {
      num: '01',
      title: 'Tell us what happened',
      subtitle: 'Describe the dispute naturally',
      description:
        'Whether a refund was promised but never credited, a wrong or damaged item was delivered, or a seller rejected your legitimate return, start by explaining what took place in plain language.',
      typicalItems: [
        'Ordered wireless headphones, received incorrect opened box',
        'Pickup completed 7 days ago but refund stuck',
        'Doorstep QC rejected return citing non-existent damage'
      ],
      tag: 'STAGE 1 // INTAKE'
    },
    {
      num: '02',
      title: 'Add your evidence',
      subtitle: 'Gather invoices, receipts, screenshots, and photos',
      description:
        'Upload tax invoices, UPI / Bank debit receipts, support chat transcripts, unboxing photos, and courier return handover slips. Disputiq accepts PDFs, PNGs, JPGs, and WEBP files without requiring pre-sorting.',
      typicalItems: [
        'Official Amazon / Flipkart Tax Invoice (PDF)',
        'UPI Bank Debit / GPay transaction receipt (UTR proof)',
        'Doorstep courier return pickup slip (AWB handover)'
      ],
      tag: 'STAGE 2 // EVIDENCE INBOX'
    },
    {
      num: '03',
      title: 'Disputiq organizes it',
      subtitle: 'Automatic entity extraction & timeline reconstruction',
      description:
        'Our engine extracts order IDs, transaction amounts, GSTINs, and timestamps to build an undisputed, chronological case timeline. We show you all extracted entities on a confirmation card for verification.',
      typicalItems: [
        'Extracts Order ID and gross transaction amounts',
        'Aligns delivery and return handover dates',
        'Identifies written customer support commitments'
      ],
      tag: 'STAGE 3 // RECONSTRUCTION'
    },
    {
      num: '04',
      title: 'Understand your case',
      subtitle: 'Case Readiness (0–100%) & statutory grievance generation',
      description:
        'Receive an objective Case Readiness score detailing verified documentation vs missing proof. Disputiq generates formal escalation letters tailored to Indian consumer protection rules.',
      typicalItems: [
        'Case Readiness score across 4 pillars',
        'Custom Grievance Officer formal notices (Rule 5(3))',
        'National Consumer Helpline (NCH 1915) registration drafts'
      ],
      tag: 'STAGE 4 // READINESS'
    },
    {
      num: '05',
      title: 'Know what to do next',
      subtitle: 'Single audit-ready case file with statutory deadline reminders',
      description:
        'Track responses within the mandatory 48-hour acknowledgment window under the Consumer Protection (E-Commerce) Rules, 2020. Download official PDF case files ready for submission.',
      typicalItems: [
        '48-hour statutory response deadline tracker',
        'Printable Disputiq Case Dossier (PDF)',
        'Pre-litigation docket numbers log'
      ],
      tag: 'STAGE 5 // NEXT ACTION'
    }
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12 text-dark-900">
      {/* Header */}
      <div className="space-y-3 max-w-3xl text-left">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-electric-limeGlow border border-black/10 shadow-editorial-sm text-xs font-mono font-bold text-dark-900">
          <span className="w-2 h-2 rounded-full bg-dark-900 animate-pulse" />
          <span>METHODOLOGY & WORKFLOW</span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-black text-dark-900 tracking-tight leading-[0.95]">
          Five stages to a <br />
          structured case.
        </h1>

        <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-medium">
          We transform messy screenshots, invoices, and support chats into structured, evidence-backed consumer dispute cases.
        </p>
      </div>

      {/* 5 Stages List */}
      <div className="space-y-5">
        {steps.map((s) => (
          <div
            key={s.num}
            className="rounded-3xl border border-black/10 bg-white/70 backdrop-blur-md p-6 sm:p-8 shadow-editorial hover:shadow-editorial-lg hover:-translate-y-0.5 transition-all flex flex-col md:flex-row gap-5 items-start"
          >
            <div className="w-12 h-12 rounded-2xl bg-electric-limeGlow border border-black/10 flex items-center justify-center text-dark-900 shrink-0 font-black text-base font-mono shadow-editorial-sm">
              {s.num}
            </div>

            <div className="space-y-3 flex-1">
              <div className="space-y-0.5">
                <span className="font-mono text-[10px] font-bold text-electric-indigo uppercase tracking-wider block">
                  {s.tag}
                </span>
                <h2 className="text-xl font-black text-dark-900 leading-snug">
                  {s.title}
                </h2>
                <p className="text-xs font-bold text-slate-500">{s.subtitle}</p>
              </div>

              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
                {s.description}
              </p>

              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-1.5 text-xs font-medium">
                <span className="font-bold text-dark-900 block uppercase tracking-wider text-[11px] font-mono">
                  Typical documentation involved:
                </span>
                <ul className="space-y-1 text-slate-700">
                  {s.typicalItems.map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 stroke-[2.5]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom CTA Box */}
      <div className="rounded-3xl border border-black/10 bg-dark-900 text-white p-8 sm:p-12 text-center space-y-4 shadow-editorial-lg">
        <div className="space-y-1">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-electric-lime block">
            READY TO ORGANIZE YOUR EVIDENCE?
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            Start a case in under 3 minutes.
          </h2>
        </div>

        <p className="text-slate-300 text-xs sm:text-sm max-w-md mx-auto leading-relaxed font-medium">
          Upload whatever documents you have. Disputiq will construct your timeline, calculate case readiness, and prepare your next step.
        </p>

        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/start-claim"
            className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-electric-lime hover:bg-electric-limeLight text-dark-900 font-black text-xs uppercase tracking-wider border border-black/10 shadow-editorial transition-all flex items-center justify-center gap-2"
          >
            START A CASE <ArrowRight className="w-4 h-4" />
          </Link>

          <button
            onClick={loginDemo}
            className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs uppercase tracking-wider border border-slate-700 transition-colors flex items-center justify-center gap-1.5"
          >
            <Sparkles className="w-4 h-4 text-electric-lime" /> EXPLORE DEMO CASE
          </button>
        </div>
      </div>
    </div>
  );
}
