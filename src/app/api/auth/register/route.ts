import { NextRequest, NextResponse } from 'next/server';
import { getDb } from '@/lib/db';
import { hashPassword, generateSessionToken } from '@/lib/auth';
import { User } from '@/lib/types';
import crypto from 'crypto';

export async function POST(req: NextRequest) {
  try {
    const { email, password, name, phone } = await req.json();

    if (!email || !password || !name) {
      return NextResponse.json({ error: 'Name, email, and password are required' }, { status: 400 });
    }

    const emailClean = email.toLowerCase().trim();
    const db = getDb();

    const existing = db.prepare('SELECT id FROM users WHERE email = ?').get(emailClean);
    if (existing) {
      return NextResponse.json({ error: 'An account with this email already exists' }, { status: 400 });
    }

    const userId = `usr_${crypto.randomBytes(8).toString('hex')}`;
    const passwordHash = hashPassword(password);
    const createdAt = new Date().toISOString();

    const tx = db.transaction(() => {
      db.prepare(`
        INSERT INTO users (id, email, password_hash, name, phone, role, is_demo, created_at)
        VALUES (?, ?, ?, ?, ?, 'user', 0, ?)
      `).run(userId, emailClean, passwordHash, name.trim(), phone?.trim() || null, createdAt);

      db.prepare(`
        INSERT INTO profiles (user_id, full_name, phone, notifications_enabled, email_alerts_enabled)
        VALUES (?, ?, ?, 1, 1)
      `).run(userId, name.trim(), phone?.trim() || null);
    });

    tx();

    const newUser: User = {
      id: userId,
      email: emailClean,
      name: name.trim(),
      phone: phone?.trim(),
      role: 'user',
      is_demo: false,
      created_at: createdAt
    };

    const token = generateSessionToken(newUser);
    const response = NextResponse.json({
      success: true,
      user: newUser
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
    console.error('Registration error:', error);
    return NextResponse.json({ error: 'Failed to create account. Please try again.' }, { status: 500 });
  }
}
