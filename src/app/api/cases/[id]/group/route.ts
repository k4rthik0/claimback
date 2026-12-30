
import { NextRequest, NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth'; import { getDb } from '@/lib/db';
export async function GET(_:NextRequest,{params}:{params:Promise<{id:string}>}){
 const {id}=await params; const user=await getCurrentUser(); if(!user) return NextResponse.json({error:'Unauthorized'},{status:401});
 const db=getDb(); const c=db.prepare('SELECT * FROM cases WHERE id=? AND user_id=?').get(id,user.id) as any;
 if(!c) return NextResponse.json({error:'Case not found'},{status:404});
 const samePlatform=(db.prepare(`SELECT COUNT(*) n FROM cases WHERE platform_name=? AND is_demo=0`).get(c.platform_name) as any).n;
 const sameSeller=c.seller_name?(db.prepare(`SELECT COUNT(*) n FROM cases WHERE seller_name=? AND is_demo=0`).get(c.seller_name) as any).n:null;
 const sameIssue=(db.prepare(`SELECT COUNT(*) n FROM cases WHERE platform_name=? AND issue_type=? AND is_demo=0`).get(c.platform_name,c.issue_type) as any).n;
 return NextResponse.json({same_platform:samePlatform,same_seller:sameSeller,same_issue:sameIssue,note:'Anonymised counts only. No names, orders or contact details are shared.'});
}
