import { Case, AIAnalysisResult, ActionType, IssueType } from './types';

export function analyzeCaseData(claim: Case): AIAnalysisResult {
  const amountFormatted = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: claim.currency || 'INR',
    maximumFractionDigits: 0
  }).format(claim.claim_amount);

  // Extract facts
  const facts: string[] = [
    `Transaction of ${amountFormatted} executed on ${claim.platform_name} on ${claim.purchase_date} (Order #${claim.order_id}).`,
    `Dispute category classified as: ${claim.issue_type.replace(/_/g, ' ')}.`,
    `Current documented case status is "${claim.status}".`
  ];

  if (claim.actual_delivery_date) {
    facts.push(`Parcel was delivered or attempted on ${claim.actual_delivery_date}.`);
  }

  // Evidence summary
  const availableEvidence: string[] = [];
  const missingEvidence: string[] = [];

  const evidenceCategories = new Set(claim.evidence?.map(e => e.category) || []);

  if (evidenceCategories.has('invoice')) {
    availableEvidence.push('Official Tax Invoice with Seller GSTIN & order particulars');
  } else {
    missingEvidence.push('Official Tax Invoice (PDF from platform app)');
  }

  if (evidenceCategories.has('payment_receipt')) {
    availableEvidence.push('Bank / UPI payment debit receipt with transaction reference');
  } else {
    missingEvidence.push('Proof of monetary debit (UPI confirmation / Bank statement)');
  }

  if (evidenceCategories.has('chat_transcript') || evidenceCategories.has('email_thread')) {
    availableEvidence.push('Support conversation logs / refund commitment records');
  } else {
    missingEvidence.push('Written customer care conversation log or ticket reference');
  }

  if (claim.issue_type === 'wrong_product' || claim.issue_type === 'damaged_product') {
    if (evidenceCategories.has('product_photo')) {
      availableEvidence.push('Photographs of the received item and packaging labels');
    } else {
      missingEvidence.push('High-resolution photos of damaged/wrong item and shipping label');
    }
  }

  if (evidenceCategories.has('return_slip')) {
    availableEvidence.push('Courier return handover receipt / pickup tracking confirmation');
  } else if (claim.issue_type === 'refund_pending' || claim.issue_type === 'return_rejected') {
    missingEvidence.push('Doorstep courier return pickup confirmation slip or SMS');
  }

  // Remedies sought
  const remedies: string[] = [
    `Full refund of the disputed amount (${amountFormatted}) to original payment source.`,
    'Immediate provision of Bank Acquirer Reference Number (ARN) or UTR if refund is claimed to be processed.',
    'Waiver of return charges or replacement with a conforming product if applicable.'
  ];

  // Escalation stages
  const escalations = [
    {
      stage: 1,
      channel: 'Platform Customer Care (In-App / Help Desk)',
      description: 'First level customer support ticket. Useful for initial return pickup scheduling or tracking inquiry.',
      tat: '24 to 48 hours',
      applicable: claim.status === 'Active' || claim.status === 'Draft'
    },
    {
      stage: 2,
      channel: 'Platform Nodal / Grievance Redressal Officer',
      description: 'Formal escalation under Consumer Protection (E-Commerce) Rules 2020. Platforms must designate an Indian resident officer.',
      tat: 'Acknowledgment in 48 hours; resolution within 30 days',
      applicable: claim.status === 'Waiting for Response' || claim.status === 'Action Required' || claim.status === 'Escalated'
    },
    {
      stage: 3,
      channel: 'National Consumer Helpline (NCH / INGRAM - 1915)',
      description: 'Pre-litigation grievance mediation managed by the Department of Consumer Affairs, Government of India.',
      tat: '15 to 45 business days',
      applicable: true
    },
    {
      stage: 4,
      channel: 'District Consumer Disputes Redressal Commission (via e-Daakhil)',
      description: 'Formal legal complaint filing before the Consumer Commission for statutory deficiency in service or unfair trade practice.',
      tat: 'Statutory adjudication schedule',
      applicable: claim.status === 'Escalated'
    }
  ];

  // Summary
  const summary = `Dispute with ${claim.platform_name} regarding ${claim.title.toLowerCase()} for an order valued at ${amountFormatted}. The consumer has documented ${availableEvidence.length} key evidence items with an Evidence Strength Score of ${claim.evidence_strength}/100.`;

  const statutoryNotes = `Under the Consumer Protection (E-Commerce) Rules, 2020 (notified under the Consumer Protection Act, 2019), every e-commerce platform operating in India is mandated to maintain a clear grievance redressal mechanism with an appointed Grievance Officer, acknowledge grievances within 48 hours, and resolve legitimate consumer disputes within one month of receipt.`;

  return {
    summary,
    facts_identified: facts,
    evidence_summary: {
      available: availableEvidence,
      missing: missingEvidence
    },
    consumer_rights_overview: `Under Indian consumer protection principles, consumers have the right to receive goods conforming to the merchant description, right to transparent refund timelines, and right to redressal against unfair trade practices.`,
    remedies_sought: remedies,
    escalation_options: escalations,
    statutory_notes: statutoryNotes
  };
}

export function determineNextAction(
  issueType: IssueType,
  status: string,
  timelineCount: number,
  evidenceStrength: number,
  hasChat: boolean
): { nextAction: string; actionType: ActionType } {
  if (status === 'Resolved') {
    return {
      nextAction: 'Case marked as resolved. Keep the case dossier for your records.',
      actionType: 'record_resolution'
    };
  }

  if (evidenceStrength < 50) {
    return {
      nextAction: 'Upload missing invoice or payment receipt to strengthen documentation.',
      actionType: 'contact_platform_support'
    };
  }

  if (status === 'Draft' || !hasChat) {
    return {
      nextAction: 'Contact platform support and document the initial ticket reference number.',
      actionType: 'contact_platform_support'
    };
  }

  if (status === 'Waiting for Response' || status === 'Action Required') {
    return {
      nextAction: 'Escalate to the Platform Grievance Officer with the formal statutory draft.',
      actionType: 'escalate_grievance'
    };
  }

  if (status === 'Escalated') {
    return {
      nextAction: 'Register dispute docket on the National Consumer Helpline (consumerhelpline.gov.in / 1915).',
      actionType: 'national_consumer_helpline'
    };
  }

  return {
    nextAction: 'Follow up with platform regarding pending resolution.',
    actionType: 'follow_up_complaint'
  };
}
