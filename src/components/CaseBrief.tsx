'use client';

import React from 'react';
import { CaseBrief as CaseBriefType } from '@/lib/types';
import StatusBadge from './StatusBadge';
import {
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  HelpCircle,
  Clock,
  Sparkles
} from 'lucide-react';

interface CaseBriefProps {
  brief: CaseBriefType;
  onGenerateFollowup?: () => void;
}

export default function CaseBrief({ brief, onGenerateFollowup }: CaseBriefProps) {
  return (
    <div className="rounded-3xl border border-black/10 bg-white/70 backdrop-blur-md p-6 sm:p-8 shadow-editorial-lg space-y-6 text-dark-900">
      {/* Top Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b-2 border-slate-100">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-dark-900 bg-slate-100 px-2.5 py-0.5 rounded border border-dark-900">
              CASE BRIEF
            </span>
            <span className="text-xs font-bold px-2 py-0.5 rounded bg-slate-100 border border-slate-300">
              {brief.platform}
            </span>
            <span className="text-xs font-black text-dark-900">
              {brief.amountFormatted}
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-dark-900 tracking-tight">
            {brief.title}
          </h2>
        </div>

        <div className="flex items-center gap-3">
          <StatusBadge status={brief.status} size="md" />
        </div>
      </div>

      {/* Grid: In One Sentence & Current Status */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
          <span className="font-mono text-[10px] font-bold uppercase text-slate-500 block">
            IN ONE SENTENCE
          </span>
          <p className="text-slate-800 font-medium leading-relaxed">
            {brief.oneSentenceSummary}
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
          <span className="font-mono text-[10px] font-bold uppercase text-slate-500 block">
            CURRENT STATUS
          </span>
          <p className="text-slate-800 font-medium leading-relaxed">
            {brief.currentStatusSummary}
          </p>
        </div>
      </div>

      {/* Evidence Summary: Strongest vs Missing */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
        {/* Strongest Evidence */}
        <div className="p-4 rounded-2xl bg-emerald-50/70 border-2 border-emerald-300 space-y-2">
          <span className="font-bold text-emerald-950 flex items-center gap-1.5 text-xs">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 stroke-[2.5]" />
            STRONGEST DOCUMENTATION ({brief.strongestEvidence.length})
          </span>
          <ul className="space-y-1 text-emerald-900 font-medium">
            {brief.strongestEvidence.map((e, idx) => (
              <li key={idx} className="flex items-center justify-between gap-2">
                <span className="truncate">• {e.label}</span>
                <span className="font-mono text-[10px] font-bold px-1.5 py-0.2 rounded bg-white border border-emerald-300 shrink-0">
                  {e.source}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Missing Facts */}
        <div className="p-4 rounded-2xl bg-amber-50/70 border-2 border-amber-300 space-y-2">
          <span className="font-bold text-amber-950 flex items-center gap-1.5 text-xs">
            <AlertTriangle className="w-4 h-4 text-amber-600 stroke-[2.5]" />
            RECOMMENDED MISSING PROOF ({brief.missingInformation.length})
          </span>
          <ul className="space-y-1 text-amber-900 font-medium">
            {brief.missingInformation.map((m, idx) => (
              <li key={idx} className="space-y-0.5">
                <span className="font-bold block text-dark-900">• {m.label}</span>
                <span className="text-[11px] text-amber-800 pl-3 block leading-tight">{m.reason}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Recommended Next Step Banner */}
      <div className="rounded-2xl bg-dark-900 text-white p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-black/10 shadow-editorial">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-electric-lime font-mono text-[10px] font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>RECOMMENDED NEXT STEP // {brief.recommendedNextStep.deadlineText || 'STATUTORY'}</span>
          </div>
          <div className="font-bold text-white text-xs sm:text-sm">
            {brief.recommendedNextStep.action}
          </div>
          <p className="text-slate-300 text-[11px] font-medium leading-relaxed">
            {brief.recommendedNextStep.rationale}
          </p>
        </div>

        {onGenerateFollowup && (
          <button
            onClick={onGenerateFollowup}
            className="px-5 py-2.5 rounded-xl bg-electric-lime hover:bg-electric-limeLight text-dark-900 font-black text-xs uppercase tracking-wider border border-black/10 shadow-editorial-sm shrink-0 flex items-center justify-center gap-1.5 transition-all"
          >
            GENERATE FOLLOW-UP <ArrowRight className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
    </div>
  );
}
