'use client';

import React from 'react';
import { Evidence, ProvenanceState } from '@/lib/types';
import { FileText, Image as ImageIcon, Trash2, CheckCircle2, User, Sparkles, HelpCircle } from 'lucide-react';

interface EvidenceCardProps {
  evidence: Evidence;
  onDelete?: (id: string) => void;
}

export default function EvidenceCard({ evidence, onDelete }: EvidenceCardProps) {
  const isImage = evidence.file_type === 'png' || evidence.file_type === 'jpg' || evidence.file_type === 'jpeg' || evidence.file_type === 'webp';

  const categoryLabels: Record<string, string> = {
    invoice: 'Tax Invoice',
    payment_receipt: 'Payment Receipt / UTR',
    delivery_proof: 'Delivery Proof',
    product_photo: 'Product / Packaging Photo',
    chat_transcript: 'Support Chat Transcript',
    email_thread: 'Email Correspondence',
    return_slip: 'Courier Return Slip',
    warranty_card: 'Warranty Card',
    other: 'General Document'
  };

  const getProvenanceBadge = (provenance?: ProvenanceState) => {
    switch (provenance || 'verified') {
      case 'verified':
        return (
          <span className="inline-flex items-center gap-1 text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-950 border border-emerald-500">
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
          <span className="inline-flex items-center gap-1 text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-amber-100 text-amber-950 border border-amber-400">
            <HelpCircle className="w-3 h-3 text-amber-600" />
            UNKNOWN
          </span>
        );
    }
  };

  return (
    <div className="rounded-3xl border border-black/10 bg-white/70 backdrop-blur-md p-5 shadow-editorial hover:-translate-y-0.5 transition-all text-dark-900 space-y-3">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-2xl bg-slate-100 border border-black/10 flex items-center justify-center text-dark-900 shrink-0 shadow-editorial-sm">
            {isImage ? <ImageIcon className="w-5 h-5 text-electric-indigo" /> : <FileText className="w-5 h-5 text-dark-900" />}
          </div>
          <div>
            <div className="font-bold text-dark-900 text-xs sm:text-sm truncate max-w-[200px] sm:max-w-xs" title={evidence.original_name}>
              {evidence.original_name}
            </div>
            <div className="flex items-center gap-2 mt-0.5 text-[11px] text-slate-500 font-medium">
              <span className="font-bold text-dark-900 px-1.5 py-0.2 rounded bg-slate-100 border border-slate-200">
                {categoryLabels[evidence.category] || evidence.category}
              </span>
              <span>•</span>
              <span className="font-mono">{(evidence.file_size / 1024).toFixed(1)} KB</span>
            </div>
          </div>
        </div>

        {onDelete && (
          <button
            onClick={() => onDelete(evidence.id)}
            className="text-slate-400 hover:text-rose-600 p-1.5 rounded-lg hover:bg-rose-50 transition-colors"
            title="Remove document"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        )}
      </div>

      <div className="flex items-center justify-between pt-1">
        {getProvenanceBadge(evidence.provenance)}
        <span className="text-[10px] font-mono text-slate-400 font-bold">
          Uploaded: {new Date(evidence.upload_date).toLocaleDateString('en-IN')}
        </span>
      </div>

      {evidence.extracted_data && Object.keys(evidence.extracted_data).length > 0 && (
        <div className="pt-3 border-t-2 border-slate-100 bg-slate-50 -mx-5 -mb-5 p-3.5 rounded-b-3xl text-xs space-y-1.5 font-medium">
          <div className="flex items-center justify-between text-slate-500 font-bold text-[11px]">
            <span className="flex items-center gap-1 text-dark-900">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 stroke-[2.5]" /> EXTRACTED DATA (VERIFIED)
            </span>
            {evidence.extracted_data.confidence_score && (
              <span className="font-mono text-[10px] text-slate-500">Confidence: {evidence.extracted_data.confidence_score}%</span>
            )}
          </div>
          {evidence.extracted_data.order_id && (
            <div className="text-slate-700 text-xs flex justify-between">
              <span className="text-slate-500">Order ID: </span>
              <span className="font-mono font-bold text-dark-900">{evidence.extracted_data.order_id}</span>
            </div>
          )}
          {evidence.extracted_data.amount && (
            <div className="text-slate-700 text-xs flex justify-between">
              <span className="text-slate-500">Amount: </span>
              <span className="font-bold text-dark-900">₹{new Intl.NumberFormat('en-IN').format(evidence.extracted_data.amount)}</span>
            </div>
          )}
          {evidence.extracted_data.tracking_id && (
            <div className="text-slate-700 text-xs flex justify-between">
              <span className="text-slate-500">Tracking / UTR: </span>
              <span className="font-mono font-bold text-dark-900">{evidence.extracted_data.tracking_id}</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
