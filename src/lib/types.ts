export type IssueType =
  | 'product_not_delivered'
  | 'wrong_product'
  | 'damaged_product'
  | 'missing_items'
  | 'return_rejected'
  | 'refund_pending'
  | 'warranty_issue'
  | 'poor_service'
  | 'subscription_issue'
  | 'other';

export type CaseStatus =
  | 'Draft'
  | 'Active'
  | 'Waiting for Response'
  | 'Action Required'
  | 'Escalated'
  | 'Resolved'
  | 'Closed';

export type ActionType =
  | 'contact_seller'
  | 'contact_platform_support'
  | 'follow_up_complaint'
  | 'escalate_grievance'
  | 'national_consumer_helpline'
  | 'consumer_commission_ejagriti'
  | 'rbi_ombudsman'
  | 'record_resolution';

export type EvidenceCategory =
  | 'invoice'
  | 'payment_receipt'
  | 'delivery_proof'
  | 'product_photo'
  | 'chat_transcript'
  | 'email_thread'
  | 'return_slip'
  | 'warranty_card'
  | 'other';

export type ComplaintType =
  | 'seller_complaint'
  | 'support_escalation'
  | 'grievance_officer'
  | 'nch_draft'
  | 'case_summary';

export type ProvenanceState =
  | 'verified'
  | 'user_provided'
  | 'ai_inferred'
  | 'unknown';

export interface SourcedFact {
  label: string;
  value: string;
  provenance: ProvenanceState;
  sourceDocName?: string;
  sourceDocId?: string;
  confidence?: number;
}

export interface User {
  id: string;
  email: string;
  name: string;
  phone?: string;
  role: 'user' | 'admin';
  created_at: string;
}

export interface Profile {
  user_id: string;
  full_name: string;
  phone?: string;
  city?: string;
  state?: string;
  pincode?: string;
  notifications_enabled: boolean;
  email_alerts_enabled: boolean;
}

export interface Platform {
  id: string;
  slug: string;
  name: string;
  logo: string;
  category: 'ecommerce' | 'quick_commerce' | 'food_delivery' | 'travel' | 'fintech' | 'electronics' | 'other';
  support_url: string;
  grievance_information: {
    officer_name?: string;
    email?: string;
    address?: string;
    tat_hours?: number;
    notes?: string;
    source_url?: string;
    checked_at?: string;
    scope_note?: string;
  };
  official_policy_url: string;
  official_consumer_information: string;
  last_verified_at: string;
  active: boolean;
}

export interface ExtractedEntityData {
  order_id?: string;
  amount?: number;
  purchase_date?: string;
  platform?: string;
  merchant?: string;
  items?: string[];
  status?: string;
  tracking_id?: string;
  refund_reference?: string;
  confidence_score?: number;
  provenance?: ProvenanceState;
}

export interface Evidence {
  id: string;
  case_id: string;
  user_id: string;
  filename: string;
  original_name: string;
  file_type: string;
  file_size: number;
  mime_type: string;
  category: EvidenceCategory;
  ocr_text?: string;
  extracted_data?: ExtractedEntityData;
  upload_date: string;
  status: 'processing' | 'verified' | 'failed';
  provenance?: ProvenanceState;
  file_data_url?: string;
}

export interface TimelineEvent {
  id: string;
  case_id: string;
  user_id: string;
  event_date: string;
  title: string;
  description: string;
  event_type: 'purchase' | 'delivery' | 'issue_detected' | 'return_requested' | 'pickup' | 'refund_promised' | 'followup' | 'escalation' | 'resolution' | 'custom';
  amount?: number;
  is_milestone: boolean;
  order_index: number;
  source_evidence_id?: string;
  source_doc_name?: string;
  provenance?: ProvenanceState;
  created_at: string;
}

export interface Communication {
  id: string;
  case_id: string;
  user_id: string;
  comm_type: 'email' | 'chat' | 'phone' | 'ticket' | 'written_notice';
  direction?: 'outbound' | 'inbound';
  counterparty: string;
  date: string;
  summary: string;
  reference_number?: string;
  notes?: string;
  source_evidence_id?: string;
  source_doc_name?: string;
  needs_review?: boolean;
  created_at: string;
}

