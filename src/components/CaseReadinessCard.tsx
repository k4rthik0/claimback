'use client';

import React from 'react';
import { CaseReadinessBreakdown } from '@/lib/types';
import { ShieldCheck, CheckCircle2, AlertTriangle, HelpCircle, Info } from 'lucide-react';

interface CaseReadinessCardProps {
  readiness: CaseReadinessBreakdown;
  compact?: boolean;
}

export default function CaseReadinessCard({ readiness, compact = false }: CaseReadinessCardProps) {
  const getReadinessBadge = (score: number) => {
    if (score >= 80) return 'bg-electric-limeGlow text-dark-900 border-dark-900';
    if (score >= 50) return 'bg-slate-100 text-dark-900 border-dark-900';
    return 'bg-amber-100 text-dark-900 border-dark-900';
  };

  return (
    <div className={`rounded-3xl border border-black/10 bg-white/70 backdrop-blur-md p-6 shadow-editorial text-dark-900 ${compact ? '' : 'space-y-5'}`}>
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-1.5">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-slate-500">
              CASE READINESS
            </span>
            <div className="group relative cursor-pointer">
              <HelpCircle className="w-3.5 h-3.5 text-slate-400" />
              <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 hidden group-hover:block w-64 p-3 bg-dark-900 text-white text-[11px] rounded-xl shadow-lg z-20 leading-snug">
                Measures document completeness, timeline consistency, and statutory readiness. It does NOT represent legal probability of winning or refund guarantee.
              </div>
            </div>
          </div>
          <div className="text-3xl font-black text-dark-900 mt-1">
            {readiness.overallScore}<span className="text-xs font-semibold text-slate-400">/100</span>
          </div>
        </div>

        <div className={`px-3 py-1 rounded-full border-2 text-xs font-black uppercase tracking-wider ${getReadinessBadge(readiness.overallScore)}`}>
          {readiness.overallScore >= 80 ? 'Dossier Ready' : readiness.overallScore >= 50 ? 'Partially Ready' : 'Needs Evidence'}
        </div>
      </div>

      {/* 4 Pillars Breakdown */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs pt-1">
        <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-center space-y-1">
          <span className="text-[10px] font-mono text-slate-500 font-bold uppercase block">Documentation</span>
          <span className="font-black text-sm text-dark-900">{readiness.documentationPct}%</span>
        </div>
        <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-center space-y-1">
          <span className="text-[10px] font-mono text-slate-500 font-bold uppercase block">Timeline</span>
          <span className="font-black text-sm text-dark-900">{readiness.timelinePct}%</span>
        </div>
        <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-center space-y-1">
          <span className="text-[10px] font-mono text-slate-500 font-bold uppercase block">Communication</span>
          <span className="font-black text-sm text-dark-900">{readiness.communicationPct}%</span>
        </div>
        <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-center space-y-1">
          <span className="text-[10px] font-mono text-slate-500 font-bold uppercase block">Resolution Info</span>
          <span className="font-black text-sm text-dark-900">{readiness.resolutionPct}%</span>
        </div>
      </div>

      {!compact && (
        <div className="space-y-4 pt-3 border-t-2 border-slate-100 text-xs">
          {/* Missing Checklist */}
          {readiness.missingItems && readiness.missingItems.length > 0 && (
            <div className="space-y-2">
              <span className="font-bold text-amber-950 flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4 text-amber-600 stroke-[2.5]" />
                Useful Missing Evidence ({readiness.missingItems.length})
              </span>
              <div className="space-y-1.5">
                {readiness.missingItems.map((m, idx) => (
                  <div key={idx} className="p-2.5 rounded-xl bg-amber-50 border border-amber-200 flex items-start justify-between gap-2">
                    <div>
                      <span className="font-bold text-dark-900">{m.item}</span>
                      <p className="text-[11px] text-amber-800 font-medium mt-0.5">{m.impact}</p>
                    </div>
                    <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-white text-dark-900 border border-amber-300 shrink-0">
                      {m.isOptional ? 'Optional' : 'Recommended'}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Disclaimer Note */}
          <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-[11px] text-slate-600 leading-relaxed flex items-start gap-2 font-medium">
            <Info className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
            <span>
              Case Readiness reflects the completeness and consistency of information currently documented.
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
