'use client';
import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { PLATFORMS_DATA } from '@/lib/platforms-data';
import { buildDraft, deadlines, evidenceChecklist, fmtDate, downloadIcs, loadChecklist, loadDrafts, loadTrackedCase, markRecent, platformBySlug, recentTools, saveDraft, shareTool, storeChecklist, storeDrafts, storeTrackedCase, whatsappUrl, SavedDraft, Tone, Lang } from '@/lib/tools';
import { scamCheck } from '@/lib/self-serve';

const card = 'rounded-3xl border border-black/10 bg-white/70 backdrop-blur-md p-6 shadow-editorial space-y-3';
const inp = 'w-full rounded-2xl border border-black/10 bg-white px-4 py-3 text-sm';
const btn = 'px-5 py-2.5 rounded-full bg-dark-900 text-white text-sm font-bold';
const btn2 = 'px-4 py-2.5 rounded-full bg-white border border-black/10 text-sm font-bold';

export const TOOLS = [
  { slug: 'grievance-directory', href: '/tools/grievance-directory', name: 'Grievance email directory', desc: 'Verified grievance contacts from each company\u2019s official page, with a ready-to-send draft. Copy email + draft in one tap, or open your mail app.' },
  { slug: 'refund-letter', href: '/tools/refund-letter', name: 'Refund letter generator', desc: 'Fill a short form and get a printable refund letter (polite or firm, English or Hindi). Print or save as PDF from your browser.' },
  { slug: 'my-checklist', href: '/tools/my-checklist', name: 'My checklist & saved drafts', desc: 'Track evidence and deadlines, keep saved drafts on this device, export/import a JSON backup. No account.' },
  { slug: 'scam-checker', href: '/tools/scam-checker', name: 'Scam checker', desc: 'Paste a seller, store link or GSTIN before you pay. Instant rule-based red flags, with honest limits.' },
];

function Share({ title, text }: { title: string; text: string }) {
  const [msg, setMsg] = useState('');
  return <span className="inline-flex items-center gap-2">
    <button className={btn2} onClick={async () => setMsg(await shareTool(title, text) === 'copied' ? 'Link copied' : '')}>Share this tool</button>
    {msg && <span className="text-xs text-slate-500">{msg}</span>}
  </span>;
}

export function ToolsIndex() {
  const [recent, setRecent] = useState<string[]>([]);
  useEffect(() => setRecent(recentTools()), []);
  const ordered = [...TOOLS].sort((a, b) => {
    const ia = recent.indexOf(a.slug), ib = recent.indexOf(b.slug);
    return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
  });
  return <main className="max-w-5xl mx-auto px-4 sm:px-6 py-14 space-y-8 text-dark-900">
    <header className="space-y-3">
      <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">Free tools. No login.</h1>
      <p className="text-slate-600 max-w-2xl">Everything runs in your browser. Contacts are verified against each company&apos;s official page (checked 30 Dec 2026) — unverified addresses are removed, never guessed.</p>
      <Share title="Disputiq free tools" text="Verified grievance contacts, refund letter generator and scam checker — free, no login:" />
    </header>
    <div className="grid md:grid-cols-2 gap-5">
      {ordered.map(t => <article key={t.slug} className={card}>
        {recent.includes(t.slug) && <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Recently used</span>}
        <h2 className="text-xl font-extrabold tracking-tight">{t.name}</h2>
        <p className="text-sm text-slate-600">{t.desc}</p>
        <Link href={t.href} className="inline-block font-bold underline text-sm">Open tool →</Link>
      </article>)}
    </div>
  </main>;
}

