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

export default function HowItWorksPage() {
  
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
      subtitle: 'You confirm the details; Disputiq builds the timeline',
      description:
        'Disputiq does not guess facts from your documents. You enter and confirm the order ID, amount and dates, and the case timeline is built from what you provide.',
      typicalItems: [
        'You enter the order ID and amount',
        'Aligns delivery and return handover dates',
        'Records written customer support commitments you add'
      ],
      tag: 'STAGE 3 // RECONSTRUCTION'
    },
    {
      num: '04',
      title: 'Understand your case',
      subtitle: 'Case Readiness (0–100%) & grievance drafts',
      description:
        'See a Case Readiness checklist score (an internal guide, not a legal measure) showing documentation you have vs missing proof, plus escalation drafts citing Indian consumer protection rules.',
      typicalItems: [
        'Case Readiness score across 4 pillars',
        'Grievance Officer draft notices (Rule 4(5))',
        'National Consumer Helpline (NCH 1915) registration drafts'
      ],
      tag: 'STAGE 4 // READINESS'
    },
    {
      num: '05',
      title: 'Know what to do next',
      subtitle: 'One case file with deadline reminders',
      description:
        'Track the 48-hour acknowledgement and one-month redressal timeline under Rule 4(5) of the Consumer Protection (E-Commerce) Rules, 2020, and download a PDF case summary.',
      typicalItems: [
        '48-hour acknowledgement deadline tracker',
        'Printable Disputiq Case Dossier (PDF)',
        'Docket / ticket numbers log'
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
            Start a case.
          </h2>
        </div>

        <p className="text-slate-300 text-xs sm:text-sm max-w-md mx-auto leading-relaxed font-medium">
          Upload whatever documents you have. Disputiq will construct your timeline, calculate case readiness, and prepare your next step.
        </p>

        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/tools/grievance-directory"
            className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-electric-lime hover:bg-electric-limeLight text-dark-900 font-black text-xs uppercase tracking-wider border border-black/10 shadow-editorial transition-all flex items-center justify-center gap-2"
          >
            START A CASE <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
