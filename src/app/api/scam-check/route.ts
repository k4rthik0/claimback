
import { NextRequest, NextResponse } from 'next/server'; import { scamCheck } from '@/lib/self-serve';
export async function POST(req:NextRequest){ const b=await req.json().catch(()=>({}));
 return NextResponse.json(scamCheck({seller:b.seller,link:b.link,gstin:b.gstin})); }
