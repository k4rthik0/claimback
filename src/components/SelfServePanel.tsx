
'use client';
import React,{useEffect,useState} from 'react';
import { missingProof, deadlineHints, inr } from '@/lib/self-serve';
export default function SelfServePanel({claim,caseId,onChanged}:{claim:any;caseId:string;onChanged:()=>void}){
 const [steps,setSteps]=useState<any[]>([]); const [group,setGroup]=useState<any>(null);
 const [chargeback,setChargeback]=useState(''); const [promised,setPromised]=useState((claim.refund_promised_date||'').slice(0,10));
 const [copied,setCopied]=useState('');
 const load=async()=>{const r=await fetch(`/api/cases/${caseId}/escalation`); if(r.ok) setSteps((await r.json()).steps);
   const g=await fetch(`/api/cases/${caseId}/group`); if(g.ok) setGroup(await g.json());};
 useEffect(()=>{load();},[caseId]);
 const act=async(step_key:string,action:string)=>{await fetch(`/api/cases/${caseId}/escalation`,{method:'PATCH',headers:{'Content-Type':'application/json'},body:JSON.stringify({step_key,action})}); load(); onChanged();};
 const copy=async(t:string,k:string)=>{await navigator.clipboard.writeText(t); setCopied(k); setTimeout(()=>setCopied(''),1500);};
 const refund=async(body:any)=>{await fetch(`/api/cases/${caseId}/refund`,{method:'PATCH',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}); onChanged();};
 const getChargeback=async()=>{const r=await fetch(`/api/cases/${caseId}/chargeback`); if(r.ok) setChargeback((await r.json()).draft);};
 const addDeadlines=async()=>{for(const d of deadlineHints(claim)) await fetch(`/api/cases/${caseId}/reminders`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({title:d.title,due_date:d.due,source_rule:d.rule})}); onChanged(); alert('Deadline reminders added.');};
 const overdue=claim.refund_promised_date&&!claim.refund_credited_at&&new Date(claim.refund_promised_date)<new Date();
 const proof=missingProof(claim);
 const card="rounded-3xl border border-black/10 bg-white/70 backdrop-blur-md p-6 shadow-editorial space-y-4";
 const btn="px-3.5 py-1.5 rounded-full bg-dark-900 text-white text-xs font-bold";
 const ghost="px-3.5 py-1.5 rounded-full bg-white border border-black/10 text-xs font-bold";
 return <div className="space-y-6">
  <section className={card}>
   <h3 className="text-lg font-extrabold tracking-tight">Do it yourself, step by step</h3>
   <p className="text-sm text-slate-600">No need to hire anyone for {inr(claim.claim_amount)}. Follow the ladder — each step has a ready draft. Mark a step done or ignored and the next one opens with its deadline.</p>
   <div className="space-y-3">{steps.map((s,i)=><div key={s.key} className="rounded-2xl border border-black/10 bg-white/80 p-4 space-y-2">
     <div className="flex flex-wrap items-center gap-2"><span className="w-6 h-6 rounded-full bg-dark-900 text-white text-xs font-bold flex items-center justify-center">{i+1}</span>
     <b>{s.title}</b><span className="text-xs text-slate-500">{s.channel}</span>
     <span className="ml-auto text-xs font-bold rounded-full px-2.5 py-1 bg-slate-100">{s.overdue?'Overdue — escalate':s.status}</span></div>
     <p className="text-sm text-slate-600">{s.description}{s.due_at&&s.status==='active'?` Response due ${new Date(s.due_at).toLocaleString('en-IN')}.`:''}</p>
     <div className="flex flex-wrap gap-2">
       {s.status==='pending'&&<button className={btn} onClick={()=>act(s.key,'start')}>Start this step</button>}
       {s.status==='active'&&<><button className={btn} onClick={()=>act(s.key,'done')}>Done — waiting</button><button className={ghost} onClick={()=>act(s.key,'ignored')}>Ignored — escalate</button></>}
       <button className={ghost} onClick={()=>copy(s.draft,s.key)}>{copied===s.key?'Copied':'Copy draft'}</button>
     </div>
     <details><summary className="text-xs font-bold cursor-pointer">Preview draft</summary><pre className="whitespace-pre-wrap text-xs bg-slate-50 rounded-xl p-3 mt-2">{s.draft}</pre></details>
   </div>)}</div>
  </section>
  <div className="grid md:grid-cols-2 gap-6">
   <section className={card}><h3 className="font-extrabold tracking-tight">Refund tracker</h3>
     {claim.refund_credited_at?<p className="text-sm font-bold">Credited on {new Date(claim.refund_credited_at).toLocaleDateString('en-IN')}.</p>:
     <><p className="text-sm text-slate-600">{overdue?'Refund is overdue. Escalate to the grievance officer / NCH with the draft above.':'Enter the date the platform promised your refund.'}</p>
     <input type="date" value={promised} onChange={e=>setPromised(e.target.value)} className="rounded-xl border border-black/10 px-3 py-2 text-sm bg-white"/>
     <div className="flex gap-2"><button className={btn} onClick={()=>refund({refund_promised_date:promised||null})}>Save promised date</button>
     <button className={ghost} onClick={()=>refund({credited:true})}>Mark credited</button></div></>}
   </section>
   <section className={card}><h3 className="font-extrabold tracking-tight">Missing proof</h3>
     <ul className="space-y-2 text-sm">{proof.map(p=><li key={p.key} className="flex gap-2"><span>{p.have?'✓':'○'}</span><span><b>{p.label}</b> — <span className="text-slate-600">{p.why}</span></span></li>)}</ul>
     <p className="text-xs text-slate-500">Readiness {claim.evidence_strength||0}% · add files in the Evidence Vault tab.</p>
   </section>
   <section className={card}><h3 className="font-extrabold tracking-tight">Bank / UPI chargeback</h3>
     <p className="text-sm text-slate-600">If the merchant will not refund, ask your bank to dispute the payment. Draft ready from your case.</p>
     {!chargeback?<button className={btn} onClick={getChargeback}>Generate draft</button>:
     <><pre className="whitespace-pre-wrap text-xs bg-slate-50 rounded-xl p-3">{chargeback}</pre>
     <button className={ghost} onClick={()=>copy(chargeback,'cb')}>{copied==='cb'?'Copied':'Copy draft'}</button></>}
   </section>
   <section className={card}><h3 className="font-extrabold tracking-tight">You are not alone</h3>
     {group?<p className="text-sm text-slate-600">{group.same_platform} case(s) on {claim.platform_name} · {group.same_issue} with the same issue{group.same_seller!==null?` · ${group.same_seller} against this seller`:''}. {group.note}</p>:<p className="text-sm text-slate-600">Loading anonymised counts…</p>}
     <h4 className="font-bold text-sm pt-2">Deadlines</h4>
     <ul className="text-sm text-slate-600 space-y-1">{deadlineHints(claim).map(d=><li key={d.rule}>{d.title}: <b>{d.due}</b></li>)}</ul>
     <button className={ghost} onClick={addDeadlines}>Add deadline reminders</button>
   </section>
  </div>
 </div>;
}
