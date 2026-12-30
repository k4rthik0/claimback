
import { NextRequest, NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth'; import { getDb } from '@/lib/db'; import crypto from 'crypto';
export async function PATCH(req:NextRequest,{params}:{params:Promise<{id:string}>}){
 const {id}=await params; const user=await getCurrentUser(); if(!user) return NextResponse.json({error:'Unauthorized'},{status:401});
 const b=await req.json(); const db=getDb();
 const c=db.prepare('SELECT * FROM cases WHERE id=? AND user_id=?').get(id,user.id) as any;
 if(!c) return NextResponse.json({error:'Case not found'},{status:404});
 const now=new Date().toISOString();
 const promised=b.refund_promised_date!==undefined?b.refund_promised_date:c.refund_promised_date;
 const credited=b.credited?now:(b.credited===false?null:c.refund_credited_at);
 const amount=b.refund_amount_expected!==undefined?Number(b.refund_amount_expected):c.refund_amount_expected;
 db.prepare(`UPDATE cases SET refund_promised_date=?,refund_credited_at=?,refund_amount_expected=?,refund_amount=?,status=?,updated_at=? WHERE id=? AND user_id=?`)
  .run(promised,credited,amount,credited?(amount||c.claim_amount):c.refund_amount,credited?'Resolved':c.status,now,id,user.id);
 if(promised&&!credited) db.prepare(`INSERT INTO reminders (id,case_id,user_id,title,due_date,status,source_rule,created_at) VALUES (?,?,?,?,?,'pending','refund_promised',?)`)
  .run('rem_'+crypto.randomBytes(6).toString('hex'),id,user.id,'Refund promised date — check bank credit',promised,now);
 const overdue=!!(promised&&!credited&&new Date(promised)<new Date());
 return NextResponse.json({success:true,refund_promised_date:promised,refund_credited_at:credited,overdue});
}
