'use client';

import React from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { GUIDES_DATA } from '@/lib/guides-data';
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  CheckCircle2,
  ShieldCheck,
  ExternalLink
} from 'lucide-react';

export default function GuideView() {
  const params = useParams();
  const slug = params?.slug as string;

  const guide = GUIDES_DATA.find((g) => g.slug === slug);

  if (!guide) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-3">
        <h1 className="text-xl font-black text-dark-900">Guide not found</h1>
        <p className="text-xs text-slate-500">The requested dispute guide does not exist.</p>
        <Link href="/guides" className="inline-flex items-center gap-1 text-xs font-bold text-dark-900">
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Guides
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10 text-dark-900">
      {/* Breadcrumb */}
      <div>
        <Link
          href="/guides"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-dark-900 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Guides Hub
        </Link>
      </div>

      {/* Title & Metadata */}
      <div className="space-y-3 border-b-2 border-dark-900 pb-8">
        <div className="flex items-center gap-2 text-xs">
          <span className="font-bold text-dark-900 px-2 py-0.5 rounded bg-electric-limeGlow border border-dark-900 text-[11px]">
            {guide.category}
          </span>
          <span className="text-slate-300">•</span>
          <span className="text-slate-500 font-mono flex items-center gap-1 text-[11px]">
            <Clock className="w-3.5 h-3.5" /> {guide.readTime}
          </span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-black text-dark-900 tracking-tight leading-tight">
          {guide.title}
        </h1>

        <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-medium">
          {guide.summary}
        </p>
      </div>

      {/* Problem Explanation */}
      <div className="rounded-3xl border border-black/10 bg-white/70 backdrop-blur-md p-7 shadow-editorial space-y-4">
        <h2 className="text-lg font-black text-dark-900">Understanding the Problem</h2>
        <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
          {guide.problemExplanation}
        </p>

        {guide.commonScenarios && (
          <div className="pt-2 space-y-2 text-xs">
            <span className="font-bold text-dark-900">Common Dispute Triggers:</span>
            <ul className="space-y-1 text-slate-700 pl-4 list-disc font-medium">
              {guide.commonScenarios.map((scen, idx) => (
                <li key={idx}>{scen}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Step-by-Step Action Plan */}
      <div className="space-y-5">
        <h2 className="text-xl font-black text-dark-900">Step-by-Step Resolution Action Plan</h2>
        <div className="space-y-3.5">
          {guide.stepByStepAction.map((step) => (
            <div key={step.step} className="rounded-2xl border border-black/10 bg-white/70 backdrop-blur-md p-5 shadow-editorial space-y-2 text-xs">
              <div className="flex items-center gap-2.5">
                <span className="w-6 h-6 rounded-lg bg-electric-limeGlow border border-dark-900 text-dark-900 font-black text-xs flex items-center justify-center font-mono">
                  {step.step}
                </span>
                <h3 className="font-black text-dark-900 text-sm sm:text-base">{step.title}</h3>
              </div>
              <p className="text-slate-700 leading-relaxed pl-8 text-xs font-medium">
                {step.description}
              </p>
              {step.tips && (
                <div className="ml-8 mt-2 p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-[11px] text-slate-700 font-medium">
                  <strong className="text-dark-900 font-bold">Practical Tip:</strong> {step.tips}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Evidence Checklist */}
      <div className="rounded-3xl border border-black/10 bg-white/70 backdrop-blur-md p-7 shadow-editorial space-y-4 text-xs">
        <h2 className="text-lg font-black text-dark-900">Required Evidence Checklist</h2>
        <div className="space-y-2.5">
          {guide.evidenceChecklist.map((item, idx) => (
            <div key={idx} className="flex items-start justify-between gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200">
              <div className="space-y-0.5">
                <div className="font-bold text-dark-900 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 stroke-[3]" />
                  <span>{item.item}</span>
                </div>
                <p className="text-slate-600 pl-6 text-[11px] font-medium">{item.reason}</p>
              </div>
              <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase shrink-0 ${
                item.mandatory ? 'bg-dark-900 text-white' : 'bg-slate-200 text-dark-900'
              }`}>
                {item.mandatory ? 'Essential' : 'Optional'}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Official References */}
      <div className="rounded-3xl border border-black/10 bg-slate-50 p-6 space-y-3 text-xs">
        <div className="flex items-center gap-2 font-black text-dark-900 text-sm">
          <ShieldCheck className="w-5 h-5 text-electric-indigo" />
          <span>Statutory Authorities & Portals</span>
        </div>
        <div className="space-y-2">
          {guide.officialReferences.map((ref, idx) => (
            <div key={idx} className="p-3.5 rounded-xl bg-white border border-slate-200 space-y-1">
              <a
                href={ref.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-dark-900 hover:underline flex items-center gap-1.5 text-xs"
              >
                {ref.title} <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
              </a>
              <div className="text-[11px] font-mono text-slate-500">{ref.authority}</div>
              <p className="text-slate-600 text-xs font-medium">{ref.notes}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Box */}
      <div className="rounded-3xl border border-black/10 bg-dark-900 text-white p-8 text-center space-y-4 shadow-editorial-lg">
        <h2 className="text-lg sm:text-xl font-black text-white">
          Facing this exact dispute?
        </h2>
        <p className="text-slate-300 text-xs max-w-sm mx-auto leading-relaxed">
          Tick off the evidence you have, see your readiness score, and generate your grievance letter. Your files stay on your device.
        </p>
        <div className="pt-1">
          <Link
            href="/tools/grievance-directory"
            className="inline-flex items-center gap-1.5 px-6 py-3 rounded-xl bg-electric-lime hover:bg-electric-limeLight text-dark-900 font-black text-xs uppercase tracking-wider border border-black/10 shadow-editorial transition-all"
          >
            START A CASE <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
