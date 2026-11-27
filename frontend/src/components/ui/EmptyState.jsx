'use client';

import React from 'react';
import { Inbox } from 'lucide-react';
import Button from './Button';

/**
 * EmptyState — Standardized Informative Placeholder
 *
 * @param {string} title
 * @param {string} description
 * @param {React.ReactNode} [icon]
 * @param {string} [actionLabel]
 * @param {() => void} [onAction]
 */
export default function EmptyState({
  title = 'Tidak ada data ditemukan',
  description = 'Belum ada rekaman yang tersedia untuk kategori ini.',
  icon,
  actionLabel,
  onAction,
  className = '',
}) {
  return (
    <div
      className={`flex flex-col items-center justify-center text-center p-8 sm:p-12 rounded-lg border border-dashed border-[var(--border-hairline)] bg-[var(--surface-card)]/50 ${className}`}
    >
      <div className="w-12 h-12 rounded-full bg-[var(--surface-subtle)] border border-[var(--border-hairline)] flex items-center justify-center text-[var(--text-muted)] mb-3.5">
        {icon || <Inbox size={22} strokeWidth={1.5} />}
      </div>

      <h4 className="text-sm font-semibold text-[var(--text-primary)]">
        {title}
      </h4>

      <p className="mt-1 text-xs text-[var(--text-secondary)] max-w-sm leading-relaxed">
        {description}
      </p>

      {actionLabel && onAction && (
        <div className="mt-5">
          <Button variant="secondary" size="sm" onClick={onAction}>
            {actionLabel}
          </Button>
        </div>
      )}
    </div>
  );
}
