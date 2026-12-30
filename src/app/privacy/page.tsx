import React from 'react';
export default function PrivacyPage() {
  return <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 space-y-8 text-dark-900">
    <h1 className="text-4xl font-extrabold tracking-tight">Privacy</h1>
    <p className="text-xs text-slate-500">Last updated: 30 December 2026</p>
    <div className="rounded-3xl border border-black/10 bg-white/70 backdrop-blur-md p-7 shadow-editorial space-y-4 text-sm text-slate-700 leading-relaxed">
      <p><b className="text-dark-900">No account, no uploads.</b> Disputiq is a static site. The tools run in your browser: details you type into the grievance directory, refund letter and scam checker are not sent to a Disputiq server.</p>
      <p><b className="text-dark-900">Saved on your device only.</b> Saved drafts, your checklist and recently used tools are stored in your browser&apos;s localStorage. They stay on that device/browser until you delete them or clear browser data. Export a JSON backup from My checklist if you want a copy.</p>
      <p><b className="text-dark-900">When you send a draft</b> through your own mail app, that email is between you and the recipient; Disputiq is not a party to it.</p>
      <p><b className="text-dark-900">Hosting logs.</b> Like any website, the static host serving these pages may keep standard server logs (such as IP address and pages requested) under its own policy.</p>
    </div>
  </div>;
}
