import { NextRequest, NextResponse } from 'next/server';
import { getCurrentUser, generateSessionToken } from '@/lib/auth';
import { getDb } from '@/lib/db';
import { calculateEvidenceStrength } from '@/lib/scoring';
import { determineNextAction } from '@/lib/ai-analyzer';
import { Case, Evidence, TimelineEvent, IssueType, CaseStatus, ActionType } from '@/lib/types';
import crypto from 'crypto';

export async function GET(req: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const status = searchParams.get('status');
    const platform = searchParams.get('platform');
    const issue = searchParams.get('issue');
    const q = searchParams.get('q');

    const db = getDb();

    let queryStr = 'SELECT * FROM cases WHERE user_id = ?';
    const params: any[] = [user.id];

    if (status && status !== 'all') {
      queryStr += ' AND status = ?';
      params.push(status);
    }
    if (platform && platform !== 'all') {
      queryStr += ' AND platform_id = ?';
      params.push(platform);
    }
    if (issue && issue !== 'all') {
      queryStr += ' AND issue_type = ?';
      params.push(issue);
    }
    if (q) {
      queryStr += ' AND (title LIKE ? OR order_id LIKE ? OR platform_name LIKE ? OR case_number LIKE ?)';
      const term = `%${q}%`;
      params.push(term, term, term, term);
    }

    queryStr += ' ORDER BY updated_at DESC';

    const rows = db.prepare(queryStr).all(...params) as any[];

    const cases: Case[] = rows.map(r => ({
      ...r,
      is_demo: Boolean(r.is_demo),
      strength_breakdown: r.strength_breakdown ? JSON.parse(r.strength_breakdown) : undefined
    }));

    return NextResponse.json({ cases });
  } catch (error) {
    console.error('List cases error:', error);
    return NextResponse.json({ error: 'Failed to retrieve cases' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    let user = await getCurrentUser();
    const body = await req.json();

    const db = getDb();

    // If user is not logged in yet, allow creating a guest/anonymous account or use demo user
    if (!user) {
      if (body.user_email) {
        const emailClean = body.user_email.toLowerCase().trim();
        let existing = db.prepare('SELECT * FROM users WHERE email = ?').get(emailClean) as any;
        if (!existing) {
          const newUserId = `usr_${crypto.randomBytes(8).toString('hex')}`;
          const createdAt = new Date().toISOString();
          db.prepare(`
            INSERT INTO users (id, email, password_hash, name, role, is_demo, created_at)
            VALUES (?, ?, 'guest_auth_hash', ?, 'user', 0, ?)
          `).run(newUserId, emailClean, body.user_name || 'Consumer', createdAt);

          db.prepare(`
            INSERT INTO profiles (user_id, full_name, notifications_enabled, email_alerts_enabled)
            VALUES (?, ?, 1, 1)
          `).run(newUserId, body.user_name || 'Consumer');

          user = {
            id: newUserId,
            email: emailClean,
            name: body.user_name || 'Consumer',
            role: 'user',
            created_at: createdAt
          };
        } else {
          user = {
            id: existing.id,
            email: existing.email,
            name: existing.name,
            role: existing.role,
            is_demo: Boolean(existing.is_demo),
            created_at: existing.created_at
          };
        }
      } else {
        // Fallback to demo user
        user = db.prepare('SELECT * FROM users WHERE id = ?').get('usr_demo_indian_consumer') as any;
      }
    }

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const {
      issue_type,
      platform_id,
      platform_name,
      description,
      claim_amount,
      currency = 'INR',
      purchase_date,
      order_id,
      expected_delivery_date,
      actual_delivery_date,
      refund_amount,
      uploaded_evidence = []
    } = body;

    if (!issue_type || !platform_name || !description || !order_id || !purchase_date) {
      return NextResponse.json({ error: 'Missing required claim parameters' }, { status: 400 });
    }

    const caseId = `case_${crypto.randomBytes(8).toString('hex')}`;
    const randomNum = Math.floor(10000 + Math.random() * 90000);
    const caseNumber = `DQ-${new Date().getFullYear()}-${randomNum}`;
    const now = new Date().toISOString();

    const title = `${platform_name} - ${issue_type.replace(/_/g, ' ').replace(/\b\w/g, (l: string) => l.toUpperCase())} (₹${claim_amount || 0})`;

    // Prepare initial timeline events
    const timelineEvents: TimelineEvent[] = [];
    let orderIdx = 0;

    // 1. Purchase event
    timelineEvents.push({
      id: `tl_${crypto.randomBytes(6).toString('hex')}`,
      case_id: caseId,
      user_id: user.id,
      event_date: purchase_date ? `${purchase_date}T10:00:00Z` : now,
      title: 'Order Placed & Payment Debited',
      description: `Placed order #${order_id} on ${platform_name} for ₹${claim_amount || 0}.`,
      event_type: 'purchase',
      amount: Number(claim_amount) || 0,
      is_milestone: true,
      order_index: orderIdx++,
      created_at: now
    });

    // 2. Delivery / Expected event
    if (actual_delivery_date) {
      timelineEvents.push({
        id: `tl_${crypto.randomBytes(6).toString('hex')}`,
        case_id: caseId,
        user_id: user.id,
        event_date: `${actual_delivery_date}T14:00:00Z`,
        title: 'Parcel Delivered / Handed Over',
        description: `Package for order #${order_id} was delivered.`,
        event_type: 'delivery',
        amount: 0,
        is_milestone: false,
        order_index: orderIdx++,
        created_at: now
      });
    }

    // 3. Issue detected event
    timelineEvents.push({
      id: `tl_${crypto.randomBytes(6).toString('hex')}`,
      case_id: caseId,
      user_id: user.id,
      event_date: actual_delivery_date ? `${actual_delivery_date}T15:00:00Z` : now,
      title: 'Issue Identified & Documented',
      description: description.substring(0, 140) + (description.length > 140 ? '...' : ''),
      event_type: 'issue_detected',
      amount: 0,
      is_milestone: true,
      order_index: orderIdx++,
      created_at: now
    });

    // Compute Evidence strength
    const initialEvidence: Evidence[] = uploaded_evidence.map((item: any) => ({
      id: `evi_${crypto.randomBytes(6).toString('hex')}`,
      case_id: caseId,
      user_id: user.id,
      filename: item.filename || 'document.pdf',
      original_name: item.original_name || item.filename || 'document.pdf',
      file_type: item.file_type || 'pdf',
      file_size: item.file_size || 102400,
      mime_type: item.mime_type || 'application/pdf',
      category: item.category || 'invoice',
      ocr_text: item.ocr_text || '',
      extracted_data: item.extracted_data || {},
      upload_date: now,
      status: 'verified'
    }));

    const strengthBreakdown = calculateEvidenceStrength(
      initialEvidence,
      timelineEvents,
      issue_type as IssueType,
      Boolean(order_id),
      Boolean(claim_amount)
    );

    const { nextAction, actionType } = determineNextAction(
      issue_type as IssueType,
      'Active',
      timelineEvents.length,
      strengthBreakdown.score,
      initialEvidence.some(e => e.category === 'chat_transcript')
    );

    // Save everything in transaction
    const tx = db.transaction(() => {
      // 1. Insert Case
      db.prepare(`
        INSERT INTO cases (
          id, case_number, user_id, platform_id, platform_name, issue_type,
          title, description, claim_amount, currency, purchase_date, order_id,
          expected_delivery_date, actual_delivery_date, refund_amount, status,
          evidence_strength, strength_breakdown, next_action, next_action_type,
          is_demo, created_at, updated_at
        ) VALUES (
          ?, ?, ?, ?, ?, ?,
          ?, ?, ?, ?, ?, ?,
          ?, ?, ?, 'Active',
          ?, ?, ?, ?,
          0, ?, ?
        )
      `).run(
        caseId,
        caseNumber,
        user.id,
        platform_id || 'plat_other',
        platform_name,
        issue_type,
        title,
        description,
        Number(claim_amount) || 0,
        currency,
        purchase_date,
        order_id,
        expected_delivery_date || null,
        actual_delivery_date || null,
        refund_amount ? Number(refund_amount) : Number(claim_amount) || 0,
        strengthBreakdown.score,
        JSON.stringify(strengthBreakdown),
        nextAction,
        actionType,
        now,
        now
      );

      // 2. Insert Timeline Events
      const insertTimeline = db.prepare(`
        INSERT INTO timeline_events (
          id, case_id, user_id, event_date, title, description,
          event_type, amount, is_milestone, order_index, created_at
        ) VALUES (
          @id, @case_id, @user_id, @event_date, @title, @description,
          @event_type, @amount, @is_milestone, @order_index, @created_at
        )
      `);

      for (const t of timelineEvents) {
        insertTimeline.run({
          ...t,
          is_milestone: t.is_milestone ? 1 : 0
        });
      }

      // 3. Insert Evidence
      const insertEvidence = db.prepare(`
        INSERT INTO evidence (
          id, case_id, user_id, filename, original_name, file_type,
          file_size, mime_type, category, ocr_text, extracted_data,
          upload_date, status
        ) VALUES (
          @id, @case_id, @user_id, @filename, @original_name, @file_type,
          @file_size, @mime_type, @category, @ocr_text, @extracted_data,
          @upload_date, @status
        )
      `);

      for (const e of initialEvidence) {
        insertEvidence.run({
          ...e,
          extracted_data: JSON.stringify(e.extracted_data || {})
        });
      }

      // 4. Insert Default Reminder
      const reminderDueDate = new Date(Date.now() + 48 * 60 * 60 * 1000).toISOString();
      db.prepare(`
        INSERT INTO reminders (
          id, case_id, user_id, title, due_date, status, source_rule, created_at
        ) VALUES (?, ?, ?, ?, ?, 'pending', 'Consumer Protection (E-Commerce) Rules 2020 - 48h Response Window', ?)
      `).run(
        `rem_${crypto.randomBytes(6).toString('hex')}`,
        caseId,
        user.id,
        `Follow up with ${platform_name} Support regarding Order #${order_id}`,
        reminderDueDate,
        now
      );

      // 5. Audit Log
      db.prepare(`
        INSERT INTO audit_logs (id, user_id, action, resource_type, resource_id, metadata, timestamp)
        VALUES (?, ?, 'create_case', 'cases', ?, ?, ?)
      `).run(
        `aud_${crypto.randomBytes(6).toString('hex')}`,
        user.id,
        caseId,
        JSON.stringify({ platform_name, issue_type, claim_amount }),
        now
      );
    });

    tx();

    const token = generateSessionToken(user);
    const response = NextResponse.json({
      success: true,
      case_id: caseId,
      case_number: caseNumber
    });

    response.cookies.set('cb_session_token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 7 * 24 * 60 * 60
    });

    return response;
  } catch (error) {
    console.error('Create case error:', error);
    return NextResponse.json({ error: 'Failed to create case' }, { status: 500 });
  }
}
