
import { NextResponse } from 'next/server'; import { PLAYBOOKS } from '@/lib/self-serve';
export async function GET(){ return NextResponse.json({playbooks:PLAYBOOKS}); }