function DraftForm({ tool, letter }: { tool: string; letter?: boolean }) {
  const [f, setF] = useState({ platformSlug: 'amazon-india', name: '', orderId: '', amount: '', date: '', issue: '', ticketId: '', tone: 'polite' as Tone, lang: 'en' as Lang });
  const [sentAt, setSentAt] = useState('');
  const [copied, setCopied] = useState('');
  useEffect(() => { markRecent(tool); const q = new URLSearchParams(window.location.search).get('platform'); if (q && PLATFORMS_DATA.some(x => x.slug === q)) setF(s => ({ ...s, platformSlug: q })); }, [tool]);
  const p = platformBySlug(f.platformSlug);
  const draft = useMemo(() => buildDraft(f), [f]);
  const dl = sentAt ? deadlines(new Date(sentAt)) : null;
  const set = (k: string, v: string) => setF(s => ({ ...s, [k]: v }));
  const copy = async (label: string, text: string) => { await navigator.clipboard.writeText(text); setCopied(label); };
  const mailto = draft.email
    ? `mailto:${draft.email}?subject=${encodeURIComponent(draft.subject)}&body=${encodeURIComponent(draft.body)}` : '';
  const printLetter = () => {
    const w = window.open('', '_blank'); if (!w) return;
    w.document.write(`<html><head><title>${draft.subject}</title><style>body{font-family:Georgia,serif;max-width:700px;margin:40px auto;line-height:1.6;white-space:pre-wrap;padding:0 20px}</style></head><body>${draft.body.replace(/</g, '&lt;')}</body></html>`);
    w.document.close(); w.focus(); w.print();
  };
  return <div className="grid md:grid-cols-2 gap-5 items-start">
    <section className={card}>
      <label className="text-xs font-bold block">Platform
        <select className={inp} value={f.platformSlug} onChange={e => set('platformSlug', e.target.value)}>
          {PLATFORMS_DATA.map(x => <option key={x.slug} value={x.slug}>{x.name}</option>)}
        </select></label>
      <div className="text-sm bg-slate-50 rounded-2xl p-3 space-y-1">
        <p><b>Grievance email:</b> {draft.email || 'No verified email — unverified address removed. Use the official page.'}</p>
        {p.grievance_information.scope_note && <p className="text-slate-500">{p.grievance_information.scope_note}</p>}
        <p className="text-slate-500">Source: <a className="underline font-bold" href={p.grievance_information.source_url} target="_blank" rel="noreferrer">official company page</a> · checked 30 Dec 2026</p>
      </div>
      <input className={inp} placeholder="Your name" value={f.name} onChange={e => set('name', e.target.value)} />
      <input className={inp} placeholder="Order ID" value={f.orderId} onChange={e => set('orderId', e.target.value)} />
      <input className={inp} placeholder="Amount in dispute (₹)" inputMode="numeric" value={f.amount} onChange={e => set('amount', e.target.value)} />
      <input className={inp} placeholder="Order date (e.g. 12 Dec 2026)" value={f.date} onChange={e => set('date', e.target.value)} />
      <textarea className={inp} rows={3} placeholder="What went wrong? (wrong item, refund not credited, pickup failed…)" value={f.issue} onChange={e => set('issue', e.target.value)} />
      <input className={inp} placeholder="Support ticket ID (optional)" value={f.ticketId} onChange={e => set('ticketId', e.target.value)} />
      <div className="flex gap-2 flex-wrap">
        {(['polite', 'firm'] as Tone[]).map(t => <button key={t} onClick={() => set('tone', t)} className={f.tone === t ? btn : btn2}>{t === 'polite' ? 'Polite' : 'Firm (cite Rule 4(5))'}</button>)}
        {(['en', 'hi', 'ml'] as Lang[]).map(l => <button key={l} onClick={() => set('lang', l)} className={f.lang === l ? btn : btn2}>{l === 'en' ? 'English' : l === 'hi' ? 'हिन्दी' : 'മലയാളം'}</button>)}
      </div>
      <div className="text-sm"><b>Evidence checklist — {p.name}</b>
        <ul className="list-disc pl-5 text-slate-600">{evidenceChecklist(p.slug).map(e => <li key={e}>{e}</li>)}</ul></div>
      <label className="text-xs font-bold block">Deadline calculator — when did/will you send it?
        <input type="datetime-local" className={inp} value={sentAt} onChange={e => setSentAt(e.target.value)} /></label>
      {dl && <p className="text-sm bg-slate-50 rounded-2xl p-3">Acknowledgement due (48 hours, Rule 4(5)): <b>{fmtDate(dl.ack)}</b><br />Redressal due (one month): <b>{fmtDate(dl.redress)}</b></p>}
    </section>
    <section className={card}>
      <h2 className="font-extrabold tracking-tight">{letter ? 'Your refund letter' : 'Your draft'}</h2>
      <pre className="whitespace-pre-wrap text-sm bg-slate-50 rounded-2xl p-4 font-sans">{draft.body}</pre>
      <div className="flex gap-2 flex-wrap">
        {draft.email && <button className={btn} onClick={() => copy('both', `To: ${draft.email}\nSubject: ${draft.subject}\n\n${draft.body}`)}>Copy email + draft</button>}
        <button className={btn2} onClick={() => copy('draft', draft.body)}>Copy draft</button>
        {mailto && <a className={btn2} href={mailto}>Open in mail app</a>}
        {letter && <button className={btn2} onClick={printLetter}>Print / Save PDF</button>}
        <a className={btn2} href={whatsappUrl(draft.body)} target="_blank" rel="noreferrer">Share on WhatsApp</a>
        <button className={btn2} onClick={() => downloadIcs(p.name, sentAt ? new Date(sentAt) : new Date())}>Calendar reminders (.ics)</button>
        <button className={btn2} onClick={() => { saveDraft({ platform: p.name, subject: draft.subject, body: draft.body, email: draft.email }); setCopied('saved'); }}>Save draft on this device</button>
      </div>
      {copied === 'saved' ? <p className="text-xs text-slate-500">Saved in this browser only — see <a className="underline font-bold" href="/tools/my-checklist">My checklist</a>.</p> : copied && <p className="text-xs text-slate-500">Copied {copied === 'both' ? 'email + draft' : 'draft'} — paste it anywhere.</p>}
      <p className="text-xs text-slate-500">Review every fact before sending. This is a draft you send yourself — Disputiq does not send it for you.</p>
    </section>
  </div>;
}

