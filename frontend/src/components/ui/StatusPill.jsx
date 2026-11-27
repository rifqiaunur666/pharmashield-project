'use client';

import React from 'react';
import {
  CheckCircle2,
  AlertCircle,
  AlertTriangle,
  Info,
  MinusCircle,
} from 'lucide-react';

/**
 * StatusPill — Clinical Indicator Tag (Replaces emojis)
 *
 * @param {'safe' | 'caution' | 'risk' | 'info' | 'neutral'} status
 * @param {string} [label]
 * @param {boolean} [showIcon]
 * @param {'sm' | 'md'} [size]
 */
export default function StatusPill({
  status = 'neutral',
  label,
  showIcon = true,
  size = 'md',
  className = '',
}) {
  const configs = {
    safe: {
      defaultLabel: 'Aman Dikonsumsi',
      Icon: CheckCircle2,
      style:
        'bg-[var(--status-safe-bg)] text-[var(--status-safe)] border-[var(--status-safe-border)]',
    },
    caution: {
      defaultLabel: 'Perhatian Khusus',
      Icon: AlertCircle,
      style:
        'bg-[var(--status-caution-bg)] text-[var(--status-caution)] border-[var(--status-caution-border)]',
    },
    risk: {
      defaultLabel: 'Kontraindikasi / Bahaya',
      Icon: AlertTriangle,
      style:
        'bg-[var(--status-risk-bg)] text-[var(--status-risk)] border-[var(--status-risk-border)]',
    },
    info: {
      defaultLabel: 'Informasi Klinis',
      Icon: Info,
      style:
        'bg-teal-50 text-[var(--brand-clinical)] border-teal-200 dark:bg-teal-950/30 dark:border-teal-800 dark:text-teal-400',
    },
    neutral: {
      defaultLabel: 'Belum Teruji',
      Icon: MinusCircle,
      style:
        'bg-[var(--surface-subtle)] text-[var(--text-secondary)] border-[var(--border-hairline)]',
    },
  };

  // Map legacy colors if passed
  const normalizedStatus =
    status === 'green'
      ? 'safe'
      : status === 'yellow'
      ? 'caution'
      : status === 'red'
      ? 'risk'
      : status === 'gray'
      ? 'neutral'
      : configs[status]
      ? status
      : 'neutral';

  const current = configs[normalizedStatus];
  const IconComponent = current.Icon;
  const displayText = label || current.defaultLabel;

  const sizeClasses = {
    sm: 'text-[11px] px-2 py-0.5 gap-1',
    md: 'text-xs px-2.5 py-1 gap-1.5',
  };

  return (
    <span
      role="status"
      className={`inline-flex items-center font-medium rounded-full border border-solid select-none tracking-tight ${
        sizeClasses[size] || sizeClasses.md
      } ${current.style} ${className}`}
    >
      {showIcon && (
        <IconComponent
          size={size === 'sm' ? 12 : 14}
          strokeWidth={1.75}
          className="shrink-0"
          aria-hidden="true"
        />
      )}
      <span>{displayText}</span>
    </span>
  );
}
