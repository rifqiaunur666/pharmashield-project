/**
 * src/components/ConfidenceScorePanel.jsx
 * MedikaGuard ID — Clinical Confidence Score & Evidence Panel.
 */
'use client';

import React, { useState, useMemo } from 'react';
import {
  Cpu,
  CheckCircle2,
  AlertTriangle,
  AlertCircle,
  Info,
  ChevronDown,
  BarChart2,
  Camera,
  Activity,
} from 'lucide-react';
import { analyzeConfidence } from '@/lib/aiConfidenceAnalysis';

function FactorBar({ factor }) {
  const pct = Math.max(0, Math.min(100, factor.score));
  const barCol =
    factor.status === 'ok'
      ? 'bg-[var(--status-safe)]'
      : factor.status === 'warn'
      ? 'bg-[var(--status-caution)]'
      : 'bg-[var(--status-risk)]';

  const labelCol =
    factor.status === 'ok'
      ? 'text-[var(--status-safe)]'
      : factor.status === 'warn'
      ? 'text-[var(--status-caution)]'
      : 'text-[var(--status-risk)]';

  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between text-xs">
        <span className="text-[var(--text-secondary)] font-medium">
          {factor.label}
        </span>
        <span className={`font-mono font-semibold tabular-nums ${labelCol}`}>{pct}%</span>
      </div>

      <div className="h-1.5 rounded-full bg-[var(--surface-subtle)] border border-[var(--border-hairline)] overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-500 ease-out ${barCol}`}
          style={{ width: `${pct}%` }}
        />
      </div>

      <p className="text-[10px] text-[var(--text-muted)] leading-tight">{factor.detail}</p>
    </div>
  );
}

function ReasoningBullet({ text }) {
  // Strip emojis if present in string
  const cleanText = text.replace(/^[\uD83C-\uDBFF\uDC00-\uDFFF\u2600-\u27BF✅⚠️🔴🚨💡📸📊]+\s*/, '');
  const isOk = text.includes('Terverifikasi') || text.includes('Aman') || text.includes('valid');
  const isWarn = text.includes('Perhatian') || text.includes('Sebagian') || text.includes('manual');
  const isFail = text.includes('Bawah') || text.includes('Konflik') || text.includes('Gagal');

  const IconComp = isFail ? AlertTriangle : isWarn ? AlertCircle : CheckCircle2;
  const iconColor = isFail
    ? 'text-[var(--status-risk)]'
    : isWarn
    ? 'text-[var(--status-caution)]'
    : 'text-[var(--status-safe)]';

  return (
    <li className="flex items-start gap-2 text-xs leading-relaxed text-[var(--text-secondary)]">
      <IconComp size={14} strokeWidth={2} className={`shrink-0 mt-0.5 ${iconColor}`} />
      <span>{cleanText}</span>
    </li>
  );
}

function ConfidenceRing({ pct, tier }) {
  const radius = 34;
  const circ = 2 * Math.PI * radius;
  const dashOffset = circ - (pct / 100) * circ;

  const strokeColor =
    tier.id === 'high'
      ? 'stroke-[var(--status-safe)]'
      : tier.id === 'medium'
      ? 'stroke-[var(--status-caution)]'
      : 'stroke-[var(--status-risk)]';

  return (
    <div className="relative flex items-center justify-center w-20 h-20 sm:w-24 sm:h-24 shrink-0">
      <svg className="w-full h-full -rotate-90" viewBox="0 0 80 80">
        <circle
          cx="40"
          cy="40"
          r={radius}
          strokeWidth="6"
          className="stroke-[var(--border-hairline)]"
          fill="transparent"
        />
        <circle
          cx="40"
          cy="40"
          r={radius}
          strokeWidth="6"
          strokeDasharray={circ}
          strokeDashoffset={dashOffset}
          strokeLinecap="round"
          fill="transparent"
          className={`transition-all duration-700 ease-out ${strokeColor}`}
        />
      </svg>

      <div className="absolute inset-0 flex flex-col items-center justify-center text-center leading-none">
        <span className="text-[9px] uppercase tracking-wider text-[var(--text-muted)] font-semibold">
          Skor
        </span>
        <span className="text-lg sm:text-xl font-bold font-mono tabular-nums text-[var(--text-primary)] my-0.5">
          {pct}%
        </span>
        <span className="text-[9px] font-mono text-[var(--text-muted)]">{tier.label}</span>
      </div>
    </div>
  );
}

