'use client';

import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2 } from 'lucide-react';
import { useToast } from '@/context/ToastContext';

export default function ContactPage() {
  const { showToast } = useToast();
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    showToast('This form does not send yet — no support mailbox is published. Your message was not sent.', 'info');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10 text-dark-900">
      <div className="space-y-2 text-left">
        <span className="text-xs font-mono font-bold uppercase tracking-wider text-electric-indigo">
          SUPPORT & INQUIRIES
        </span>
        <h1 className="text-4xl sm:text-5xl font-black text-dark-900 tracking-tight">
          Contact Disputiq
        </h1>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
          A monitored support mailbox is not published yet, so this page cannot send us a message. For a platform dispute, use the grievance contacts and guides — each checked against the company's official page.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
        {/* Contact Info */}
        <div className="rounded-3xl border border-black/10 bg-white/70 backdrop-blur-md p-6 shadow-editorial space-y-4 text-xs text-slate-700">
          <h3 className="font-black text-dark-900 text-xs uppercase tracking-wider">Help Desk</h3>
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <Mail className="w-4 h-4 text-electric-indigo shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-dark-900 block">Email</span>
                <span className="text-slate-600">No support mailbox published yet</span>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Phone className="w-4 h-4 text-electric-indigo shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-dark-900 block">Hours</span>
                <span className="text-slate-600">Not published</span>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-electric-indigo shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-dark-900 block">Location</span>
                <span className="text-slate-600">India</span>
              </div>
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="md:col-span-2 rounded-3xl border border-black/10 bg-white/70 backdrop-blur-md p-7 shadow-editorial">
          {submitted ? (
            <div className="py-12 text-center space-y-3">
              <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto stroke-[2.5]" />
              <h3 className="text-lg font-black text-dark-900">Message not sent</h3>
              <p className="text-xs text-slate-600 max-w-xs mx-auto font-medium">
                This form is not connected to a mailbox yet, so nothing was sent or stored. Please use the guides and platform contacts for your dispute.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-dark-900 mb-1">Your Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="Aarav Sharma"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-black/10 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-dark-900 font-medium"
                />
              </div>

              <div>
                <label className="block font-bold text-dark-900 mb-1">Email Address</label>
                <input
                  type="email"
                  required
                  placeholder="aarav@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-black/10 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-dark-900 font-medium"
                />
              </div>

              <div>
                <label className="block font-bold text-dark-900 mb-1">Message / Case Inquiry</label>
                <textarea
                  rows={4}
                  required
                  placeholder="Describe your inquiry or case reference..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full p-3.5 rounded-xl border border-black/10 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-dark-900 font-medium"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-dark-900 hover:bg-slate-800 text-white font-black text-xs uppercase tracking-wider border border-black/10 shadow-editorial-sm transition-all flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4 text-electric-lime" /> Check sending status
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