export function GrievanceDirectory() {
  return <main className="max-w-5xl mx-auto px-4 sm:px-6 py-14 space-y-8 text-dark-900">
    <header className="space-y-3">
      <h1 className="text-4xl font-extrabold tracking-tight">Grievance email directory</h1>
      <p className="text-slate-600 max-w-2xl">Verified contacts only, checked 30 Dec 2026 against each company&apos;s official privacy policy, terms or grievance page. Pick a platform, fill four lines, copy or open in your mail app. No login.</p>
      <Share title="Grievance email directory" text="Verified Amazon/Flipkart/Meesho/Myntra/Zomato/Zepto grievance emails + ready draft:" />
    </header>
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
      {PLATFORMS_DATA.map(p => <div key={p.slug} className="rounded-2xl border border-black/10 bg-white/70 p-4 text-sm space-y-1">
        <b>{p.name}</b>
        <p className="font-mono text-xs break-all">{p.grievance_information.email || 'No verified email — removed'}</p>
        <a className="underline text-xs font-bold" href={p.grievance_information.source_url} target="_blank" rel="noreferrer">Official source</a>
        <span className="text-xs text-slate-400"> · checked 30 Dec 2026</span>
      </div>)}
    </div>
    <DraftForm tool="grievance-directory" />
  </main>;
}

export function RefundLetter() {
  return <main className="max-w-5xl mx-auto px-4 sm:px-6 py-14 space-y-8 text-dark-900">
    <header className="space-y-3">
      <h1 className="text-4xl font-extrabold tracking-tight">Refund letter generator</h1>
      <p className="text-slate-600 max-w-2xl">A proper refund/grievance letter in a minute — polite or firm, English or Hindi. Print it or save as PDF from your browser, or open it in your mail app addressed to the verified grievance email.</p>
      <Share title="Refund letter generator" text="Generate a refund letter for Amazon/Flipkart/Meesho and more — free, no login:" />
    </header>
    <DraftForm tool="refund-letter" letter />
  </main>;
}

