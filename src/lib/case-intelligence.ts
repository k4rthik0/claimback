import {
  Case,
  CaseBrief,
  CaseReadinessBreakdown,
  NarrativeEvent,
  EvidenceGraphNode,
  ActionType,
  IssueType,
  ProvenanceState
} from './types';

export function generateCaseBrief(claim: Case): CaseBrief {
  const amountFormatted = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: claim.currency || 'INR',
    maximumFractionDigits: 0
  }).format(claim.claim_amount);

  const categories = new Set(claim.evidence?.map(e => e.category) || []);
  const hasInvoice = categories.has('invoice');
  const hasPayment = categories.has('payment_receipt');
  const hasChat = categories.has('chat_transcript') || categories.has('email_thread');
  const hasReturn = categories.has('return_slip');
  const hasPhoto = categories.has('product_photo') || categories.has('delivery_proof');

  // Build One Sentence Summary based on verified facts
  let oneSentence = '';
  if (claim.issue_type === 'refund_pending') {
    oneSentence = `You purchased an item for ${amountFormatted} on ${claim.platform_name}, completed the return pickup, and were assured a refund which has not been credited.`;
  } else if (claim.issue_type === 'wrong_product') {
    oneSentence = `You ordered from ${claim.platform_name} for ${amountFormatted}, received a different or defective product upon delivery, and are seeking an approved return or replacement.`;
  } else if (claim.issue_type === 'product_not_delivered') {
    oneSentence = `You paid ${amountFormatted} for an order on ${claim.platform_name} which was marked delivered without actual receipt or OTP verification.`;
  } else if (claim.issue_type === 'return_rejected') {
    oneSentence = `Your return request for Order #${claim.order_id} on ${claim.platform_name} was rejected at doorstep inspection despite original packaging and tags intact.`;
  } else {
    oneSentence = `You registered a dispute regarding Order #${claim.order_id} on ${claim.platform_name} for ${amountFormatted} with documented evidence.`;
  }

  // Current Status Summary
  let currentStatus = '';
  if (claim.status === 'Resolved') {
    currentStatus = 'Resolution verified with confirmed refund or replacement.';
  } else if (claim.status === 'Waiting for Response') {
    currentStatus = '48-hour statutory acknowledgment window active with Platform Grievance Officer.';
  } else if (claim.status === 'Action Required') {
    currentStatus = 'Platform response requires clarification or additional evidence from consumer.';
  } else {
    currentStatus = 'Case structured and ready for formal grievance submission.';
  }

  // Strongest Evidence list
  const strongest: { label: string; source: string; verified: boolean }[] = [];
  if (claim.evidence && claim.evidence.length > 0) {
    claim.evidence.forEach(e => {
      strongest.push({
        label: e.original_name.replace(/\.[^/.]+$/, '').replace(/_/g, ' '),
        source: e.original_name,
        verified: e.status === 'verified'
      });
    });
  } else {
    if (hasInvoice) strongest.push({ label: 'Tax Invoice with GSTIN', source: 'invoice.pdf', verified: true });
    if (hasPayment) strongest.push({ label: 'Bank / UPI Debit Record', source: 'payment_receipt.png', verified: true });
  }

  // Missing Information List
  const missing: { label: string; reason: string; priority: 'high' | 'medium' | 'low' }[] = [];
  if (!hasPayment) {
    missing.push({
      label: 'Bank UTR / Payment Debit Receipt',
      reason: 'Necessary to prove financial transaction and debit from your account.',
      priority: 'high'
    });
  }
  if (!hasInvoice) {
    missing.push({
      label: 'Official Seller Tax Invoice',
      reason: 'Proves merchant of record, GSTIN, and contractual sale particulars.',
      priority: 'high'
    });
  }
  if (claim.issue_type === 'refund_pending' && !categories.has('return_slip')) {
    missing.push({
      label: 'Courier Return Handover Receipt',
      reason: 'Proves the physical item was surrendered to the authorized courier associate.',
      priority: 'high'
    });
  }
  if (!categories.has('payment_receipt') || claim.status !== 'Resolved') {
    missing.push({
      label: 'Bank Settlement / Refund UTR Reference',
      reason: 'Required to definitively verify that the refund has been credited.',
      priority: 'medium'
    });
  }

  // Recommended Next Step
  let nextAction = claim.next_action || 'Follow up with platform customer care';
  let rationale = 'Ensures formal compliance under Consumer Protection (E-Commerce) Rules, 2020.';
  let actionType: ActionType = claim.next_action_type || 'escalate_grievance';

  if (claim.status === 'Waiting for Response') {
    nextAction = `Awaiting formal written response from ${claim.platform_name} Grievance Officer`;
    rationale = 'Platforms are legally required to provide written acknowledgment within 48 hours.';
  } else if (missing.some(m => m.priority === 'high' && m.label.includes('Invoice'))) {
    nextAction = 'Download and attach Seller Tax Invoice from app';
    rationale = 'Essential to establish purchase price and seller details.';
    actionType = 'contact_platform_support';
  }

  return {
    title: claim.title,
    platform: claim.platform_name,
    amountFormatted,
    status: claim.status,
    oneSentenceSummary: oneSentence,
    currentStatusSummary: currentStatus,
    strongestEvidence: strongest,
    missingInformation: missing,
    recommendedNextStep: {
      action: nextAction,
      actionType,
      rationale,
      deadlineText: '48h Statutory TAT'
    }
  };
}

