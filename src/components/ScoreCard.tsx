import React from 'react';
import { EvidenceStrengthBreakdown } from '@/lib/types';
import { Check, AlertTriangle, Info, HelpCircle, ShieldCheck } from 'lucide-react';

interface ScoreCardProps {
  score: number;
  breakdown?: EvidenceStrengthBreakdown;
  compact?: boolean;
}

export default function ScoreCard({ score, breakdown, compact = false }: ScoreCardProps) {
  const getScoreBadge = () => {
    if (score >= 80) return 'text-dark-900 bg-electric-limeGlow border-dark-900';
    if (score >= 50) return 'text-dark-900 bg-slate-100 border-dark-900';
    return 'text-dark-900 bg-amber-100 border-dark-900';
  };

  const getBarColor = () => {
    if (score >= 80) return 'bg-dark-900';
    if (score >= 50) return 'bg-slate-700';
    return 'bg-amber-600';
  };

  return (
    <div className={`rounded-2xl border border-black/10 bg-white/70 backdrop-blur-md p-5 shadow-editorial ${compact ? '' : 'space-y-4'}`}>
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-1.5">
            <span className="text-[11px] font-mono font-bold text-slate-500 uppercase tracking-wider">
              EVIDENCE STRENGTH
            </span>
            <div className="group relative cursor-pointer">
              <HelpCircle className="w-3.5 h-3.5 text-slate-400" />
              <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-1.5 hidden group-hover:block w-60 p-2.5 bg-dark-900 text-white text-[11px] rounded-lg shadow-lg z-20 leading-tight">
                Deterministic score evaluating documentation completeness and consistency (invoices, receipts, communications). It does NOT measure probability of winning.
              </div>
            </div>
          </div>
          <div className="text-3xl font-black text-dark-900 mt-1">
            {score}<span className="text-xs font-semibold text-slate-400">/100</span>
          </div>
        </div>

        <div className={`px-3 py-1 rounded-full border-2 text-xs font-black uppercase tracking-wider ${getScoreBadge()}`}>
          {score >= 80 ? 'Strong Evidence' : score >= 50 ? 'Moderate Evidence' : 'Needs Evidence'}
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden border border-dark-900/20">
        <div
          className={`h-full transition-all duration-300 ${getBarColor()}`}
          style={{ width: `${Math.max(5, Math.min(100, score))}%` }}
        />
      </div>

      {!compact && breakdown && (
        <div className="space-y-3.5 pt-3 border-t-2 border-slate-100 text-xs">
          {/* Verified factors */}
          {breakdown.strong_factors && breakdown.strong_factors.length > 0 && (
            <div className="space-y-1.5">
              <span className="font-bold text-dark-900 flex items-center gap-1.5">
                <Check className="w-4 h-4 text-emerald-600 stroke-[3]" /> Verified Documentation ({breakdown.strong_factors.length})
              </span>
              <ul className="space-y-1 pl-5 text-slate-700 list-disc font-medium">
                {breakdown.strong_factors.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Missing factors */}
          {breakdown.missing_factors && breakdown.missing_factors.length > 0 && (
            <div className="space-y-1.5">
              <span className="font-bold text-amber-900 flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4 text-amber-600" /> Missing / Recommended Proof
              </span>
              <ul className="space-y-1 pl-5 text-slate-600 list-disc font-medium">
                {breakdown.missing_factors.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Disclaimer */}
          <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-[11px] text-slate-600 leading-relaxed flex items-start gap-1.5">
            <Info className="w-3.5 h-3.5 text-slate-500 shrink-0 mt-0.5" />
            <span>Score measures factual document completeness only. It does not evaluate legal merits or guarantee settlement outcomes.</span>
          </div>
        </div>
      )}
    </div>
  );
}
