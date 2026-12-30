'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ShieldCheck,
  FileText,
  Copy,
  Check,
  CheckCircle2,
  Clock,
  ExternalLink,
  ChevronRight,
  AlertCircle,
  Sparkles,
  FileCheck2,
  GitCommit,
  Scale
} from 'lucide-react';
import { useToast } from '@/context/ToastContext';

interface Scenario {
  id: string;
  label: string;
  platform: string;
  logo: string;
  caseNumber: string;
  item: string;
  amount: number;
  status: string;
  issue: string;
  evidenceStrength: number;
  evidenceCount: number;
  tatHours: number;
  nextAction: string;
  timeline: { date: string; title: string; desc: string; type: string }[];
  evidenceItems: { name: string; category: string; size: string }[];
  sampleComplaintSnippet: string;
  caseLink: string;
}

const SCENARIOS: Scenario[] = [
  {
    id: 'refund_pending',
    label: 'Refund not received',
    platform: 'Amazon India',
    logo: 'F',
    caseNumber: 'DQ-2026-84920',
    item: 'Sony WH-CH720N Wireless Headphones',
    amount: 4999,
    status: 'Waiting for Response',
    issue: 'Refund Pending After Return Pickup',
    evidenceStrength: 91,
    evidenceCount: 4,
    tatHours: 48,
    nextAction: 'Follow up with Amazon Grievance Officer regarding pending refund of ₹4,999',
    timeline: [
      { date: '12 Aug 2026', title: 'Order Placed & Payment Debited', desc: 'Paid ₹4,999 via UPI (Axis Bank UTR 622419284102)', type: 'purchase' },
      { date: '14 Aug 2026', title: 'Wrong Product Delivered', desc: 'Opened manufacturer seal identified; return requested', type: 'issue' },
      { date: '15 Aug 2026', title: 'Courier Return Handover', desc: 'Picked up by ATS courier (AWB ATSIN8492019284)', type: 'pickup' },
      { date: '18 Aug 2026', title: 'Refund Window Overdue', desc: 'Support promised credit by 18 Aug; bank confirms non-credit', type: 'overdue' }
    ],
    evidenceItems: [
      { name: 'Amazon_Tax_Invoice_403-9182741.pdf', category: 'Tax Invoice with GSTIN', size: '148 KB' },
      { name: 'UPI_Payment_Confirmation_GPay.png', category: 'Bank UTR & UPI Debit Receipt', size: '294 KB' },
      { name: 'Amazon_Return_Pickup_Receipt.jpg', category: 'Doorstep Courier Handover Slip', size: '381 KB' },
      { name: 'Support_Chat_Transcript.pdf', category: 'Customer Support Refund Promise Log', size: '210 KB' }
    ],
    sampleComplaintSnippet: `To: grievance-officer@amazon.in
Subject: Formal Grievance under Consumer Protection (E-Commerce) Rules 2020: Order #403-9182741-2918401 (INR 4,999.00)

Respected Grievance Officer,
I am writing to register a formal dispute regarding non-receipt of refund for returned item picked up on 15 August 2026 (AWB: ATSIN8492019284). Under Rule 5(3) of Consumer Protection (E-Commerce) Rules 2020, kindly effect settlement within 48 hours.`,
    caseLink: '/cases/case_demo_amazon_4999'
  },
  {
    id: 'wrong_product',
    label: 'Wrong product',
    platform: 'Flipkart',
    logo: 'F',
    caseNumber: 'DQ-2026-91042',
    item: 'Motorola Edge 50 Pro (12GB/256GB)',
    amount: 29999,
    status: 'Action Required',
    issue: 'Wrong/Damaged Product Delivered',
    evidenceStrength: 88,
    evidenceCount: 5,
    tatHours: 48,
    nextAction: 'Submit Photo Dossier & Doorstep QC Dispute to Flipkart Nodal Desk',
    timeline: [
      { date: '08 Aug 2026', title: 'Order Placed & Prepaid', desc: 'Paid ₹29,999 via Credit Card', type: 'purchase' },
      { date: '10 Aug 2026', title: 'Delivered Damaged Unit', desc: 'Outer shipping box crushed, phone screen cracked', type: 'issue' },
      { date: '10 Aug 2026', title: 'Return Request Rejected', desc: 'Seller rejected return alleging customer damage', type: 'rejected' },
      { date: '12 Aug 2026', title: 'Unboxing Video Documented', desc: 'Continuous uncut unboxing video prepared', type: 'evidence' }
    ],
    evidenceItems: [
      { name: 'Flipkart_Tax_Invoice_OD1298492.pdf', category: 'Official Tax Invoice', size: '172 KB' },
      { name: 'Cracked_Screen_Photo_With_AWB.jpg', category: 'Defect & Courier Label Photo', size: '520 KB' },
      { name: 'Continuous_Unboxing_Video.mp4', category: 'Continuous Uncut Unboxing Proof', size: '4.2 MB' },
      { name: 'Seller_Rejection_Screenshot.png', category: 'Arbitrary Return Rejection Log', size: '310 KB' }
    ],
    sampleComplaintSnippet: `To: grievance.officer@flipkart.com
Subject: Formal Notice: Defective Product & Unfair Trade Practice (Order #OD129849201948102 - INR 29,999.00)

Respected Grievance Officer,
Defective electronics item delivered with cracked screen despite intact shipping seal. Clear unboxing proof attached...`,
    caseLink: '/start-claim'
  },
  {
    id: 'never_arrived',
    label: 'Order never arrived',
    platform: 'Zepto / Blinkit',
    logo: 'Z',
    caseNumber: 'DQ-2026-38491',
    item: 'Quick Grocery Order (12 Items)',
    amount: 1850,
    status: 'Waiting for Response',
    issue: 'Order Marked Delivered but Not Received',
    evidenceStrength: 95,
    evidenceCount: 3,
    tatHours: 24,
    nextAction: 'Submit Non-Delivery Affidavit & Digital Bill to Nodal Redressal Desk',
    timeline: [
      { date: '19 Aug 2026, 08:30 AM', title: 'Order Placed & Prepaid', desc: 'Paid ₹1,850 via UPI for urgent grocery supplies', type: 'purchase' },
      { date: '19 Aug 2026, 08:42 AM', title: 'Marked Delivered (Fake OTP)', desc: 'Rider marked parcel delivered without reaching location', type: 'issue' },
      { date: '19 Aug 2026, 09:00 AM', title: 'Bot Closed Ticket', desc: 'Automated chatbot claimed order was completed', type: 'bot' }
    ],
    evidenceItems: [
      { name: 'Zepto_Digital_Invoice_Bill.pdf', category: 'In-App Itemized Invoice', size: '92 KB' },
      { name: 'Building_Security_Log_Proof.jpg', category: 'Guard Register Confirms No Entry', size: '410 KB' },
      { name: 'Rider_Call_Attempt_Log.png', category: 'Unanswered Call Record', size: '180 KB' }
    ],
    sampleComplaintSnippet: `To: grievance.officer@zeptonow.com
Subject: Urgent Escalation: Undelivered Order Falsely Marked Complete - Order #ZP-84920 (INR 1,850.00)

Respected Nodal Officer,
Order was falsely marked delivered without delivery or OTP handover. Security logs verify no delivery rider arrived...`,
    caseLink: '/start-claim'
  }
];

