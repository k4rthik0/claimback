
'use client';
import React,{useState} from 'react';
import Link from 'next/link';
const evidence=[['Tax invoice',22],['Payment proof',20],['Delivery or pickup record',20],['Platform’s own words',18],['Photos of the problem',10],['Record of your attempts',10]] as const;
export default function Home(){
 const [have,setHave]=useState<boolean[]>([true,true,true,false,false,false]);
 const score=evidence.reduce((a,e,i)=>a+(have[i]?e[1]:0),0);
 const card="rounded-3xl border border-black/10 bg-white/70 backdrop-blur-md p-6 shadow-editorial";
 return <main className="text-dark-900">
  <section className="max-w-5xl mx-auto px-4 sm:px-6 pt-20 pb-14 text-center space-y-6">
   <h1 className="text-5xl sm:text-6xl font-extrabold tracking-tight">They have your money.<br/>Get it back yourself.</h1>
   <p className="text-lg text-slate-600 max-w-2xl mx-auto">Verified grievance emails, a refund letter generator and a scam checker — free, no login, everything runs in your browser.</p>
   <div className="flex justify-center gap-3 flex-wrap">
    <Link href="/tools/grievance-directory" className="px-6 py-3 rounded-full bg-dark-900 text-white font-bold text-sm">Write to the grievance officer</Link>
    <Link href="/how-it-works" className="px-6 py-3 rounded-full bg-white/70 backdrop-blur border border-black/10 font-bold text-sm">How it works</Link>
    <Link href="/tools" className="px-6 py-3 rounded-full bg-white/70 backdrop-blur border border-black/10 font-bold text-sm">All free tools</Link>
   </div>
   <div className={`${card} max-w-2xl mx-auto text-left space-y-3`}>
    <div className="flex justify-between text-sm"><b>Your case file</b><span className="text-slate-500">Readiness {score}%</span></div>
    <div className="h-2 rounded-full bg-slate-200 overflow-hidden"><div className="h-full bg-dark-900 transition-all" style={{width:score+'%'}}/></div>
    <ol className="text-sm text-slate-600 space-y-1.5 list-decimal pl-5">
     <li>Order placed and paid</li><li>Problem reported to support</li><li>Escalate with evidence attached</li><li>Refund tracked until credited</li>
    </ol>
   </div>
  </section>
  <section className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-5">
   <h2 className="text-3xl font-extrabold tracking-tight text-center">Free tools — no login</h2>
   <div className="grid md:grid-cols-3 gap-5">
    {[['Grievance email directory','Verified contacts from official company pages + ready draft. Copy email + draft in one tap.','/tools/grievance-directory'],
      ['Refund letter generator','Polite or firm, English or Hindi. Print or save as PDF, or open in your mail app.','/tools/refund-letter'],
      ['Scam checker','Check a seller, store link or GSTIN for red flags before you pay.','/tools/scam-checker']]
     .map(([t,d,h])=><article key={h} className={card}><h3 className="font-extrabold tracking-tight text-lg">{t}</h3><p className="text-sm text-slate-600 mt-2">{d}</p><Link href={h} className="inline-block mt-3 font-bold underline text-sm">Open tool →</Link></article>)}
   </div>
   <p className="text-center text-sm text-slate-600">Plus a <Link className="underline font-bold" href="/tools/my-checklist">browser-only checklist & saved drafts</Link> with JSON export/import.</p>
  </section>
  <section className="max-w-5xl mx-auto px-4 sm:px-6 py-10 grid md:grid-cols-3 gap-5">
   {[['Evidence is scattered','Invoice in email, UPI proof in one app, chat buried in another. Disputiq brings it into one case file.'],
     ['Support loops you','Bots promise, tickets close. The ladder shows who is next and which deadlines apply.'],
     ['Small refunds, big effort','For ₹500, ready drafts and deadlines make it a ten-minute job.']]
     .map(([t,d])=><article key={t} className={card}><h2 className="font-extrabold tracking-tight text-lg">{t}</h2><p className="text-sm text-slate-600 mt-2">{d}</p></article>)}
  </section>
  <section className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-5">
   <h2 className="text-3xl font-extrabold tracking-tight text-center">How it works</h2>
   <div className="grid md:grid-cols-4 gap-5">{[['1','Tell us what happened','Plain words. Order, amount, what went wrong.'],
    ['2','Drop your evidence','Invoice, payment proof, chats, photos, courier slip.'],
    ['3','Follow the ladder','Support → grievance officer (48h) → NCH 1915 → e-Jagriti, drafts ready.'],
    ['4','Track the refund','Promised date, overdue alerts, mark credited when it lands.']]
    .map(([n,t,d])=><article key={n} className={card}><div className="text-3xl font-extrabold">{n}</div><h3 className="font-bold mt-2">{t}</h3><p className="text-sm text-slate-600 mt-1">{d}</p></article>)}</div>
  </section>
  <section className="max-w-5xl mx-auto px-4 sm:px-6 py-10 grid md:grid-cols-2 gap-5">
   <div className={`${card} space-y-2`}><h2 className="text-2xl font-extrabold tracking-tight">Check your readiness</h2>
    <p className="text-sm text-slate-600">Mark the evidence you already have.</p>
    {evidence.map(([label,pts],i)=><button key={label} onClick={()=>setHave(h=>h.map((v,j)=>j===i?!v:v))}
      className={`w-full flex items-center gap-3 rounded-2xl border border-black/10 px-4 py-3 text-left text-sm ${have[i]?'bg-slate-100':'bg-white'}`}>
      <span className={`w-5 h-5 rounded-full flex items-center justify-center text-xs ${have[i]?'bg-dark-900 text-white':'border border-slate-300'}`}>{have[i]?'✓':''}</span>
      <b>{label}</b><span className="ml-auto text-slate-400">+{pts}</span></button>)}
   </div>
   <div className={`${card} space-y-3`}><div className="text-6xl font-extrabold tracking-tight">{score}%</div>
    <b>{score>=80?'Escalation-ready':score>=50?'A credible file':'Keep gathering proof'}</b>
    <p className="text-sm text-slate-600">{score>=80?'Send the grievance draft with evidence attached.':'The platform’s own promise, in writing, is usually what turns a chat into an escalation.'}</p>
    <Link href="/tools/grievance-directory" className="inline-block px-5 py-2.5 rounded-full bg-dark-900 text-white text-sm font-bold">Open the free tools</Link>
   </div>
  </section>
  <section className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-5">
   <h2 className="text-3xl font-extrabold tracking-tight text-center">Platform playbooks</h2>
   <div className="flex flex-wrap justify-center gap-2.5">{['Amazon India','Flipkart','Meesho','Myntra','Zomato','Zepto'].map(p=>
    <Link key={p} href="/playbooks" className="px-4 py-2 rounded-full bg-white/70 backdrop-blur border border-black/10 text-sm font-bold">{p}</Link>)}</div>
   <p className="text-center text-sm text-slate-600">Grievance contacts, what to say, evidence to gather. Plus a <Link className="underline font-bold" href="/tools/scam-checker">scam checker</Link> before you pay a new seller.</p>
  </section>
  <section className="max-w-3xl mx-auto px-4 sm:px-6 py-10 space-y-4">
   <h2 className="text-3xl font-extrabold tracking-tight text-center">Questions</h2>
   {[['Is Disputiq a law firm?','No. Disputiq is a documentation and self-help tool. It helps you organise evidence and draft your own complaints. It does not provide legal advice or representation, and no outcome is guaranteed.'],
     ['Can I really do this myself?','Almost always. Support, the grievance officer, the National Consumer Helpline (1915) and e-Jagriti are all designed for consumers to use directly — Disputiq prepares each draft for you — you send it yourself.'],
     ['What if the platform ignores me?','The ladder advances: under Rule 4(5) of the E-Commerce Rules, 2020 the grievance officer should acknowledge within 48 hours and redress within one month; then NCH, then formal e-Jagriti filing.'],
     ['What does it cost?','Everything here is free and needs no account: tools, playbooks, guides and the browser checklist.']]
    .map(([q,a])=><details key={q} className={`${card} !p-5`}><summary className="font-bold cursor-pointer">{q}</summary><p className="text-sm text-slate-600 mt-2">{a}</p></details>)}
  </section>
  <section className="max-w-5xl mx-auto px-4 sm:px-6 py-14 text-center space-y-5">
   <h2 className="text-4xl font-extrabold tracking-tight">They have your money.<br/>Let’s figure out what happened.</h2>
   <Link href="/tools/grievance-directory" className="inline-block px-6 py-3 rounded-full bg-dark-900 text-white font-bold text-sm">Write to the grievance officer</Link>
  </section>
 </main>;
}