export default function ConfidenceScorePanel({ result }) {
  const [detailOpen, setDetailOpen] = useState(false);
  const [summaryOpen, setSummaryOpen] = useState(true);

  const analysis = useMemo(() => analyzeConfidence(result), [result]);
  const { tier, pct, factors, reasoning } = analysis;
  const showRetake = pct < 70;

  return (
    <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-card)] overflow-hidden">
      {/* ── Header ── */}
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-[var(--border-hairline)] bg-[var(--surface-subtle)] text-xs">
        <div className="flex items-center gap-1.5 font-semibold text-[var(--text-primary)]">
          <Activity size={14} strokeWidth={2} className="text-[var(--brand-clinical)]" />
          <span>Derajat Keyakinan Pencocokan (Confidence Metric)</span>
        </div>
        <span className="font-mono text-[11px] text-[var(--text-muted)]">
          Standar Minimum: 80%
        </span>
      </div>

      {/* ── Score Body ── */}
      <div className="p-4 sm:p-5 flex flex-col sm:flex-row items-center sm:items-start gap-5">
        <ConfidenceRing pct={pct} tier={tier} />

        <div className="flex-1 min-w-0 space-y-2 text-center sm:text-left">
          <div>
            <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              Evaluasi Presisi Teks &amp; Data
            </span>
            <div className="flex items-baseline justify-center sm:justify-start gap-2 mt-0.5">
              <span className="text-xl sm:text-2xl font-bold font-mono tabular-nums text-[var(--text-primary)]">
                {pct}% Indeks Kesesuaian
              </span>
            </div>
            <p className="text-xs text-[var(--text-secondary)] mt-1">
              {pct >= 85
                ? 'Terverifikasi akurat (≥85%) — Data kemasan sesuai dengan direktori DOEN & BPOM.'
                : pct >= 60
                ? 'Konfirmasi sebagian (60–84%) — Disarankan verifikasi fisik nomor registrasi pada etiket.'
                : 'Di bawah ambang batas (<60%) — Foto ulang diperlukan untuk mencegah kesalahan interpretasi.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 pt-1">
            <button
              type="button"
              onClick={() => setSummaryOpen(!summaryOpen)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-medium border border-[var(--border-hairline)] bg-[var(--surface-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
            >
              <Cpu size={13} strokeWidth={1.75} />
              <span>{summaryOpen ? 'Sembunyikan Rincian' : 'Lihat Rincian Inferensi'}</span>
              <ChevronDown
                size={13}
                strokeWidth={2}
                className={`transition-transform duration-200 ${summaryOpen ? 'rotate-180' : ''}`}
              />
            </button>
          </div>
        </div>
      </div>

      {/* ── Retake Warning if low score ── */}
      {showRetake && reasoning.retakeAdvice && (
        <div className="mx-4 mb-4 p-3 rounded-md border border-[var(--status-caution-border)] bg-[var(--status-caution-bg)] flex items-start gap-2.5 text-xs text-[var(--status-caution)]">
          <Camera size={16} strokeWidth={1.75} className="shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold">Saran Pengambilan Foto Ulang</p>
            <p className="text-[11px] mt-0.5 leading-relaxed">
              {reasoning.retakeAdvice.replace(/^[📸⚠️💡].+?:\s*/, '')}
            </p>
          </div>
        </div>
      )}

      {/* ── Summary & Breakdown ── */}
      {summaryOpen && (
        <div className="mx-4 mb-4 p-4 rounded-md border border-[var(--border-hairline)] bg-[var(--surface-subtle)] space-y-3">
          <p className="text-xs font-medium text-[var(--text-primary)] leading-relaxed">
            {reasoning.headline?.replace(/^[🤖✅⚠️🔴].+?:\s*/, '')}
          </p>

          <ul className="space-y-2">
            {reasoning.bullets.map((b, i) => (
              <ReasoningBullet key={i} text={b} />
            ))}
          </ul>

          <div className="pt-2 border-t border-[var(--border-hairline)]">
            <button
              type="button"
              onClick={() => setDetailOpen(!detailOpen)}
              className="w-full flex items-center justify-between text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            >
              <span className="flex items-center gap-1.5">
                <BarChart2 size={13} strokeWidth={1.75} />
                <span>Rincian Faktor Penilaian Komputasi</span>
              </span>
              <ChevronDown
                size={13}
                strokeWidth={2}
                className={`transition-transform duration-200 ${detailOpen ? 'rotate-180' : ''}`}
              />
            </button>

            {detailOpen && (
              <div className="mt-3 space-y-3 pt-2">
                {factors.map((f, i) => (
                  <FactorBar key={i} factor={f} />
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
