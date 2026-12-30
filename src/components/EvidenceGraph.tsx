'use client';

import React, { useState } from 'react';
import { EvidenceGraphNode } from '@/lib/types';
import {
  CreditCard,
  ShoppingBag,
  Truck,
  AlertTriangle,
  RotateCcw,
  MessageSquare,
  CheckCircle2,
  Clock,
  FileText,
  HelpCircle,
  Sparkles,
  ArrowRight
} from 'lucide-react';

interface EvidenceGraphProps {
  nodes: EvidenceGraphNode[];
}

export default function EvidenceGraph({ nodes }: EvidenceGraphProps) {
  const [selectedNodeId, setSelectedNodeId] = useState<string>(nodes[0]?.id || 'node_payment');

  const selectedNode = nodes.find(n => n.id === selectedNodeId) || nodes[0];

  const getNodeIcon = (type: EvidenceGraphNode['type']) => {
    switch (type) {
      case 'payment':
        return <CreditCard className="w-4 h-4" />;
      case 'order':
        return <ShoppingBag className="w-4 h-4" />;
      case 'delivery':
        return <Truck className="w-4 h-4" />;
      case 'problem':
        return <AlertTriangle className="w-4 h-4 text-rose-600" />;
      case 'return':
        return <RotateCcw className="w-4 h-4 text-indigo-600" />;
      case 'refund_promise':
        return <MessageSquare className="w-4 h-4 text-emerald-600" />;
      case 'refund_pending':
      case 'resolution':
      default:
        return <CheckCircle2 className="w-4 h-4 text-dark-900" />;
    }
  };

  return (
    <div className="rounded-3xl border border-black/10 bg-white/70 backdrop-blur-md p-6 sm:p-8 shadow-editorial space-y-6 text-dark-900">
      <div className="space-y-1">
        <div className="flex items-center gap-2">
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-electric-indigo">
            EVIDENCE RELATIONSHIP GRAPH
          </span>
          <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-slate-100 border border-slate-300">
            INTERACTIVE
          </span>
        </div>
        <h3 className="text-xl sm:text-2xl font-black text-dark-900 tracking-tight">
          Why Disputiq Thinks This Happened
        </h3>
        <p className="text-xs text-slate-600 font-medium">
          Trace how each piece of documentary evidence connects to establish the factual sequence.
        </p>
      </div>

      {/* Horizontal Flow Line of Nodes */}
      <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 overflow-x-auto">
        <div className="flex items-center gap-2 min-w-max py-2">
          {nodes.map((node, idx) => {
            const isSelected = selectedNodeId === node.id;
            return (
              <React.Fragment key={node.id}>
                <button
                  type="button"
                  onClick={() => setSelectedNodeId(node.id)}
                  className={`p-3 rounded-2xl border-2 text-left transition-all flex flex-col justify-between space-y-2 min-w-[130px] ${
                    isSelected
                      ? 'bg-dark-900 text-white border-dark-900 shadow-editorial-sm scale-105'
                      : 'bg-white/70 backdrop-blur-md text-dark-900 border-dark-900 hover:bg-slate-100'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className={isSelected ? 'text-electric-lime' : 'text-dark-900'}>
                      {getNodeIcon(node.type)}
                    </span>
                    <span className={`text-[9px] font-mono font-bold px-1.5 py-0.2 rounded uppercase ${
                      node.status === 'verified'
                        ? isSelected ? 'bg-electric-lime text-dark-900' : 'bg-emerald-100 text-emerald-950 border border-emerald-500'
                        : isSelected ? 'bg-slate-800 text-slate-200' : 'bg-slate-100 text-slate-700'
                    }`}>
                      {node.status}
                    </span>
                  </div>

                  <div>
                    <div className="font-black text-xs uppercase tracking-wider">{node.label}</div>
                    {node.subLabel && (
                      <div className={`text-[10px] font-mono truncate ${isSelected ? 'text-slate-300' : 'text-slate-500'}`}>
                        {node.subLabel}
                      </div>
                    )}
                  </div>
                </button>

                {idx < nodes.length - 1 && (
                  <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* Selected Node Inspection Card */}
      {selectedNode && (
        <div className="rounded-2xl border border-black/10 bg-electric-limeGlow/40 p-5 space-y-3 text-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b-2 border-dark-900/10 pb-3">
            <div className="flex items-center gap-2">
              <span className="p-2 rounded-xl bg-white border border-dark-900 text-dark-900">
                {getNodeIcon(selectedNode.type)}
              </span>
              <div>
                <h4 className="font-black text-dark-900 text-sm">
                  {selectedNode.label}: {selectedNode.subLabel}
                </h4>
                {selectedNode.relatedTimelineDate && (
                  <span className="text-[11px] font-mono text-slate-600 font-bold">
                    Timestamp: {selectedNode.relatedTimelineDate}
                  </span>
                )}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-white border border-dark-900 text-dark-900 uppercase">
                Status: {selectedNode.status}
              </span>
            </div>
          </div>

          <div className="space-y-1">
            <span className="font-mono text-[10px] font-bold uppercase text-slate-600 block">
              WHAT DISPUTIQ KNOWS:
            </span>
            <p className="text-slate-900 text-xs sm:text-sm font-medium leading-relaxed bg-white p-3 rounded-xl border border-dark-900/20">
              {selectedNode.whatWeKnow}
            </p>
          </div>

          {selectedNode.sourceDocName && (
            <div className="flex items-center justify-between pt-1 text-[11px]">
              <span className="font-medium text-slate-600">Attached Source:</span>
              <span className="font-mono font-bold text-dark-900 flex items-center gap-1 bg-white px-2 py-0.5 rounded border border-dark-900/30">
                <FileText className="w-3.5 h-3.5 text-electric-indigo" />
                {selectedNode.sourceDocName}
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