export interface Complaint {
  id: string;
  case_id: string;
  user_id: string;
  complaint_type: ComplaintType;
  title: string;
  subject: string;
  recipient: string;
  body: string;
  status?: 'draft' | 'reviewed' | 'dispatched';
  created_at: string;
  updated_at: string;
}

export interface Reminder {
  id: string;
  case_id: string;
  user_id: string;
  title: string;
  due_date: string;
  status: 'pending' | 'completed' | 'dismissed';
  source_rule?: string;
  created_at: string;
}

export interface OfficialSource {
  id: string;
  title: string;
  authority: string;
  url: string;
  citation: string;
  description: string;
}

export interface CaseReadinessBreakdown {
  overallScore: number;
  documentationPct: number;
  timelinePct: number;
  communicationPct: number;
  resolutionPct: number;
  verifiedCount: number;
  missingItems: { item: string; impact: string; isOptional: boolean }[];
  recommendations: string[];
}

export interface EvidenceStrengthBreakdown {
  score: number;
  has_invoice: boolean;
  has_payment_receipt: boolean;
  has_communication: boolean;
  has_delivery_or_unboxing_proof: boolean;
  has_refund_promise: boolean;
  has_timeline_consistency: boolean;
  strong_factors: string[];
  missing_factors: string[];
  recommendations: string[];
}

export interface NarrativeEvent {
  date?: string;
  statement: string;
  sourceDocName?: string;
  sourceDocId?: string;
  provenance: ProvenanceState;
}

export interface EvidenceGraphNode {
  id: string;
  label: string;
  subLabel?: string;
  type: 'payment' | 'order' | 'delivery' | 'problem' | 'return' | 'refund_promise' | 'refund_pending' | 'resolution';
  status: 'verified' | 'user_provided' | 'inferred' | 'pending' | 'missing';
  sourceDocName?: string;
  sourceDocId?: string;
  whatWeKnow: string;
  relatedTimelineDate?: string;
}

export interface CaseBrief {
  title: string;
  platform: string;
  amountFormatted: string;
  status: CaseStatus;
  oneSentenceSummary: string;
  currentStatusSummary: string;
  strongestEvidence: { label: string; source: string; verified: boolean }[];
  missingInformation: { label: string; reason: string; priority: 'high' | 'medium' | 'low' }[];
  recommendedNextStep: {
    action: string;
    actionType: ActionType;
    rationale: string;
    deadlineText?: string;
  };
}

export interface ResolutionDetails {
  resolved_at?: string;
  resolution_type?: 'full_refund' | 'partial_refund' | 'replacement' | 'repair' | 'rejected_closed' | 'other';
  amount_recovered?: number;
  verified_by_proof: boolean;
  proof_type?: 'bank_statement' | 'upi_receipt' | 'email_confirmation' | 'user_attestation';
  proof_doc_name?: string;
  refund_utr?: string;
  notes?: string;
}

export interface Case {
  id: string;
  case_number: string;
  user_id: string;
  platform_id: string;
  platform_name: string;
  issue_type: IssueType;
  title: string;
  description: string;
  claim_amount: number;
  currency: string;
  purchase_date: string;
  order_id: string;
  expected_delivery_date?: string;
  actual_delivery_date?: string;
  refund_amount?: number;
  status: CaseStatus;
  evidence_strength: number;
  strength_breakdown?: EvidenceStrengthBreakdown;
  readiness_breakdown?: CaseReadinessBreakdown;
  brief?: CaseBrief;
  resolution_details?: ResolutionDetails;
  next_action: string;
  next_action_type: ActionType;
  created_at: string;
  updated_at: string;
  evidence?: Evidence[];
  timeline?: TimelineEvent[];
  communications?: Communication[];
  complaints?: Complaint[];
  reminders?: Reminder[];
}

export interface AIAnalysisResult {
  summary: string;
  facts_identified: string[];
  evidence_summary: {
    available: string[];
    missing: string[];
  };
  consumer_rights_overview: string;
  remedies_sought: string[];
  escalation_options: {
    stage: number;
    channel: string;
    description: string;
    tat: string;
    applicable: boolean;
  }[];
  statutory_notes: string;
}

export interface AuditLog {
  id: string;
  user_id?: string;
  action: string;
  resource_type: string;
  resource_id?: string;
  metadata?: string;
  timestamp: string;
}