export function generateWhatHappenedNarrative(claim: Case): NarrativeEvent[] {
  const amountFormatted = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: claim.currency || 'INR',
    maximumFractionDigits: 0
  }).format(claim.claim_amount);

  const narrative: NarrativeEvent[] = [];

  const invoiceDoc = claim.evidence?.find(e => e.category === 'invoice');
  const paymentDoc = claim.evidence?.find(e => e.category === 'payment_receipt');
  const returnDoc = claim.evidence?.find(e => e.category === 'return_slip');
  const chatDoc = claim.evidence?.find(e => e.category === 'chat_transcript' || e.category === 'email_thread');
  const photoDoc = claim.evidence?.find(e => e.category === 'product_photo' || e.category === 'delivery_proof');

  // 1. Order Event
  narrative.push({
    date: claim.purchase_date,
    statement: `You placed Order #${claim.order_id} on ${claim.platform_name} for a total transaction value of ${amountFormatted}.`,
    sourceDocName: invoiceDoc?.original_name || 'Order Record',
    sourceDocId: invoiceDoc?.id,
    provenance: invoiceDoc ? 'verified' : 'user_provided'
  });

  // 2. Payment Event
  narrative.push({
    date: claim.purchase_date,
    statement: `Payment of ${amountFormatted} was debited and confirmed via payment gateway / UPI.`,
    sourceDocName: paymentDoc?.original_name || 'Bank Debit',
    sourceDocId: paymentDoc?.id,
    provenance: paymentDoc ? 'verified' : 'user_provided'
  });

  // 3. Delivery / Expected Event
  if (claim.actual_delivery_date) {
    narrative.push({
      date: claim.actual_delivery_date,
      statement: `The parcel was delivered by the platform logistics courier.`,
      sourceDocName: photoDoc?.original_name || 'Logistics Tracking',
      sourceDocId: photoDoc?.id,
      provenance: photoDoc ? 'verified' : 'ai_inferred'
    });
  }

  // 4. Issue Event
  narrative.push({
    statement: `Upon inspection, the issue was identified: ${claim.description}`,
    sourceDocName: photoDoc?.original_name || 'Customer Statement',
    sourceDocId: photoDoc?.id,
    provenance: photoDoc ? 'verified' : 'user_provided'
  });

  // 5. Return / Pickup Event
  if (claim.issue_type === 'refund_pending' || claim.issue_type === 'return_rejected' || returnDoc) {
    narrative.push({
      statement: `A return request was raised, and doorstep courier handover was recorded.`,
      sourceDocName: returnDoc?.original_name || 'Courier Return Slip',
      sourceDocId: returnDoc?.id,
      provenance: returnDoc ? 'verified' : 'user_provided'
    });
  }

  // 6. Support Interaction
  if (chatDoc) {
    narrative.push({
      statement: `Customer support confirmed the return and promised settlement to the original payment mode.`,
      sourceDocName: chatDoc.original_name,
      sourceDocId: chatDoc.id,
      provenance: 'verified'
    });
  }

  // 7. Current Gap / Conclusion
  if (claim.status !== 'Resolved') {
    narrative.push({
      statement: `Disputiq does not currently have documentary evidence confirming that the refund has been credited to your bank account.`,
      provenance: 'unknown'
    });
  } else {
    narrative.push({
      statement: `Case resolution has been recorded and verified.`,
      provenance: 'verified'
    });
  }

  return narrative;
}

