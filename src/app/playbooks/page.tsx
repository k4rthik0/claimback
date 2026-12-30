
import Link from 'next/link';
import { PLAYBOOKS } from '@/lib/self-serve';
export default function Playbooks(){return <main className="page-shell py-12 space-y-8 text-dark-900">
 <header className="space-y-3"><h1 className="text-5xl sm:text-7xl font-extrabold tracking-tight">Platform playbooks</h1>
 <p className="text-slate-600 max-w-2xl">Escalation contacts checked against each company's official page on 30 Dec 2026, what to say, and evidence to gather.</p></header>
 <div className="grid md:grid-cols-2 2xl:grid-cols-3 gap-5">{PLAYBOOKS.map(p=><article key={p.slug} className="editorial-card p-6 sm:p-7 space-y-3">
  <h2 className="text-xl font-extrabold tracking-tight"><Link href={`/platforms/${p.slug}`} className="hover:underline">{p.name}</Link></h2>
  <p className="text-sm text-slate-600">{p.policy}</p>
  <p className="text-sm"><b>Grievance:</b> {p.grievance_email || 'No verified email — use official support'}<br/><span className="text-slate-500">{p.notes}</span><br/><span className="text-slate-500">Source: <a className="underline font-bold" href={p.source_url} target="_blank" rel="noreferrer">official company page</a> · checked 30 Dec 2026{p.scope_note ? ` · ${p.scope_note}` : ''}</span></p>
  <p className="text-sm bg-slate-50 rounded-2xl p-3">Say: {p.script}</p>
  <div className="text-sm"><b>Evidence to gather</b><ul className="list-disc pl-5 text-slate-600">{p.evidence.map(e=><li key={e}>{e}</li>)}</ul></div>
  <ol className="list-decimal pl-5 text-sm text-slate-600">{p.steps.map(s=><li key={s}>{s}</li>)}</ol>
  <span className="flex flex-wrap gap-4"><Link className="text-sm font-bold underline" href={`/platforms/${p.slug}`}>{p.name} page →</Link><a className="text-sm font-bold underline" href={p.support_url} target="_blank" rel="noreferrer">Official support</a></span>
 </article>)}</div></main>;}
