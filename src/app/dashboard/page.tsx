'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { Case } from '@/lib/types';
import CaseCard from '@/components/CaseCard';
import StatusBadge from '@/components/StatusBadge';
import {
  Plus,
  Search,
  Sparkles,
  FolderKanban,
  Loader2,
  ArrowRight,
  Clock,
  AlertCircle,
  CheckCircle2,
  FileText,
  ShieldCheck,
  Zap
} from 'lucide-react';

export default function DashboardPage() {
  const { user, loginDemo } = useAuth();
  const [cases, setCases] = useState<Case[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [platformFilter, setPlatformFilter] = useState('all');

  const fetchCases = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      if (statusFilter !== 'all') params.append('status', statusFilter);
      if (platformFilter !== 'all') params.append('platform', platformFilter);
      if (searchQuery) params.append('q', searchQuery);

      const res = await fetch(`/api/cases?${params.toString()}`);
      if (res.ok) {
        const data = await res.json();
        setCases(data.cases || []);
      }
    } catch (err) {
      console.error('Fetch dashboard cases error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCases();
  }, [statusFilter, platformFilter]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchCases();
  };

  // Compute real metrics
  const totalAmount = cases.reduce((acc, c) => acc + (c.claim_amount || 0), 0);
  const actionRequiredCases = cases.filter(c => c.status === 'Action Required' || c.status === 'Waiting for Response' || c.status === 'Active');
  const resolvedCases = cases.filter(c => c.status === 'Resolved');
  const avgStrength = cases.length > 0
    ? Math.round(cases.reduce((acc, c) => acc + (c.evidence_strength || 0), 0) / cases.length)
    : 0;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10 text-dark-900">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b-2 border-dark-900">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-bold text-dark-900 uppercase tracking-wider">
              Your cases
            </span>
            <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-electric-limeGlow text-dark-900 border border-dark-900">
              INDIA REDRESSAL OS
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-dark-900 tracking-tight">
            {user ? `Welcome, ${user.name.split(' ')[0]}` : 'Case Management Dashboard'}
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 font-medium">
            Track your evidence, timeline events, and statutory escalation deadlines.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={loginDemo}
            className="px-4 py-2.5 rounded-xl bg-white hover:bg-slate-50 text-dark-900 text-xs font-bold transition-all border border-black/10 shadow-editorial-sm flex items-center gap-1.5"
          >
            <Sparkles className="w-3.5 h-3.5 text-electric-indigo" /> Demo Case
          </button>
          <Link
            href="/start-claim"
            className="px-5 py-2.5 rounded-xl bg-dark-900 hover:bg-slate-800 text-white text-xs font-black uppercase tracking-wider shadow-editorial-sm transition-all border border-black/10 flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4 text-electric-lime" /> Start a Case
          </Link>
        </div>
      </div>

      {/* SECTION 1: YOUR NEXT ACTIONS (Operational Queue) */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-electric-lime" />
            <h2 className="text-sm font-black uppercase tracking-wider text-dark-900">
              Your Next Actions · What Do I Need To Do Today?
            </h2>
          </div>
          <span className="text-xs font-mono font-bold text-slate-500">
            {actionRequiredCases.length} Pending
          </span>
        </div>

        {actionRequiredCases.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {actionRequiredCases.map((claim) => (
              <div
                key={claim.id}
                className="rounded-2xl border border-black/10 bg-white/70 backdrop-blur-md p-5 shadow-editorial flex flex-col justify-between space-y-4 hover:-translate-y-0.5 transition-all"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-dark-900 px-2 py-0.5 rounded bg-slate-100 border border-slate-300">
                        {claim.platform_name}
                      </span>
                      <span className="font-mono text-xs font-bold text-slate-500">
                        #{claim.case_number}
                      </span>
                    </div>
                    <StatusBadge status={claim.status} size="sm" />
                  </div>

                  <h3 className="font-black text-dark-900 text-sm line-clamp-1">
                    {claim.title}
                  </h3>

                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 font-medium">
                    <span className="font-bold text-dark-900 block text-[11px] uppercase font-mono">
                      Recommended Next Step:
                    </span>
                    <p className="mt-0.5">{claim.next_action}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs">
                  <span className="font-mono font-black text-dark-900">
                    Disputed: ₹{new Intl.NumberFormat('en-IN').format(claim.claim_amount)}
                  </span>
                  <Link
                    href={`/cases/${claim.id}`}
                    className="font-bold text-dark-900 hover:underline flex items-center gap-1"
                  >
                    Open Case File <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border-2 border-dashed border-slate-300 bg-white/70 backdrop-blur-md p-6 text-center text-xs text-slate-500 font-medium">
            All your cases are up-to-date with no pending actions.
          </div>
        )}
      </div>

      {/* SECTION 2: METRICS ROW */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl border border-black/10 bg-white/70 backdrop-blur-md p-5 shadow-editorial">
          <span className="text-[11px] font-mono font-bold text-slate-500 uppercase block">Total Cases</span>
          <div className="text-3xl font-black text-dark-900 mt-1">{cases.length}</div>
        </div>
        <div className="rounded-2xl border border-black/10 bg-white/70 backdrop-blur-md p-5 shadow-editorial">
          <span className="text-[11px] font-mono font-bold text-slate-500 uppercase block">Disputed Volume</span>
          <div className="text-3xl font-black text-dark-900 mt-1">
            ₹{new Intl.NumberFormat('en-IN').format(totalAmount)}
          </div>
        </div>
        <div className="rounded-2xl border border-black/10 bg-white/70 backdrop-blur-md p-5 shadow-editorial">
          <span className="text-[11px] font-mono font-bold text-slate-500 uppercase block">Active Redressal</span>
          <div className="text-3xl font-black text-dark-900 mt-1">{actionRequiredCases.length}</div>
        </div>
        <div className="rounded-2xl border border-black/10 bg-electric-limeGlow p-5 shadow-editorial">
          <span className="text-[11px] font-mono font-bold text-dark-900 uppercase block">Avg Case Readiness</span>
          <div className="text-3xl font-black text-dark-900 mt-1">{avgStrength}%</div>
        </div>
      </div>

      {/* SECTION 3: YOUR CASES & FILTER BAR */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-black uppercase tracking-wider text-dark-900">
            YOUR CASE FILES ({cases.length})
          </h2>
        </div>

        {/* Filter & Search Bar */}
        <div className="rounded-2xl border border-black/10 bg-white/70 backdrop-blur-md p-4 shadow-editorial flex flex-col md:flex-row items-center justify-between gap-3">
          <form onSubmit={handleSearchSubmit} className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by case ID, platform, or order..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2 border border-black/10 rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-dark-900 bg-slate-50"
            />
          </form>

          <div className="flex items-center gap-2.5 w-full md:w-auto text-xs">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3.5 py-2 border border-black/10 rounded-xl font-bold text-dark-900 bg-white focus:outline-none focus:ring-2 focus:ring-dark-900"
            >
              <option value="all">All Statuses</option>
              <option value="Active">Active</option>
              <option value="Waiting for Response">Waiting for Response</option>
              <option value="Action Required">Action Required</option>
              <option value="Escalated">Escalated</option>
              <option value="Resolved">Resolved</option>
              <option value="Closed">Closed</option>
            </select>

            <select
              value={platformFilter}
              onChange={(e) => setPlatformFilter(e.target.value)}
              className="px-3.5 py-2 border border-black/10 rounded-xl font-bold text-dark-900 bg-white focus:outline-none focus:ring-2 focus:ring-dark-900"
            >
              <option value="all">All Platforms</option>
              <option value="plat_amazon_in">Amazon India</option>
              <option value="plat_flipkart">Flipkart</option>
              <option value="plat_meesho">Meesho</option>
              <option value="plat_myntra">Myntra</option>
              <option value="plat_swiggy">Swiggy</option>
              <option value="plat_zomato">Zomato</option>
              <option value="plat_blinkit">Blinkit</option>
              <option value="plat_zepto">Zepto</option>
            </select>
          </div>
        </div>

        {/* Case Grid */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-16 text-slate-400 space-y-2">
            <Loader2 className="w-6 h-6 animate-spin text-dark-900" />
            <span className="text-xs font-bold">Loading cases...</span>
          </div>
        ) : cases.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {cases.map((claim) => (
              <CaseCard key={claim.id} claim={claim} />
            ))}
          </div>
        ) : (
          <div className="rounded-3xl border-2 border-dashed border-dark-900 bg-white/70 backdrop-blur-md p-12 text-center max-w-md mx-auto space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-slate-100 border border-black/10 flex items-center justify-center text-dark-900 mx-auto">
              <FolderKanban className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-black text-dark-900 text-base">No cases found</h3>
              <p className="text-xs text-slate-500 mt-1">
                Your cases will appear here once you create your first case.
              </p>
            </div>
            <div className="flex items-center justify-center gap-3 pt-2">
              <Link
                href="/start-claim"
                className="px-5 py-2.5 rounded-xl bg-dark-900 text-white font-black text-xs uppercase border border-black/10 shadow-editorial-sm hover:bg-slate-800"
              >
                Start a Case
              </Link>
              <button
                onClick={loginDemo}
                className="px-4 py-2.5 rounded-xl bg-slate-100 text-dark-900 font-bold text-xs border border-slate-300 hover:bg-slate-200"
              >
                Load Demo Case
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
