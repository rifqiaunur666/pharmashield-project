'use client';

import React from 'react';

/**
 * Button — Core Clinical Action Component
 *
 * @param {'primary' | 'secondary' | 'outline' | 'destructive' | 'ghost'} variant
 * @param {'sm' | 'md' | 'lg'} size
 * @param {boolean} isLoading
 * @param {React.ReactNode} leftIcon
 * @param {React.ReactNode} rightIcon
 */
export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  leftIcon,
  rightIcon,
  className = '',
  disabled,
  type = 'button',
  ...props
}) {
  const baseClasses =
    'inline-flex items-center justify-center font-medium transition-all duration-150 select-none rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--border-focus)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--canvas-bg)] disabled:opacity-50 disabled:pointer-events-none active:scale-[0.98]';

  const sizeClasses = {
    sm: 'text-xs px-3 py-2 min-h-[38px] sm:min-h-[36px] gap-1.5',
    md: 'text-xs sm:text-sm px-4 py-2.5 min-h-[44px] gap-2',
    lg: 'text-sm sm:text-base px-5 py-3 min-h-[48px] gap-2.5',
  };

  const variantClasses = {
    primary:
      'bg-[var(--brand-clinical)] text-white hover:bg-[var(--brand-clinical-hover)] shadow-xs border border-transparent dark:text-[#0b0f17] dark:font-semibold',
    secondary:
      'bg-[var(--surface-subtle)] text-[var(--text-primary)] hover:bg-[var(--surface-hover)] border border-[var(--border-hairline)]',
    outline:
      'bg-transparent text-[var(--text-primary)] hover:bg-[var(--surface-subtle)] border border-[var(--border-hairline)] hover:border-[var(--brand-clinical)]',
    destructive:
      'bg-[var(--status-risk-bg)] text-[var(--status-risk)] border border-[var(--status-risk-border)] hover:bg-rose-100 dark:hover:bg-rose-950/40 font-semibold',
    ghost:
      'bg-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-subtle)] border border-transparent',
  };

  return (
    <button
      type={type}
      disabled={disabled || isLoading}
      aria-busy={isLoading ? 'true' : undefined}
      className={`${baseClasses} ${sizeClasses[size] || sizeClasses.md} ${variantClasses[variant] || variantClasses.primary} ${className}`}
      {...props}
    >
      {isLoading ? (
        <>
          <svg
            className="animate-spin -ml-1 mr-2 h-4 w-4 text-current"
            fill="none"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="3"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
          <span>Memproses...</span>
        </>
      ) : (
        <>
          {leftIcon && <span className="shrink-0 text-current">{leftIcon}</span>}
          <span>{children}</span>
          {rightIcon && <span className="shrink-0 text-current">{rightIcon}</span>}
        </>
      )}
    </button>
  );
}