export default function HeroPreviewCard() {
  const [activeScenarioId, setActiveScenarioId] = useState<string>('refund_pending');
  const [previewTab, setPreviewTab] = useState<'timeline' | 'evidence' | 'letter' | 'next_step'>('timeline');
  const [activeStepIndex, setActiveStepIndex] = useState<number>(3);
  const [copied, setCopied] = useState(false);
  const { showToast } = useToast();

  const current = SCENARIOS.find(s => s.id === activeScenarioId) || SCENARIOS[0];

  const handleCopyLetter = () => {
    navigator.clipboard.writeText(current.sampleComplaintSnippet);
    setCopied(true);
    showToast('Grievance notice snippet copied to clipboard', 'success');
    setTimeout(() => setCopied(false), 2000);
  };

  const interactiveSteps = [
    { num: '1', title: 'Bought item', desc: `Paid ₹${new Intl.NumberFormat('en-IN').format(current.amount)}` },
    { num: '2', title: 'Issue arose', desc: current.issue },
    { num: '3', title: 'Evidence uploaded', desc: `${current.evidenceCount} verified documents` },
    { num: '4', title: 'Disputiq organized', desc: `Score: ${current.evidenceStrength}/100` },
    { num: '5', title: 'Next step clear', desc: 'Rule 5(3) notice ready' }
  ];

  return (
    <div className="w-full rounded-2xl border border-black/10 bg-white/70 backdrop-blur-md shadow-editorial-lg overflow-hidden text-left text-dark-900 transition-all">
      {/* Top Bar: Interactive Scenario Selector Tabs */}
      <div className="px-4 py-3 bg-slate-100 border-b-2 border-dark-900 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-xs font-black uppercase tracking-wider text-dark-900">Try an Interactive Case Demo:</span>
        </div>

        {/* 3 Scenario Buttons */}
        <div className="flex items-center gap-1.5 bg-white p-1 rounded-xl border border-black/10 text-xs">
          {SCENARIOS.map((scen) => (
            <button
              key={scen.id}
              onClick={() => {
                setActiveScenarioId(scen.id);
              }}
              className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                activeScenarioId === scen.id
                  ? 'bg-dark-900 text-white shadow-xs font-black'
                  : 'text-slate-700 hover:text-dark-900'
              }`}
            >
              {scen.label}
            </button>
          ))}
        </div>
      </div>

      {/* Interactive 5-Step Progress Ribbon */}
      <div className="px-4 py-2.5 bg-slate-50 border-b-2 border-slate-200 hidden sm:grid grid-cols-5 gap-2 text-xs">
        {interactiveSteps.map((st, idx) => (
          <button
            key={idx}
            onClick={() => {
              setActiveStepIndex(idx);
              if (idx === 2) setPreviewTab('evidence');
              else if (idx === 3) setPreviewTab('timeline');
              else if (idx === 4) setPreviewTab('letter');
              else setPreviewTab('timeline');
            }}
            className={`text-left p-2 rounded-xl border transition-colors ${
              activeStepIndex === idx ? 'bg-electric-limeGlow border-dark-900 font-bold' : 'border-transparent opacity-70 hover:opacity-100'
            }`}
          >
            <div className="flex items-center gap-1 text-[11px] text-dark-900">
              <span className="font-mono font-black">{st.num}.</span>
              <span className="font-bold truncate">{st.title}</span>
            </div>
            <div className="text-[10px] text-slate-600 truncate">{st.desc}</div>
          </button>
        ))}
      </div>

      {/* Case Header Details */}
      <div className="p-6 border-b-2 border-slate-100 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <span className="text-xs font-black px-2.5 py-0.5 rounded bg-slate-100 text-dark-900 border border-slate-300">
              {current.platform}
            </span>
            <span className="text-xs font-mono font-bold text-slate-500">
              #{current.caseNumber}
            </span>
            <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-950 border border-dark-900">
              {current.status}
            </span>
          </div>
          <h3 className="font-black text-dark-900 text-base sm:text-lg">
            {current.item}
          </h3>
          <div className="text-xs text-slate-600 flex items-center gap-3 pt-0.5">
            <span>Issue: <strong className="text-dark-900 font-bold">{current.issue}</strong></span>
            <span>•</span>
            <span>Disputed: <strong className="text-dark-900 font-black">₹{new Intl.NumberFormat('en-IN').format(current.amount)}</strong></span>
          </div>
        </div>

        {/* Evidence Strength Gauge */}
        <div className="p-3.5 rounded-2xl bg-electric-limeGlow border border-black/10 flex items-center gap-3 shrink-0 shadow-editorial-sm">
          <div>
            <span className="text-[10px] font-mono uppercase font-bold text-dark-900 block tracking-wider">
              Evidence Strength
            </span>
            <div className="flex items-baseline gap-1 mt-0.5">
              <span className="text-2xl font-black text-dark-900">{current.evidenceStrength}</span>
              <span className="text-xs text-dark-900/60 font-bold">/100</span>
            </div>
          </div>
          <div className="w-9 h-9 rounded-xl bg-white border border-black/10 flex items-center justify-center text-dark-900">
            <ShieldCheck className="w-5 h-5 text-dark-900" />
          </div>
        </div>
      </div>

      {/* Sub-view Navigation Tabs */}
      <div className="px-6 pt-3 border-b-2 border-slate-100 flex items-center gap-4 text-xs font-bold">
        <button
          onClick={() => setPreviewTab('timeline')}
          className={`pb-2.5 border-b-2 transition-colors ${
            previewTab === 'timeline'
              ? 'border-dark-900 text-dark-900 font-black'
              : 'border-transparent text-slate-500 hover:text-dark-900'
          }`}
        >
          Timeline ({current.timeline.length})
        </button>
        <button
          onClick={() => setPreviewTab('evidence')}
          className={`pb-2.5 border-b-2 transition-colors ${
            previewTab === 'evidence'
              ? 'border-dark-900 text-dark-900 font-black'
              : 'border-transparent text-slate-500 hover:text-dark-900'
          }`}
        >
          Evidence Vault ({current.evidenceCount})
        </button>
        <button
          onClick={() => setPreviewTab('next_step')}
          className={`pb-2.5 border-b-2 transition-colors ${
            previewTab === 'next_step'
              ? 'border-dark-900 text-dark-900 font-black'
              : 'border-transparent text-slate-500 hover:text-dark-900'
          }`}
        >
          Recommended Action
        </button>
        <button
          onClick={() => setPreviewTab('letter')}
          className={`pb-2.5 border-b-2 transition-colors ${
            previewTab === 'letter'
              ? 'border-dark-900 text-dark-900 font-black'
              : 'border-transparent text-slate-500 hover:text-dark-900'
          }`}
        >
          Grievance Notice Draft
        </button>
      </div>

      {/* Tab 1: Chronological Timeline */}
      {previewTab === 'timeline' && (
        <div className="p-6 space-y-3">
          {current.timeline.map((step, idx) => (
            <div key={idx} className="flex items-start justify-between gap-3 text-xs">
              <div className="flex items-start gap-2.5">
                <div className="w-2 h-2 rounded-full bg-dark-900 mt-1.5 shrink-0" />
                <div>
                  <span className="font-bold text-dark-900 font-mono">{step.date}</span>
                  <span className="text-slate-400 mx-1.5">—</span>
                  <span className="font-black text-dark-900">{step.title}:</span>
                  <span className="text-slate-600 ml-1 font-medium">{step.desc}</span>
                </div>
              </div>
              <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-slate-100 border border-dark-900 text-dark-900 shrink-0">
                Verified
              </span>
            </div>
          ))}
        </div>
      )}

      {/* Tab 2: Evidence Vault */}
      {previewTab === 'evidence' && (
        <div className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          {current.evidenceItems.map((item, idx) => (
            <div key={idx} className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5 truncate">
                <FileText className="w-4 h-4 text-dark-900 shrink-0" />
                <div className="truncate">
                  <div className="font-bold text-dark-900 truncate">{item.name}</div>
                  <div className="text-[10px] text-slate-500 font-medium">{item.category} • {item.size}</div>
                </div>
              </div>
              <span className="text-emerald-800 font-bold flex items-center gap-1 text-[11px] shrink-0">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 stroke-[2.5]" /> Parsed
              </span>
            </div>
          ))}
        </div>
      )}

      {/* Tab 3: Recommended Action */}
      {previewTab === 'next_step' && (
        <div className="p-6 space-y-3 text-xs">
          <div className="p-5 rounded-2xl bg-dark-900 text-white space-y-2.5 shadow-editorial">
            <div className="flex items-center gap-2 font-mono text-electric-lime text-[11px] font-bold">
              <Sparkles className="w-4 h-4 text-electric-lime" />
              <span>STATUTORY ESCALATION RECOMMENDATION</span>
            </div>
            <p className="text-slate-200 leading-relaxed font-medium">
              {current.nextAction}. Under Rule 5(3) of the Consumer Protection (E-Commerce) Rules, 2020, companies must send a written acknowledgment within 48 hours.
            </p>
            <div className="pt-2">
              <button
                onClick={() => setPreviewTab('letter')}
                className="px-4 py-2 rounded-xl bg-electric-lime text-dark-900 font-black text-xs uppercase hover:bg-electric-limeLight transition-all"
              >
                View Pre-Filled Notice →
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Tab 4: Grievance Notice */}
      {previewTab === 'letter' && (
        <div className="p-6 relative text-xs">
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-dark-900 font-mono text-[11px] leading-relaxed whitespace-pre-wrap max-h-48 overflow-y-auto">
            {current.sampleComplaintSnippet}
          </div>
          <button
            onClick={handleCopyLetter}
            className="absolute top-8 right-8 px-3 py-1.5 rounded-lg bg-white hover:bg-slate-100 text-dark-900 text-[11px] font-bold flex items-center gap-1 transition-colors border border-black/10 shadow-editorial-sm"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? 'Copied' : 'Copy Text'}
          </button>
        </div>
      )}

      {/* Next Action Footer Banner */}
      <div className="px-6 py-4 bg-slate-100 border-t-2 border-dark-900 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
        <div className="space-y-0.5">
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-500 block">
            NEXT ACTION // 48H STATUTORY WINDOW
          </span>
          <span className="font-bold text-dark-900 line-clamp-1">
            {current.nextAction}
          </span>
        </div>

        <Link
          href={current.caseLink}
          className="px-4 py-2 rounded-xl bg-dark-900 hover:bg-slate-800 text-white font-black text-xs uppercase tracking-wider shrink-0 flex items-center justify-center gap-1.5 transition-all border border-black/10 shadow-editorial-sm hover:-translate-y-0.5"
        >
          Open Case File <ArrowRight className="w-3.5 h-3.5 text-electric-lime" />
        </Link>
      </div>
    </div>
  );
}
