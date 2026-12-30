
'use client';
import React,{useState} from 'react';
export default function ScamChecker(){const [f,setF]=useState({seller:'',link:'',gstin:''});const [r,setR]=useState<any>(null);
 const run=async()=>{const res=await fetch('/api/scam-check',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(f)});setR(await res.json());};
 const inp="w-full rounded-2xl border border-black/10 bg-white px-4 py-3 text-sm";
 return <main className="max-w-2xl mx-auto px-4 py-14 space-y-6 text-dark-900">
 <h1 className="text-4xl font-extrabold tracking-tight">Scam checker</h1>
 <p className="text-slate-600">Paste a seller, store link or GSTIN before you pay. Rule-based red flags, instantly.</p>
 <div className="rounded-3xl border border-black/10 bg-white/70 backdrop-blur-md p-6 shadow-editorial space-y-3">
  <input className={inp} placeholder="Seller name / how they asked you to pay" value={f.seller} onChange={e=>setF({...f,seller:e.target.value})}/>
  <input className={inp} placeholder="Store or product link" value={f.link} onChange={e=>setF({...f,link:e.target.value})}/>
  <input className={inp} placeholder="GSTIN (optional)" value={f.gstin} onChange={e=>setF({...f,gstin:e.target.value})}/>
  <button onClick={run} className="px-5 py-2.5 rounded-full bg-dark-900 text-white text-sm font-bold">Check</button>
 </div>
 {r&&<section className="rounded-3xl border border-black/10 bg-white/70 backdrop-blur-md p-6 shadow-editorial space-y-3">
  <div className="text-5xl font-extrabold tracking-tight">{r.score}<span className="text-xl text-slate-400">/100</span></div>
  <b>{r.verdict}</b>
  <ul className="space-y-2 text-sm">{r.flags.map((x:any,i:number)=><li key={i}>• {x.text}</li>)}</ul>
  <p className="text-xs text-slate-500">{r.limits}</p></section>}
 </main>;}
