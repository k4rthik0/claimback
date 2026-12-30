'use client';

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Case, ComplaintType, CaseStatus } from '@/lib/types';
import StatusBadge from '@/components/StatusBadge';
import CaseBrief from '@/components/CaseBrief';
import WhatHappenedView from '@/components/WhatHappenedView';
import EvidenceGraph from '@/components/EvidenceGraph';
import CaseReadinessCard from '@/components/CaseReadinessCard';
import Timeline from '@/components/Timeline';
import CommunicationTimeline from '@/components/CommunicationTimeline';
import EvidenceCard from '@/components/EvidenceCard';
import UploadDropzone, { UploadedFileItem } from '@/components/UploadDropzone';
import ComplaintPreview from '@/components/ComplaintPreview';
import ResolutionModal from '@/components/ResolutionModal';
import SelfServePanel from '@/components/SelfServePanel';
import {
  generateCaseBrief,
  generateWhatHappenedNarrative,
  calculateCaseReadiness,
  generateEvidenceGraph
} from '@/lib/case-intelligence';
import { generateCaseFilePDF } from '@/lib/pdf-generator';
import { PLATFORMS_DATA } from '@/lib/platforms-data';
import { generateComplaintDraft } from '@/lib/complaint-generator';
import {
  Download,
  Clock,
  FileCheck2,
  Building,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Loader2,
  FileText,
  ShieldCheck,
  Sparkles,
  Plus,
  CheckSquare
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/context/ToastContext';

export default function CaseDetailsPage() {
  const params = useParams();
  const caseId = params?.id as string;
  const router = useRouter();
  const { user, profile } = useAuth();
  const { showToast } = useToast();

  const [claim, setClaim] = useState<Case | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'self_serve' | 'overview' | 'what_happened' | 'evidence_graph' | 'timeline' | 'communications' | 'evidence_inbox' | 'complaints'>('self_serve');
  const [updatingStatus, setUpdatingStatus] = useState(false);
  const [resolutionModalOpen, setResolutionModalOpen] = useState(false);
  const [uploadInboxOpen, setUploadInboxOpen] = useState(false);

  const fetchCase = async () => {
    try {
      setLoading(true);
      const res = await fetch(`/api/cases/${caseId}`);
      if (res.ok) {
        const data = await res.json();
        setClaim(data.case);
      } else {
        showToast('Failed to load case record', 'error');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (caseId) {
      fetchCase();
    }
  }, [caseId]);

  const complainantName = user?.name || profile?.full_name || (claim?.is_demo ? 'Aarav Sharma' : 'Consumer');
  const complainantContact = profile?.phone || user?.phone || user?.email || (claim?.is_demo ? '+91 98765 43210' : '[Your Phone / Email]');
  const complainantAddress = [profile?.city, profile?.state, profile?.pincode].filter(Boolean).join(', ') || (claim?.is_demo ? 'Bengaluru, Karnataka' : 'India');

  const handleStatusChange = async (newStatus: CaseStatus) => {
    if (!claim) return;
    if (newStatus === 'Resolved') {
      setResolutionModalOpen(true);
      return;
    }

    setUpdatingStatus(true);
    try {
      const res = await fetch(`/api/cases/${caseId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      });
      if (res.ok) {
        showToast(`Status updated to ${newStatus}`, 'success');
        fetchCase();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setUpdatingStatus(false);
    }
  };

  const handleDownloadPDF = () => {
    if (!claim) return;
    try {
      const doc = generateCaseFilePDF(claim, complainantName);
      doc.save(`Disputiq_Case_${claim.case_number}.pdf`);
      showToast('Case file PDF downloaded', 'success');
    } catch (err) {
      console.error('PDF generation error:', err);
      showToast('Failed to generate PDF dossier', 'error');
    }
  };

  const handleFilesAdded = async (uploadedItems: UploadedFileItem[]) => {
    if (!claim) return;
    try {
      for (const item of uploadedItems) {
        await fetch(`/api/cases/${caseId}/evidence`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(item)
        });
      }
      showToast('Evidence added and processed', 'success');
      setUploadInboxOpen(false);
      fetchCase();
    } catch (e) {
      showToast('Failed to upload evidence', 'error');
    }
  };

  if (loading || !claim) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-2 text-dark-900">
        <Loader2 className="w-6 h-6 animate-spin text-dark-900" />
        <span className="text-xs font-bold text-slate-500">Loading Disputiq case dossier...</span>
      </div>
    );
  }

  // Synthesize Case Intelligence
  const caseBrief = generateCaseBrief(claim);
  const narrative = generateWhatHappenedNarrative(claim);
  const readiness = calculateCaseReadiness(claim);
  const graphNodes = generateEvidenceGraph(claim);
  const platform = PLATFORMS_DATA.find(p => p.id === claim.platform_id || p.name.toLowerCase() === claim.platform_name.toLowerCase());
  const complaintDrafts = generateComplaintDraft(claim, platform, complainantName, complainantContact, complainantAddress);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 text-dark-900">
      {/* Demo Mode Notice */}
      {claim.is_demo && (
        <div className="p-3.5 rounded-2xl bg-amber-100 border border-black/10 text-dark-900 text-xs font-bold flex items-center justify-between shadow-editorial-sm">
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-amber-600 animate-pulse" />
            Simulated Demo Case · Sony Headphones Dispute
          </span>
          <span className="text-[10px] uppercase font-mono font-black px-2 py-0.5 rounded bg-white border border-dark-900">
            DEMO RECORD
          </span>
        </div>
      )}

      {/* 1. CASE BRIEF (Top of Page) */}
      <CaseBrief
        brief={caseBrief}
        onGenerateFollowup={() => setActiveTab('complaints')}
      />

      {/* Action Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-4 bg-slate-50 rounded-2xl border border-black/10 shadow-editorial-sm text-xs">
        <div className="flex items-center gap-3">
          <span className="font-bold text-dark-900">Case Status:</span>
          <select
            value={claim.status}
            disabled={updatingStatus}
            onChange={(e) => handleStatusChange(e.target.value as CaseStatus)}
            className="px-3.5 py-1.5 rounded-xl border border-black/10 text-xs font-black bg-white focus:outline-none focus:ring-2 focus:ring-dark-900 shadow-editorial-sm"
          >
            <option value="Draft">Draft</option>
            <option value="Active">Active</option>
            <option value="Waiting for Response">Waiting for Response</option>
            <option value="Action Required">Action Required</option>
            <option value="Escalated">Escalated</option>
            <option value="Resolved">Resolved (Record Settlement)</option>
            <option value="Closed">Closed</option>
          </select>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setUploadInboxOpen(true)}
            className="px-4 py-2 rounded-xl bg-white hover:bg-slate-100 text-dark-900 font-bold text-xs border border-black/10 shadow-editorial-sm flex items-center gap-1.5"
          >
            <Plus className="w-3.5 h-3.5 text-dark-900" /> Evidence Inbox
          </button>

          <button
            onClick={handleDownloadPDF}
            className="px-4 py-2 rounded-xl bg-dark-900 hover:bg-slate-800 text-white font-black text-xs uppercase tracking-wider shadow-editorial-sm transition-all border border-black/10 flex items-center gap-1.5 hover:-translate-y-0.5"
          >
            <Download className="w-3.5 h-3.5 text-electric-lime" /> Export Case Dossier (PDF)
          </button>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="flex items-center gap-2 border-b-2 border-dark-900 overflow-x-auto pb-px">
        {[
          { id: 'self_serve', label: 'Get It Back' },
          { id: 'overview', label: 'Overview & Readiness' },
          { id: 'what_happened', label: 'What Happened?' },
          { id: 'evidence_graph', label: 'Evidence Graph' },
          { id: 'timeline', label: `Timeline (${claim.timeline?.length || 0})` },
          { id: 'communications', label: `Communications (${claim.communications?.length || 0})` },
          { id: 'evidence_inbox', label: `Evidence Vault (${claim.evidence?.length || 0})` },
          { id: 'complaints', label: 'Complaint Drafts (5)' }
        ].map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2.5 text-xs font-black uppercase tracking-wider border-b-2 whitespace-nowrap transition-all ${
                isActive
                  ? 'border-dark-900 bg-dark-900 text-white rounded-t-xl'
                  : 'border-transparent text-slate-600 hover:text-dark-900'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {activeTab === 'self_serve' && <SelfServePanel claim={claim} caseId={claim.id} onChanged={fetchCase} />}
      {/* TAB 1: Overview & Readiness */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <WhatHappenedView events={narrative.slice(0, 4)} />
            <EvidenceGraph nodes={graphNodes} />
          </div>

          <div className="space-y-6">
            <CaseReadinessCard readiness={readiness} />

            {platform && (
              <div className="rounded-3xl border border-black/10 bg-white/70 backdrop-blur-md p-6 shadow-editorial space-y-3 text-xs">
                <div className="flex items-center gap-2 font-black text-dark-900 text-sm">
                  <Building className="w-4 h-4 text-electric-indigo" />
                  <span>{platform.name} Grievance Desk</span>
                </div>
                <div className="space-y-1.5 text-slate-700 text-xs font-medium">
                  <div><strong>Grievance Email: </strong><span className="font-mono text-dark-900 font-bold">{platform.grievance_information.email}</span></div>
                  <div><strong>Statutory Window: </strong>48h acknowledgment under Rule 5(3)</div>
                  <div><strong>Address: </strong>{platform.grievance_information.address}</div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: What Happened Narrative */}
      {activeTab === 'what_happened' && (
        <div className="space-y-6">
          <WhatHappenedView events={narrative} />
        </div>
      )}

      {/* TAB 3: Evidence Graph */}
      {activeTab === 'evidence_graph' && (
        <div className="space-y-6">
          <EvidenceGraph nodes={graphNodes} />
        </div>
      )}

      {/* TAB 4: General Timeline */}
      {activeTab === 'timeline' && (
        <div className="rounded-3xl border border-black/10 bg-white/70 backdrop-blur-md p-6 sm:p-8 shadow-editorial">
          <Timeline
            events={claim.timeline || []}
            caseId={claim.id}
            onEventAdded={fetchCase}
            onEventDeleted={fetchCase}
          />
        </div>
      )}

      {/* TAB 5: Communication Timeline */}
      {activeTab === 'communications' && (
        <div className="space-y-6">
          <CommunicationTimeline communications={claim.communications || []} />
        </div>
      )}

      {/* TAB 6: Evidence Inbox & Vault */}
      {activeTab === 'evidence_inbox' && (
        <div className="space-y-6">
          <div className="rounded-3xl border border-black/10 bg-white/70 backdrop-blur-md p-6 sm:p-8 shadow-editorial space-y-4">
            <h3 className="text-base font-black text-dark-900 uppercase tracking-wider">
              Evidence Inbox // Add Documents to Case
            </h3>
            <UploadDropzone onFilesProcessed={handleFilesAdded} caseId={claim.id} />
          </div>

          <div className="space-y-4">
            <h3 className="text-base font-black text-dark-900 uppercase tracking-wider">
              Documentary Evidence Vault ({claim.evidence?.length || 0})
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {claim.evidence && claim.evidence.length > 0 ? (
                claim.evidence.map((evi) => (
                  <EvidenceCard key={evi.id} evidence={evi} />
                ))
              ) : (
                <div className="col-span-2 text-center py-12 text-slate-400 text-xs border-2 border-dashed border-slate-300 rounded-2xl">
                  No evidence files uploaded yet.
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* TAB 7: Complaint Generator */}
      {activeTab === 'complaints' && (
        <div className="space-y-6">
          <ComplaintPreview
            drafts={complaintDrafts}
            caseId={claim.id}
            onDispatched={fetchCase}
          />
        </div>
      )}

      {/* Resolution Modal */}
      <ResolutionModal
        isOpen={resolutionModalOpen}
        onClose={() => setResolutionModalOpen(false)}
        caseId={claim.id}
        claimAmount={claim.claim_amount}
        onResolved={() => fetchCase()}
      />
    </div>
  );
}
