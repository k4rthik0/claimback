'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  DisputiqPaymentObject,
  DisputiqOrderObject,
  DisputiqEvidenceObject,
  DisputiqTimelineObject,
  DisputiqActionObject,
  DisputiqCaseObject
} from '@/components/DisputiqObjects';
import {
  ArrowRight,
  ShieldCheck,
  FileCheck2,
  GitCommit,
  Scale,
  Clock,
  FileText,
  Building2,
  CheckCircle2,
  AlertTriangle,
  ChevronDown,
  ExternalLink,
  XCircle,
  Sparkles,
  Lock,
  Eye,
  HelpCircle,
  Check,
  RefreshCw,
  Zap,
  Copy,
  Edit3,
  Download,
  AlertCircle,
  Plus
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { PLATFORMS_DATA } from '@/lib/platforms-data';
import { useToast } from '@/context/ToastContext';

interface DemoCaseScenario {
  id: string;
  label: string;
  title: string;
  platform: string;
  amount: number;
  orderId: string;
  issue: string;
  evidenceStrength: number;
  verifiedEvidence: string[];
  missingEvidence: string[];
  timeline: { date: string; title: string; desc: string; source: string }[];
  nextAction: string;
  complaintSnippet: {
    recipient: string;
    subject: string;
    body: string;
  };
}

const DEMO_SCENARIOS: Record<string, DemoCaseScenario> = {
  refund_pending: {
    id: 'refund_pending',
    label: 'Refund not received',
    title: 'Refund Pending After Return Pickup',
    platform: 'Amazon India',
    amount: 4999,
    orderId: '403-9182741-2918401',
    issue: 'Item picked up on 15 Aug; promised refund deadline of 18 Aug elapsed without bank credit.',
    evidenceStrength: 91,
    verifiedEvidence: ['Seller Tax Invoice with GSTIN', 'UPI Payment Debit (UTR 622419284102)', 'Courier Return Pickup Slip (AWB ATSIN84920)'],
    missingEvidence: ['Bank credit confirmation / UTR refund reference'],
    timeline: [
      { date: '12 Aug', title: 'Order placed & paid', desc: '₹4,999 paid via UPI (Axis Bank)', source: 'Invoice.pdf' },
      { date: '14 Aug', title: 'Wrong product delivered', desc: 'Opened manufacturer box identified', source: 'Photos.jpg' },
      { date: '15 Aug', title: 'Courier return completed', desc: 'Handover receipt ATSIN84920 recorded', source: 'Pickup_Slip.pdf' },
      { date: '18 Aug', title: 'Refund promised by support', desc: 'Chat transcript promised credit within 3 days', source: 'Support_Chat.png' },
      { date: '24 Aug', title: 'Refund overdue (6 days)', desc: 'Bank statement verifies no incoming credit', source: 'Bank_Statement.pdf' }
    ],
    nextAction: 'Follow up with Amazon Grievance Officer citing Rule 5(3) mandatory 48-hour acknowledgment.',
    complaintSnippet: {
      recipient: 'grievance-officer@amazon.in',
      subject: 'Formal Notice: Uncredited Refund for Returned Order #403-9182741-2918401 (INR 4,999.00)',
      body: `To: The Resident Grievance Officer, Amazon Seller Services Pvt Ltd
Dispute Reference: Order #403-9182741-2918401 (Disputed Sum: INR 4,999.00)

Dear Officer,
I am writing to register a formal grievance under Rule 5(3) of the Consumer Protection (E-Commerce) Rules, 2020. 
The subject order was returned and physically picked up on 15 August 2026 (AWB: ATSIN84920). Despite written confirmation from customer care assuring refund credit by 18 August 2026, no refund has been credited to my account (Bank UTR verified).

Kindly confirm receipt of this grievance within 48 hours and effect immediate settlement.`
    }
  },
  wrong_product: {
    id: 'wrong_product',
    label: 'Wrong product',
    title: 'Wrong / Damaged Product Delivered',
    platform: 'Flipkart',
    amount: 29999,
    orderId: 'OD129849201948102',
    issue: 'Cracked screen smartphone delivered; return request rejected by merchant at quality check.',
    evidenceStrength: 88,
    verifiedEvidence: ['Flipkart Tax Invoice', 'Credit Card Statement', 'Continuous Unboxing Video', 'Cracked Screen Photographs'],
    missingEvidence: ['Independent service center diagnostic report'],
    timeline: [
      { date: '08 Aug', title: 'Order placed & prepaid', desc: 'Paid ₹29,999 via Credit Card', source: 'Invoice.pdf' },
      { date: '10 Aug', title: 'Delivered with cracked screen', desc: 'Outer box damaged upon delivery', source: 'Unboxing_Video.mp4' },
      { date: '10 Aug', title: 'Return request rejected', desc: 'Seller claimed damage occurred post-delivery', source: 'Rejection_Email.eml' },
      { date: '12 Aug', title: 'Uncut video proof compiled', desc: 'Video shows seal intact prior to opening', source: 'Video_Timestamp.mp4' }
    ],
    nextAction: 'Submit Photo Dossier and Uncut Unboxing Proof to Flipkart Nodal Escalation Desk.',
    complaintSnippet: {
      recipient: 'grievance.officer@flipkart.com',
      subject: 'Formal Grievance: Arbitrary Return Rejection for Defective Order #OD129849201948102 (INR 29,999.00)',
      body: `To: The Grievance Officer, Flipkart Internet Pvt Ltd
Dispute Reference: Order #OD129849201948102 (Disputed Sum: INR 29,999.00)

Dear Officer,
This is a formal notice regarding an unfair return rejection. A damaged smartphone with a cracked display was delivered on 10 August 2026. Continuous uncut unboxing footage clearly proves the damage was present upon opening the intact courier package.

Under the Consumer Protection Act 2019, kindly acknowledge this grievance within 48 hours and arrange replacement or refund.`
    }
  },
  not_delivered: {
    id: 'not_delivered',
    label: 'Product not delivered',
    title: 'Order Marked Delivered but Not Received',
    platform: 'Zepto / Quick Commerce',
    amount: 1850,
    orderId: 'ZP-84920194',
    issue: 'Order marked delivered via fake OTP; security entry logs verify no delivery rider arrived.',
    evidenceStrength: 95,
    verifiedEvidence: ['In-App Itemized Invoice', 'UPI Payment Receipt', 'Building Security Gate Register Scan'],
    missingEvidence: ['Call recording with delivery rider'],
    timeline: [
      { date: '19 Aug, 08:30 AM', title: 'Order placed & prepaid', desc: 'Paid ₹1,850 via UPI for grocery order', source: 'Invoice.pdf' },
      { date: '19 Aug, 08:42 AM', title: 'Marked delivered in app', desc: 'Status changed without delivery or OTP', source: 'App_Screenshot.png' },
      { date: '19 Aug, 09:00 AM', title: 'Chatbot closed inquiry', desc: 'Bot claimed order was fulfilled successfully', source: 'Chat_Log.png' },
      { date: '19 Aug, 09:30 AM', title: 'Security log verified', desc: 'Guard register confirms rider never arrived', source: 'Security_Log.jpg' }
    ],
    nextAction: 'Submit Non-Delivery Verification & Digital Bill to Nodal Redressal Desk.',
    complaintSnippet: {
      recipient: 'grievance.officer@zeptonow.com',
      subject: 'Urgent Notice: Non-Delivery Falsely Marked Complete - Order #ZP-84920194 (INR 1,850.00)',
      body: `To: The Nodal Redressal Officer, KiranaKart Technologies Pvt Ltd
Dispute Reference: Order #ZP-84920194 (Disputed Sum: INR 1,850.00)

Dear Officer,
Order #ZP-84920194 was falsely marked delivered on 19 August 2026 without handover or OTP verification. Residential security entry logs verify no courier rider entered the premises.

Kindly acknowledge this dispute within 48 hours and initiate an immediate refund.`
    }
  },
  return_rejected: {
    id: 'return_rejected',
    label: 'Return rejected',
    title: 'Doorstep Return Rejected at Quality Check',
    platform: 'Meesho',
    amount: 2499,
    orderId: 'MS-91827419',
    issue: 'Pickup agent rejected return alleging missing tags, despite original tags intact in factory bag.',
    evidenceStrength: 89,
    verifiedEvidence: ['Meesho Order Invoice', 'Pickup Attempt Photos with Brand Tag', 'Support Ticket Transcript'],
    missingEvidence: ['Courier pickup agent rejection slip'],
    timeline: [
      { date: '05 Aug', title: 'Apparel order delivered', desc: 'Received incorrect size', source: 'Invoice.pdf' },
      { date: '06 Aug', title: 'Return approved in app', desc: 'Pickup scheduled within 48 hours', source: 'App_Status.png' },
      { date: '08 Aug', title: 'Doorstep pickup rejected', desc: 'Agent refused handover citing tag discrepancy', source: 'Pickup_Photo.jpg' },
      { date: '09 Aug', title: 'Tag verification recorded', desc: 'High-res photos prove original factory tags intact', source: 'Tag_Proof.jpg' }
    ],
    nextAction: 'File formal doorstep rejection appeal with Grievance Officer.',
    complaintSnippet: {
      recipient: 'grievance-officer@meesho.com',
      subject: 'Formal Appeal: Improper Doorstep Quality Check Rejection - Order #MS-91827419 (INR 2,499.00)',
      body: `To: The Grievance Officer, Fashnear Technologies Pvt Ltd
Dispute Reference: Order #MS-91827419 (Disputed Sum: INR 2,499.00)

Dear Officer,
A return for Order #MS-91827419 was improperly rejected by the courier agent alleging missing tags. Photographic proof clearly demonstrates all original tags and barcode stickers remain intact.

Under the Consumer Protection (E-Commerce) Rules 2020, kindly re-schedule pickup or issue a direct refund.`
    }
  }
};

export default function LandingPage() {
  const { loginDemo } = useAuth();
  const { showToast } = useToast();

  const [activeScenarioKey, setActiveScenarioKey] = useState<string>('refund_pending');
  const [previewTab, setPreviewTab] = useState<'overview' | 'timeline' | 'evidence' | 'next_step' | 'complaint'>('overview');
  const [transformMode, setTransformMode] = useState<'before' | 'after'>('after');
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [copiedNotice, setCopiedNotice] = useState(false);

  const activeScenario = DEMO_SCENARIOS[activeScenarioKey] || DEMO_SCENARIOS.refund_pending;

  const handleCopyComplaint = () => {
    navigator.clipboard.writeText(activeScenario.complaintSnippet.body);
    setCopiedNotice(true);
    showToast('Complaint text copied to clipboard', 'success');
    setTimeout(() => setCopiedNotice(false), 2000);
  };

  const stepsHowItWorks = [
    {
      num: '01',
      title: 'Tell us what happened',
      desc: 'Explain the dispute in plain words. Whether a refund is overdue, an item arrived broken, or a return was rejected, start with your account of events.'
    },
    {
      num: '02',
      title: 'Drop your evidence',
      desc: 'Upload invoices, UPI debit receipts, support chat transcripts, unboxing photos, and courier return slips into the central Evidence Inbox.'
    },
    {
      num: '03',
      title: 'Disputiq organizes it',
      desc: 'Our engine extracts order IDs, transaction amounts, and timestamps to construct an undisputed, chronological case timeline.'
    },
    {
      num: '04',
      title: 'Understand your case',
      desc: 'See your objective Case Readiness score (0–100%), identify missing proof, and review categorized communications in one place.'
    },
    {
      num: '05',
      title: 'Know what to do next',
      desc: 'Receive recommended next actions and generate pre-filled formal notices for designated Resident Grievance Officers under Rule 5(3).'
    }
  ];

  const faqs = [
    {
      q: 'Is Disputiq a law firm or legal service?',
      a: 'No. Disputiq is an informational and organizational consumer assistance platform. We are NOT a law firm and we do not provide legal advice, legal representation, or court appearances. Disputiq helps consumers organize evidence and draft formal communications.'
    },
    {
      q: 'What kind of documents can I upload?',
      a: 'You can upload PDFs, PNGs, JPGs, and WEBP files up to 15MB. This includes tax invoices, bank/UPI debit receipts, customer support chat transcripts, unboxing photos, and courier return slips.'
    },
    {
      q: 'Does Disputiq contact companies automatically for me?',
      a: 'Disputiq prepares structured formal grievance drafts addressed to verified Resident Grievance Officers. You can choose to copy the draft, launch your email client, or use our 1-click dispatch automation with your explicit confirmation.'
    },
    {
      q: 'What does Case Readiness (0–100%) mean?',
      a: 'Case Readiness evaluates documentation completeness, timeline consistency, and statutory readiness (e.g. presence of tax invoice, bank UTR, courier handover slip). It does NOT measure probability of winning or guarantee any financial refund.'
    },
    {
      q: 'Can I delete my case data at any time?',
      a: 'Yes. In compliance with data privacy regulations, you maintain complete ownership of your data. Deleting a document or case immediately and permanently purges all records.'
    },
    {
      q: 'What is the 48-hour statutory turnaround window?',
      a: 'Under Rule 5(3) of the Consumer Protection (E-Commerce) Rules, 2020, digital commerce platforms operating in India are legally mandated to appoint a Resident Grievance Officer and acknowledge consumer grievances within 48 hours.'
    }
  ];

  return (
    <div className="space-y-28 pb-28 text-dark-900 bg-white overflow-hidden">
      {/* 1. EDITORIAL HERO SECTION */}
      <section className="relative w-full px-4 sm:px-8 lg:px-12 pt-6 sm:pt-10">
        <div className="text-center max-w-5xl mx-auto space-y-6">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-electric-limeGlow border-2 border-dark-900 shadow-editorial-sm text-xs font-mono font-bold text-dark-900">
            <span className="w-2 h-2 rounded-full bg-dark-900 animate-pulse" />
            <span>DISPUTE OPERATING SYSTEM // INDIA REDRESSAL OS</span>
          </div>

          {/* Headline */}
          <div className="space-y-4">
            <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black text-dark-900 tracking-tighter leading-[0.95] text-balance">
              Something went wrong <br className="hidden sm:block" />
              with your purchase?
            </h1>

            <p className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-dark-900 tracking-tight">
              They have your money. <span className="underline decoration-4 decoration-electric-lime underline-offset-4">Let&apos;s figure out what happened.</span>
            </p>
          </div>

          {/* Supporting Statement */}
          <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto font-medium leading-relaxed">
            Organize your evidence, understand your options, and prepare your next step — all in one place.
          </p>

          {/* Dominant & Secondary CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2">
            <Link
              href="/start-claim"
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-dark-900 hover:bg-slate-800 text-white font-black text-xs sm:text-sm uppercase tracking-wider border-2 border-dark-900 shadow-editorial hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2"
            >
              <Plus className="w-4 h-4 text-electric-lime" />
              START A CASE
            </Link>

            <Link
              href="/how-it-works"
              className="w-full sm:w-auto px-7 py-4 rounded-xl bg-white hover:bg-slate-50 text-dark-900 font-bold text-xs sm:text-sm uppercase tracking-wider border-2 border-dark-900 shadow-editorial-sm hover:-translate-y-0.5 transition-all"
            >
              SEE HOW IT WORKS
            </Link>

            <button
              onClick={loginDemo}
              className="w-full sm:w-auto px-6 py-4 rounded-xl bg-electric-limeGlow hover:bg-electric-limeLight text-dark-900 font-black text-xs sm:text-sm uppercase tracking-wider border-2 border-dark-900 shadow-editorial-sm hover:-translate-y-0.5 transition-all flex items-center justify-center gap-1.5"
            >
              <Sparkles className="w-4 h-4 text-dark-900" />
              EXPLORE DEMO
            </button>
          </div>
        </div>

        {/* Floating Product Objects surrounding the Hero - Filled Edge-to-Edge */}
        <div className="relative mt-10 sm:mt-12 w-full">
          {/* Visual Layout: Stylized Objects Framing the Demo */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 lg:gap-6 items-start">
            {/* Left Visual Column */}
            <div className="md:col-span-3 space-y-4 hidden md:block">
              <DisputiqPaymentObject className="rotate-[-2deg]" />
              <DisputiqOrderObject className="rotate-[1deg]" />
              <DisputiqEvidenceObject className="rotate-[-1deg]" />
            </div>

            {/* Center: Live Interactive Demo Card */}
            <div className="md:col-span-12 lg:col-span-6 md:col-span-6 space-y-4">
              <div className="rounded-3xl border-2 border-dark-900 bg-white p-6 sm:p-7 shadow-editorial-lg space-y-5">
                {/* Header & Scenario Selector */}
                <div className="space-y-3 pb-4 border-b-2 border-slate-100">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-black uppercase text-dark-900 tracking-wider">
                      TRY DISPUTIQ // LIVE INTERACTIVE CASE PREVIEW
                    </span>
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-slate-100 border border-dark-900 text-slate-700">
                      DEMO DATA
                    </span>
                  </div>

                  {/* 4 Interactive Scenario Buttons */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                    {Object.keys(DEMO_SCENARIOS).map((key) => {
                      const scen = DEMO_SCENARIOS[key];
                      const isSelected = activeScenarioKey === key;
                      return (
                        <button
                          key={key}
                          onClick={() => {
                            setActiveScenarioKey(key);
                          }}
                          className={`p-2 rounded-xl text-xs font-bold text-center border-2 transition-all ${
                            isSelected
                              ? 'bg-dark-900 text-white border-dark-900 shadow-editorial-sm'
                              : 'bg-white text-slate-700 border-slate-200 hover:border-dark-900'
                          }`}
                        >
                          {scen.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Scenario Summary */}
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold px-2 py-0.5 rounded bg-slate-100 text-dark-900 border border-slate-300">
                        {activeScenario.platform}
                      </span>
                      <span className="text-xs font-mono font-bold text-slate-500">
                        #{activeScenario.orderId}
                      </span>
                    </div>
                    <h3 className="font-black text-dark-900 text-base sm:text-lg">
                      {activeScenario.title}
                    </h3>
                    <div className="text-xs text-slate-600 font-medium">
                      Disputed: <strong className="text-dark-900 font-bold">₹{new Intl.NumberFormat('en-IN').format(activeScenario.amount)}</strong>
                    </div>
                  </div>

                  {/* Case Readiness Gauge */}
                  <div className="p-3 rounded-2xl bg-electric-limeGlow border-2 border-dark-900 text-center shrink-0">
                    <span className="text-[10px] font-mono font-bold text-dark-900 uppercase block">Readiness</span>
                    <span className="text-xl font-black text-dark-900">{activeScenario.evidenceStrength}%</span>
                  </div>
                </div>

                {/* Interactive Tabs within Demo */}
                <div className="flex items-center gap-2 border-b-2 border-slate-100 pb-2 text-xs font-bold">
                  {(['overview', 'timeline', 'evidence', 'next_step', 'complaint'] as const).map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setPreviewTab(tab)}
                      className={`pb-1 px-1 capitalize transition-colors ${
                        previewTab === tab
                          ? 'border-b-2 border-dark-900 text-dark-900 font-black'
                          : 'text-slate-400 hover:text-dark-900'
                      }`}
                    >
                      {tab.replace(/_/g, ' ')}
                    </button>
                  ))}
                </div>

                {/* Tab: Overview / Summary */}
                {previewTab === 'overview' && (
                  <div className="space-y-3 text-xs">
                    <p className="text-slate-700 leading-relaxed bg-slate-50 p-3.5 rounded-xl border border-slate-200 font-medium">
                      {activeScenario.issue}
                    </p>
                    <div className="p-3.5 rounded-xl bg-electric-limeGlow/60 border-2 border-dark-900 text-dark-900 space-y-1">
                      <span className="font-bold block text-dark-900">Recommended Next Step:</span>
                      <p className="text-[11px] font-medium leading-relaxed">{activeScenario.nextAction}</p>
                    </div>
                  </div>
                )}

                {/* Tab: Timeline */}
                {previewTab === 'timeline' && (
                  <div className="space-y-2 text-xs max-h-48 overflow-y-auto">
                    {activeScenario.timeline.map((item, idx) => (
                      <div key={idx} className="flex items-start justify-between gap-2 p-2 rounded-lg bg-slate-50 border border-slate-200">
                        <div>
                          <span className="font-bold text-dark-900 font-mono">{item.date}: </span>
                          <span className="text-slate-800 font-semibold">{item.title}</span>
                          <div className="text-[10px] text-slate-500 font-medium">{item.desc}</div>
                        </div>
                        <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-white border border-slate-200 text-slate-600 shrink-0">
                          {item.source}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Tab: Evidence */}
                {previewTab === 'evidence' && (
                  <div className="space-y-2 text-xs">
                    <div className="space-y-1">
                      <span className="font-bold text-emerald-950 flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 stroke-[2.5]" /> Attached Proof ({activeScenario.verifiedEvidence.length})
                      </span>
                      <ul className="space-y-1 pl-4 list-disc text-slate-700 font-medium">
                        {activeScenario.verifiedEvidence.map((e, idx) => (
                          <li key={idx}>{e}</li>
                        ))}
                      </ul>
                    </div>

                    {activeScenario.missingEvidence.length > 0 && (
                      <div className="space-y-1 pt-2 border-t border-slate-100">
                        <span className="font-bold text-amber-950 flex items-center gap-1">
                          <AlertTriangle className="w-3.5 h-3.5 text-amber-600 stroke-[2.5]" /> Suggested Missing Documentation
                        </span>
                        <ul className="space-y-1 pl-4 list-disc text-slate-600 font-medium">
                          {activeScenario.missingEvidence.map((m, idx) => (
                            <li key={idx}>{m}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}

                {/* Tab: Next Step */}
                {previewTab === 'next_step' && (
                  <div className="p-4 rounded-2xl bg-dark-900 text-white space-y-3 text-xs">
                    <div className="flex items-center justify-between text-electric-lime font-mono font-bold text-[11px]">
                      <span>STATUTORY DEADLINE TRACKING</span>
                      <span>RULE 5(3)</span>
                    </div>
                    <h4 className="font-bold text-white text-sm">
                      {activeScenario.nextAction}
                    </h4>
                    <p className="text-slate-300 text-xs leading-relaxed font-medium">
                      Resident Grievance Officers are legally required to provide written acknowledgment within 48 hours and resolve legitimate claims within 30 days.
                    </p>
                  </div>
                )}

                {/* Tab: Complaint Draft */}
                {previewTab === 'complaint' && (
                  <div className="space-y-2 text-xs">
                    <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 font-mono text-[11px] text-slate-800 leading-relaxed max-h-40 overflow-y-auto">
                      <div className="font-bold text-dark-900 mb-1">To: {activeScenario.complaintSnippet.recipient}</div>
                      <div className="font-bold text-dark-900 mb-2">Subject: {activeScenario.complaintSnippet.subject}</div>
                      <div className="whitespace-pre-wrap">{activeScenario.complaintSnippet.body}</div>
                    </div>
                    <div className="flex items-center justify-between pt-1">
                      <span className="text-[10px] text-slate-500 font-medium">* AI-assisted draft — review before submitting</span>
                      <button
                        onClick={handleCopyComplaint}
                        className="px-3 py-1.5 rounded-lg bg-dark-900 hover:bg-slate-800 text-white font-bold text-xs flex items-center gap-1 shadow-editorial-sm"
                      >
                        {copiedNotice ? <Check className="w-3.5 h-3.5 text-electric-lime" /> : <Copy className="w-3.5 h-3.5" />}
                        {copiedNotice ? 'Copied' : 'Copy Draft'}
                      </button>
                    </div>
                  </div>
                )}

                {/* Card Footer CTA */}
                <div className="pt-2 flex items-center justify-between border-t border-slate-100 text-xs">
                  <span className="text-slate-500 font-medium">Ready to structure your own dispute?</span>
                  <Link
                    href="/start-claim"
                    className="font-black text-dark-900 hover:underline flex items-center gap-1"
                  >
                    Start Real Case →
                  </Link>
                </div>
              </div>
            </div>

            {/* Right Visual Column */}
            <div className="md:col-span-3 space-y-4 hidden md:block">
              <DisputiqTimelineObject className="rotate-[2deg]" />
              <DisputiqActionObject className="rotate-[-1deg]" />
              <DisputiqCaseObject className="rotate-[1deg]" />
            </div>
          </div>
        </div>
      </section>

      {/* 2. PROBLEM SECTION: "The evidence is everywhere." */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-rose-600 bg-rose-50 px-3 py-1 rounded-full border border-rose-200">
            THE REAL PROBLEM
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-dark-900 tracking-tight leading-tight">
            The evidence is everywhere.
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-medium">
            Your order is in one place. Your payment is somewhere else. The support conversation is buried in a chat. When online orders go wrong, everything is disconnected.
          </p>
        </div>

        {/* Editorial Scattered Composition */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <div className="rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 p-5 space-y-2">
            <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-slate-200 text-slate-700">
              PAYMENT APP
            </span>
            <h4 className="font-bold text-dark-900 text-sm">UPI Debit Screenshot</h4>
            <p className="text-xs text-slate-500 leading-relaxed font-medium">
              Shows ₹4,999 debited, Bank UTR number, but no item name or seller GSTIN details.
            </p>
          </div>

          <div className="rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 p-5 space-y-2">
            <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-slate-200 text-slate-700">
              SUPPORT CHAT
            </span>
            <h4 className="font-bold text-dark-900 text-sm">Expired Support Transcript</h4>
            <p className="text-xs text-slate-500 leading-relaxed font-medium">
              Bot promised refund in 3 days, then closed the session. Chat history disappears from app.
            </p>
          </div>

          <div className="rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 p-5 space-y-2">
            <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-slate-200 text-slate-700">
              EMAIL INBOX
            </span>
            <h4 className="font-bold text-dark-900 text-sm">Tax Invoice PDF</h4>
            <p className="text-xs text-slate-500 leading-relaxed font-medium">
              Buried in your inbox with order numbers, but disconnected from delivery tracking and pickup slips.
            </p>
          </div>

          <div className="rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 p-5 space-y-2">
            <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-slate-200 text-slate-700">
              PHOTO GALLERY
            </span>
            <h4 className="font-bold text-dark-900 text-sm">Unboxing & Defect Photos</h4>
            <p className="text-xs text-slate-500 leading-relaxed font-medium">
              Photos showing cracked seal or wrong model, but rejected by frontline agents for lack of context.
            </p>
          </div>

          <div className="rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 p-5 space-y-2">
            <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-slate-200 text-slate-700">
              COURIER SLIP
            </span>
            <h4 className="font-bold text-dark-900 text-sm">Return Pickup AWB</h4>
            <p className="text-xs text-slate-500 leading-relaxed font-medium">
              Physical thermal paper receipt given by delivery agent at doorstep, easy to misplace.
            </p>
          </div>

          <div className="rounded-2xl border-2 border-dark-900 bg-dark-900 text-white p-5 space-y-2 flex flex-col justify-between shadow-editorial">
            <div>
              <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-electric-lime text-dark-900">
                THE DISPUTIQ SOLUTION
              </span>
              <h4 className="font-bold text-white text-sm mt-2">Disputiq brings it together.</h4>
              <p className="text-xs text-slate-300 leading-relaxed font-medium">
                Connect your scattered receipts, chats, and courier slips into one structured, audit-ready case file.
              </p>
            </div>
            <Link href="/start-claim" className="text-xs font-bold text-electric-lime hover:underline flex items-center gap-1 pt-2">
              Start Organizing Now →
            </Link>
          </div>
        </div>
      </section>

      {/* 3. TRANSFORMATION SECTION: BEFORE VS AFTER */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1 text-left">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-dark-900">
              THE TRANSFORMATION
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-dark-900 tracking-tight">
              From scattered evidence to one clear case.
            </h2>
          </div>

          {/* Interactive Toggle */}
          <div className="flex items-center gap-1 bg-slate-100 p-1.5 rounded-xl border-2 border-dark-900 shadow-editorial-sm shrink-0">
            <button
              onClick={() => {
                setTransformMode('before');
              }}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                transformMode === 'before'
                  ? 'bg-rose-500 text-white shadow-xs'
                  : 'text-slate-700 hover:text-dark-900'
              }`}
            >
              BEFORE: Scattered Mess
            </button>
            <button
              onClick={() => {
                setTransformMode('after');
              }}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                transformMode === 'after'
                  ? 'bg-dark-900 text-white shadow-xs'
                  : 'text-slate-700 hover:text-dark-900'
              }`}
            >
              AFTER: One Clear Case
            </button>
          </div>
        </div>

        {/* Transformation Display */}
        {transformMode === 'before' ? (
          <div className="rounded-3xl border-2 border-dashed border-rose-300 bg-rose-50/50 p-8 sm:p-12 space-y-6">
            <div className="flex items-center gap-2 text-rose-900 font-bold text-sm">
              <AlertCircle className="w-5 h-5 text-rose-600" />
              <span>BEFORE DISPUTIQ // FRAGMENTED EVIDENCE & PASSING BLAME</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
              <div className="p-4 rounded-xl bg-white border border-rose-200 space-y-1">
                <span className="font-bold text-dark-900 block">Scattered Across 5 Apps</span>
                <p className="text-slate-600 font-medium">Invoices in email, debits in GPay, unboxing photos in WhatsApp, chats expired in customer portal.</p>
              </div>
              <div className="p-4 rounded-xl bg-white border border-rose-200 space-y-1">
                <span className="font-bold text-dark-900 block">No Timeline Linkage</span>
                <p className="text-slate-600 font-medium">Customer care denies return because delivery timestamps and courier handover slips aren&apos;t aligned.</p>
              </div>
              <div className="p-4 rounded-xl bg-white border border-rose-200 space-y-1">
                <span className="font-bold text-dark-900 block">Generic Chatbot Replies</span>
                <p className="text-slate-600 font-medium">Repeated promises of &quot;3-5 business days&quot; without reaching authorized grievance officers.</p>
              </div>
            </div>

            <div className="text-center pt-2">
              <button
                onClick={() => setTransformMode('after')}
                className="px-6 py-3 rounded-xl bg-dark-900 text-white font-bold text-xs shadow-editorial hover:-translate-y-0.5 transition-all"
              >
                See Disputiq Case Organization →
              </button>
            </div>
          </div>
        ) : (
          <div className="rounded-3xl border-2 border-dark-900 bg-white p-8 sm:p-12 space-y-6 shadow-editorial-lg">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b-2 border-slate-100">
              <div className="flex items-center gap-2 font-black text-dark-900 text-base sm:text-lg">
                <ShieldCheck className="w-6 h-6 text-emerald-600" />
                <span>AFTER DISPUTIQ // AUDIT-READY CASE FILE (#DQ-2026-84920)</span>
              </div>
              <span className="text-xs font-mono font-bold px-3 py-1 rounded-full bg-electric-limeGlow text-dark-900 border border-dark-900">
                CASE READINESS: 91%
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
              <div className="p-4 rounded-xl bg-slate-50 border-2 border-slate-200 space-y-1.5">
                <span className="font-bold text-dark-900 block">1. Unified Timeline</span>
                <p className="text-slate-600 font-medium">12 Aug Order → 14 Aug Delivery → 15 Aug Return → 18 Aug Overdue verified with source tags.</p>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border-2 border-slate-200 space-y-1.5">
                <span className="font-bold text-dark-900 block">2. Verified Evidence</span>
                <p className="text-slate-600 font-medium">Tax Invoice, Bank UTR 622419284102, and ATS AWB Courier Pickup Slip indexed as formal exhibits.</p>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border-2 border-slate-200 space-y-1.5">
                <span className="font-bold text-dark-900 block">3. Rule 5(3) Notice</span>
                <p className="text-slate-600 font-medium">Pre-compiled legal notice addressed to Amazon Resident Grievance Officer with 48h deadline.</p>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border-2 border-slate-200 space-y-1.5">
                <span className="font-bold text-dark-900 block">4. Portable Case Dossier</span>
                <p className="text-slate-600 font-medium">Downloadable PDF Case File ready for National Consumer Helpline (NCH 1915) or e-Daakhil filing.</p>
              </div>
            </div>

            <div className="pt-2 flex items-center justify-between border-t border-slate-100 text-xs">
              <span className="text-slate-500 font-medium">Every document is verified and reviewed by you before any action.</span>
              <Link href="/start-claim" className="font-black text-dark-900 hover:underline flex items-center gap-1">
                Start Your Case File →
              </Link>
            </div>
          </div>
        )}
      </section>

      {/* 4. HOW DISPUTIQ WORKS */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="space-y-2 text-left">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-dark-900">
            FIVE-STAGE METHODOLOGY
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-dark-900 tracking-tight">
            From scattered evidence <br className="hidden sm:block" />
            to a clearer next step.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {stepsHowItWorks.map((st) => (
            <div
              key={st.num}
              className="rounded-2xl border-2 border-dark-900 bg-white p-6 shadow-editorial space-y-3 flex flex-col justify-between hover:-translate-y-1 transition-transform"
            >
              <div className="space-y-3">
                <span className="font-mono text-xl font-black text-dark-900 px-2 py-0.5 rounded bg-electric-limeGlow border border-dark-900 inline-block">
                  {st.num}
                </span>
                <h3 className="font-black text-dark-900 text-base leading-snug">{st.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed font-medium">{st.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. EVIDENCE PIPELINE & VERIFIED SOURCES */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="space-y-2 text-left">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-dark-900">
            EVIDENCE INTEGRITY
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-dark-900 tracking-tight">
            Build your case from what you already have.
          </h2>
          <p className="text-slate-600 text-sm max-w-2xl font-medium">
            Disputiq extracts facts directly from your original files and cites the source for every event on the timeline. We clearly distinguish between original documents and extracted metadata.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
          <div className="p-5 rounded-2xl border-2 border-dark-900 bg-white shadow-editorial space-y-2">
            <span className="font-mono text-[10px] font-bold uppercase text-slate-400 block">STAGE 1 // PAYMENT</span>
            <div className="font-black text-dark-900 text-base">₹4,999.00</div>
            <div className="text-slate-600 font-medium">Verified from: <strong className="text-dark-900">Payment_Receipt.pdf</strong></div>
            <div className="text-[11px] font-mono text-emerald-800 bg-emerald-50 p-1.5 rounded border border-emerald-200 font-bold">
              UTR: 622419284102
            </div>
          </div>

          <div className="p-5 rounded-2xl border-2 border-dark-900 bg-white shadow-editorial space-y-2">
            <span className="font-mono text-[10px] font-bold uppercase text-slate-400 block">STAGE 2 // ORDER</span>
            <div className="font-black text-dark-900 text-base">Order #403-9182741</div>
            <div className="text-slate-600 font-medium">Verified from: <strong className="text-dark-900">Tax_Invoice.pdf</strong></div>
            <div className="text-[11px] font-mono text-slate-700 bg-slate-100 p-1.5 rounded border border-slate-200 font-bold">
              GSTIN: 29AABCU9603R1ZM
            </div>
          </div>

          <div className="p-5 rounded-2xl border-2 border-dark-900 bg-white shadow-editorial space-y-2">
            <span className="font-mono text-[10px] font-bold uppercase text-slate-400 block">STAGE 3 // RETURN</span>
            <div className="font-black text-dark-900 text-base">Pickup Completed</div>
            <div className="text-slate-600 font-medium">Verified from: <strong className="text-dark-900">Courier_AWB.jpg</strong></div>
            <div className="text-[11px] font-mono text-slate-700 bg-slate-100 p-1.5 rounded border border-slate-200 font-bold">
              AWB: ATSIN8492019284
            </div>
          </div>

          <div className="p-5 rounded-2xl border-2 border-dark-900 bg-white shadow-editorial space-y-2">
            <span className="font-mono text-[10px] font-bold uppercase text-slate-400 block">STAGE 4 // PROMISE</span>
            <div className="font-black text-dark-900 text-base">Refund Commitment</div>
            <div className="text-slate-600 font-medium">Verified from: <strong className="text-dark-900">Support_Chat.png</strong></div>
            <div className="text-[11px] font-mono text-amber-900 bg-amber-50 p-1.5 rounded border border-amber-200 font-bold">
              Promised by: 18 Aug 2026
            </div>
          </div>
        </div>
      </section>

      {/* 6. NEXT BEST ACTION SHOWCASE */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="text-left space-y-1">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-dark-900">
            ACTION INTELLIGENCE
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-dark-900 tracking-tight">
            So, what should you do next?
          </h2>
        </div>

        <div className="rounded-3xl border-2 border-dark-900 bg-dark-900 text-white p-8 sm:p-10 shadow-editorial-lg space-y-6">
          <div className="flex items-center justify-between text-xs font-mono text-electric-lime font-bold">
            <span>RECOMMENDED NEXT ACTION</span>
            <span>48H MANDATORY ACKNOWLEDGMENT</span>
          </div>

          <div className="space-y-2">
            <h3 className="text-xl sm:text-2xl font-black text-white leading-snug">
              Your refund was previously promised for 18 August, but hasn&apos;t been credited.
            </h3>
            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed max-w-2xl font-medium">
              <strong>Recommended Step:</strong> Follow up with Amazon&apos;s designated Resident Grievance Officer under Rule 5(3) of the Consumer Protection (E-Commerce) Rules, 2020. Reference your return pickup AWB and Bank UTR proof.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              href="/start-claim"
              className="px-6 py-3 rounded-xl bg-electric-lime hover:bg-electric-limeLight text-dark-900 font-black text-xs uppercase tracking-wider border-2 border-dark-900 shadow-editorial-sm transition-all"
            >
              GENERATE FOLLOW-UP NOTICE →
            </Link>
            <button
              onClick={loginDemo}
              className="px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs border border-slate-600 transition-colors"
            >
              VIEW DEMO EVIDENCE
            </button>
            <button
              onClick={loginDemo}
              className="px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs border border-slate-600 transition-colors"
            >
              VIEW TIMELINE
            </button>
          </div>
        </div>
      </section>

      {/* 7. TRUST SECTION: "Built to help you understand, not to make promises." */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-left space-y-2 max-w-3xl">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-dark-900">
            TRANSPARENCY & INTEGRITY
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-dark-900 tracking-tight">
            Built to help you understand, <br className="hidden sm:block" />
            not to make promises.
          </h2>
          <p className="text-slate-600 text-sm leading-relaxed font-medium">
            Disputiq is a documentation and consumer-assistance tool. We believe in total transparency regarding what our system does and what it does not do.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-xs">
          <div className="p-6 rounded-2xl border-2 border-dark-900 bg-white shadow-editorial space-y-2">
            <div className="flex items-center gap-2 font-black text-dark-900 text-sm">
              <Lock className="w-4 h-4 text-dark-900" />
              <span>YOUR CASE, YOUR CONTROL</span>
            </div>
            <p className="text-slate-600 leading-relaxed font-medium">
              Your documents and dispute details remain strictly your property. In compliance with data privacy regulations, you can download or delete your entire case file at any time.
            </p>
          </div>

          <div className="p-6 rounded-2xl border-2 border-dark-900 bg-white shadow-editorial space-y-2">
            <div className="flex items-center gap-2 font-black text-dark-900 text-sm">
              <Eye className="w-4 h-4 text-dark-900" />
              <span>AI YOU CAN REVIEW</span>
            </div>
            <p className="text-slate-600 leading-relaxed font-medium">
              Every timeline date, order number, and complaint draft is extracted transparently. You review, edit, and approve all drafts before anything is copied or sent.
            </p>
          </div>

          <div className="p-6 rounded-2xl border-2 border-dark-900 bg-white shadow-editorial space-y-2">
            <div className="flex items-center gap-2 font-black text-dark-900 text-sm">
              <ShieldCheck className="w-4 h-4 text-dark-900" />
              <span>NO GUARANTEED OUTCOMES</span>
            </div>
            <p className="text-slate-600 leading-relaxed font-medium">
              Disputiq is NOT a law firm and does not promise refunds, compensation, or dispute wins. We help you present organized, verifiable facts to statutory desks.
            </p>
          </div>

          <div className="p-6 rounded-2xl border-2 border-dark-900 bg-white shadow-editorial space-y-2">
            <div className="flex items-center gap-2 font-black text-dark-900 text-sm">
              <ExternalLink className="w-4 h-4 text-dark-900" />
              <span>OFFICIAL SOURCES ONLY</span>
            </div>
            <p className="text-slate-600 leading-relaxed font-medium">
              We link directly to official Indian government portals: National Consumer Helpline (NCH 1915), e-Daakhil digital court filing, and Dept. of Consumer Affairs rules.
            </p>
          </div>
        </div>
      </section>

      {/* 8. SUPPORTED PLATFORMS SHOWCASE */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="space-y-2 text-left">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-dark-900">
            PLATFORM COVERAGE
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-dark-900 tracking-tight">
            Supported digital platforms in India
          </h2>
          <p className="text-slate-600 text-sm font-medium">
            Pre-configured grievance escalation contacts under the Consumer Protection (E-Commerce) Rules, 2020:
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
          {PLATFORMS_DATA.map((p) => (
            <div
              key={p.id}
              className="p-5 rounded-2xl border-2 border-dark-900 bg-white shadow-editorial space-y-3 flex flex-col justify-between hover:-translate-y-1 transition-transform"
            >
              <div className="space-y-1.5">
                <span className="text-2xl">{p.logo}</span>
                <h4 className="font-bold text-dark-900 text-sm">{p.name}</h4>
                <div className="text-[11px] text-slate-500 font-mono">{p.grievance_information.email}</div>
                <div className="text-[10px] text-emerald-800 font-bold bg-emerald-50 px-2 py-0.5 rounded inline-block border border-emerald-200">
                  48h TAT Window
                </div>
              </div>

              <Link
                href="/start-claim"
                className="font-bold text-dark-900 hover:underline pt-2 text-[11px] flex items-center gap-1"
              >
                Start Case →
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* 9. FAQ SECTION */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="space-y-1 text-left">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-dark-900">
            FREQUENTLY ASKED QUESTIONS
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-dark-900 tracking-tight">
            Questions & Answers
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={idx}
                className="rounded-2xl border-2 border-dark-900 bg-white overflow-hidden shadow-editorial-sm transition-all"
              >
                <button
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full p-5 text-left font-bold text-dark-900 text-sm flex items-center justify-between gap-4 hover:bg-slate-50 transition-colors"
                >
                  <span>{faq.q}</span>
                  <ChevronDown className={`w-4 h-4 text-dark-900 transition-transform ${isOpen ? 'rotate-180 text-dark-900' : ''}`} />
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-xs text-slate-600 leading-relaxed border-t border-slate-100 font-medium">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 10. FINAL EDITORIAL CTA */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="rounded-3xl border-2 border-dark-900 bg-dark-900 text-white p-10 sm:p-16 space-y-6 shadow-editorial-lg relative overflow-hidden">
          <div className="space-y-2">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-electric-lime block">
              THEY HAVE YOUR MONEY.
            </span>

            <h2 className="text-4xl sm:text-6xl font-black text-white tracking-tight leading-tight">
              Let&apos;s figure out what happened.
            </h2>
          </div>

          <p className="text-slate-300 text-sm sm:text-base max-w-xl mx-auto leading-relaxed font-medium">
            Organize your evidence. Understand your options. Know what to do next.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-4">
            <Link
              href="/start-claim"
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-electric-lime hover:bg-electric-limeLight text-dark-900 font-black text-xs sm:text-sm uppercase tracking-wider border-2 border-dark-900 shadow-editorial transition-all flex items-center justify-center gap-2"
            >
              <Plus className="w-4 h-4" />
              START A CASE
            </Link>

            <Link
              href="/how-it-works"
              className="w-full sm:w-auto px-7 py-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs sm:text-sm uppercase tracking-wider border border-slate-700 transition-colors"
            >
              SEE HOW IT WORKS
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
