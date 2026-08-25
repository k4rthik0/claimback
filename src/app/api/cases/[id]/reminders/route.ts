import { NextRequest, NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth';
import { getDb } from '@/lib/db';
import crypto from 'crypto';

export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();
    const { title, due_date, source_rule } = body;

    if (!title || !due_date) {
      return NextResponse.json({ error: 'Title and due date are required' }, { status: 400 });
    }

    const db = getDb();
    const reminderId = `rem_${crypto.randomBytes(6).toString('hex')}`;
    const now = new Date().toISOString();

    db.prepare(`
      INSERT INTO reminders (id, case_id, user_id, title, due_date, status, source_rule, created_at)
      VALUES (?, ?, ?, ?, ?, 'pending', ?, ?)
    `).run(reminderId, id, user.id, title, due_date, source_rule || null, now);

    return NextResponse.json({ success: true, reminder_id: reminderId });
  } catch (error) {
    console.error('Create reminder error:', error);
    return NextResponse.json({ error: 'Failed to create reminder' }, { status: 500 });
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
    const { reminder_id, status } = body;

    const db = getDb();
    db.prepare(`
      UPDATE reminders SET status = ?
      WHERE id = ? AND case_id = ? AND user_id = ?
    `).run(status || 'completed', reminder_id, id, user.id);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Update reminder error:', error);
    return NextResponse.json({ error: 'Failed to update reminder' }, { status: 500 });
  }
}
