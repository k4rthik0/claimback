import React from 'react';
import Link from 'next/link';
import { PLATFORMS_DATA } from '@/lib/platforms-data';
import { ExternalLink, Mail, Clock } from 'lucide-react';

export default function PlatformsPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10 text-dark-900">
      {/* Header */}
      <div className="space-y-2 max-w-2xl text-left">
        <span className="text-xs font-mono font-bold uppercase tracking-wider text-electric-indigo">
          STATUTORY REGISTRY
        </span>
        <h1 className="text-4xl sm:text-5xl font-black text-dark-900 tracking-tight">
          Supported Platforms in India
        </h1>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
          Verified directory of resident grievance officers, official support portals, and statutory turnaround timelines under the Consumer Protection (E-Commerce) Rules, 2020.
        </p>
      </div>

      {/* Grid of Platforms */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {PLATFORMS_DATA.map((platform) => (
          <div
            key={platform.id}
            className="rounded-3xl border border-black/10 bg-white/70 backdrop-blur-md p-6 shadow-editorial hover:shadow-editorial-lg hover:-translate-y-1 transition-all flex flex-col justify-between space-y-4"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{platform.logo}</span>
                  <div>
                    <h2 className="font-black text-dark-900 text-base">{platform.name}</h2>
                    <span className="text-[11px] font-bold text-slate-500 capitalize">
                      {platform.category.replace(/_/g, ' ')}
                    </span>
                  </div>
                </div>
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-electric-limeGlow text-dark-900 border border-dark-900">
                  VERIFIED
                </span>
              </div>

              <p className="text-xs text-slate-600 leading-relaxed font-medium">
                {platform.official_consumer_information}
              </p>

              {/* Grievance Info Box */}
              <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200 space-y-2 text-xs">
                <div>
                  <span className="text-slate-500 font-bold text-[10px] uppercase block">Grievance Officer Email</span>
                  <span className="text-dark-900 font-mono text-xs font-bold truncate block">
                    {platform.grievance_information.email}
                  </span>
                </div>

                <div className="pt-1">
                  <span className="text-slate-500 font-bold text-[10px] uppercase block">Statutory Acknowledgment TAT</span>
                  <span className="text-dark-900 font-bold text-xs">
                    {platform.grievance_information.tat_hours} Hours (Mandatory under Rule 5(3))
                  </span>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t-2 border-slate-100 flex items-center justify-between gap-3 text-xs">
              <a
                href={platform.support_url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-600 hover:text-dark-900 flex items-center gap-1 font-bold text-xs"
              >
                Help Center <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
              </a>
              <Link
                href="/start-claim"
                className="px-4 py-2 rounded-xl bg-dark-900 hover:bg-slate-800 text-white font-black text-xs uppercase border border-black/10 shadow-editorial-sm transition-all"
              >
                Start Dispute →
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
