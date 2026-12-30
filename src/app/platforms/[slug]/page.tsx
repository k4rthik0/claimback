import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PLATFORMS_DATA } from '@/lib/platforms-data';
import { evidenceChecklist } from '@/lib/tools';

export function generateStaticParams() { return PLATFORMS_DATA.map(p => ({ slug: p.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = PLATFORMS_DATA.find(x => x.slug === slug);
  if (!p) return { title: 'Platform | Disputiq' };
  const email = p.grievance_information.email;
  return {
    title: `${p.name} Refund Not Received? Grievance Email & Complaint Draft | Disputiq`,
    description: `${p.name} grievance contact${email ? ` (${email})` : ''} verified on the official company page, checked 30 Dec 2026. Free complaint draft, evidence checklist and 48-hour deadline calculator for refund, wrong-item and return disputes.`,
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = PLATFORMS_DATA.find(x => x.slug === slug);
  if (!p) notFound();
  const g = p.grievance_information;
  const card = 'rounded-3xl border border-black/10 bg-white/70 backdrop-blur-md p-6 shadow-editorial space-y-3';
  return <main className="max-w-4xl mx-auto px-4 sm:px-6 py-14 space-y-6 text-dark-900">
    <header className="space-y-3">
      <h1 className="text-4xl font-extrabold tracking-tight">{p.name}: refund not received, wrong item, or return rejected?</h1>
      <p className="text-slate-600">Verified grievance contact, what evidence to gather, and a ready-to-send draft — free, no login.</p>
    </header>
    <section className={card}>
      <h2 className="text-xl font-extrabold tracking-tight">Verified grievance contact</h2>
      {g.officer_name && <p className="text-sm">{g.officer_name}</p>}
      <p className="text-sm"><b>Email:</b> {g.email
        ? <a className="font-mono underline" href={`mailto:${g.email}`}>{g.email}</a>
        : 'No verified grievance email — the unverified address was removed. Use the official page below.'}</p>
      {g.address && <p className="text-sm text-slate-600">{g.address}</p>}
      {g.scope_note && <p className="text-sm text-slate-500">{g.scope_note}</p>}
      <p className="text-sm text-slate-500">Source: <a className="underline font-bold" href={g.source_url} target="_blank" rel="noreferrer">official {p.name} page</a> · checked 30 Dec 2026</p>
      <p className="text-sm">Rule 4(5), Consumer Protection (E-Commerce) Rules, 2020: acknowledgement within <b>48 hours</b>, redressal within <b>one month</b>.</p>
      <div className="flex gap-2 flex-wrap">
        <Link href={`/tools/grievance-directory?platform=${p.slug}`} className="px-5 py-2.5 rounded-full bg-dark-900 text-white text-sm font-bold">Write my complaint</Link>
        <Link href={`/tools/refund-letter?platform=${p.slug}`} className="px-4 py-2.5 rounded-full bg-white border border-black/10 text-sm font-bold">Refund letter</Link>
      </div>
    </section>
    <section className={card}>
      <h2 className="text-xl font-extrabold tracking-tight">Common {p.name} disputes</h2>
      <ul className="list-disc pl-5 text-sm text-slate-600 space-y-1.5">
        <li><b>Refund not received:</b> ask support for the refund reference (ARN/RRN/UTR) and initiation date, then ask your bank to trace it. If the promised date passed, escalate to the grievance officer with your bank statement excerpt.</li>
        <li><b>Wrong or damaged item:</b> photograph the item with the shipping label, keep the packaging, and raise it in the app within the return window shown on your order page.</li>
        <li><b>Return rejected / pickup failed:</b> save call logs and pickup screenshots, request a re-attempt in writing, then escalate with the full timeline.</li>
      </ul>
      <p className="text-sm text-slate-500">{p.official_consumer_information}</p>
    </section>
    <section className={card}>
      <h2 className="text-xl font-extrabold tracking-tight">Evidence checklist</h2>
      <ul className="list-disc pl-5 text-sm text-slate-600">{evidenceChecklist(p.slug).map(e => <li key={e}>{e}</li>)}</ul>
    </section>
    <section className={card}>
      <h2 className="text-xl font-extrabold tracking-tight">Escalation ladder</h2>
      <ol className="list-decimal pl-5 text-sm text-slate-600 space-y-1.5">
        <li>In-app support — save the ticket ID and transcript.</li>
        <li>Grievance officer{g.email ? ` (${g.email})` : ' via the official page'} — 48-hour acknowledgement, one-month redressal (Rule 4(5)).</li>
        <li>National Consumer Helpline — call 1915 or 1800-11-4000, or consumerhelpline.gov.in.</li>
        <li>Consumer commission through e-Jagriti (e-jagriti.gov.in) — check jurisdiction, fee and the two-year limitation under Section 69.</li>
      </ol>
      <p className="text-sm"><Link className="underline font-bold" href="/tools/my-checklist">Track this in my checklist</Link> · <Link className="underline font-bold" href="/playbooks">All playbooks</Link></p>
    </section>
  </main>;
}
