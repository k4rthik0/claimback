import { NextResponse } from 'next/server';
import { getDb } from '@/lib/db';
import { generateSessionToken } from '@/lib/auth';
import { User } from '@/lib/types';

export async function POST() {
  try {
    const db = getDb();
    const demoUser = db.prepare('SELECT * FROM users WHERE id = ?').get('usr_demo_indian_consumer') as User | undefined;

    if (!demoUser) {
      return NextResponse.json({ error: 'Demo user not initialized' }, { status: 500 });
    }

    const token = generateSessionToken(demoUser);
    const response = NextResponse.json({
      success: true,
      user: {
        id: demoUser.id,
        email: demoUser.email,
        name: demoUser.name,
        phone: demoUser.phone,
        role: demoUser.role,
        is_demo: true
      }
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
    console.error('Demo auth error:', error);
    return NextResponse.json({ error: 'Demo login failed' }, { status: 500 });
  }
}
