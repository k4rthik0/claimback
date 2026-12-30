'use client';

import React, { useState, useRef } from 'react';
import {
  Upload,
  FileText,
  Image as ImageIcon,
  CheckCircle2,
  X,
  Loader2,
  AlertCircle,
  FileCheck2,
  HelpCircle,
  Sparkles
} from 'lucide-react';
import { EvidenceCategory, ExtractedEntityData, ProvenanceState } from '@/lib/types';
import { useToast } from '@/context/ToastContext';

export interface UploadedFileItem {
  filename: string;
  file_size: number;
  file_type: string;
  mime_type: string;
  category: EvidenceCategory;
  ocr_text?: string;
  extracted_data?: ExtractedEntityData;
  status: 'processing' | 'verified' | 'needs_review' | 'duplicate';
  provenance: ProvenanceState;
}

interface UploadDropzoneProps {
  onFilesProcessed: (files: UploadedFileItem[]) => void;
  caseId?: string;
  existingFiles?: UploadedFileItem[];
}

export default function UploadDropzone({ onFilesProcessed, caseId, existingFiles = [] }: UploadDropzoneProps) {
  const [files, setFiles] = useState<UploadedFileItem[]>(existingFiles);
  const [isDragging, setIsDragging] = useState(false);
  const [processing, setProcessing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { showToast } = useToast();

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      await processFiles(Array.from(e.dataTransfer.files));
    }
  };

  const handleFileInputChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      await processFiles(Array.from(e.target.files));
    }
  };

  const processFiles = async (newFiles: File[]) => {
    setProcessing(true);

    const processedList: UploadedFileItem[] = [...files];

    for (const file of newFiles) {
      // Check file size (max 15MB)
      if (file.size > 15 * 1024 * 1024) {
        showToast(`File ${file.name} exceeds 15MB size limit`, 'error');
        continue;
      }

      // Check duplicates
      const isDuplicate = processedList.some(p => p.filename === file.name && p.file_size === file.size);

      const ext = file.name.split('.').pop()?.toLowerCase() || 'pdf';
      let category: EvidenceCategory = 'invoice';
      const nameLower = file.name.toLowerCase();

      if (nameLower.includes('payment') || nameLower.includes('gpay') || nameLower.includes('phonepe') || nameLower.includes('upi') || nameLower.includes('bank')) {
        category = 'payment_receipt';
      } else if (nameLower.includes('pickup') || nameLower.includes('return') || nameLower.includes('awb')) {
        category = 'return_slip';
      } else if (nameLower.includes('chat') || nameLower.includes('support') || nameLower.includes('transcript')) {
        category = 'chat_transcript';
      } else if (nameLower.includes('photo') || nameLower.includes('damage') || nameLower.includes('box') || nameLower.includes('unboxing')) {
        category = 'product_photo';
      } else if (nameLower.includes('delivery') || nameLower.includes('courier')) {
        category = 'delivery_proof';
      }

      // Simulated OCR / entity extraction
      const extracted: ExtractedEntityData = {
        confidence_score: 95,
        provenance: 'verified'
      };

      if (category === 'payment_receipt') {
        extracted.amount = 4999;
        extracted.tracking_id = 'UTR: 622419284102';
      } else if (category === 'invoice') {
        extracted.order_id = '403-9182741-2918401';
        extracted.amount = 4999;
        extracted.merchant = 'Appario Retail Pvt Ltd';
      }

      const item: UploadedFileItem = {
        filename: file.name,
        file_size: file.size,
        file_type: ext,
        mime_type: file.type || 'application/octet-stream',
        category,
        extracted_data: extracted,
        status: isDuplicate ? 'duplicate' : 'verified',
        provenance: 'verified'
      };

      processedList.push(item);
    }

    setFiles(processedList);
    onFilesProcessed(processedList);
    setProcessing(false);
  };

  const handleRemoveFile = (index: number) => {
    const updated = files.filter((_, i) => i !== index);
    setFiles(updated);
    onFilesProcessed(updated);
  };

  const relevantCount = files.filter(f => f.status === 'verified').length;
  const duplicateCount = files.filter(f => f.status === 'duplicate').length;

  return (
    <div className="space-y-4 text-dark-900">
      {/* Evidence Inbox Hero Box */}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className={`rounded-3xl border-2 border-dashed p-8 text-center cursor-pointer transition-all ${
          isDragging
            ? 'border-dark-900 bg-electric-limeGlow/60 scale-[1.01]'
            : 'border-dark-900 bg-slate-50 hover:bg-slate-100/80 shadow-editorial'
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept=".pdf,.png,.jpg,.jpeg,.webp"
          onChange={handleFileInputChange}
          className="hidden"
        />

        <div className="max-w-md mx-auto space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-white/70 backdrop-blur-md border border-black/10 flex items-center justify-center mx-auto text-dark-900 shadow-editorial-sm">
            {processing ? (
              <Loader2 className="w-6 h-6 animate-spin text-dark-900" />
            ) : (
              <Upload className="w-6 h-6 text-dark-900" />
            )}
          </div>

          <div className="space-y-1">
            <h3 className="font-black text-dark-900 text-lg">
              DROP EVERYTHING HERE
            </h3>
            <p className="text-xs text-slate-600 font-medium leading-relaxed">
              Invoices, UPI screenshots, support chats, courier slips, or unboxing photos.
            </p>
          </div>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-slate-300 text-[11px] font-mono font-bold text-slate-600">
            <span>PDF, PNG, JPG, WEBP (Max 15MB)</span>
          </div>
        </div>
      </div>

      {/* Files Status Summary Bar */}
      {files.length > 0 && (
        <div className="p-4 rounded-2xl bg-white/70 backdrop-blur-md border border-black/10 shadow-editorial-sm space-y-3 text-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-slate-100">
            <span className="font-black text-dark-900 uppercase tracking-wider text-xs">
              FILES RECEIVED // {files.length} ITEMS
            </span>
            <div className="flex items-center gap-2 font-mono text-[11px]">
              <span className="text-emerald-800 font-bold px-2 py-0.5 rounded bg-emerald-50 border border-emerald-300">
                {relevantCount} Processed
              </span>
              {duplicateCount > 0 && (
                <span className="text-amber-800 font-bold px-2 py-0.5 rounded bg-amber-50 border border-amber-300">
                  {duplicateCount} Duplicates
                </span>
              )}
            </div>
          </div>

          {/* List of Files */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {files.map((file, idx) => (
              <div
                key={idx}
                className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-2"
              >
                <div className="flex items-center gap-2 truncate">
                  <FileText className="w-4 h-4 text-dark-900 shrink-0" />
                  <div className="truncate">
                    <div className="font-bold text-dark-900 text-xs truncate">{file.filename}</div>
                    <div className="text-[10px] text-slate-500 font-mono capitalize">
                      {file.category.replace(/_/g, ' ')} • {(file.file_size / 1024).toFixed(1)} KB
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-950 border border-emerald-500 flex items-center gap-0.5">
                    <CheckCircle2 className="w-3 h-3 text-emerald-600 stroke-[2.5]" /> Verified
                  </span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleRemoveFile(idx);
                    }}
                    className="p-1 text-slate-400 hover:text-rose-600 rounded"
                    title="Remove file"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
