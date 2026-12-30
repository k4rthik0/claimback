'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import UploadDropzone, { UploadedFileItem } from '@/components/UploadDropzone';
import { PLATFORMS_DATA } from '@/lib/platforms-data';
import { IssueType } from '@/lib/types';
import { ArrowRight, ArrowLeft, CheckCircle2, ShieldCheck, Loader2, Check, Sparkles } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/context/ToastContext';

export default function StartCasePage() {
  const router = useRouter();
  const { user, refreshUser } = useAuth();
  const { showToast } = useToast();

  const [step, setStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [submitProgress, setSubmitProgress] = useState(0);

  // Form State
  const [issueType, setIssueType] = useState<IssueType>('refund_pending');
  const [platformId, setPlatformId] = useState('plat_amazon_in');
  const [customPlatform, setCustomPlatform] = useState('');
  const [description, setDescription] = useState('');
  const [claimAmount, setClaimAmount] = useState<string>('4999');
  const [purchaseDate, setPurchaseDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [orderId, setOrderId] = useState<string>('');
  const [actualDeliveryDate, setActualDeliveryDate] = useState<string>('');
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFileItem[]>([]);
  const [userEmail, setUserEmail] = useState('');
  const [userName, setUserName] = useState('');

  const issueOptions: { type: IssueType; label: string; icon: string; desc: string }[] = [
    { type: 'refund_pending', label: 'Refund not received', icon: '01', desc: 'Item returned/canceled, refund not credited to bank/UPI' },
    { type: 'wrong_product', label: 'Wrong product delivered', icon: '02', desc: 'Received different item, color, size, or model' },
    { type: 'damaged_product', label: 'Damaged product', icon: '03', desc: 'Item arrived broken, crushed, or packaging seal damaged' },
    { type: 'missing_items', label: 'Missing items in parcel', icon: '04', desc: 'One or more items missing from delivery bag' },
    { type: 'return_rejected', label: 'Return rejected at doorstep', icon: '05', desc: 'Pickup agent or seller refused legitimate return' },
    { type: 'product_not_delivered', label: 'Product never arrived', icon: '06', desc: 'Marked delivered via fake OTP without actual handover' },
    { type: 'warranty_issue', label: 'Warranty defect denied', icon: '07', desc: 'Service center refusing warranty inspection/repair' },
    { type: 'subscription_issue', label: 'Unauthorized auto-debit', icon: '08', desc: 'Unexpected recurring charge or renewal without consent' },
    { type: 'other', label: 'Other consumer dispute', icon: '09', desc: 'General deficiency in service or overcharge' }
  ];

  const handleFilesProcessed = (files: UploadedFileItem[]) => {
    setUploadedFiles(files);
    // Autofill metadata from OCR if empty
    if (files.length > 0 && files[0].extracted_data) {
      const data = files[0].extracted_data;
      if (data.order_id && !orderId) setOrderId(data.order_id);
      if (data.amount && (!claimAmount || claimAmount === '4999')) setClaimAmount(data.amount.toString());
      if (data.purchase_date && !purchaseDate) setPurchaseDate(data.purchase_date);
    }
  };

  const selectedPlatformObj = PLATFORMS_DATA.find(p => p.id === platformId);
  const platformName = platformId === 'plat_other' ? (customPlatform || 'Other Merchant') : (selectedPlatformObj?.name || 'Amazon India');

  const handleSubmit = async () => {
    if (!orderId || !claimAmount || !description) {
      showToast('Please fill in all required case fields', 'error');
      return;
    }

    setSubmitting(true);
    setSubmitProgress(1); // Reading documents

    setTimeout(() => setSubmitProgress(2), 500); // Extracting order details & Bank UTR
    setTimeout(() => setSubmitProgress(3), 1000); // Structuring Case Brief & timeline
    setTimeout(() => setSubmitProgress(4), 1500); // Generating Rule 5(3) draft

    try {
      const payload = {
        issue_type: issueType,
        platform_id: platformId,
        platform_name: platformName,
        description,
        claim_amount: parseFloat(claimAmount) || 0,
        currency: 'INR',
        purchase_date: purchaseDate,
        order_id: orderId,
        actual_delivery_date: actualDeliveryDate || undefined,
        uploaded_evidence: uploadedFiles.map(f => ({
          filename: f.filename,
          original_name: f.filename,
          file_size: f.file_size,
          file_type: f.file_type,
          mime_type: f.mime_type,
          category: f.category,
          ocr_text: f.ocr_text,
          extracted_data: f.extracted_data
        })),
        user_email: user?.email || userEmail || 'consumer@disputiq.in',
        user_name: user?.name || userName || 'Consumer'
      };

      const res = await fetch('/api/cases', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (res.ok) {
        const data = await res.json();
        await refreshUser();
        setTimeout(() => {
          showToast('Case organized successfully', 'success');
          router.push(`/cases/${data.case_id}`);
        }, 1800);
      } else {
        const err = await res.json();
        showToast(err.error || 'Failed to create case', 'error');
        setSubmitting(false);
      }
    } catch (e: any) {
      showToast(e.message || 'Network error', 'error');
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 sm:py-14 text-dark-900">
      {/* Submitting Loading Overlay */}
      {submitting ? (
        <div className="rounded-3xl border border-black/10 bg-white/70 backdrop-blur-md p-8 sm:p-12 text-center space-y-6 shadow-editorial-lg max-w-md mx-auto my-8">
          <div className="w-14 h-14 rounded-2xl bg-dark-900 text-white flex items-center justify-center mx-auto shadow-editorial-sm">
            <Loader2 className="w-7 h-7 animate-spin text-electric-lime" />
          </div>

          <div className="space-y-1">
            <h3 className="font-black text-xl text-dark-900">Structuring Your Case</h3>
            <p className="text-xs text-slate-600 font-medium">Transforming your documents into an audit-ready dossier...</p>
          </div>

          <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 text-left text-xs space-y-3 font-medium">
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4 text-emerald-600 stroke-[3] shrink-0" />
              <span className="text-dark-900 font-bold">Reading received files</span>
            </div>
            <div className="flex items-center gap-2">
              {submitProgress >= 2 ? (
                <Check className="w-4 h-4 text-emerald-600 stroke-[3] shrink-0" />
              ) : (
                <span className="w-4 h-4 rounded-full border border-slate-300 inline-block shrink-0" />
              )}
              <span className="text-dark-900 font-bold">Extracting order identifiers & Bank UTR</span>
            </div>
            <div className="flex items-center gap-2">
              {submitProgress >= 3 ? (
                <Check className="w-4 h-4 text-emerald-600 stroke-[3] shrink-0" />
              ) : (
                <span className="w-4 h-4 rounded-full border border-slate-300 inline-block shrink-0" />
              )}
              <span className="text-dark-900 font-bold">Synthesizing Case Brief & Timeline</span>
            </div>
            <div className="flex items-center gap-2">
              {submitProgress >= 4 ? (
                <Check className="w-4 h-4 text-emerald-600 stroke-[3] shrink-0" />
              ) : (
                <span className="w-4 h-4 rounded-full border border-slate-300 inline-block shrink-0" />
              )}
              <span className="text-dark-900 font-bold">Generating statutory escalation notice</span>
            </div>
          </div>
        </div>
      ) : (
        <>
          {/* Step Progress Bar */}
          <div className="mb-8">
            <div className="flex items-center justify-between text-xs font-mono font-bold text-dark-900 mb-2">
              <span>STEP 0{step} OF 05</span>
              <span>
                {step === 1 ? 'What Went Wrong?' : step === 2 ? 'Which Platform?' : step === 3 ? 'Describe What Happened' : step === 4 ? 'Dispute Particulars' : 'Evidence Inbox'}
              </span>
            </div>
            <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden border border-dark-900/20">
              <div
                className="bg-dark-900 h-full transition-all duration-300"
                style={{ width: `${(step / 5) * 100}%` }}
              />
            </div>
          </div>

          {/* STEP 1: What went wrong? */}
          {step === 1 && (
            <div className="space-y-6">
              <div>
                <span className="font-mono text-xs font-bold text-electric-indigo uppercase tracking-wider">
                  CASE INTAKE // 01
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-dark-900 tracking-tight mt-1">
                  What went wrong with your purchase?
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 mt-1 font-medium">
                  Select the issue that best describes what took place, or choose other if you aren&apos;t sure.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {issueOptions.map((opt) => (
                  <button
                    key={opt.type}
                    type="button"
                    onClick={() => setIssueType(opt.type)}
                    className={`p-4 rounded-2xl border-2 text-left transition-all flex items-start gap-3.5 ${
                      issueType === opt.type
                        ? 'border-dark-900 bg-electric-limeGlow/60 shadow-editorial'
                        : 'border-slate-300 hover:border-dark-900 bg-white/70 backdrop-blur-md shadow-xs'
                    }`}
                  >
                    <span className="text-2xl shrink-0">{opt.icon}</span>
                    <div>
                      <div className="font-bold text-dark-900 text-xs sm:text-sm">{opt.label}</div>
                      <p className="text-[11px] text-slate-600 mt-0.5 leading-relaxed font-medium">{opt.desc}</p>
                    </div>
                  </button>
                ))}
              </div>

              <div className="pt-4 flex justify-end">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="px-6 py-3 rounded-xl bg-dark-900 hover:bg-slate-800 text-white font-black text-xs sm:text-sm uppercase tracking-wider border border-black/10 shadow-editorial hover:-translate-y-0.5 transition-all flex items-center gap-2"
                >
                  Continue <ArrowRight className="w-4 h-4 text-electric-lime" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: Which platform? */}
          {step === 2 && (
            <div className="space-y-6">
              <div>
                <span className="font-mono text-xs font-bold text-electric-indigo uppercase tracking-wider">
                  CASE INTAKE // 02
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-dark-900 tracking-tight mt-1">
                  Which company or platform is this dispute with?
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 mt-1 font-medium">
                  We have verified escalation contacts for major Indian e-commerce and quick commerce platforms.
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {PLATFORMS_DATA.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setPlatformId(p.id)}
                    className={`p-4 rounded-2xl border-2 text-center transition-all space-y-1.5 ${
                      platformId === p.id
                        ? 'border-dark-900 bg-electric-limeGlow/60 shadow-editorial'
                        : 'border-slate-300 hover:border-dark-900 bg-white/70 backdrop-blur-md shadow-xs'
                    }`}
                  >
                    <div className="text-3xl">{p.logo}</div>
                    <div className="font-bold text-dark-900 text-xs">{p.name}</div>
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => setPlatformId('plat_other')}
                  className={`p-4 rounded-2xl border-2 text-center transition-all space-y-1.5 ${
                    platformId === 'plat_other'
                      ? 'border-dark-900 bg-electric-limeGlow/60 shadow-editorial'
                      : 'border-slate-300 hover:border-dark-900 bg-white/70 backdrop-blur-md shadow-xs'
                  }`}
                >
                  <div className="text-3xl">·</div>
                  <div className="font-bold text-dark-900 text-xs">Other Merchant</div>
                </button>
              </div>

              {platformId === 'plat_other' && (
                <div className="p-4 rounded-2xl bg-slate-50 border border-black/10">
                  <label className="block text-xs font-bold text-dark-900 mb-1.5">Company / Merchant Name</label>
                  <input
                    type="text"
                    placeholder="e.g. Nykaa, Tata CLiQ, Ajio, Urban Company"
                    value={customPlatform}
                    onChange={(e) => setCustomPlatform(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-black/10 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-dark-900 bg-white"
                  />
                </div>
              )}

              <div className="pt-4 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="px-5 py-2.5 rounded-xl border border-black/10 text-dark-900 font-bold text-xs hover:bg-slate-50 flex items-center gap-1.5 shadow-editorial-sm"
                >
                  <ArrowLeft className="w-3.5 h-3.5" /> Back
                </button>
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="px-6 py-3 rounded-xl bg-dark-900 hover:bg-slate-800 text-white font-black text-xs sm:text-sm uppercase tracking-wider border border-black/10 shadow-editorial hover:-translate-y-0.5 transition-all flex items-center gap-2"
                >
                  Continue <ArrowRight className="w-4 h-4 text-electric-lime" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: Describe what happened */}
          {step === 3 && (
            <div className="space-y-6">
              <div>
                <span className="font-mono text-xs font-bold text-electric-indigo uppercase tracking-wider">
                  CASE INTAKE // 03
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-dark-900 tracking-tight mt-1">
                  Describe what happened
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 mt-1 font-medium">
                  Explain the problem in plain words. Include what was ordered, what was received, and what customer care said.
                </p>
              </div>

              <div className="space-y-2">
                <textarea
                  rows={6}
                  required
                  placeholder="e.g. I ordered Sony Wireless Headphones for ₹4,999 on 12 Aug. On 14 Aug, a wrong opened item was delivered. I requested a return immediately, and courier completed pickup on 15 Aug. Support promised my refund by 18 Aug, but money has still not been credited..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full p-4 rounded-2xl border border-black/10 text-xs sm:text-sm text-dark-900 focus:outline-none focus:ring-2 focus:ring-dark-900 bg-white/70 backdrop-blur-md leading-relaxed font-medium"
                />
                <div className="flex items-center justify-between text-[11px] font-mono text-slate-500 px-1">
                  <span>Include relevant dates and amounts if known.</span>
                  <span>{description.length} characters</span>
                </div>
              </div>

              <div className="pt-4 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="px-5 py-2.5 rounded-xl border border-black/10 text-dark-900 font-bold text-xs hover:bg-slate-50 flex items-center gap-1.5 shadow-editorial-sm"
                >
                  <ArrowLeft className="w-3.5 h-3.5" /> Back
                </button>
                <button
                  type="button"
                  disabled={!description.trim()}
                  onClick={() => setStep(4)}
                  className="px-6 py-3 rounded-xl bg-dark-900 hover:bg-slate-800 disabled:bg-slate-300 text-white font-black text-xs sm:text-sm uppercase tracking-wider border border-black/10 shadow-editorial hover:-translate-y-0.5 transition-all flex items-center gap-2"
                >
                  Continue <ArrowRight className="w-4 h-4 text-electric-lime" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 4: Dispute Particulars */}
          {step === 4 && (
            <div className="space-y-6">
              <div>
                <span className="font-mono text-xs font-bold text-electric-indigo uppercase tracking-wider">
                  CASE INTAKE // 04
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-dark-900 tracking-tight mt-1">
                  Dispute Particulars
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 mt-1 font-medium">
                  Provide order identifiers and transaction amounts to substantiate your case.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-white/70 backdrop-blur-md p-6 rounded-2xl border border-black/10 shadow-editorial text-xs">
                <div>
                  <label className="block font-bold text-dark-900 mb-1">Order ID / Reference Number *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 403-9182741-2918401"
                    value={orderId}
                    onChange={(e) => setOrderId(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl border border-black/10 text-xs sm:text-sm font-mono focus:outline-none focus:ring-2 focus:ring-dark-900"
                  />
                </div>

                <div>
                  <label className="block font-bold text-dark-900 mb-1">Disputed Amount (₹) *</label>
                  <input
                    type="number"
                    required
                    placeholder="4999"
                    value={claimAmount}
                    onChange={(e) => setClaimAmount(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl border border-black/10 text-xs sm:text-sm font-mono focus:outline-none focus:ring-2 focus:ring-dark-900"
                  />
                </div>

                <div>
                  <label className="block font-bold text-dark-900 mb-1">Purchase / Transaction Date *</label>
                  <input
                    type="date"
                    required
                    value={purchaseDate}
                    onChange={(e) => setPurchaseDate(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl border border-black/10 text-xs sm:text-sm font-mono focus:outline-none focus:ring-2 focus:ring-dark-900"
                  />
                </div>

                <div>
                  <label className="block font-bold text-dark-900 mb-1">Delivery / Pickup Date</label>
                  <input
                    type="date"
                    value={actualDeliveryDate}
                    onChange={(e) => setActualDeliveryDate(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl border border-black/10 text-xs sm:text-sm font-mono focus:outline-none focus:ring-2 focus:ring-dark-900"
                  />
                </div>

                {!user && (
                  <>
                    <div>
                      <label className="block font-bold text-dark-900 mb-1">Your Full Name</label>
                      <input
                        type="text"
                        placeholder="Aarav Sharma"
                        value={userName}
                        onChange={(e) => setUserName(e.target.value)}
                        className="w-full px-3.5 py-2 rounded-xl border border-black/10 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-dark-900"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-dark-900 mb-1">Your Email</label>
                      <input
                        type="email"
                        placeholder="name@example.com"
                        value={userEmail}
                        onChange={(e) => setUserEmail(e.target.value)}
                        className="w-full px-3.5 py-2 rounded-xl border border-black/10 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-dark-900"
                      />
                    </div>
                  </>
                )}
              </div>

              <div className="pt-4 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="px-5 py-2.5 rounded-xl border border-black/10 text-dark-900 font-bold text-xs hover:bg-slate-50 flex items-center gap-1.5 shadow-editorial-sm"
                >
                  <ArrowLeft className="w-3.5 h-3.5" /> Back
                </button>
                <button
                  type="button"
                  disabled={!orderId || !claimAmount}
                  onClick={() => setStep(5)}
                  className="px-6 py-3 rounded-xl bg-dark-900 hover:bg-slate-800 disabled:bg-slate-300 text-white font-black text-xs sm:text-sm uppercase tracking-wider border border-black/10 shadow-editorial hover:-translate-y-0.5 transition-all flex items-center gap-2"
                >
                  Continue to Evidence <ArrowRight className="w-4 h-4 text-electric-lime" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 5: Evidence Inbox */}
          {step === 5 && (
            <div className="space-y-6">
              <div>
                <span className="font-mono text-xs font-bold text-electric-indigo uppercase tracking-wider">
                  CASE INTAKE // 05
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-dark-900 tracking-tight mt-1">
                  Evidence Inbox
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 mt-1 font-medium">
                  Drop your receipts, screenshots, invoices, and return slips. Disputiq will organize them.
                </p>
              </div>

              <UploadDropzone onFilesProcessed={handleFilesProcessed} />

              <div className="pt-4 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setStep(4)}
                  className="px-5 py-2.5 rounded-xl border border-black/10 text-dark-900 font-bold text-xs hover:bg-slate-50 flex items-center gap-1.5 shadow-editorial-sm"
                >
                  <ArrowLeft className="w-3.5 h-3.5" /> Back
                </button>
                <button
                  type="button"
                  disabled={submitting}
                  onClick={handleSubmit}
                  className="px-7 py-3.5 rounded-xl bg-dark-900 hover:bg-slate-800 text-white font-black text-xs sm:text-sm uppercase tracking-wider border border-black/10 shadow-editorial hover:-translate-y-0.5 transition-all flex items-center gap-2"
                >
                  Create Case File <CheckCircle2 className="w-4 h-4 text-electric-lime" />
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
