import React from 'react';
import { CaseStatus } from '@/lib/types';

interface StatusBadgeProps {
  status: CaseStatus | string;
  size?: 'sm' | 'md' | 'lg';
}

export default function StatusBadge({ status, size = 'md' }: StatusBadgeProps) {
  const getStyle = () => {
    switch (status) {
      case 'Resolved':
        return 'bg-emerald-100 text-emerald-950 border-emerald-600';
      case 'Waiting for Response':
        return 'bg-amber-100 text-amber-950 border-amber-600';
      case 'Action Required':
        return 'bg-rose-100 text-rose-950 border-rose-600';
      case 'Escalated':
        return 'bg-indigo-100 text-indigo-950 border-indigo-600';
      case 'Active':
        return 'bg-slate-100 text-dark-900 border-dark-900';
      case 'Closed':
        return 'bg-slate-100 text-slate-600 border-slate-300';
      case 'Draft':
      default:
        return 'bg-slate-50 text-slate-700 border-slate-300';
    }
  };

  const getDotColor = () => {
    switch (status) {
      case 'Resolved':
        return 'bg-emerald-600';
      case 'Waiting for Response':
        return 'bg-amber-600';
      case 'Action Required':
        return 'bg-rose-600';
      case 'Escalated':
        return 'bg-indigo-600';
      case 'Active':
        return 'bg-dark-900';
      default:
        return 'bg-slate-400';
    }
  };

  const sizeClass = size === 'sm' ? 'px-2 py-0.5 text-[10px]' : size === 'lg' ? 'px-3 py-1 text-sm' : 'px-2.5 py-0.5 text-xs';

  return (
    <span className={`inline-flex items-center font-black uppercase tracking-wider rounded-full border-1.5 ${sizeClass} ${getStyle()}`}>
      <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${getDotColor()}`} />
      {status}
    </span>
  );
}
