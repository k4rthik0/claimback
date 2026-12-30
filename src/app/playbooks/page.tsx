
import { PLAYBOOKS } from '@/lib/self-serve';
export default function Playbooks(){return <main className="max-w-5xl mx-auto px-4 sm:px-6 py-14 space-y-8 text-dark-900">
 <header className="space-y-3"><h1 className="text-4xl font-extrabold tracking-tight">Platform playbooks</h1>
 <p className="text-slate-600 max-w-2xl">Exact escalation contacts, what to say, and what evidence wins — for each platform. Verify the grievance email on the platform site before sending.</p></header>
 <div className="grid md:grid-cols-2 gap-5">{PLAYBOOKS.map(p=><article key={p.slug} className="rounded-3xl border border-black/10 bg-white/70 backdrop-blur-md p-6 shadow-editorial space-y-3">
  <h2 className="text-xl font-extrabold tracking-tight">{p.name}</h2>
  <p className="text-sm text-slate-600">{p.policy}</p>
  <p className="text-sm"><b>Grievance:</b> {p.grievance_email}<br/><span className="text-slate-500">{p.notes}</span></p>
  <p className="text-sm bg-slate-50 rounded-2xl p-3">Say: {p.script}</p>
  <div className="text-sm"><b>Evidence that wins</b><ul className="list-disc pl-5 text-slate-600">{p.evidence.map(e=><li key={e}>{e}</li>)}</ul></div>
  <ol className="list-decimal pl-5 text-sm text-slate-600">{p.steps.map(s=><li key={s}>{s}</li>)}</ol>
  <a className="text-sm font-bold underline" href={p.support_url} target="_blank" rel="noreferrer">Official support</a>
 </article>)}</div></main>;}
