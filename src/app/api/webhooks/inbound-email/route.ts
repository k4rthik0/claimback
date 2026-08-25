import { NextRequest, NextResponse } from 'next/server';
import { getDb } from '@/lib/db';
import { sendSMSAlert } from '@/lib/services/sms-service';
import { sendUserStatusEmail } from '@/lib/services/email-service';
import { calculateEvidenceStrength } from '@/lib/scoring';
import { Case, Evidence, TimelineEvent } from '@/lib/types';
import crypto from 'crypto';

export async function POST(req: NextRequest) {
  try {
    const payload = await req.json();
    const { from, subject, text, to } = payload;

    const db = getDb();

    // 1. Identify Case Number from Subject or recipient tag (DQ-2026-XXXXX or CB-2026-XXXXX)
    let matchedCase: any = null;
    const caseMatch = subject?.match(/(DQ|CB)-\d{4}-\d+/i) || text?.match(/(DQ|CB)-\d{4}-\d+/i) || to?.match(/case\+([a-zA-Z0-9_-]+)@/);

    if (caseMatch) {
      const caseRef = caseMatch[0];
      if (caseRef.startsWith('DQ-') || caseRef.startsWith('CB-')) {
        matchedCase = db.prepare('SELECT * FROM cases WHERE case_number = ?').get(caseRef);
      } else {
        matchedCase = db.prepare('SELECT * FROM cases WHERE id = ?').get(caseMatch[1]);
      }
    }

    if (!matchedCase) {
      // Fallback: look for order ID in subject
      const orderIdMatch = subject?.match(/\d{3}-\d{7}-\d{7}/) || text?.match(/\d{3}-\d{7}-\d{7}/);
      if (orderIdMatch) {
        matchedCase = db.prepare('SELECT * FROM cases WHERE order_id = ?').get(orderIdMatch[0]);
      }
    }

    if (!matchedCase) {
      return NextResponse.json({ message: 'No matching case found for inbound update' }, { status: 200 });
    }

    const now = new Date().toISOString();
    const eventId = `tl_${crypto.randomBytes(6).toString('hex')}`;
    const isRefund = text?.toLowerCase().includes('refund') || text?.toLowerCase().includes('credit') || text?.toLowerCase().includes('utr');

    // 2. Append new Inbound timeline event
    const eventTitle = isRefund ? 'Company Acknowledged & Promised Settlement' : `Response Received from ${from || 'Nodal Desk'}`;
    const snippet = text ? text.substring(0, 300) : 'Response email recorded from vendor.';

    db.prepare(`
      INSERT INTO timeline_events (
        id, case_id, user_id, event_date, title, description,
        event_type, amount, is_milestone, order_index, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1, 100, ?)
    `).run(
      eventId,
      matchedCase.id,
      matchedCase.user_id,
      now,
      eventTitle,
      snippet,
      isRefund ? 'refund_promised' : 'followup',
      matchedCase.claim_amount,
      now
    );

    // 3. Update Case Status
    const newStatus = isRefund ? 'Waiting for Response' : 'Action Required';
    db.prepare(`
      UPDATE cases SET
        status = ?,
        next_action = ?,
        updated_at = ?
      WHERE id = ?
    `).run(
      newStatus,
      isRefund ? 'Verify incoming Bank / UPI credit with provided reference' : 'Review vendor response and provide required clarification',
      now,
      matchedCase.id
    );

    // 4. Fetch User Profile & Send Multi-Channel Notifications (SMS + Gmail)
    const user = db.prepare('SELECT * FROM users WHERE id = ?').get(matchedCase.user_id) as any;
    const profile = db.prepare('SELECT * FROM profiles WHERE user_id = ?').get(matchedCase.user_id) as any;

    if (user) {
      const userPhone = profile?.phone || user.phone;
      if (userPhone) {
        const smsText = `Disputiq Alert: New response received for #${matchedCase.case_number} (${matchedCase.platform_name}). Status: ${eventTitle}. Check your dashboard.`;
        await sendSMSAlert(userPhone, smsText);
      }

      await sendUserStatusEmail(
        user.email,
        user.name,
        matchedCase,
        `A new response has been received from ${from || matchedCase.platform_name}: "${snippet}"`
      );
    }

    return NextResponse.json({
      success: true,
      case_id: matchedCase.id,
      case_number: matchedCase.case_number,
      event_added: eventTitle
    });
  } catch (error) {
    console.error('Inbound webhook error:', error);
    return NextResponse.json({ error: 'Failed to process inbound webhook' }, { status: 500 });
  }
}
