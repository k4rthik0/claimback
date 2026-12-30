
import { NextRequest, NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth'; import { getDb } from '@/lib/db';
import { ESCALATION_STEPS, escalationDraft } from '@/lib/self-serve'; import crypto from 'crypto';
function own(db:any,id:string,uid:string){return db.prepare('SELECT * FROM cases WHERE id=? AND user_id=?').get(id,uid);}
function ensure(db:any,c:any,uid:string){const now=new Date().toISOString();
 for(const s of ESCALATION_STEPS) db.prepare(`INSERT OR IGNORE INTO escalation_steps (id,case_id,user_id,step_key,status,created_at,updated_at) VALUES (?,?,?,?, 'pending',?,?)`).run('esc_'+crypto.randomBytes(6).toString('hex'),c.id,uid,s.key,now,now);}
export async function GET(_:NextRequest,{params}:{params:Promise<{id:string}>}){
 const {id}=await params; const user=await getCurrentUser(); if(!user) return NextResponse.json({error:'Unauthorized'},{status:401});
 const db=getDb(); const c=own(db,id,user.id); if(!c) return NextResponse.json({error:'Case not found'},{status:404});
 ensure(db,c,user.id);
 const rows=db.prepare('SELECT * FROM escalation_steps WHERE case_id=? AND user_id=?').all(id,user.id) as any[];
 const steps=ESCALATION_STEPS.map(def=>{const r=rows.find(x=>x.step_key===def.key)||{};
  return {...def,...r,overdue:!!(r.due_at&&r.status==='active'&&new Date(r.due_at)<new Date()),draft:escalationDraft(def.key,c,user.name)};});
 const current=steps.find(s=>s.status==='active')||steps.find(s=>s.status==='pending')||null;
 return NextResponse.json({steps,current_step:current?.key||null});
}
export async function PATCH(req:NextRequest,{params}:{params:Promise<{id:string}>}){
 const {id}=await params; const user=await getCurrentUser(); if(!user) return NextResponse.json({error:'Unauthorized'},{status:401});
 const {step_key,action,notes}=await req.json(); const def=ESCALATION_STEPS.find(s=>s.key===step_key);
 if(!def||!['start','done','ignored'].includes(action)) return NextResponse.json({error:'Invalid step/action'},{status:400});
 const db=getDb(); const c=own(db,id,user.id); if(!c) return NextResponse.json({error:'Case not found'},{status:404});
 ensure(db,c,user.id); const now=new Date();
 if(action==='start'){
   const due=def.waitHours?new Date(now.getTime()+def.waitHours*3600e3).toISOString():null;
   db.prepare(`UPDATE escalation_steps SET status='active',started_at=?,due_at=?,notes=?,updated_at=? WHERE case_id=? AND user_id=? AND step_key=?`).run(now.toISOString(),due,notes||null,now.toISOString(),id,user.id,step_key);
   if(def.waitHours) db.prepare(`INSERT INTO reminders (id,case_id,user_id,title,due_date,status,source_rule,created_at) VALUES (?,?,?,?,?,'pending',?,?)`).run('rem_'+crypto.randomBytes(6).toString('hex'),id,user.id,`${def.title}: response window ends — escalate if ignored`,due,`escalation_${step_key}`,now.toISOString());
 } else {
   db.prepare(`UPDATE escalation_steps SET status=?,completed_at=?,notes=?,updated_at=? WHERE case_id=? AND user_id=? AND step_key=?`).run(action==='done'?'done':'ignored',now.toISOString(),notes||null,now.toISOString(),id,user.id,step_key);
   const idx=ESCALATION_STEPS.findIndex(s=>s.key===step_key); const next=ESCALATION_STEPS[idx+1];
   if(next){const due=next.waitHours?new Date(now.getTime()+next.waitHours*3600e3).toISOString():null;
     db.prepare(`UPDATE escalation_steps SET status='active',started_at=?,due_at=?,updated_at=? WHERE case_id=? AND user_id=? AND step_key=? AND status='pending'`).run(now.toISOString(),due,now.toISOString(),id,user.id,next.key);}
 }
 db.prepare(`UPDATE cases SET status=?,next_action=?,updated_at=? WHERE id=? AND user_id=?`).run(action==='done'?'Waiting for Response':'Escalated',`Escalation: ${def.title} ${action}`,now.toISOString(),id,user.id);
 return NextResponse.json({success:true});
}
