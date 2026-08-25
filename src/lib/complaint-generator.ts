import { Case, ComplaintType, Platform } from './types';

export interface GeneratedComplaintDraft {
  type: ComplaintType;
  title: string;
  subject: string;
  recipient: string;
  body: string;
  notes: string;
}

export function generateComplaintDraft(
  claim: Case,
  platform?: Platform,
  consumerName: string = 'Consumer',
  consumerContact: string = '[Your Phone / Email]',
  consumerAddress: string = '[Your City, State]'
): Record<ComplaintType, GeneratedComplaintDraft> {
  const NL = String.fromCharCode(10);

  const amountFormatted = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: claim.currency || 'INR',
    maximumFractionDigits: 0
  }).format(claim.claim_amount);

  const grievanceEmail = platform?.grievance_information?.email || 'grievance-officer@company.com';
  const grievanceOfficer = platform?.grievance_information?.officer_name || 'The Grievance Officer';
  const grievanceAddress = platform?.grievance_information?.address || `${claim.platform_name} Registered Office, India`;

  const evidenceListText = (claim.evidence && claim.evidence.length > 0)
    ? claim.evidence.map((e, idx) => `  ${idx + 1}. ${e.original_name} (${e.category.replace(/_/g, ' ')})`).join(NL)
    : ['  1. Original Tax Invoice / Order Receipt', '  2. Payment Proof / Bank Statement', '  3. Courier Handover / Communication Transcript'].join(NL);

  const timelineText = (claim.timeline && claim.timeline.length > 0)
    ? claim.timeline.map(t => `  • ${new Date(t.event_date).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}: ${t.title} - ${t.description}`).join(NL)
    : [`  • ${claim.purchase_date}: Transaction completed for ${amountFormatted}`, '  • Subsequent: Issue identified and reported to customer support.'].join(NL);

  const sellerComplaint: GeneratedComplaintDraft = {
    type: 'seller_complaint',
    title: 'Seller Direct Complaint',
    subject: `Dispute Regarding Order #${claim.order_id}: Defective/Undelivered Item - Request for Immediate Remedy`,
    recipient: 'Seller Support / Merchant Communication Desk',
    body: [
      'To,',
      'The Merchant / Seller',
      `Order Reference: #${claim.order_id}`,
      `Platform: ${claim.platform_name}`,
      '',
      `Subject: Formal Notice of Dispute Regarding Order #${claim.order_id} (${amountFormatted})`,
      '',
      'Dear Seller,',
      '',
      `I am writing to formally bring to your attention an unresolved issue concerning my order placed through ${claim.platform_name}.`,
      '',
      'ORDER DETAILS:',
      `• Order ID: ${claim.order_id}`,
      `• Purchase Date: ${claim.purchase_date}`,
      `• Total Amount: ${amountFormatted}`,
      `• Platform: ${claim.platform_name}`,
      '',
      'STATEMENT OF ISSUE:',
      claim.description,
      '',
      'FACTUAL TIMELINE:',
      timelineText,
      '',
      'REQUESTED RESOLUTION:',
      'Under the terms of sale and Indian consumer protection principles, I request an immediate resolution by way of:',
      `1. Full refund of ${amountFormatted} to the originating payment method; OR`,
      '2. Replacement with the exact conforming brand-new product.',
      '',
      'SUPPORTING EVIDENCE ATTACHED:',
      evidenceListText,
      '',
      'Please confirm the resolution within 48 hours.',
      '',
      'Sincerely,',
      consumerName,
      `Contact: ${consumerContact}`
    ].join(NL),
    notes: 'Use this for direct messaging to third-party merchants on marketplace platforms.'
  };

  const supportEscalation: GeneratedComplaintDraft = {
    type: 'support_escalation',
    title: 'Customer Support Escalation (Tier 1)',
    subject: `Escalation: Unresolved Case for Order #${claim.order_id} - ${claim.title}`,
    recipient: platform?.support_url || `${claim.platform_name} Customer Support`,
    body: [
      'To,',
      'Customer Support Management',
      claim.platform_name,
      '',
      `Subject: Urgent Escalation - Pending Dispute for Order #${claim.order_id} (${amountFormatted})`,
      '',
      'Dear Support Team,',
      '',
      `I am escalating an existing dispute regarding Order #${claim.order_id}, which has not been satisfactorily addressed through standard customer support channels.`,
      '',
      'DISPUTE SUMMARY:',
      `• Platform Order ID: ${claim.order_id}`,
      `• Transaction Amount: ${amountFormatted}`,
      `• Purchase Date: ${claim.purchase_date}`,
      `• Primary Issue: ${claim.title}`,
      '',
      'DETAILS OF THE OCCURRENCE:',
      claim.description,
      '',
      'TIMELINE OF EVENTS:',
      timelineText,
      '',
      'EVIDENCE SUBMITTED:',
      evidenceListText,
      '',
      'RELIEF REQUESTED:',
      `I request that a senior supervisor review this record and authorize the pending refund of ${amountFormatted} without further delay.`,
      '',
      'Kindly provide a definitive ticket resolution number and expected credit timestamp within 24 hours.',
      '',
      'Regards,',
      consumerName,
      `Contact: ${consumerContact}`
    ].join(NL),
    notes: 'Submit via the platform help desk ticket or supervisor chat.'
  };

  const grievanceOfficerDraft: GeneratedComplaintDraft = {
    type: 'grievance_officer',
    title: 'Grievance Redressal Officer Escalation (Statutory)',
    subject: `Formal Grievance under Consumer Protection (E-Commerce) Rules, 2020: Order #${claim.order_id}`,
    recipient: grievanceEmail,
    body: [
      'To,',
      grievanceOfficer,
      claim.platform_name,
      grievanceAddress,
      '',
      `Subject: Formal Grievance regarding unresolved consumer dispute for Order #${claim.order_id} (${amountFormatted})`,
      '',
      'Respected Grievance Officer,',
      '',
      `I am submitting this formal grievance pursuant to the Consumer Protection (E-Commerce) Rules, 2020 and the Information Technology (Intermediary Guidelines and Digital Media Ethics Code) Rules, 2021 regarding a deficiency in service and unfair dispute handling by ${claim.platform_name}.`,
      '',
      '1. COMPLAINANT & TRANSACTION PARTICULARS:',
      `• Complainant Name: ${consumerName}`,
      `• Residential Address: ${consumerAddress}`,
      `• Contact Information: ${consumerContact}`,
      `• Platform Order Reference: #${claim.order_id}`,
      `• Disputed Amount: ${amountFormatted}`,
      `• Transaction Date: ${claim.purchase_date}`,
      '',
      '2. BRIEF CHRONOLOGY OF FACTS:',
      timelineText,
      '',
      '3. SPECIFIC GRIEVANCE:',
      claim.description,
      '',
      '4. ENCLOSED EVIDENCE RECORD:',
      evidenceListText,
      '',
      '5. STATUTORY COMPLIANCE REQUEST:',
      'In accordance with Rule 5(3) of the Consumer Protection (E-Commerce) Rules, 2020, e-commerce entities are mandated to acknowledge receipt of consumer grievances within 48 hours and effect redressal within one month.',
      '',
      'I respectfully request:',
      '1. Formal written acknowledgment with a unique grievance tracking docket number within 48 hours.',
      `2. Immediate processing and credit of the refund of ${amountFormatted} to my original payment source.`,
      '',
      'Failing receipt of appropriate redressal within the statutory timeframe, I reserve the right to escalate this complaint to the National Consumer Helpline (NCH) and institute proceedings before the appropriate Consumer Disputes Redressal Commission under the Consumer Protection Act, 2019.',
      '',
      'Yours faithfully,',
      consumerName,
      `Date: ${new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'long', year: 'numeric' })}`
    ].join(NL),
    notes: 'Mandatory statutory grievance channel. Platforms must acknowledge within 48 hours under Indian law.'
  };

  const nchDraft: GeneratedComplaintDraft = {
    type: 'nch_draft',
    title: 'National Consumer Helpline (NCH / INGRAM) Form',
    subject: `NCH Docket Registration: Deficiency in Service by ${claim.platform_name} for Order #${claim.order_id}`,
    recipient: 'National Consumer Helpline (Portal: consumerhelpline.gov.in | Call: 1915)',
    body: [
      'NATIONAL CONSUMER HELPLINE (INGRAM) COMPLAINT DETAILS',
      '',
      '1. CONSUMER INFORMATION:',
      `• Full Name: ${consumerName}`,
      `• State/City: ${consumerAddress}`,
      `• Mobile Number: ${consumerContact}`,
      '',
      '2. COMPANY / SERVICE PROVIDER DETAILS:',
      `• Company Name: ${claim.platform_name}`,
      '• Category: E-Commerce / Consumer Goods',
      `• Registered Address / Email: ${grievanceEmail}`,
      '',
      '3. TRANSACTION PARTICULARS:',
      `• Order Number / Reference: ${claim.order_id}`,
      `• Invoice Date: ${claim.purchase_date}`,
      `• Transaction Value: ${amountFormatted}`,
      `• Disputed Value: ${amountFormatted}`,
      '',
      '4. GRIEVANCE SUMMARY:',
      `${claim.title} - ${claim.description}`,
      '',
      '5. CHRONOLOGICAL LOG OF EFFORTS:',
      timelineText,
      '',
      '6. RELIEF SOUGHT:',
      `Refund of full transaction value of ${amountFormatted} along with confirmation of payment UTR.`,
      '',
      '7. LIST OF UPLOADED DOCUMENTS:',
      evidenceListText,
      '',
      '[Informational Notice: This summary is prepared by Disputiq for submission on the official Department of Consumer Affairs portal at https://consumerhelpline.gov.in]'
    ].join(NL),
    notes: 'Copy and paste into the official National Consumer Helpline (consumerhelpline.gov.in) portal form.'
  };

  const caseSummary: GeneratedComplaintDraft = {
    type: 'case_summary',
    title: 'Case Dossier & Executive Summary',
    subject: `Disputiq Case Summary - ${claim.case_number}: ${claim.title}`,
    recipient: 'For Personal Records, Legal Counsel, or District Commission Filing',
    body: [
      'DISPUTIQ CONSUMER DISPUTE DOSSIER',
      '',
      `Case Reference: ${claim.case_number}`,
      `Creation Date: ${new Date(claim.created_at).toLocaleDateString('en-IN', { day: '2-digit', month: 'long', year: 'numeric' })}`,
      `Evidence Strength Score: ${claim.evidence_strength}/100`,
      '',
      'I. PARTIES INVOLVED',
      `• Complainant: ${consumerName} (${consumerAddress})`,
      `• Respondent Platform: ${claim.platform_name}`,
      `• Order ID: ${claim.order_id}`,
      `• Disputed Amount: ${amountFormatted}`,
      '',
      'II. CAUSE OF ACTION & FACTS',
      claim.description,
      '',
      'III. CHRONOLOGICAL TIMELINE OF DISPUTE',
      timelineText,
      '',
      'IV. DOCUMENTARY EVIDENCE VAULT',
      evidenceListText,
      '',
      'V. PREVIOUS AMICABLE RESOLUTION ATTEMPTS',
      'Customer service interactions were logged on the platform. The platform has failed to provide timely credit or replacement.',
      '',
      'VI. RELIEF CLAIMED',
      `1. Refund of principal sum: ${amountFormatted}`,
      '2. Compensation for delay / deficiency in service where applicable under CPA 2019.',
      '',
      'DISCLAIMER:',
      'Disputiq is an informational case-management platform and not a law firm. This document is a structured compilation of user-supplied evidence and facts.'
    ].join(NL),
    notes: 'Comprehensive summary ready for consultation or submission to e-Daakhil.'
  };

  return {
    seller_complaint: sellerComplaint,
    support_escalation: supportEscalation,
    grievance_officer: grievanceOfficerDraft,
    nch_draft: nchDraft,
    case_summary: caseSummary
  };
}