export function ScamCheckerTool() {
  const [f, setF] = useState({ seller: '', link: '', gstin: '' });
  const [r, setR] = useState<any>(null);
  const [copied, setCopied] = useState(false);
  useEffect(() => { markRecent('scam-checker'); }, []);
  return <main className="max-w-2xl mx-auto px-4 py-14 space-y-6 text-dark-900">
    <header className="space-y-3">
      <h1 className="text-4xl font-extrabold tracking-tight">Scam checker</h1>
      <p className="text-slate-600">Paste a seller, store link or GSTIN before you pay. Rule-based red flags, instantly, in your browser — nothing is sent anywhere.</p>
      <Share title="Scam checker" text="Check a seller/store link/GSTIN for scam red flags before paying:" />
    </header>
    <div className={card}>
      <input className={inp} placeholder="Seller name / how they asked you to pay" value={f.seller} onChange={e => setF({ ...f, seller: e.target.value })} />
      <input className={inp} placeholder="Store or product link" value={f.link} onChange={e => setF({ ...f, link: e.target.value })} />
      <input className={inp} placeholder="GSTIN (optional)" value={f.gstin} onChange={e => setF({ ...f, gstin: e.target.value })} />
      <button onClick={() => setR(scamCheck(f))} className={btn}>Check</button>
    </div>
    {r && <section className={card}>
      <div className="text-5xl font-extrabold tracking-tight">{r.score}<span className="text-xl text-slate-400">/100</span></div>
      <b>{r.verdict}</b>
      <ul className="space-y-2 text-sm">{r.flags.map((x: any, i: number) => <li key={i}>• {x.text}</li>)}</ul>
      <p className="text-xs text-slate-500">{r.limits}</p>
      <button className={btn2} onClick={async () => { await navigator.clipboard.writeText(`Scam check: ${r.score}/100 — ${r.verdict}\n${r.flags.map((x: any) => '- ' + x.text).join('\n')}\n${r.limits}`); setCopied(true); }}>Copy result</button>
      {copied && <span className="text-xs text-slate-500"> Copied</span>}
    </section>}
  </main>;
}

