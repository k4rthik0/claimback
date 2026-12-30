'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/context/ToastContext';
import { Sparkles, Loader2 } from 'lucide-react';

export default function RegisterPage() {
  const router = useRouter();
  const { register, loginDemo } = useAuth();
  const { showToast } = useToast();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await register(email, password, name, phone);
      showToast('Account created successfully', 'success');
      router.push('/dashboard');
    } catch (err: any) {
      showToast(err.message || 'Registration failed', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-16 text-dark-900 space-y-6">
      <div className="text-center space-y-1">
        <span className="font-mono text-xs font-bold uppercase text-electric-indigo">NEW CLAIMANT</span>
        <h1 className="text-3xl font-black tracking-tight text-dark-900">Create an account</h1>
        <p className="text-xs text-slate-500">Organize and track your consumer dispute claims</p>
      </div>

      <div className="rounded-3xl border border-black/10 bg-white/70 backdrop-blur-md p-7 shadow-editorial space-y-4">
        <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
          <div>
            <label className="block font-bold text-dark-900 mb-1">Full Name</label>
            <input
              type="text"
              required
              placeholder="Aarav Sharma"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-black/10 text-xs sm:text-sm font-medium focus:outline-none focus:ring-2 focus:ring-dark-900"
            />
          </div>

          <div>
            <label className="block font-bold text-dark-900 mb-1">Email Address</label>
            <input
              type="email"
              required
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-black/10 text-xs sm:text-sm font-medium focus:outline-none focus:ring-2 focus:ring-dark-900"
            />
          </div>

          <div>
            <label className="block font-bold text-dark-900 mb-1">Mobile Number (For SMS Statutory Alerts)</label>
            <input
              type="tel"
              placeholder="+91 98765 43210"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-black/10 text-xs sm:text-sm font-mono focus:outline-none focus:ring-2 focus:ring-dark-900"
            />
          </div>

          <div>
            <label className="block font-bold text-dark-900 mb-1">Password</label>
            <input
              type="password"
              required
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-black/10 text-xs sm:text-sm font-medium focus:outline-none focus:ring-2 focus:ring-dark-900"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl bg-dark-900 hover:bg-slate-800 text-white font-black text-xs uppercase tracking-wider border border-black/10 shadow-editorial-sm transition-all flex items-center justify-center gap-1.5"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Create Account →'}
          </button>
        </form>

        <div className="relative pt-2">
          <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-200" /></div>
          <div className="relative flex justify-center text-[10px] uppercase font-mono font-bold text-slate-400">
            <span className="bg-white px-2">or</span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            loginDemo();
            router.push('/dashboard');
          }}
          className="w-full py-2.5 rounded-xl bg-electric-limeGlow hover:bg-electric-limeLight text-dark-900 font-bold text-xs border border-black/10 shadow-editorial-sm transition-all flex items-center justify-center gap-1.5"
        >
          <Sparkles className="w-4 h-4 text-dark-900" /> Continue with Demo Account
        </button>
      </div>

      <div className="text-center text-xs text-slate-600 font-medium">
        Already have an account?{' '}
        <Link href="/login" className="font-bold text-dark-900 hover:underline">
          Sign in
        </Link>
      </div>
    </div>
  );
}
