import { NextRequest, NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth';
import { getDb } from '@/lib/db';
import { calculateEvidenceStrength } from '@/lib/scoring';
import { determineNextAction } from '@/lib/ai-analyzer';
import { Evidence, TimelineEvent, EvidenceCategory } from '@/lib/types';
import crypto from 'crypto';

export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const db = getDb();
    const caseRow = db.prepare('SELECT * FROM cases WHERE id = ? AND user_id = ?').get(id, user.id) as any;
    if (!caseRow) {
      return NextResponse.json({ error: 'Case not found' }, { status: 404 });
    }

    const contentType = req.headers.get('content-type') || '';
    let filename = 'document.pdf';
    let originalName = 'document.pdf';
    let fileType = 'pdf';
    let fileSize = 102400;
    let mimeType = 'application/pdf';
    let category: EvidenceCategory = 'invoice';
    let ocrText = '';
    let extractedDataStr = '{}';

    if (contentType.includes('application/json')) {
      const body = await req.json();
      filename = body.filename || filename;
      originalName = body.original_name || body.filename || originalName;
      fileType = body.file_type || fileType;
      fileSize = body.file_size || fileSize;
      mimeType = body.mime_type || mimeType;
      category = body.category || category;
      ocrText = body.ocr_text || '';
      extractedDataStr = JSON.stringify(body.extracted_data || {});
    } else {
      const formData = await req.formData();
      const file = formData.get('file') as File | null;
      if (file) {
        filename = file.name;
        originalName = file.name;
        fileType = file.name.split('.').pop() || 'pdf';
        fileSize = file.size;
        mimeType = file.type || 'application/pdf';
      }
      category = (formData.get('category') as EvidenceCategory) || 'invoice';
      ocrText = (formData.get('ocr_text') as string) || '';
      extractedDataStr = (formData.get('extracted_data') as string) || '{}';
    }

    const evidenceId = `evi_${crypto.randomBytes(6).toString('hex')}`;
    const now = new Date().toISOString();

    db.prepare(`
      INSERT INTO evidence (
        id, case_id, user_id, filename, original_name, file_type,
        file_size, mime_type, category, ocr_text, extracted_data,
        upload_date, status
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'verified')
    `).run(
      evidenceId,
      id,
      user.id,
      filename,
      originalName,
      fileType,
      fileSize,
      mimeType,
      category,
      ocrText,
      extractedDataStr,
      now
    );

    // Recompute score
    const evidenceRows = db.prepare('SELECT * FROM evidence WHERE case_id = ?').all(id) as Evidence[];
    const timelineRows = db.prepare('SELECT * FROM timeline_events WHERE case_id = ?').all(id) as TimelineEvent[];

    const strength = calculateEvidenceStrength(
      evidenceRows,
      timelineRows,
      caseRow.issue_type,
      Boolean(caseRow.order_id),
      Boolean(caseRow.claim_amount)
    );

    const { nextAction, actionType } = determineNextAction(
      caseRow.issue_type,
      caseRow.status,
      timelineRows.length,
      strength.score,
      evidenceRows.some(e => e.category === 'chat_transcript')
    );

    db.prepare(`
      UPDATE cases SET
        evidence_strength = ?,
        strength_breakdown = ?,
        next_action = ?,
        next_action_type = ?,
        updated_at = ?
      WHERE id = ?
    `).run(
      strength.score,
      JSON.stringify(strength),
      nextAction,
      actionType,
      now,
      id
    );

    return NextResponse.json({
      success: true,
      evidence_id: evidenceId,
      evidence_strength: strength.score
    });
  } catch (error) {
    console.error('Upload evidence error:', error);
    return NextResponse.json({ error: 'Failed to upload evidence' }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const evidenceId = searchParams.get('evidenceId');

    if (!evidenceId) {
      return NextResponse.json({ error: 'Evidence ID required' }, { status: 400 });
    }

    const db = getDb();
    const result = db.prepare('DELETE FROM evidence WHERE id = ? AND case_id = ? AND user_id = ?').run(evidenceId, id, user.id);

    if (result.changes === 0) {
      return NextResponse.json({ error: 'Evidence not found or unauthorized' }, { status: 404 });
    }

    // Recompute score
    const caseRow = db.prepare('SELECT * FROM cases WHERE id = ?').get(id) as any;
    const evidenceRows = db.prepare('SELECT * FROM evidence WHERE case_id = ?').all(id) as Evidence[];
    const timelineRows = db.prepare('SELECT * FROM timeline_events WHERE case_id = ?').all(id) as TimelineEvent[];

    const strength = calculateEvidenceStrength(
      evidenceRows,
      timelineRows,
      caseRow.issue_type,
      Boolean(caseRow.order_id),
      Boolean(caseRow.claim_amount)
    );

    db.prepare(`
      UPDATE cases SET
        evidence_strength = ?,
        strength_breakdown = ?,
        updated_at = ?
      WHERE id = ?
    `).run(
      strength.score,
      JSON.stringify(strength),
      new Date().toISOString(),
      id
    );

    return NextResponse.json({ success: true, evidence_strength: strength.score });
  } catch (error) {
    console.error('Delete evidence error:', error);
    return NextResponse.json({ error: 'Failed to delete evidence' }, { status: 500 });
  }
}
