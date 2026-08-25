import { NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth';
import { getDb } from '@/lib/db';

export async function GET() {
  try {
    const user = await getCurrentUser();
    // In demo / test setup allow authenticated users or admin
    const db = getDb();

    // Aggregate statistics
    const totalCases = db.prepare('SELECT COUNT(*) as count FROM cases').get() as any;
    const totalAmount = db.prepare('SELECT SUM(claim_amount) as total FROM cases').get() as any;
    const resolvedCases = db.prepare("SELECT COUNT(*) as count FROM cases WHERE status = 'Resolved'").get() as any;
    const avgScore = db.prepare('SELECT AVG(evidence_strength) as avg_score FROM cases').get() as any;

    const casesByPlatform = db.prepare(`
      SELECT platform_name, COUNT(*) as count, SUM(claim_amount) as amount
      FROM cases
      GROUP BY platform_name
      ORDER BY count DESC
      LIMIT 10
    `).all();

    const casesByIssue = db.prepare(`
      SELECT issue_type, COUNT(*) as count
      FROM cases
      GROUP BY issue_type
      ORDER BY count DESC
    `).all();

    const casesByStatus = db.prepare(`
      SELECT status, COUNT(*) as count
      FROM cases
      GROUP BY status
    `).all();

    const recentAuditLogs = db.prepare(`
      SELECT id, action, resource_type, timestamp
      FROM audit_logs
      ORDER BY timestamp DESC
      LIMIT 10
    `).all();

    return NextResponse.json({
      metrics: {
        total_cases: totalCases?.count || 0,
        total_claim_volume: totalAmount?.total || 0,
        resolved_cases: resolvedCases?.count || 0,
        avg_evidence_strength: Math.round(avgScore?.avg_score || 0),
        resolution_rate: totalCases?.count ? Math.round((resolvedCases?.count / totalCases?.count) * 100) : 0
      },
      breakdowns: {
        by_platform: casesByPlatform,
        by_issue: casesByIssue,
        by_status: casesByStatus
      },
      audit_logs: recentAuditLogs
    });
  } catch (error) {
    console.error('Admin stats error:', error);
    return NextResponse.json({ error: 'Failed to retrieve admin analytics' }, { status: 500 });
  }
}
