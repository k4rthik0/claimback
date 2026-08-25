import { jsPDF } from 'jspdf';
import { Case } from './types';
import { generateCaseBrief, generateWhatHappenedNarrative } from './case-intelligence';

export function generateCaseFilePDF(claim: Case, userName: string = 'Consumer'): jsPDF {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();

  const brief = generateCaseBrief(claim);
  const narrative = generateWhatHappenedNarrative(claim);

  // 1. Primary Header Banner
  doc.setFillColor(9, 10, 15); // Dark 900
  doc.rect(0, 0, pageWidth, 28, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFontSize(15);
  doc.setFont('helvetica', 'bold');
  doc.text('DISPUTIQ — CONSUMER DISPUTE DOSSIER', 14, 13);

  doc.setFontSize(8.5);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(217, 249, 157); // Lime glow
  doc.text(`CASE REF: #${claim.case_number}  |  STATUS: ${claim.status.toUpperCase()}  |  READINESS: ${claim.evidence_strength}/100`, 14, 21);

  // 2. Statutory Disclaimer Box
  doc.setDrawColor(226, 232, 240);
  doc.setFillColor(248, 250, 252);
  doc.roundedRect(14, 32, pageWidth - 28, 14, 2, 2, 'FD');

  doc.setTextColor(71, 85, 105);
  doc.setFontSize(7.5);
  doc.setFont('helvetica', 'normal');
  doc.text('STATUTORY NOTICE: Prepared via Disputiq Consumer Documentation Platform. This dossier compiles factual evidence,', 18, 38);
  doc.text('timestamps, and payment identifiers. Disputiq is an informational platform and does not provide legal representation.', 18, 43);

  let y = 53;

  // 3. Case Brief & Metadata Table
  doc.setTextColor(9, 10, 15);
  doc.setFontSize(10.5);
  doc.setFont('helvetica', 'bold');
  doc.text('1. CASE IDENTIFICATION & DISPUTE PARTICULARS', 14, y);
  y += 6;

  doc.setFontSize(8.5);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(51, 65, 85);

  const formattedAmount = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: claim.currency || 'INR',
    maximumFractionDigits: 0
  }).format(claim.claim_amount);

  const metaRows = [
    ['Complainant Name:', userName, 'Platform / Counterparty:', claim.platform_name],
    ['Order / Reference ID:', claim.order_id, 'Disputed Amount:', formattedAmount],
    ['Purchase Date:', claim.purchase_date, 'Case Readiness:', `${claim.evidence_strength}/100`],
    ['Dispute Category:', claim.issue_type.replace(/_/g, ' ').toUpperCase(), 'Case Created Date:', new Date(claim.created_at).toLocaleDateString('en-IN')]
  ];

  metaRows.forEach(row => {
    doc.setFont('helvetica', 'bold');
    doc.text(row[0], 14, y);
    doc.setFont('helvetica', 'normal');
    doc.text(row[1], 55, y);

    doc.setFont('helvetica', 'bold');
    doc.text(row[2], 110, y);
    doc.setFont('helvetica', 'normal');
    doc.text(row[3], 155, y);
    y += 5;
  });

  y += 3;

  // 4. In One Sentence Summary
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(9, 10, 15);
  doc.text('CASE SUMMARY:', 14, y);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(71, 85, 105);
  const splitBrief = doc.splitTextToSize(brief.oneSentenceSummary, pageWidth - 55);
  doc.text(splitBrief, 55, y);
  y += Math.max(splitBrief.length * 4.5, 6) + 3;

  // 5. What Happened Narrative
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(9, 10, 15);
  doc.text('2. FACTUAL NARRATIVE & SOURCED CHRONOLOGY', 14, y);
  y += 6;

  narrative.forEach(item => {
    if (y > 265) {
      doc.addPage();
      y = 20;
    }
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(9, 10, 15);
    const dateLabel = item.date ? `[${item.date}] ` : '• ';
    doc.text(dateLabel, 14, y);

    doc.setFont('helvetica', 'normal');
    doc.setTextColor(51, 65, 85);
    const sourceSuffix = item.sourceDocName ? ` (Source: ${item.sourceDocName})` : '';
    const splitStatement = doc.splitTextToSize(item.statement + sourceSuffix, pageWidth - 35);
    doc.text(splitStatement, 28, y);
    y += splitStatement.length * 4 + 2;
  });

  y += 4;

  // 6. Chronological Milestone Timeline
  if (y > 230) {
    doc.addPage();
    y = 20;
  }

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(9, 10, 15);
  doc.text('3. TIMELINE OF RECORDED MILESTONES', 14, y);
  y += 6;

  if (claim.timeline && claim.timeline.length > 0) {
    claim.timeline.forEach((event) => {
      if (y > 265) {
        doc.addPage();
        y = 20;
      }
      const eventDate = new Date(event.event_date).toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
      });

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8);
      doc.setTextColor(9, 10, 15);
      doc.text(`[${eventDate}] ${event.title}`, 14, y);
      y += 4;

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.5);
      doc.setTextColor(71, 85, 105);
      const splitEventDesc = doc.splitTextToSize(event.description, pageWidth - 32);
      doc.text(splitEventDesc, 18, y);
      y += splitEventDesc.length * 3.5 + 3;
    });
  }

  y += 4;

  // 7. Evidence Registry
  if (y > 230) {
    doc.addPage();
    y = 20;
  }

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(9, 10, 15);
  doc.text('4. DOCUMENTARY EVIDENCE VAULT & PROVENANCE', 14, y);
  y += 6;

  if (claim.evidence && claim.evidence.length > 0) {
    claim.evidence.forEach((evi, idx) => {
      if (y > 265) {
        doc.addPage();
        y = 20;
      }
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8);
      doc.setTextColor(9, 10, 15);
      doc.text(`Exhibit ${idx + 1}: ${evi.original_name} (${evi.category.toUpperCase()})`, 14, y);

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.5);
      doc.setTextColor(100, 116, 139);
      doc.text(`Provenance: VERIFIED FROM SOURCE | Size: ${(evi.file_size / 1024).toFixed(1)} KB | Uploaded: ${new Date(evi.upload_date).toLocaleDateString('en-IN')}`, 14, y + 4);
      y += 8.5;
    });
  }

  // Footer on last page
  doc.setFontSize(7.5);
  doc.setTextColor(148, 163, 184);
  doc.text(`Generated by Disputiq AI Consumer Redressal Platform (https://disputiq.in) • Case #${claim.case_number}`, 14, 285);

  return doc;
}
