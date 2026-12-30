'use client';

import React from 'react';
import { NarrativeEvent, ProvenanceState } from '@/lib/types';
import { FileText, CheckCircle2, User, Sparkles, HelpCircle, ExternalLink } from 'lucide-react';

interface WhatHappenedViewProps {
  events: NarrativeEvent[];
  onSelectEvidence?: (docName: string) => void;
}

export default function WhatHappenedView({ events, onSelectEvidence }: WhatHappenedViewProps) {
  const getProvenanceBadge = (state: ProvenanceState) => {
    switch (state) {
      case 'verified':
        return (
          <span className="inline-flex items-center gap-1 text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-950 border border-emerald-600">
            <CheckCircle2 className="w-3 h-3 text-emerald-600 stroke-[2.5]" />
            VERIFIED FROM SOURCE
          </span>
        );
      case 'user_provided':
        return (
          <span className="inline-flex items-center gap-1 text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-800 border border-slate-400">
            <User className="w-3 h-3 text-slate-600" />
            USER PROVIDED
          </span>
        );
      case 'ai_inferred':
        return (
          <span className="inline-flex items-center gap-1 text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-indigo-50 text-indigo-900 border border-indigo-300">
            <Sparkles className="w-3 h-3 text-electric-indigo" />
            AI INFERRED
          </span>
        );
      case 'unknown':
      default:
        return (
          <span className="inline-flex items-center gap-1 text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-amber-100 text-amber-950 border border-amber-500">
            <HelpCircle className="w-3 h-3 text-amber-600" />
            AWAITING EVIDENCE
          </span>
        );
    }
  };

  return (
    <div className="rounded-3xl border border-black/10 bg-white/70 backdrop-blur-md p-6 sm:p-8 shadow-editorial space-y-6 text-dark-900">
      <div className="space-y-1">
        <div className="flex items-center gap-2">
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-electric-indigo">
            NARRATIVE RECONSTRUCTION
          </span>
        </div>
        <h3 className="text-xl sm:text-2xl font-black text-dark-900 tracking-tight">
          What Happened
        </h3>
        <p className="text-xs text-slate-600 font-medium">
          Chronological, evidence-backed narrative synthesized directly from your verified documents and statements.
        </p>
      </div>

      <div className="space-y-3.5 divide-y divide-slate-100 text-xs">
        {events.map((evt, idx) => (
          <div key={idx} className={`pt-3.5 first:pt-0 space-y-1.5 ${evt.provenance === 'unknown' ? 'bg-amber-50/50 p-3.5 rounded-2xl border border-amber-200' : ''}`}>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                {evt.date && (
                  <span className="font-mono font-bold text-dark-900 px-2 py-0.5 rounded bg-slate-100 border border-slate-300 text-[11px]">
                    {evt.date}
                  </span>
                )}
                {getProvenanceBadge(evt.provenance)}
              </div>

              {evt.sourceDocName && (
                <button
                  type="button"
                  onClick={() => onSelectEvidence && onSelectEvidence(evt.sourceDocName!)}
                  className="font-mono text-[11px] font-bold text-slate-600 hover:text-dark-900 flex items-center gap-1 bg-slate-50 hover:bg-slate-100 px-2 py-0.5 rounded border border-slate-200 transition-colors shrink-0"
                >
                  <FileText className="w-3 h-3 text-slate-500" />
                  <span className="truncate max-w-[180px]">{evt.sourceDocName}</span>
                  <ExternalLink className="w-2.5 h-2.5 text-slate-400" />
                </button>
              )}
            </div>

            <p className="text-slate-800 text-xs sm:text-sm font-medium leading-relaxed">
              {evt.statement}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
