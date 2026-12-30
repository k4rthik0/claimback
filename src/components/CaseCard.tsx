import React from 'react';
import Link from 'next/link';
import { Case } from '@/lib/types';
import StatusBadge from './StatusBadge';
import { ArrowRight } from 'lucide-react';

interface CaseCardProps {
  claim: Case;
}

export default function CaseCard({ claim }: CaseCardProps) {
  const formattedAmount = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: claim.currency || 'INR',
    maximumFractionDigits: 0
  }).format(claim.claim_amount);

  return (
    <Link
      href={`/cases/${claim.id}`}
      className="group block rounded-2xl border border-black/10 bg-white/70 backdrop-blur-md p-5 shadow-editorial hover:shadow-editorial-lg hover:-translate-y-1 transition-all duration-200"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-bold text-slate-500">#{claim.case_number}</span>
            <span className="text-xs font-bold px-2 py-0.5 rounded bg-slate-100 text-dark-900 border border-slate-300">
              {claim.platform_name}
            </span>
          </div>
          <h3 className="font-black text-dark-900 text-base group-hover:text-electric-indigo transition-colors line-clamp-1">
            {claim.title}
          </h3>
        </div>
        <StatusBadge status={claim.status} size="sm" />
      </div>

      <div className="mt-4 pt-4 border-t-2 border-slate-100 grid grid-cols-2 gap-3 text-xs">
        <div>
          <span className="text-slate-500 font-medium block text-[11px]">Disputed Amount</span>
          <span className="font-black text-dark-900 text-base">{formattedAmount}</span>
        </div>
        <div>
          <span className="text-slate-500 font-medium block text-[11px]">Case Readiness</span>
          <div className="flex items-center gap-1.5 mt-1">
            <div className="w-16 bg-slate-100 h-2 rounded-full overflow-hidden border border-dark-900/20">
              <div
                className="h-full bg-dark-900"
                style={{ width: `${Math.max(5, claim.evidence_strength)}%` }}
              />
            </div>
            <span className="font-black text-dark-900 text-xs">{claim.evidence_strength}%</span>
          </div>
        </div>
      </div>

      <div className="mt-3.5 pt-3 border-t-2 border-slate-100 flex items-center justify-between text-xs text-slate-600">
        <div className="flex items-center gap-1 truncate max-w-[85%]">
          <span className="font-bold text-dark-900 shrink-0">Next:</span>
          <span className="truncate font-medium">{claim.next_action}</span>
        </div>
        <ArrowRight className="w-4 h-4 text-dark-900 group-hover:translate-x-1 transition-transform shrink-0" />
      </div>
    </Link>
  );
}
