import { NextRequest, NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth';
import { getDb } from '@/lib/db';
import { Case, Evidence, TimelineEvent, Communication, Complaint, Reminder, Profile } from '@/lib/types';
import { calculateEvidenceStrength } from '@/lib/scoring';
import { determineNextAction } from '@/lib/ai-analyzer';
import crypto from 'crypto';

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const db = getDb();
    // Strict tenant isolation: user_id == authenticated_user_id
    const caseRow = db.prepare('SELECT * FROM cases WHERE id = ? AND user_id = ?').get(id, user.id) as any;

    if (!caseRow) {
      return NextResponse.json({ error: 'Case not found or unauthorized' }, { status: 404 });
    }

    const evidenceRows = db.prepare('SELECT * FROM evidence WHERE case_id = ? AND user_id = ? ORDER BY upload_date ASC').all(id, user.id) as any[];
    const timelineRows = db.prepare('SELECT * FROM timeline_events WHERE case_id = ? AND user_id = ? ORDER BY order_index ASC, event_date ASC').all(id, user.id) as any[];
    const commRows = db.prepare('SELECT * FROM communications WHERE case_id = ? AND user_id = ? ORDER BY date DESC').all(id, user.id) as any[];
    const complaintRows = db.prepare('SELECT * FROM complaints WHERE case_id = ? AND user_id = ? ORDER BY created_at DESC').all(id, user.id) as any[];
    const reminderRows = db.prepare('SELECT * FROM reminders WHERE case_id = ? AND user_id = ? ORDER BY due_date ASC').all(id, user.id) as any[];
    const profileRow = db.prepare('SELECT * FROM profiles WHERE user_id = ?').get(user.id) as Profile | undefined;
    const userRow = db.prepare('SELECT id, email, name, phone, role, is_demo, created_at FROM users WHERE id = ?').get(user.id) as any;

    const evidence: Evidence[] = evidenceRows.map(e => ({
      ...e,
      extracted_data: e.extracted_data ? JSON.parse(e.extracted_data) : undefined
    }));

    const timeline: TimelineEvent[] = timelineRows.map(t => ({
      ...t,
      is_milestone: Boolean(t.is_milestone)
    }));

    const fullCase: Case = {
      ...caseRow,
      is_demo: Boolean(caseRow.is_demo),
      strength_breakdown: caseRow.strength_breakdown ? JSON.parse(caseRow.strength_breakdown) : undefined,
      evidence,
      timeline,
      communications: commRows,
      complaints: complaintRows,
      reminders: reminderRows
    };

    return NextResponse.json({
      case: fullCase,
      user: userRow,
      profile: profileRow
    });
  } catch (error) {
    console.error('Fetch case error:', error);
    return NextResponse.json({ error: 'Failed to retrieve case details' }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();
    const db = getDb();

    // Verify ownership
    const existing = db.prepare('SELECT * FROM cases WHERE id = ? AND user_id = ?').get(id, user.id) as any;
    if (!existing) {
      return NextResponse.json({ error: 'Case not found or unauthorized' }, { status: 404 });
    }

    const now = new Date().toISOString();
    const status = body.status || existing.status;
    const title = body.title || existing.title;
    const description = body.description || existing.description;
    const claim_amount = body.claim_amount !== undefined ? Number(body.claim_amount) : existing.claim_amount;
    const order_id = body.order_id || existing.order_id;
    const refund_amount = body.refund_amount !== undefined 
      ? Number(body.refund_amount) 
      : (body.resolution_details?.amount_recovered !== undefined ? Number(body.resolution_details.amount_recovered) : existing.refund_amount);

    if (body.resolution_details) {
      const eventId = `tl_${crypto.randomBytes(6).toString('hex')}`;
      const utrSuffix = body.resolution_details.refund_utr ? ` (Bank UTR: ${body.resolution_details.refund_utr})` : '';
      db.prepare(`
        INSERT INTO timeline_events (
          id, case_id, user_id, event_date, title, description,
          event_type, amount, is_milestone, order_index, created_at
        ) VALUES (?, ?, ?, ?, ?, ?, 'resolution', ?, 1, 999, ?)
      `).run(
        eventId,
        id,
        user.id,
        now,
        body.resolution_details.verified_by_proof ? 'Resolution Verified (Bank Settlement)' : 'Resolution Reported by Consumer',
        (body.resolution_details.notes || 'Settlement recorded.') + utrSuffix,
        Number(body.resolution_details.amount_recovered) || 0,
        now
      );
    }

    // Recalculate Evidence strength
    const evidenceRows = db.prepare('SELECT * FROM evidence WHERE case_id = ?').all(id) as Evidence[];
    const timelineRows = db.prepare('SELECT * FROM timeline_events WHERE case_id = ?').all(id) as TimelineEvent[];

    const strengthBreakdown = calculateEvidenceStrength(
      evidenceRows,
      timelineRows,
      existing.issue_type,
      Boolean(order_id),
      Boolean(claim_amount)
    );

    const { nextAction, actionType } = determineNextAction(
      existing.issue_type,
      status,
      timelineRows.length,
      strengthBreakdown.score,
      evidenceRows.some(e => e.category === 'chat_transcript')
    );

    db.prepare(`
      UPDATE cases SET
        status = ?,
        title = ?,
        description = ?,
        claim_amount = ?,
        order_id = ?,
        refund_amount = ?,
        evidence_strength = ?,
        strength_breakdown = ?,
        next_action = ?,
        next_action_type = ?,
        updated_at = ?
      WHERE id = ? AND user_id = ?
    `).run(
      status,
      title,
      description,
      claim_amount,
      order_id,
      refund_amount,
      strengthBreakdown.score,
      JSON.stringify(strengthBreakdown),
      nextAction,
      actionType,
      now,
      id,
      user.id
    );

    return NextResponse.json({ success: true, evidence_strength: strengthBreakdown.score, next_action: nextAction });
  } catch (error) {
    console.error('Update case error:', error);
    return NextResponse.json({ error: 'Failed to update case' }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const db = getDb();
    const result = db.prepare('DELETE FROM cases WHERE id = ? AND user_id = ?').run(id, user.id);

    if (result.changes === 0) {
      return NextResponse.json({ error: 'Case not found or unauthorized' }, { status: 404 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Delete case error:', error);
    return NextResponse.json({ error: 'Failed to delete case' }, { status: 500 });
  }
}
