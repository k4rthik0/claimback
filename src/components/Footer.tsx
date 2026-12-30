import React from 'react';
import Link from 'next/link';
export default function Footer() {
  return <footer className="border-t border-black/5 mt-10">
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 grid sm:grid-cols-3 gap-6 text-sm text-slate-600">
      <div className="space-y-2">
        <p className="text-lg font-extrabold tracking-tight text-dark-900">Disputiq</p>
        <p>Free, no-login tools for Indian consumer disputes. Everything runs in your browser; saved drafts stay on your device.</p>
      </div>
      <div className="space-y-2">
        <p className="font-bold text-dark-900">Tools</p>
        <ul className="space-y-1.5">
          <li><Link className="hover:text-dark-900" href="/tools/grievance-directory">Grievance email directory</Link></li>
          <li><Link className="hover:text-dark-900" href="/tools/refund-letter">Refund letter generator</Link></li>
          <li><Link className="hover:text-dark-900" href="/tools/scam-checker">Scam checker</Link></li>
          <li><Link className="hover:text-dark-900" href="/tools/my-checklist">My checklist & saved drafts</Link></li>
          <li><Link className="hover:text-dark-900" href="/playbooks">Platform playbooks</Link></li>
          <li><Link className="hover:text-dark-900" href="/guides">Guides</Link></li>
        </ul>
      </div>
      <div className="space-y-2">
        <p className="font-bold text-dark-900">Official routes</p>
        <ul className="space-y-1.5">
          <li><a className="hover:text-dark-900" href="https://consumerhelpline.gov.in" target="_blank" rel="noreferrer">National Consumer Helpline (1915)</a></li>
          <li><a className="hover:text-dark-900" href="https://e-jagriti.gov.in" target="_blank" rel="noreferrer">e-Jagriti</a></li>
          <li><Link className="hover:text-dark-900" href="/disclaimer">Disclaimer</Link></li>
          <li><Link className="hover:text-dark-900" href="/privacy">Privacy</Link></li>
          <li><Link className="hover:text-dark-900" href="/terms">Terms</Link></li>
          <li><Link className="hover:text-dark-900" href="/contact">Contact</Link></li>
        </ul>
      </div>
    </div>
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pb-8 text-xs text-slate-500">
      Disputiq is an informational self-help tool, <strong>not</strong> a law firm. It does not provide legal advice or representation and does not guarantee outcomes. Verify contacts on the official source linked for each platform before sending.
    </div>
  </footer>;
}