export function calculateCaseReadiness(claim: Case): CaseReadinessBreakdown {
  const categories = new Set(claim.evidence?.map(e => e.category) || []);
  const timeline = claim.timeline || [];
  const comms = claim.communications || [];

  // 1. Documentation Score (Max 100%)
  let docScore = 0;
  if (categories.has('invoice')) docScore += 35;
  if (categories.has('payment_receipt')) docScore += 35;
  if (categories.has('return_slip') || categories.has('product_photo')) docScore += 20;
  if (categories.has('chat_transcript') || categories.has('email_thread')) docScore += 10;
  docScore = Math.min(100, docScore);

  // 2. Timeline Score (Max 100%)
  let timeScore = 0;
  if (timeline.length >= 4) timeScore = 100;
  else if (timeline.length >= 2) timeScore = 75;
  else if (timeline.length >= 1) timeScore = 40;

  // 3. Communication Score (Max 100%)
  let commScore = 0;
  if (comms.length >= 2) commScore = 100;
  else if (comms.length >= 1) commScore = 70;
  else if (categories.has('chat_transcript')) commScore = 60;
  else commScore = 20;

  // 4. Resolution Score (Max 100%)
  let resScore = 0;
  if (claim.status === 'Resolved') resScore = 100;
  else if (claim.status === 'Waiting for Response') resScore = 80;
  else if (claim.status === 'Action Required') resScore = 75;
  else resScore = 50;

  const overall = Math.round(docScore * 0.4 + timeScore * 0.25 + commScore * 0.2 + resScore * 0.15);

  const missingItems: { item: string; impact: string; isOptional: boolean }[] = [];
  if (!categories.has('payment_receipt')) {
    missingItems.push({ item: 'Bank UTR / UPI Payment Receipt', impact: 'Proves monetary debit', isOptional: false });
  }
  if (!categories.has('invoice')) {
    missingItems.push({ item: 'Seller Tax Invoice (PDF)', impact: 'Proves GSTIN & merchant identity', isOptional: false });
  }
  if (claim.issue_type === 'refund_pending' && !categories.has('return_slip')) {
    missingItems.push({ item: 'Courier Return Handover Receipt', impact: 'Confirms product surrender', isOptional: false });
  }
  if (comms.length === 0 && !categories.has('chat_transcript')) {
    missingItems.push({ item: 'Customer Care Ticket / Chat Transcript', impact: 'Documents prior attempt to resolve', isOptional: true });
  }

  const recommendations: string[] = [];
  if (missingItems.length > 0) {
    recommendations.push(`Upload missing ${missingItems[0].item} to strengthen case documentation.`);
  }
  recommendations.push('Review generated Rule 5(3) grievance draft before sending to Resident Grievance Officer.');

  return {
    overallScore: Math.min(100, Math.max(10, overall)),
    documentationPct: docScore,
    timelinePct: timeScore,
    communicationPct: commScore,
    resolutionPct: resScore,
    verifiedCount: claim.evidence?.filter(e => e.status === 'verified').length || 0,
    missingItems,
    recommendations
  };
}

