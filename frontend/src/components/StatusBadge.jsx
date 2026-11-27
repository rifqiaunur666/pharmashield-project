/**
 * src/components/StatusBadge.jsx
 * MedikaGuard ID — 3-Level Safety Status Badge.
 */
import React from 'react';
import { CheckCircle2, AlertCircle, AlertTriangle } from 'lucide-react';

export const STATUS = {
  green: {
    label: 'Aman Dikonsumsi',
    shortLabel: 'Aman',
    fullLabel: 'Aman / Bebas Risiko',
    note: 'Sediaan terverifikasi aman digunakan sesuai petunjuk pemakaian dan indikasi.',
    className: 'bg-[var(--status-safe-bg)] text-[var(--status-safe)] border-[var(--status-safe-border)]',
    Icon: CheckCircle2,
  },
  yellow: {
    label: 'Perhatian Khusus',
    shortLabel: 'Perhatian',
    fullLabel: 'Peringatan / Perlu Evaluasi',
    note: 'Gunakan dengan hati-hati atau konfirmasikan dosis ke apoteker/dokter.',
    className: 'bg-[var(--status-caution-bg)] text-[var(--status-caution)] border-[var(--status-caution-border)]',
    Icon: AlertCircle,
  },
  red: {
    label: 'Kontraindikasi Ketat',
    shortLabel: 'Kontraindikasi',
    fullLabel: 'Bahaya / Interaksi Buruk',
    note: 'Kemasan tidak terbaca atau terdeteksi kontraindikasi risiko tinggi.',
    className: 'bg-[var(--status-risk-bg)] text-[var(--status-risk)] border-[var(--status-risk-border)]',
    Icon: AlertTriangle,
  },
};

export default function StatusBadge({ status, size = 'md' }) {
  if (!status || !STATUS[status]) {
    status = 'yellow';
  }

  const s = STATUS[status];
  const IconComp = s.Icon;
  const sizeClasses = size === 'sm' ? 'text-[11px] px-2 py-0.5 gap-1' : 'text-xs px-2.5 py-1 gap-1.5';

  return (
    <span
      role="status"
      className={`inline-flex items-center rounded-full font-medium border ${sizeClasses} ${s.className}`}
      aria-label={`Status Keamanan: ${s.label}`}
    >
      <IconComp size={size === 'sm' ? 12 : 14} strokeWidth={2} className="shrink-0" />
      <span>{s.label}</span>
    </span>
  );
}
