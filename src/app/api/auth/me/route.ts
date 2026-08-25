import { NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth';
import { getDb } from '@/lib/db';
import { Profile } from '@/lib/types';

export async function GET() {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ user: null, profile: null });
    }

    const db = getDb();
    const profile = db.prepare('SELECT * FROM profiles WHERE user_id = ?').get(user.id) as Profile | undefined;

    return NextResponse.json({
      user,
      profile: profile || {
        user_id: user.id,
        full_name: user.name,
        phone: user.phone,
        notifications_enabled: true,
        email_alerts_enabled: true
      }
    });
  } catch (error) {
    console.error('Auth check error:', error);
    return NextResponse.json({ user: null, profile: null });
  }
}