const CHECK_ITEMS = [
  'Saved invoice / order summary', 'Saved payment proof (UTR/reference)', 'Saved support chat with ticket ID',
  'Photos of item + shipping label', 'Return pickup AWB slip (if returned)', 'Sent support complaint',
  'Sent grievance officer email', 'Noted 48-hour acknowledgement deadline', 'Noted one-month redressal deadline',
  'Registered on National Consumer Helpline (1915)', 'Refund credited / case closed',
];
export function MyChecklist() {
  const [checks, setChecks] = useState<Record<string, boolean>>({});
  const [drafts, setDrafts] = useState<SavedDraft[]>([]);
  const [msg, setMsg] = useState('');
  const [tracked, setTracked] = useState({ platform: '', orderId: '', amount: '', sentAt: '', status: 'Sent to support' });
  useEffect(() => { markRecent('my-checklist'); setChecks(loadChecklist()); setDrafts(loadDrafts()); setTracked(loadTrackedCase()); }, []);
  const setTrackedField = (k: string, v: string) => { const next = { ...tracked, [k]: v }; setTracked(next); storeTrackedCase(next); };
  const toggle = (item: string) => { const next = { ...checks, [item]: !checks[item] }; setChecks(next); storeChecklist(next); };
  const exportJson = () => {
    const blob = new Blob([JSON.stringify({ checklist: checks, drafts, trackedCase: tracked }, null, 2)], { type: 'application/json' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'disputiq-my-checklist.json'; a.click();
    URL.revokeObjectURL(a.href);
  };
  const importJson = async (file: File) => {
    try {
      const data = JSON.parse(await file.text());
      if (data.checklist) { setChecks(data.checklist); storeChecklist(data.checklist); }
      if (Array.isArray(data.drafts)) { setDrafts(data.drafts); storeDrafts(data.drafts); }
      if (data.trackedCase) { setTracked(data.trackedCase); storeTrackedCase(data.trackedCase); }
      setMsg('Imported.');
    } catch { setMsg('That file could not be read as a Disputiq export.'); }
  };
  const done = CHECK_ITEMS.filter(i => checks[i]).length;
  return <main className="max-w-3xl mx-auto px-4 py-14 space-y-6 text-dark-900">
    <header className="space-y-3">
      <h1 className="text-4xl font-extrabold tracking-tight">My checklist & saved drafts</h1>
      <p className="text-slate-600">Stored only in this browser (localStorage) — no account, nothing uploaded. Export a JSON backup before clearing browser data.</p>
      <Share title="My Disputiq checklist" text="Track a consumer dispute with a free checklist and saved drafts:" />
    </header>
    <section className={card}>
      <b>Case checklist — {done}/{CHECK_ITEMS.length}</b>
      <div className="h-2 rounded-full bg-slate-200 overflow-hidden"><div className="h-full bg-dark-900 transition-all" style={{ width: (done / CHECK_ITEMS.length * 100) + '%' }} /></div>
      {CHECK_ITEMS.map(item => <button key={item} onClick={() => toggle(item)}
        className={`w-full flex items-center gap-3 rounded-2xl border border-black/10 px-4 py-3 text-left text-sm ${checks[item] ? 'bg-slate-100' : 'bg-white'}`}>
        <span className={`w-5 h-5 rounded-full flex items-center justify-center text-xs ${checks[item] ? 'bg-dark-900 text-white' : 'border border-slate-300'}`}>{checks[item] ? '✓' : ''}</span>
        <span className={checks[item] ? 'line-through text-slate-500' : ''}>{item}</span></button>)}
      <div className="flex gap-2 flex-wrap">
        <button className={btn} onClick={exportJson}>Export JSON</button>
        <label className={`${btn2} cursor-pointer`}>Import JSON
          <input type="file" accept="application/json" className="hidden" onChange={e => e.target.files?.[0] && importJson(e.target.files[0])} /></label>
      </div>
      {msg && <p className="text-xs text-slate-500">{msg}</p>}
    </section>

    <section className={card}>
      <b>Case tracker (this browser only)</b>
      <div className="grid sm:grid-cols-2 gap-3">
        <select className={inp} value={tracked.platform} onChange={e => setTrackedField('platform', e.target.value)}>
          <option value="">Platform…</option>
          {PLATFORMS_DATA.map(x => <option key={x.slug} value={x.name}>{x.name}</option>)}
        </select>
        <input className={inp} placeholder="Order ID" value={tracked.orderId} onChange={e => setTrackedField('orderId', e.target.value)} />
        <input className={inp} placeholder="Amount in dispute (₹)" value={tracked.amount} onChange={e => setTrackedField('amount', e.target.value)} />
        <select className={inp} value={tracked.status} onChange={e => setTrackedField('status', e.target.value)}>
          {['Sent to support', 'Sent to grievance officer', 'Acknowledged', 'NCH registered', 'e-Jagriti filed', 'Refund credited', 'Closed'].map(s => <option key={s}>{s}</option>)}
        </select>
      </div>
      <label className="text-xs font-bold block">Grievance sent on
        <input type="datetime-local" className={inp} value={tracked.sentAt} onChange={e => setTrackedField('sentAt', e.target.value)} /></label>
      {tracked.sentAt && (() => { const dl = deadlines(new Date(tracked.sentAt)); return <p className="text-sm bg-slate-50 rounded-2xl p-3">
        Acknowledgement due (48h): <b>{fmtDate(dl.ack)}</b><br />Redressal due (one month): <b>{fmtDate(dl.redress)}</b></p>; })()}
      <div className="flex gap-2 flex-wrap">
        <button className={btn2} onClick={() => downloadIcs(tracked.platform || 'Platform', tracked.sentAt ? new Date(tracked.sentAt) : new Date())}>Calendar reminders (.ics)</button>
        <a className={btn2} href={whatsappUrl(`My ${tracked.platform || ''} dispute${tracked.orderId ? ` (order ${tracked.orderId})` : ''}: status — ${tracked.status}. Tracked with Disputiq.`)} target="_blank" rel="noreferrer">Share status on WhatsApp</a>
      </div>
    </section>
    <section className={card}>
      <b>Saved drafts ({drafts.length})</b>
      {drafts.length === 0 && <p className="text-sm text-slate-600">No drafts saved yet. Generate one in the <Link className="underline font-bold" href="/tools/grievance-directory">grievance directory</Link> or <Link className="underline font-bold" href="/tools/refund-letter">refund letter</Link> tool and tap “Save draft on this device”.</p>}
      {drafts.map(d => <article key={d.id} className="rounded-2xl bg-slate-50 p-4 space-y-2">
        <p className="text-sm"><b>{d.platform}</b> · {new Date(d.savedAt).toLocaleString('en-IN')}<br /><span className="text-slate-500">{d.subject}</span></p>
        <pre className="whitespace-pre-wrap text-xs font-sans max-h-40 overflow-y-auto">{d.body}</pre>
        <div className="flex gap-2 flex-wrap">
          <button className={btn2} onClick={() => navigator.clipboard.writeText(d.body)}>Copy</button>
          {d.email && <a className={btn2} href={`mailto:${d.email}?subject=${encodeURIComponent(d.subject)}&body=${encodeURIComponent(d.body)}`}>Open in mail app</a>}
          <button className={btn2} onClick={() => { const next = drafts.filter(x => x.id !== d.id); setDrafts(next); storeDrafts(next); }}>Delete</button>
        </div>
      </article>)}
    </section>
  </main>;
}
