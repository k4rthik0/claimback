import { NextRequest, NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth';
import { getDb } from '@/lib/db';
import { sendGrievanceEmail } from '@/lib/services/email-service';
import { sendSMSAlert } from '@/lib/services/sms-service';
import { PLATFORMS_DATA } from '@/lib/platforms-data';
import { Case, Profile } from '@/lib/types';
import crypto from 'crypto';

export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();
    const { complaint_body } = body;

    const db = getDb();
    const caseRow = db.prepare('SELECT * FROM cases WHERE id = ? AND user_id = ?').get(id, user.id) as any;
    if (!caseRow) {
      return NextResponse.json({ error: 'Case not found' }, { status: 404 });
    }

    const profileRow = db.prepare('SELECT * FROM profiles WHERE user_id = ?').get(user.id) as Profile | undefined;
    const platform = PLATFORMS_DATA.find(p => p.id === caseRow.platform_id || p.name.toLowerCase() === caseRow.platform_name.toLowerCase());

    const fullCase: Case = {
      ...caseRow
    };

    // 1. Dispatch Email to Grievance Officer
    const emailResult = await sendGrievanceEmail(
      fullCase,
      platform,
      complaint_body,
      profileRow,
      user.email
    );

    const now = new Date().toISOString();
    const userPhone = profileRow?.phone || user.phone || '+91 98765 43210';

    // 2. Dispatch SMS alert to user
    const smsMessage = `Disputiq: Grievance for Order #${caseRow.order_id} (${caseRow.platform_name}) dispatched to Nodal Officer. 48h acknowledgment window active. Ref: ${caseRow.case_number}`;
    await sendSMSAlert(userPhone, smsMessage);

    // 3. Update Case Timeline & Status
    const eventId = `tl_${crypto.randomBytes(6).toString('hex')}`;
    const tx = db.transaction(() => {
      db.prepare(`
        INSERT INTO timeline_events (
          id, case_id, user_id, event_date, title, description,
          event_type, amount, is_milestone, order_index, created_at
        ) VALUES (?, ?, ?, ?, ?, ?, 'escalation', 0, 1, 99, ?)
      `).run(
        eventId,
        id,
        user.id,
        now,
        'Formal Grievance Dispatched to Nodal Desk',
        `Automated statutory notice dispatched to ${platform?.grievance_information?.email || 'Grievance Desk'}. Complainant CC: ${user.email}. SMS alert sent to ${userPhone}.`,
        now
      );

      db.prepare(`
        UPDATE cases SET
          status = 'Waiting for Response',
          next_action = 'Awaiting Grievance Officer formal acknowledgment (48-hour statutory window)',
          updated_at = ?
        WHERE id = ?
      `).run(now, id);
    });

    tx();

    return NextResponse.json({
      success: true,
      email_dispatched: emailResult.success,
      recipient: emailResult.recipient,
      message_id: emailResult.messageId,
      sms_sent: true
    });
  } catch (error) {
    console.error('Dispatch error:', error);
    return NextResponse.json({ error: 'Failed to dispatch grievance notice' }, { status: 500 });
  }
}
