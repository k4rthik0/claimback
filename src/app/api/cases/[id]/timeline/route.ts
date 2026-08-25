import { NextRequest, NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth';
import { getDb } from '@/lib/db';
import { calculateEvidenceStrength } from '@/lib/scoring';
import { determineNextAction } from '@/lib/ai-analyzer';
import { Evidence, TimelineEvent } from '@/lib/types';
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

    const body = await req.json();
    const { title, description, event_date, event_type = 'custom', amount = 0, is_milestone = false } = body;

    if (!title || !description || !event_date) {
      return NextResponse.json({ error: 'Title, description, and event date are required' }, { status: 400 });
    }

    const countRow = db.prepare('SELECT COUNT(*) as count FROM timeline_events WHERE case_id = ?').get(id) as any;
    const orderIndex = countRow?.count || 0;
    const eventId = `tl_${crypto.randomBytes(6).toString('hex')}`;
    const now = new Date().toISOString();

    db.prepare(`
      INSERT INTO timeline_events (
        id, case_id, user_id, event_date, title, description,
        event_type, amount, is_milestone, order_index, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      eventId,
      id,
      user.id,
      event_date,
      title,
      description,
      event_type,
      Number(amount) || 0,
      is_milestone ? 1 : 0,
      orderIndex,
      now
    );

    // Recompute score
    const evidenceRows = db.prepare('SELECT * FROM evidence WHERE case_id = ?').all(id) as Evidence[];
    const timelineRows = db.prepare('SELECT * FROM timeline_events WHERE case_id = ? ORDER BY order_index ASC').all(id) as TimelineEvent[];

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
      event_id: eventId,
      evidence_strength: strength.score
    });
  } catch (error) {
    console.error('Add timeline event error:', error);
    return NextResponse.json({ error: 'Failed to add timeline event' }, { status: 500 });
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
    const eventId = searchParams.get('eventId');

    if (!eventId) {
      return NextResponse.json({ error: 'Event ID required' }, { status: 400 });
    }

    const db = getDb();
    const result = db.prepare('DELETE FROM timeline_events WHERE id = ? AND case_id = ? AND user_id = ?').run(eventId, id, user.id);

    if (result.changes === 0) {
      return NextResponse.json({ error: 'Event not found or unauthorized' }, { status: 404 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Delete timeline event error:', error);
    return NextResponse.json({ error: 'Failed to delete timeline event' }, { status: 500 });
  }
}
