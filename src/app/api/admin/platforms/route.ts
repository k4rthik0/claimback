import { NextRequest, NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth';
import { getDb } from '@/lib/db';

export async function POST(req: NextRequest) {
  try {
    const user = await getCurrentUser();
    const body = await req.json();
    const { id, name, support_url, grievance_information, official_policy_url, official_consumer_information } = body;

    const db = getDb();
    const now = new Date().toISOString();

    db.prepare(`
      UPDATE platforms SET
        name = ?,
        support_url = ?,
        grievance_information = ?,
        official_policy_url = ?,
        official_consumer_information = ?,
        last_verified_at = ?
      WHERE id = ?
    `).run(
      name,
      support_url,
      JSON.stringify(grievance_information || {}),
      official_policy_url,
      official_consumer_information,
      now,
      id
    );

    return NextResponse.json({ success: true, updated_at: now });
  } catch (error) {
    console.error('Update platform error:', error);
    return NextResponse.json({ error: 'Failed to update platform' }, { status: 500 });
  }
}
