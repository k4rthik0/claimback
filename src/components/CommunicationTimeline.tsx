'use client';

import React, { useState } from 'react';
import { Communication } from '@/lib/types';
import { MessageSquare, ArrowRight, ArrowLeft, Mail, Phone, FileText, AlertCircle } from 'lucide-react';

interface CommunicationTimelineProps {
  communications: Communication[];
  onAddCommunication?: () => void;
}

export default function CommunicationTimeline({ communications, onAddCommunication }: CommunicationTimelineProps) {
  const getChannelIcon = (type: Communication['comm_type']) => {
    switch (type) {
      case 'email':
        return <Mail className="w-3.5 h-3.5" />;
      case 'phone':
        return <Phone className="w-3.5 h-3.5" />;
      case 'written_notice':
        return <FileText className="w-3.5 h-3.5" />;
      case 'chat':
      default:
        return <MessageSquare className="w-3.5 h-3.5" />;
    }
  };

  return (
    <div className="rounded-3xl border border-black/10 bg-white/70 backdrop-blur-md p-6 sm:p-8 shadow-editorial space-y-6 text-dark-900">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b-2 border-slate-100">
        <div>
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-electric-indigo">
              COMMUNICATION LOG
            </span>
          </div>
          <h3 className="text-xl font-black text-dark-900 tracking-tight">
            Customer Support Dialogues ({communications.length})
          </h3>
          <p className="text-xs text-slate-600 font-medium">
            Timestamped dialogues between you and the merchant / platform.
          </p>
        </div>

        {onAddCommunication && (
          <button
            onClick={onAddCommunication}
            className="px-3.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-dark-900 font-bold text-xs border border-slate-300 transition-colors"
          >
            + Log Interaction
          </button>
        )}
      </div>

      {communications.length > 0 ? (
        <div className="space-y-4 text-xs">
          {communications.map((comm) => {
            const isOutbound = comm.direction === 'outbound' || comm.counterparty.toLowerCase().includes('you');
            return (
              <div
                key={comm.id}
                className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2.5 hover:border-dark-900 transition-colors"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-dark-900 bg-white px-2 py-0.5 rounded border border-slate-200 text-[11px]">
                      {comm.date}
                    </span>
                    <span className="font-black text-xs text-dark-900 flex items-center gap-1">
                      {isOutbound ? (
                        <>YOU <ArrowRight className="w-3 h-3 text-slate-400" /> {comm.counterparty}</>
                      ) : (
                        <>{comm.counterparty} <ArrowRight className="w-3 h-3 text-slate-400" /> YOU</>
                      )}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[10px] uppercase font-bold text-slate-600 px-2 py-0.5 rounded bg-white border border-slate-200 flex items-center gap-1">
                      {getChannelIcon(comm.comm_type)}
                      {comm.comm_type}
                    </span>
                    {comm.needs_review && (
                      <span className="text-[10px] font-bold text-amber-900 bg-amber-100 px-2 py-0.5 rounded border border-amber-300 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3 text-amber-600" /> Needs Review
                      </span>
                    )}
                  </div>
                </div>

                <p className="text-slate-800 text-xs sm:text-sm font-medium leading-relaxed bg-white p-3 rounded-xl border border-slate-200">
                  {comm.summary}
                </p>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-[11px] text-slate-500 font-mono">
                  {comm.reference_number && (
                    <span>Ticket Ref: <strong className="text-dark-900">{comm.reference_number}</strong></span>
                  )}
                  {comm.source_doc_name && (
                    <span className="flex items-center gap-1 text-slate-700">
                      <FileText className="w-3 h-3 text-slate-400" />
                      Source: {comm.source_doc_name}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-10 bg-slate-50 rounded-2xl border-2 border-dashed border-slate-300 text-xs text-slate-500 space-y-1">
          <p className="font-bold text-dark-900">No support communications recorded yet.</p>
          <p>Upload a chat transcript or email screenshot to extract interaction history.</p>
        </div>
      )}
    </div>
  );
}
