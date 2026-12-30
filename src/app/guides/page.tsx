import React from 'react';
import Link from 'next/link';
import { GUIDES_DATA } from '@/lib/guides-data';
import { Clock, ArrowRight } from 'lucide-react';

export default function GuidesPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10 text-dark-900">
      {/* Header */}
      <div className="space-y-2 max-w-2xl text-left">
        <span className="text-xs font-mono font-bold uppercase tracking-wider text-electric-indigo">
          KNOWLEDGE HUB & RESOLUTION PLAYBOOKS
        </span>
        <h1 className="text-4xl sm:text-5xl font-black text-dark-900 tracking-tight">
          Consumer Dispute Guides
        </h1>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
          Step-by-step resolution workflows, evidence requirements, and statutory escalation paths for online shopping problems in India.
        </p>
      </div>

      {/* Grid of Guides */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {GUIDES_DATA.map((guide) => (
          <Link
            key={guide.slug}
            href={`/guides/${guide.slug}`}
            className="group rounded-3xl border border-black/10 bg-white/70 backdrop-blur-md p-6 shadow-editorial hover:shadow-editorial-lg hover:-translate-y-1 transition-all flex flex-col justify-between space-y-4"
          >
            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-dark-900 px-2 py-0.5 rounded bg-electric-limeGlow border border-dark-900 text-[11px]">
                  {guide.category}
                </span>
                <span className="text-slate-500 font-mono flex items-center gap-1 text-[11px]">
                  <Clock className="w-3.5 h-3.5 text-slate-400" /> {guide.readTime}
                </span>
              </div>

              <h2 className="font-black text-dark-900 text-base group-hover:text-electric-indigo transition-colors leading-snug">
                {guide.title}
              </h2>

              <p className="text-xs text-slate-600 leading-relaxed font-medium line-clamp-3">
                {guide.summary}
              </p>
            </div>

            <div className="pt-3 border-t-2 border-slate-100 flex items-center justify-between text-xs font-black text-dark-900 uppercase tracking-wider group-hover:text-electric-indigo">
              <span>Read Guide</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
