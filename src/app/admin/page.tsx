'use client';

import React, { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { PLATFORMS_DATA } from '@/lib/platforms-data';
import { ShieldCheck, Building, Plus, Trash2, Edit2 } from 'lucide-react';
import { useToast } from '@/context/ToastContext';

export default function AdminPage() {
  const { user } = useAuth();
  const { showToast } = useToast();
  const [platforms, setPlatforms] = useState(PLATFORMS_DATA);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8 text-dark-900">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b-2 border-dark-900">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-dark-900">Admin Console</h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-black bg-electric-limeGlow text-dark-900 border border-dark-900">
              PLATFORM REGISTRY
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Manage corporate grievance officers, statutory response windows, and support URLs.
          </p>
        </div>
      </div>

      {/* Platform Table */}
      <div className="rounded-3xl border border-black/10 bg-white/70 backdrop-blur-md overflow-hidden shadow-editorial-lg">
        <div className="p-5 bg-slate-100 border-b-2 border-dark-900 flex items-center justify-between">
          <h3 className="font-black text-dark-900 text-sm sm:text-base">Verified E-Commerce Platforms ({platforms.length})</h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-700">
            <thead className="bg-slate-50 text-[11px] font-black text-dark-900 uppercase tracking-wider border-b-2 border-slate-200">
              <tr>
                <th className="px-5 py-3.5">Platform</th>
                <th className="px-5 py-3.5">Category</th>
                <th className="px-5 py-3.5">Grievance Email</th>
                <th className="px-5 py-3.5">Statutory TAT</th>
                <th className="px-5 py-3.5 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {platforms.map((p) => (
                <tr key={p.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-5 py-4 font-bold text-dark-900 flex items-center gap-2">
                    <span className="text-xl">{p.logo}</span>
                    <span>{p.name}</span>
                  </td>
                  <td className="px-5 py-4 capitalize text-slate-600">{p.category.replace(/_/g, ' ')}</td>
                  <td className="px-5 py-4 font-mono text-dark-900">{p.grievance_information.email}</td>
                  <td className="px-5 py-4 font-bold text-dark-900">{p.grievance_information.tat_hours} Hours</td>
                  <td className="px-5 py-4 text-right">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-electric-limeGlow text-dark-900 border border-dark-900">
                      Active
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
