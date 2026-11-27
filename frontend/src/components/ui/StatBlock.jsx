'use client';

import React from 'react';

/**
 * StatBlock — Clinical Metric Card
 *
 * @param {string} label - Nama parameter klinis
 * @param {string | number} value - Nilai kuantitatif
 * @param {string} [unit] - Satuan atau penjelasan singkat
 * @param {string} [caption] - Catatan konteks data
 * @param {React.ReactNode} [icon] - Ikon Lucide seragam
 * @param {'default' | 'safe' | 'caution' | 'risk'} [intent]
 */
export default function StatBlock({
  label,
  value,
  unit,
  caption,
  icon,
  intent = 'default',
  className = '',
}) {
  const intentColors = {
    default: 'text-[var(--text-primary)]',
    safe: 'text-[var(--status-safe)]',
    caution: 'text-[var(--status-caution)]',
    risk: 'text-[var(--status-risk)]',
  };

  const isValueEmpty = value === null || value === undefined || value === '';

  return (
    <div
      className={`p-4 sm:p-5 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-card)] transition-colors duration-150 ${className}`}
    >
      <div className="flex items-start justify-between gap-3">
        <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
          {label}
        </p>
        {icon && (
          <div className="shrink-0 p-1.5 rounded-md bg-[var(--surface-subtle)] text-[var(--text-secondary)] border border-[var(--border-hairline)]">
            {icon}
          </div>
        )}
      </div>

      <div className="mt-2.5 flex items-baseline gap-1.5">
        <span
          className={`text-2xl sm:text-3xl font-bold font-mono tabular-nums tracking-tight ${
            intentColors[intent] || intentColors.default
          }`}
        >
          {isValueEmpty ? '—' : value}
        </span>
        {unit && !isValueEmpty && (
          <span className="text-xs font-medium text-[var(--text-secondary)]">
            {unit}
          </span>
        )}
      </div>

      {caption && (
        <p className="mt-2 text-xs text-[var(--text-muted)] line-clamp-1">
          {caption}
        </p>
      )}
    </div>
  );
}
