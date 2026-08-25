import { NextRequest, NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth';
import { getDb } from '@/lib/db';
import { generateComplaintDraft } from '@/lib/complaint-generator';
import { PLATFORMS_DATA } from '@/lib/platforms-data';
import { Case, Complaint, Profile } from '@/lib/types';
import crypto from 'crypto';

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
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

    const evidenceRows = db.prepare('SELECT * FROM evidence WHERE case_id = ?').all(id) as any[];
    const timelineRows = db.prepare('SELECT * FROM timeline_events WHERE case_id = ? ORDER BY order_index ASC, event_date ASC').all(id) as any[];
    const profileRow = db.prepare('SELECT * FROM profiles WHERE user_id = ?').get(user.id) as Profile | undefined;

    const fullCase: Case = {
      ...caseRow,
      evidence: evidenceRows,
      timeline: timelineRows
    };

    const platform = PLATFORMS_DATA.find(p => p.id === caseRow.platform_id || p.name.toLowerCase() === caseRow.platform_name.toLowerCase());
    const consumerName = profileRow?.full_name || user.name || 'Consumer';
    const consumerContact = profileRow?.phone || user.phone || user.email;
    const consumerAddress = [profileRow?.city, profileRow?.state, profileRow?.pincode].filter(Boolean).join(', ') || 'India';

    const drafts = generateComplaintDraft(fullCase, platform, consumerName, consumerContact, consumerAddress);

    // Also get saved custom complaints if any
    const savedComplaints = db.prepare('SELECT * FROM complaints WHERE case_id = ? AND user_id = ?').all(id, user.id) as Complaint[];

    return NextResponse.json({
      drafts,
      saved_complaints: savedComplaints
    });
  } catch (error) {
    console.error('Fetch complaints error:', error);
    return NextResponse.json({ error: 'Failed to generate complaints' }, { status: 500 });
  }
}

export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();
    const { complaint_type, title, subject, recipient, body: complaintBody } = body;

    const db = getDb();
    const caseRow = db.prepare('SELECT * FROM cases WHERE id = ? AND user_id = ?').get(id, user.id);
    if (!caseRow) {
      return NextResponse.json({ error: 'Case not found' }, { status: 404 });
    }

    const complaintId = `comp_${crypto.randomBytes(6).toString('hex')}`;
    const now = new Date().toISOString();

    db.prepare(`
      INSERT INTO complaints (
        id, case_id, user_id, complaint_type, title, subject,
        recipient, body, status, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'draft', ?, ?)
    `).run(
      complaintId,
      id,
      user.id,
      complaint_type,
      title,
      subject,
      recipient,
      complaintBody,
      now,
      now
    );

    return NextResponse.json({ success: true, complaint_id: complaintId });
  } catch (error) {
    console.error('Save complaint error:', error);
    return NextResponse.json({ error: 'Failed to save complaint draft' }, { status: 500 });
  }
}
