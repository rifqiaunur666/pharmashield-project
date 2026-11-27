/**
 * src/components/AIScanResult.jsx
 * MedikaGuard ID — AI Vision Scanner Result Card (Clinical Clean Standard).
 */
'use client';

import React, { useEffect, useRef } from 'react';
import {
  CheckCircle2,
  AlertCircle,
  AlertTriangle,
  Search,
  Settings,
  FileText,
  MessageSquare,
  ShieldAlert,
  Info,
} from 'lucide-react';
import { StatusPill } from '@/components/ui';

export default function AIScanResult({ result, onAskQuestion }) {
  const cardRef = useRef(null);

  useEffect(() => {
    if (result && cardRef.current) {
      cardRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [result]);

  if (!result) return null;

  if (result.detection_status === 'FAILED') {
    return (
      <div
        className="animate-fade-in rounded-lg border border-dashed border-[var(--border-hairline)] bg-[var(--surface-card)] p-6 text-center space-y-3"
        ref={cardRef}
      >
        <Search size={32} strokeWidth={1.5} className="mx-auto text-[var(--text-muted)]" />
        <h3 className="font-bold text-[var(--text-primary)] text-sm">Deteksi Tidak Berhasil</h3>
        <p className="text-xs text-[var(--text-secondary)] max-w-sm mx-auto leading-relaxed">
          {result.error_message || 'Nama sediaan tidak terdeteksi jelas. Harap ambil foto ulang dengan memperlihatkan label etiket secara fokus.'}
        </p>
      </div>
    );
  }

  const d = result.data || {};
  const statusColor = d.status_color || 'Kuning';

  const statusType =
    statusColor === 'Hijau' ? 'safe' : statusColor === 'Merah' ? 'risk' : 'caution';

  return (
    <article
      ref={cardRef}
      className="rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-card)] overflow-hidden shadow-xs animate-fade-in text-xs"
    >
      <div className="p-4 sm:p-5 border-b border-[var(--border-hairline)] flex items-center justify-between gap-3">
        <div>
          <StatusPill status={statusType} label={d.status_label || statusColor} size="sm" />
          <h3 className="text-base sm:text-lg font-bold text-[var(--text-primary)] mt-1">
            {d.drug_name || 'Sediaan Obat'}
          </h3>
          <p className="text-xs text-[var(--text-muted)] font-mono">
            {d.generic_name || d.drug_name} • {d.bpom_class || 'Golongan Resmi'}
          </p>
        </div>
      </div>

      <div className="p-4 sm:p-5 space-y-4">
        <div className="space-y-1">
          <div className="flex items-center gap-1.5 font-semibold text-[var(--text-primary)] uppercase text-[10px]">
            <FileText size={13} strokeWidth={1.75} className="text-[var(--brand-clinical)]" />
            <span>Deskripsi Sediaan</span>
          </div>
          <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
            {d.description}
          </p>
        </div>

        {/* BPOM Details Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3.5 rounded-md bg-[var(--surface-subtle)] border border-[var(--border-hairline)]">
          <div>
            <span className="text-[10px] uppercase font-semibold text-[var(--text-muted)]">No. Registrasi BPOM</span>
            <p className="font-mono font-medium text-[var(--text-primary)] mt-0.5">
              {result.nomor_registrasi_bpom || d.bpom_registration || 'Terdaftar Resmi BPOM'}
            </p>
          </div>
          <div>
            <span className="text-[10px] uppercase font-semibold text-[var(--text-muted)]">Status Registrasi</span>
            <p className="font-medium text-[var(--status-safe)] mt-0.5">
              {result.status_registrasi || d.bpom_status || 'Terverifikasi BPOM'}
            </p>
          </div>
          <div>
            <span className="text-[10px] uppercase font-semibold text-[var(--text-muted)]">Kekuatan Dosis</span>
            <p className="font-mono text-[var(--text-primary)] mt-0.5">{result.kekuatan_dosis || d.dosage_strength || '-'}</p>
          </div>
          <div>
            <span className="text-[10px] uppercase font-semibold text-[var(--text-muted)]">Bentuk Sediaan</span>
            <p className="text-[var(--text-primary)] mt-0.5">{result.bentuk_sediaan || d.dosage_form || '-'}</p>
          </div>
        </div>

        {/* Warnings */}
        {(d.quick_warning || result.peringatan_keselamatan) && (
          <div className="p-3 rounded-md border border-[var(--status-caution-border)] bg-[var(--status-caution-bg)] text-xs text-[var(--status-caution)] space-y-1">
            <div className="flex items-center gap-1.5 font-semibold">
              <AlertTriangle size={14} strokeWidth={2} />
              <span>Peringatan Keselamatan:</span>
            </div>
            <p className="leading-relaxed">{result.peringatan_keselamatan || d.quick_warning}</p>
          </div>
        )}

        {statusType === 'risk' && (
          <div className="p-3 rounded-md border border-[var(--status-risk-border)] bg-[var(--status-risk-bg)] text-xs text-[var(--status-risk)] space-y-1">
            <div className="flex items-center gap-1.5 font-semibold">
              <ShieldAlert size={14} strokeWidth={2} />
              <span>Peringatan Keras (Obat Keras):</span>
            </div>
            <p className="leading-relaxed">
              Sediaan ini termasuk kategori Obat Keras / Wajib Resep Dokter. Jangan mengonsumsi obat ini tanpa arahan dokter atau apoteker.
            </p>
          </div>
        )}

        {/* Suggested Questions */}
        {d.suggested_questions?.length > 0 && onAskQuestion && (
          <div className="space-y-2 pt-2 border-t border-[var(--border-hairline)]">
            <div className="flex items-center gap-1.5 font-semibold text-[var(--text-primary)] uppercase text-[10px]">
              <MessageSquare size={13} strokeWidth={1.75} className="text-[var(--brand-clinical)]" />
              <span>Konsultasikan Pertanyaan Lanjutan:</span>
            </div>
            <div className="flex flex-col gap-1.5">
              {d.suggested_questions.map((q, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => onAskQuestion(q)}
                  className="text-left p-2 rounded border border-[var(--border-hairline)] bg-[var(--surface-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--brand-clinical)] transition-colors text-xs"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Disclaimer */}
        <div className="pt-2 border-t border-[var(--border-hairline)] flex items-start gap-1.5 text-[11px] text-[var(--text-muted)]">
          <Info size={13} strokeWidth={1.75} className="shrink-0 mt-0.5 text-[var(--brand-clinical)]" />
          <p>
            Informasi edukatif berbasis rujukan BPOM &amp; DOEN Indonesia. Konsultasikan dengan tenaga kesehatan untuk evaluasi medis langsung.
          </p>
        </div>
      </div>
    </article>
  );
}
