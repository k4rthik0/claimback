import { Evidence, TimelineEvent, EvidenceStrengthBreakdown, IssueType } from './types';

export function calculateEvidenceStrength(
  evidenceList: Evidence[],
  timeline: TimelineEvent[],
  issueType: IssueType,
  hasOrderId: boolean,
  hasAmount: boolean
): EvidenceStrengthBreakdown {
  let score = 0;
  const strong_factors: string[] = [];
  const missing_factors: string[] = [];
  const recommendations: string[] = [];

  // Categorize evidence
  const categories = new Set(evidenceList.map(e => e.category));
  const hasInvoice = categories.has('invoice');
  const hasPaymentReceipt = categories.has('payment_receipt');
  const hasChat = categories.has('chat_transcript') || categories.has('email_thread');
  const hasDeliveryOrUnboxing = categories.has('delivery_proof') || categories.has('product_photo') || categories.has('return_slip');
  const hasRefundPromise = timeline.some(t => t.event_type === 'refund_promised') || categories.has('chat_transcript');

  // Factor 1: Transaction & Payment Authenticity (Max 25 pts)
  if (hasInvoice && hasPaymentReceipt) {
    score += 25;
    strong_factors.push('Official Tax Invoice and Bank/UPI Payment Receipt verified');
  } else if (hasInvoice) {
    score += 18;
    strong_factors.push('Official Tax Invoice provided');
    missing_factors.push('Payment receipt or Bank UTR/statement missing');
    recommendations.push('Upload payment confirmation (UPI screenshot, bank debit SMS, or netbanking receipt) to prove monetary loss.');
  } else if (hasPaymentReceipt) {
    score += 15;
    strong_factors.push('Payment receipt / Bank debit confirmation attached');
    missing_factors.push('Official Seller Tax Invoice missing');
    recommendations.push('Download the PDF invoice from the platform app under Your Orders.');
  } else {
    missing_factors.push('No invoice or payment receipt attached');
    recommendations.push('Upload an invoice or bank payment confirmation to validate purchase.');
  }

  // Factor 2: Order Metadata & Identity Verification (Max 20 pts)
  if (hasOrderId && hasAmount) {
    score += 20;
    strong_factors.push('Valid Platform Order ID and claim amount registered');
  } else if (hasOrderId || hasAmount) {
    score += 10;
    missing_factors.push('Order ID or claim amount is incomplete');
    recommendations.push('Ensure the complete order identifier from the app is entered.');
  }

  // Factor 3: Issue-Specific Physical / Digital Proof (Max 25 pts)
  if (issueType === 'damaged_product' || issueType === 'wrong_product') {
    const hasPhoto = categories.has('product_photo');
    const hasReturnSlip = categories.has('return_slip');
    if (hasPhoto && hasReturnSlip) {
      score += 25;
      strong_factors.push('Condition photos and courier pickup slip attached');
    } else if (hasPhoto) {
      score += 18;
      strong_factors.push('Product condition / package photo attached');
      missing_factors.push('Return pickup slip or shipping label missing');
    } else if (hasReturnSlip) {
      score += 18;
      strong_factors.push('Doorstep courier return slip provided');
      missing_factors.push('Photo of received wrong/damaged item missing');
    } else {
      missing_factors.push('Missing photo of the wrong/damaged item and shipping label');
      recommendations.push('Upload clear photos of the item, barcode, and outer parcel packaging.');
    }
  } else if (issueType === 'product_not_delivered' || issueType === 'missing_items') {
    const hasTracking = timeline.some(t => t.event_type === 'delivery') || categories.has('delivery_proof');
    if (hasTracking && hasChat) {
      score += 25;
      strong_factors.push('Tracking history and customer care non-delivery ticket logged');
    } else if (hasChat) {
      score += 18;
      strong_factors.push('Support ticket acknowledging non-delivery/missing items attached');
      missing_factors.push('Delivery partner tracking snapshot missing');
    } else {
      score += 10;
      missing_factors.push('Customer care ticket confirmation missing');
      recommendations.push('Screenshot customer support chat confirming report of missing package.');
    }
  } else if (issueType === 'refund_pending' || issueType === 'return_rejected') {
    const hasReturnProof = categories.has('return_slip') || timeline.some(t => t.event_type === 'pickup');
    if (hasReturnProof && (hasChat || hasRefundPromise)) {
      score += 25;
      strong_factors.push('Return pickup proof and customer support refund commitment documented');
    } else if (hasReturnProof) {
      score += 18;
      strong_factors.push('Courier return handover receipt attached');
      missing_factors.push('Customer support acknowledgment/chat transcript missing');
    } else {
      score += 10;
      missing_factors.push('Proof of return handover or pickup receipt missing');
      recommendations.push('Attach pickup confirmation SMS, courier AWB slip, or tracking status.');
    }
  } else {
    // Other / Warranty / Service
    if (hasChat || categories.has('warranty_card')) {
      score += 25;
      strong_factors.push('Communication log / warranty documentation attached');
    } else {
      score += 12;
      missing_factors.push('Prior support correspondence missing');
      recommendations.push('Attach written support correspondence or warranty documentation.');
    }
  }

  // Factor 4: Prior Amicable Communication Proof (Max 20 pts)
  if (hasChat) {
    score += 20;
    strong_factors.push('Customer support conversation / email thread documented');
  } else {
    missing_factors.push('Written record of customer support interaction missing');
    recommendations.push('Take screenshots of support chat or export customer service email replies.');
  }

  // Factor 5: Chronological Timeline Consistency (Max 10 pts)
  if (timeline.length >= 3) {
    // Check if dates are chronological
    let chronological = true;
    for (let i = 0; i < timeline.length - 1; i++) {
      if (new Date(timeline[i].event_date).getTime() > new Date(timeline[i + 1].event_date).getTime()) {
        chronological = false;
        break;
      }
    }
    if (chronological) {
      score += 10;
      strong_factors.push('Chronological dispute timeline with verified timestamps');
    } else {
      score += 5;
      missing_factors.push('Timeline events have out-of-order timestamps');
      recommendations.push('Review event dates in the case timeline.');
    }
  } else if (timeline.length >= 1) {
    score += 6;
    strong_factors.push('Initial dispute milestones mapped');
  } else {
    missing_factors.push('Case timeline has no mapped events');
    recommendations.push('Add purchase, delivery, and support contact dates to timeline.');
  }

  // Clamp score between 0 and 100
  score = Math.min(100, Math.max(0, score));

  return {
    score,
    has_invoice: hasInvoice,
    has_payment_receipt: hasPaymentReceipt,
    has_communication: hasChat,
    has_delivery_or_unboxing_proof: hasDeliveryOrUnboxing,
    has_refund_promise: hasRefundPromise,
    has_timeline_consistency: timeline.length >= 2,
    strong_factors,
    missing_factors,
    recommendations
  };
}
