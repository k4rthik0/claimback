import { NextResponse } from 'next/server';
import { getDb } from '@/lib/db';
import { Platform } from '@/lib/types';

export async function GET() {
  try {
    const db = getDb();
    const rows = db.prepare('SELECT * FROM platforms WHERE active = 1 ORDER BY name ASC').all() as any[];

    const platforms: Platform[] = rows.map(r => ({
      ...r,
      active: Boolean(r.active),
      grievance_information: r.grievance_information ? JSON.parse(r.grievance_information) : {}
    }));

    return NextResponse.json({ platforms });
  } catch (error) {
    console.error('Fetch platforms error:', error);
    return NextResponse.json({ error: 'Failed to retrieve platforms' }, { status: 500 });
  }
}
