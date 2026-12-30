'use client';

import React, { useState } from 'react';
import { X, CheckCircle2, ShieldCheck, Upload, Loader2, Sparkles } from 'lucide-react';
import { useToast } from '@/context/ToastContext';

interface ResolutionModalProps {
  isOpen: boolean;
  onClose: () => void;
  caseId: string;
  claimAmount: number;
  onResolved: (verified: boolean, utr?: string) => void;
}

export default function ResolutionModal({ isOpen, onClose, caseId, claimAmount, onResolved }: ResolutionModalProps) {
  const { showToast } = useToast();
  const [hasProof, setHasProof] = useState<boolean>(true);
  const [refundUtr, setRefundUtr] = useState('');
  const [refundAmount, setRefundAmount] = useState(claimAmount.toString());
  const [resolutionType, setResolutionType] = useState('full_refund');
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch(`/api/cases/${caseId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          status: 'Resolved',
          resolution_details: {
            resolved_at: new Date().toISOString(),
            resolution_type: resolutionType,
            amount_recovered: parseFloat(refundAmount) || claimAmount,
            verified_by_proof: hasProof && Boolean(refundUtr),
            refund_utr: refundUtr || undefined,
            notes: notes || 'Dispute concluded successfully.'
          }
        })
      });

      if (res.ok) {
        showToast(hasProof && refundUtr ? 'Case marked as RESOLUTION VERIFIED' : 'Case marked as RESOLUTION REPORTED BY USER', 'success');
        onResolved(hasProof && Boolean(refundUtr), refundUtr);
        onClose();
      } else {
        showToast('Failed to update resolution record', 'error');
      }
    } catch (err) {
      showToast('Network error while recording resolution', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-dark-900/60 backdrop-blur-xs text-dark-900">
      <div className="bg-white/70 backdrop-blur-md rounded-3xl border border-black/10 max-w-lg w-full p-7 shadow-editorial-lg space-y-5">
        <div className="flex items-center justify-between pb-3 border-b-2 border-slate-100">
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-xl bg-electric-limeGlow border border-dark-900 text-dark-900">
              <CheckCircle2 className="w-5 h-5 text-emerald-700 stroke-[2.5]" />
            </span>
            <div>
              <h3 className="font-black text-dark-900 text-base">Record Case Resolution</h3>
              <p className="text-[11px] text-slate-500 font-medium">Verify settlement details before closing dispute</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1 text-slate-400 hover:text-dark-900 rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div>
            <label className="block font-bold text-dark-900 mb-1">Resolution Outcome</label>
            <select
              value={resolutionType}
              onChange={(e) => setResolutionType(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-black/10 font-bold bg-white text-xs focus:outline-none focus:ring-2 focus:ring-dark-900"
            >
              <option value="full_refund">Full Monetary Refund (100%)</option>
              <option value="partial_refund">Partial Refund / Goodwill Credit</option>
              <option value="replacement">Product Replacement / Exchange</option>
              <option value="repair">Free Authorized Repair / Service</option>
              <option value="rejected_closed">Closed Without Settlement</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-bold text-dark-900 mb-1">Amount Recovered (₹)</label>
              <input
                type="number"
                value={refundAmount}
                onChange={(e) => setRefundAmount(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-black/10 font-mono text-xs font-bold focus:outline-none focus:ring-2 focus:ring-dark-900"
              />
            </div>
            <div>
              <label className="block font-bold text-dark-900 mb-1">Do you have proof?</label>
              <div className="flex items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setHasProof(true)}
                  className={`flex-1 py-2 rounded-xl text-xs font-bold border-2 transition-all ${
                    hasProof ? 'bg-dark-900 text-white border-dark-900' : 'bg-white text-slate-700 border-slate-300'
                  }`}
                >
                  Yes, I have UTR
                </button>
                <button
                  type="button"
                  onClick={() => setHasProof(false)}
                  className={`flex-1 py-2 rounded-xl text-xs font-bold border-2 transition-all ${
                    !hasProof ? 'bg-dark-900 text-white border-dark-900' : 'bg-white text-slate-700 border-slate-300'
                  }`}
                >
                  No, verbal only
                </button>
              </div>
            </div>
          </div>

          {hasProof && (
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <label className="block font-bold text-dark-900 text-[11px]">
                Bank Reference / UPI UTR Number (Optional but recommended)
              </label>
              <input
                type="text"
                placeholder="e.g. 622419284102 or Axis Bank Ref #4928"
                value={refundUtr}
                onChange={(e) => setRefundUtr(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-black/10 font-mono text-xs focus:outline-none focus:ring-2 focus:ring-dark-900 bg-white"
              />
              <p className="text-[10px] text-slate-500 font-medium">
                Supplying a bank transaction ID validates this as <strong>RESOLUTION VERIFIED</strong> on your dossier.
              </p>
            </div>
          )}

          <div>
            <label className="block font-bold text-dark-900 mb-1">Resolution Summary / Remarks</label>
            <textarea
              rows={3}
              placeholder="e.g. Refund of ₹4,999 credited to Axis Bank account on 22 Aug..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full p-3 rounded-xl border border-black/10 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-dark-900 bg-white"
            />
          </div>

          <div className="pt-2 flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl font-bold text-slate-700 hover:bg-slate-100"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-5 py-2.5 rounded-xl bg-dark-900 hover:bg-slate-800 text-white font-black text-xs uppercase tracking-wider border border-black/10 shadow-editorial-sm transition-all flex items-center gap-1.5"
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <ShieldCheck className="w-4 h-4 text-electric-lime" />}
              Save Resolution Record
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
