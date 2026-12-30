'use client';

import React, { useState } from 'react';
import { ComplaintType } from '@/lib/types';
import { GeneratedComplaintDraft } from '@/lib/complaint-generator';
import { Copy, Mail, Check, Edit3, Send, Loader2, Sparkles, ShieldCheck } from 'lucide-react';
import { useToast } from '@/context/ToastContext';

interface ComplaintPreviewProps {
  drafts: Record<ComplaintType, GeneratedComplaintDraft>;
  caseId?: string;
  onDispatched?: () => void;
}

export default function ComplaintPreview({ drafts, caseId, onDispatched }: ComplaintPreviewProps) {
  const [selectedType, setSelectedType] = useState<ComplaintType>('grievance_officer');
  const [copied, setCopied] = useState(false);
  const [editing, setEditing] = useState(false);
  const [dispatching, setDispatching] = useState(false);
  const [customBody, setCustomBody] = useState<Record<string, string>>({});
  const { showToast } = useToast();

  const currentDraft = drafts[selectedType];
  const activeBody = customBody[selectedType] !== undefined ? customBody[selectedType] : currentDraft?.body || '';

  const handleCopy = () => {
    navigator.clipboard.writeText(activeBody);
    setCopied(true);
    showToast('Complaint draft copied to clipboard', 'success');
    setTimeout(() => setCopied(false), 2500);
  };

  const handleOpenEmail = () => {
    if (!currentDraft) return;
    const mailto = `mailto:${encodeURIComponent(currentDraft.recipient)}?subject=${encodeURIComponent(currentDraft.subject)}&body=${encodeURIComponent(activeBody)}`;
    window.open(mailto, '_blank');
  };

  const handleAutoDispatch = async () => {
    if (!caseId) {
      showToast('Open the case record to dispatch automatically', 'info');
      return;
    }

    setDispatching(true);
    try {
      const res = await fetch(`/api/cases/${caseId}/dispatch`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          complaint_body: activeBody,
          complaint_type: selectedType
        })
      });

      if (res.ok) {
        showToast('Grievance notice dispatched to Nodal Desk. SMS notification sent.', 'success');
        if (onDispatched) onDispatched();
      } else {
        const err = await res.json();
        showToast(err.error || 'Failed to dispatch notice', 'error');
      }
    } catch (e: any) {
      showToast(e.message || 'Dispatch error', 'error');
    } finally {
      setDispatching(false);
    }
  };

  const tabs: { type: ComplaintType; label: string; badge?: string }[] = [
    { type: 'grievance_officer', label: 'Grievance Officer (Statutory)', badge: 'Recommended' },
    { type: 'nch_draft', label: 'NCH (1915) Form' },
    { type: 'support_escalation', label: 'Level 1 Support' },
    { type: 'seller_complaint', label: 'Merchant Direct' },
    { type: 'case_summary', label: 'Case Dossier' }
  ];

  return (
    <div className="rounded-2xl border border-black/10 bg-white/70 backdrop-blur-md shadow-editorial overflow-hidden">
      {/* Tab Header */}
      <div className="border-b-2 border-dark-900 bg-slate-100 p-2.5 flex items-center gap-2 overflow-x-auto">
        {tabs.map(tab => {
          const isSelected = selectedType === tab.type;
          return (
            <button
              key={tab.type}
              onClick={() => {
                setSelectedType(tab.type);
                setEditing(false);
              }}
              className={`px-3.5 py-2 rounded-xl text-xs font-black whitespace-nowrap transition-all flex items-center gap-1.5 ${
                isSelected
                  ? 'bg-dark-900 text-white shadow-editorial-sm'
                  : 'text-slate-700 hover:text-dark-900 hover:bg-white'
              }`}
            >
              {tab.label}
              {tab.badge && (
                <span className="text-[10px] px-1.5 py-0.2 rounded bg-electric-lime text-dark-900 font-black">
                  {tab.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {currentDraft && (
        <div className="p-6 space-y-5 text-xs">
          {/* Metadata bar */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b-2 border-slate-100">
            <div className="space-y-1">
              <div>
                <span className="text-slate-500 font-bold">To: </span>
                <span className="font-mono font-bold text-dark-900">{currentDraft.recipient}</span>
              </div>
              <div>
                <span className="text-slate-500 font-bold">Subject: </span>
                <span className="font-bold text-dark-900">{currentDraft.subject}</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                onClick={() => setEditing(!editing)}
                className="inline-flex items-center gap-1 px-3 py-2 rounded-lg text-xs font-bold text-dark-900 bg-slate-100 hover:bg-slate-200 border border-slate-300 transition-colors"
              >
                <Edit3 className="w-3.5 h-3.5" />
                {editing ? 'Preview' : 'Edit'}
              </button>

              <button
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-black text-white bg-dark-900 hover:bg-slate-800 border border-black/10 shadow-editorial-sm hover:-translate-y-0.5 transition-all"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-electric-lime" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? 'Copied' : 'Copy Notice'}
              </button>

              {caseId && selectedType === 'grievance_officer' && (
                <button
                  onClick={handleAutoDispatch}
                  disabled={dispatching}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-black text-dark-900 bg-electric-lime hover:bg-electric-limeLight border border-black/10 shadow-editorial-sm transition-all"
                >
                  {dispatching ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Send className="w-3.5 h-3.5" />}
                  {dispatching ? 'Dispatching...' : 'Dispatch Notice (Email + SMS)'}
                </button>
              )}

              {currentDraft.recipient.includes('@') && !caseId && (
                <button
                  onClick={handleOpenEmail}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold text-dark-900 bg-white border border-black/10 hover:bg-slate-50 transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" />
                  Launch Email Client
                </button>
              )}
            </div>
          </div>

          {/* Statutory Advice note */}
          {selectedType === 'grievance_officer' && (
            <div className="p-4 rounded-xl bg-electric-limeGlow/60 border border-black/10 text-dark-900 text-xs leading-relaxed flex items-start gap-2.5">
              <ShieldCheck className="w-5 h-5 text-dark-900 shrink-0 mt-0.5" />
              <div>
                <strong className="font-black">Rule 5(3) Requirement: </strong>
                Under the Consumer Protection (E-Commerce) Rules, 2020, designated grievance officers are legally obligated to acknowledge receipt within 48 hours and resolve consumer grievances within 1 month.
              </div>
            </div>
          )}

          {/* Body */}
          {editing ? (
            <textarea
              rows={16}
              value={activeBody}
              onChange={(e) => setCustomBody({ ...customBody, [selectedType]: e.target.value })}
              className="w-full p-4 rounded-xl border border-black/10 font-mono text-xs text-dark-900 focus:outline-none focus:ring-2 focus:ring-dark-900 bg-white"
            />
          ) : (
            <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 font-mono text-xs text-dark-900 whitespace-pre-wrap leading-relaxed max-h-[460px] overflow-y-auto">
              {activeBody}
            </div>
          )}

          <div className="text-[11px] text-slate-500 font-medium flex items-center justify-between">
            <span>* AI-assisted draft compiled from verified user evidence. Review before submitting.</span>
            <span className="font-mono font-bold text-dark-900">NOT LEGAL ADVICE</span>
          </div>
        </div>
      )}
    </div>
  );
}
