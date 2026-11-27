'use client';

import React from 'react';

/**
 * ChartWrapper — Accessible SVG Container for Clinical Visualizations
 *
 * @param {string} title
 * @param {string} [subtitle]
 * @param {boolean} [isEmpty]
 * @param {string} [emptyText]
 * @param {React.ReactNode} [actions]
 */
export default function ChartWrapper({
  title,
  subtitle,
  children,
  isEmpty = false,
  emptyText = 'Data visualisasi belum tersedia.',
  actions,
  className = '',
}) {
  return (
    <div
      className={`rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-card)] p-4 sm:p-5 flex flex-col justify-between ${className}`}
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pb-3 mb-3 border-b border-[var(--border-hairline)]">
        <div>
          <h3 className="text-sm font-semibold text-[var(--text-primary)]">
            {title}
          </h3>
          {subtitle && (
            <p className="text-xs text-[var(--text-secondary)] mt-0.5">
              {subtitle}
            </p>
          )}
        </div>
        {actions && <div className="flex items-center gap-2">{actions}</div>}
      </div>

      <div className="flex-1 w-full flex items-center justify-center min-h-[160px]">
        {isEmpty ? (
          <div className="text-center py-6 px-4">
            <p className="text-xs text-[var(--text-muted)] font-medium">
              {emptyText}
            </p>
          </div>
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            {children}
          </div>
        )}
      </div>
    </div>
  );
}
