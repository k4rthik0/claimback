'use client';
import React,{useState} from 'react';
import Link from 'next/link';
import { ArrowUpRight, BadgeCheck, Mail, FileText, ShieldCheck } from 'lucide-react';
import HeroAmbient from '@/components/HeroAmbient';
const evidence=[['Tax invoice',22],['Payment proof',20],['Delivery or pickup record',20],['Platform’s own words',18],['Photos of the problem',10],['Record of your attempts',10]] as const;
const platforms=[['Amazon India','amazon-india'],['Flipkart','flipkart'],['Meesho','meesho'],['Myntra','myntra'],['Zomato','zomato'],['Zepto','zepto']] as const;
export default function Home(){
 const [have,setHave]=useState<boolean[]>([false,false,false,false,false,false]);
 const score=evidence.reduce((a,e,i)=>a+(have[i]?e[1]:0),0);
 const card="editorial-card p-6 sm:p-7";
 return <div className="text-dark-900">
  {/* Immersive rounded-frame hero, full viewport width */}
  <section className="px-3 sm:px-5 lg:pl-[6.25rem] lg:pr-5 pt-3 sm:pt-5">
   <div className="hero-sky relative overflow-hidden rounded-[2.5rem] sm:rounded-[3rem] min-h-[calc(100svh-7.625rem)] flex flex-col">
    <HeroAmbient />
    {/* Curved arch silhouettes, CSS only */}
    <div className="hero-arch absolute -bottom-40 left-[38%] w-[46rem] h-[30rem] rounded-t-full pointer-events-none hidden md:block" />
    <div className="hero-arch absolute -bottom-52 left-[46%] w-[34rem] h-[26rem] rounded-t-full pointer-events-none hidden md:block" />
    <div className="hero-floor absolute inset-x-0 bottom-0 h-56 pointer-events-none" />

    <div className="relative px-5 sm:px-10 lg:px-14 pt-10 sm:pt-14 grid lg:grid-cols-12 gap-8 items-center">
     <div className="lg:col-span-8">
      <p className="inline-flex items-center gap-2 rounded-full bg-white/70 backdrop-blur px-4 py-2 text-xs font-bold text-dark-900">
       <BadgeCheck size={15} /> Verified grievance contacts · checked 30 Dec 2026</p>
      <h1 className="mt-6 text-white font-extrabold tracking-tight leading-[0.95] text-[13.5vw] sm:text-7xl lg:text-8xl xl:text-[7.5rem] drop-shadow-[0_3px_28px_rgba(23,52,102,0.55)]">
       They have<br/>your money.<br/><span className="text-white/85">Get it back<br/>yourself.</span></h1>
     </div>
     {/* Glass overlay: verified contacts — balances the hero's right half */}
     <div className="lg:col-span-4 glass-panel rounded-[2rem] p-6 space-y-3">
      <p className="text-xs font-bold uppercase tracking-wider text-slate-600">Verified contacts</p>
      <div className="flex flex-wrap gap-2">{platforms.map(([p,slug])=>
       <Link key={slug} href={`/platforms/${slug}`} className="px-3.5 py-1.5 rounded-full bg-white/80 text-sm font-bold">{p}</Link>)}</div>
      <p className="text-sm text-slate-700">Checked against each company’s official page. Unverified addresses are removed, never guessed.</p>
      <Link href="/playbooks" className="inline-block font-bold underline text-sm">Platform playbooks →</Link>
     </div>
    </div>

    <div className="relative mt-auto px-4 sm:px-8 lg:px-12 pb-24 lg:pb-10 pt-16 grid lg:grid-cols-12 gap-5 items-end">
     {/* Bottom-left glass rounded card, consistent with the overlays */}
     <div className="lg:col-span-7 glass-panel !bg-white/75 rounded-[2rem] p-6 sm:p-8 space-y-4">
      <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Start with the grievance officer</h2>
      <p className="text-slate-600">Verified grievance emails, a refund letter generator and a scam checker — free, no login, everything runs in your browser.</p>
      <div className="flex flex-wrap gap-2.5">
       <Link href="/tools/grievance-directory" className="inline-flex items-center gap-1.5 px-6 py-3 rounded-full bg-dark-900 text-white font-bold text-sm">Write to the grievance officer <ArrowUpRight size={16}/></Link>
       <Link href="/tools" className="px-6 py-3 rounded-full bg-slate-100 font-bold text-sm">All free tools</Link>
       <Link href="/how-it-works" className="px-6 py-3 rounded-full bg-slate-100 font-bold text-sm">How it works</Link>
      </div>
      <p className="text-xs text-slate-500">No account. Drafts stay on your device. You send every email yourself.</p>
     </div>

     {/* Glass overlay: case readiness */}
     <div className="lg:col-span-5 glass-panel rounded-[2rem] p-6 space-y-3">
      <div className="flex items-start justify-between gap-3">
       <div><p className="text-xs font-bold uppercase tracking-wider text-slate-600">Your case file</p>
       <p className="text-4xl font-extrabold tracking-tight mt-1">{score}%</p></div>
       <Link href="/tools/my-checklist" aria-label="Open my checklist" className="w-11 h-11 shrink-0 rounded-full bg-white flex items-center justify-center shadow-editorial-sm"><ArrowUpRight size={19}/></Link>
      </div>
      <p className="text-sm text-slate-700">Evidence readiness — mark what you have below, it updates here.</p>
      <div className="h-2 rounded-full bg-white/70 overflow-hidden"><div className="h-full bg-dark-900 transition-all" style={{width:score+'%'}}/></div>
      <ol className="text-sm text-slate-700 space-y-1 list-decimal pl-5">
       <li>Order placed and paid</li><li>Problem reported to support</li>
       <li>Escalate with evidence attached</li><li>Refund tracked until credited</li>
      </ol>
     </div>
    </div>
   </div>
  </section>

  <section className="page-shell py-14 space-y-6">
   <div className="flex flex-wrap items-end justify-between gap-3">
    <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight">Free tools — no login</h2>
    <p className="text-sm text-slate-600">Plus a <Link className="underline font-bold" href="/tools/my-checklist">browser-only checklist & saved drafts</Link> with JSON export/import.</p>
   </div>
   <div className="grid md:grid-cols-3 gap-5">
    {[{t:'Grievance email directory',d:'Verified contacts from official company pages + ready draft. Copy email + draft in one tap.',h:'/tools/grievance-directory',Icon:Mail},
      {t:'Refund letter generator',d:'Polite or firm, English or Hindi. Print or save as PDF, or open in your mail app.',h:'/tools/refund-letter',Icon:FileText},
      {t:'Scam checker',d:'Check a seller, store link or GSTIN for red flags before you pay.',h:'/tools/scam-checker',Icon:ShieldCheck}]
     .map(({t,d,h,Icon})=><article key={h} className={card}>
      <span className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-editorial-sm"><Icon size={21}/></span>
      <h3 className="font-extrabold tracking-tight text-xl mt-4">{t}</h3>
      <p className="text-sm text-slate-600 mt-2">{d}</p>
      <Link href={h} className="inline-block mt-4 font-bold underline text-sm">Open tool →</Link></article>)}
   </div>
  </section>

  <section className="page-shell py-6 grid md:grid-cols-3 gap-5">
   {[['Evidence is scattered','Invoice in email, UPI proof in one app, chat buried in another. Disputiq gives you a checklist of what to gather and keep ready.'],
     ['Support loops you','Bots promise, tickets close. The ladder shows who is next and which deadlines apply.'],
     ['Small refunds, big effort','For ₹500, ready drafts and deadlines make it a ten-minute job.']]
     .map(([t,d])=><article key={t} className={card}><h2 className="font-extrabold tracking-tight text-xl">{t}</h2><p className="text-sm text-slate-600 mt-2">{d}</p></article>)}
  </section>

  <section className="page-shell py-14 space-y-6">
   <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight">How it works</h2>
   <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5">{[['1','Tell us what happened','Plain words. Order, amount, what went wrong.'],
    ['2','Gather your evidence','Keep invoice, payment proof, chats, photos and courier slip ready, and tick them off.'],
    ['3','Follow the ladder','Support → grievance officer (48h) → NCH 1915 → e-Jagriti, drafts ready.'],
    ['4','Track the refund','Promised date, overdue alerts, mark credited when it lands.']]
    .map(([n,t,d])=><article key={n} className={card}><div className="text-5xl font-extrabold tracking-tight">{n}</div><h3 className="font-bold mt-3">{t}</h3><p className="text-sm text-slate-600 mt-1">{d}</p></article>)}</div>
  </section>

  <section className="page-shell py-6 grid lg:grid-cols-2 gap-5">
   <div className={`${card} space-y-2.5`}><h2 className="text-3xl font-extrabold tracking-tight">Check your readiness</h2>
    <p className="text-sm text-slate-600">Mark the evidence you already have.</p>
    {evidence.map(([label,pts],i)=><button key={label} onClick={()=>setHave(h=>h.map((v,j)=>j===i?!v:v))}
      className={`w-full flex items-center gap-3 rounded-2xl border border-black/10 px-4 py-3.5 text-left text-sm ${have[i]?'bg-slate-100':'bg-white'}`}>
      <span className={`w-5 h-5 rounded-full flex items-center justify-center text-xs ${have[i]?'bg-dark-900 text-white':'border border-slate-300'}`}>{have[i]?'✓':''}</span>
      <b>{label}</b><span className="ml-auto text-slate-400">+{pts}</span></button>)}
   </div>
   <div className={`${card} space-y-3 flex flex-col justify-center`}>
    <div className="text-7xl sm:text-8xl font-extrabold tracking-tight">{score}%</div>
    <b className="text-xl">{score>=80?'Escalation-ready':score>=50?'A credible file':'Keep gathering proof'}</b>
    <p className="text-slate-600">{score>=80?'Send the grievance draft with evidence attached.':'The platform’s own promise, in writing, is usually what turns a chat into an escalation.'}</p>
    <Link href="/tools/grievance-directory" className="self-start px-6 py-3 rounded-full bg-dark-900 text-white text-sm font-bold">Open the free tools</Link>
   </div>
  </section>

  <section className="page-shell py-14 space-y-6">
   <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight">Platform playbooks</h2>
   <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">{platforms.map(([p,slug])=>
    <Link key={slug} href={`/platforms/${slug}`} className="editorial-card p-5 font-extrabold tracking-tight flex items-center justify-between gap-2">{p}<ArrowUpRight size={17}/></Link>)}</div>
   <p className="text-sm text-slate-600">Grievance contacts, what to say, evidence to gather. Plus a <Link className="underline font-bold" href="/tools/scam-checker">scam checker</Link> before you pay a new seller.</p>
  </section>

  <section className="page-shell py-6 space-y-6">
   <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight">Questions</h2>
   <div className="grid lg:grid-cols-2 gap-5">
   {[['Is Disputiq a law firm?','No. Disputiq is a documentation and self-help tool. It helps you organise evidence and draft your own complaints. It does not provide legal advice or representation, and no outcome is guaranteed.'],
     ['Can I really do this myself?','Almost always. Support, the grievance officer, the National Consumer Helpline (1915) and e-Jagriti are all designed for consumers to use directly — Disputiq prepares each draft for you — you send it yourself.'],
     ['What if the platform ignores me?','The ladder advances: under Rule 4(5) of the E-Commerce Rules, 2020 the grievance officer should acknowledge within 48 hours and redress within one month; then NCH, then formal e-Jagriti filing.'],
     ['What does it cost?','Everything here is free and needs no account: tools, playbooks, guides and the browser checklist.']]
    .map(([q,a])=><details key={q} className={`${card} !p-6`}><summary className="font-bold cursor-pointer">{q}</summary><p className="text-sm text-slate-600 mt-2">{a}</p></details>)}
   </div>
  </section>

  <section className="px-3 sm:px-5 lg:pl-[6.25rem] lg:pr-5 py-10">
   <div className="hero-sky relative overflow-hidden rounded-[2.5rem] px-6 sm:px-12 py-16 sm:py-20">
    <HeroAmbient />
    <div className="relative flex flex-wrap items-end justify-between gap-6">
     <h2 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white drop-shadow-[0_3px_24px_rgba(23,52,102,0.55)]">They have your money.<br/><span className="text-white/85">Let’s figure out what happened.</span></h2>
     <Link href="/tools/grievance-directory" className="inline-flex items-center gap-1.5 px-7 py-3.5 rounded-full bg-white text-dark-900 font-bold text-sm shadow-editorial-lg">Write to the grievance officer <ArrowUpRight size={16}/></Link>
    </div>
   </div>
  </section>
 </div>;
}
