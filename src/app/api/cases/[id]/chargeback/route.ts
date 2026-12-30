
import { NextRequest, NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth'; import { getDb } from '@/lib/db'; import { chargebackDraft } from '@/lib/self-serve';
export async function GET(_:NextRequest,{params}:{params:Promise<{id:string}>}){
 const {id}=await params; const user=await getCurrentUser(); if(!user) return NextResponse.json({error:'Unauthorized'},{status:401});
 const db=getDb(); const c=db.prepare('SELECT * FROM cases WHERE id=? AND user_id=?').get(id,user.id) as any;
 if(!c) return NextResponse.json({error:'Case not found'},{status:404});
 return NextResponse.json({draft:chargebackDraft(c,user.name),note:'Send to your bank/UPI provider with invoice, payment proof and merchant correspondence. Timelines vary by bank.'});
}