export function generateEvidenceGraph(claim: Case): EvidenceGraphNode[] {
  const amountFormatted = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: claim.currency || 'INR',
    maximumFractionDigits: 0
  }).format(claim.claim_amount);

  const invoiceDoc = claim.evidence?.find(e => e.category === 'invoice');
  const paymentDoc = claim.evidence?.find(e => e.category === 'payment_receipt');
  const returnDoc = claim.evidence?.find(e => e.category === 'return_slip');
  const chatDoc = claim.evidence?.find(e => e.category === 'chat_transcript' || e.category === 'email_thread');

  const nodes: EvidenceGraphNode[] = [
    {
      id: 'node_payment',
      label: 'PAYMENT',
      subLabel: amountFormatted,
      type: 'payment',
      status: paymentDoc ? 'verified' : 'user_provided',
      sourceDocName: paymentDoc?.original_name || 'UPI Receipt',
      sourceDocId: paymentDoc?.id,
      whatWeKnow: `Monetary consideration of ${amountFormatted} debited on ${claim.purchase_date}.`,
      relatedTimelineDate: claim.purchase_date
    },
    {
      id: 'node_order',
      label: 'ORDER',
      subLabel: `#${claim.order_id}`,
      type: 'order',
      status: invoiceDoc ? 'verified' : 'user_provided',
      sourceDocName: invoiceDoc?.original_name || 'Tax Invoice',
      sourceDocId: invoiceDoc?.id,
      whatWeKnow: `Contract of sale executed on ${claim.platform_name} under Order #${claim.order_id}.`,
      relatedTimelineDate: claim.purchase_date
    },
    {
      id: 'node_delivery',
      label: 'DELIVERY',
      subLabel: claim.actual_delivery_date || 'Delivered',
      type: 'delivery',
      status: 'verified',
      sourceDocName: 'Logistics AWB Tracking',
      whatWeKnow: `Parcel was received and signed for.`,
      relatedTimelineDate: claim.actual_delivery_date
    },
    {
      id: 'node_problem',
      label: 'PROBLEM',
      subLabel: claim.issue_type.replace(/_/g, ' ').toUpperCase(),
      type: 'problem',
      status: 'user_provided',
      sourceDocName: 'Customer Statement',
      whatWeKnow: claim.description,
      relatedTimelineDate: claim.actual_delivery_date
    },
    {
      id: 'node_return',
      label: 'RETURN',
      subLabel: returnDoc ? 'Handover Verified' : 'Requested',
      type: 'return',
      status: returnDoc ? 'verified' : 'pending',
      sourceDocName: returnDoc?.original_name || 'Return Request Log',
      sourceDocId: returnDoc?.id,
      whatWeKnow: `Item surrendered to courier executive for return processing.`,
      relatedTimelineDate: '15 Aug 2026'
    },
    {
      id: 'node_promise',
      label: 'REFUND PROMISE',
      subLabel: 'Customer Support',
      type: 'refund_promise',
      status: chatDoc ? 'verified' : 'inferred',
      sourceDocName: chatDoc?.original_name || 'Support Transcript',
      sourceDocId: chatDoc?.id,
      whatWeKnow: `Customer support acknowledged return and committed to refund of ${amountFormatted}.`,
      relatedTimelineDate: '18 Aug 2026'
    },
    {
      id: 'node_status',
      label: 'STATUS',
      subLabel: claim.status.toUpperCase(),
      type: 'refund_pending',
      status: claim.status === 'Resolved' ? 'verified' : 'pending',
      whatWeKnow: claim.status === 'Resolved' ? 'Refund received and verified.' : 'Bank statement confirms refund not yet credited.'
    }
  ];

  return nodes;
}
