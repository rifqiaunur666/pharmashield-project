'use client';

import React, { forwardRef, useId } from 'react';

/**
 * Input — Accessible Form Control Component
 */
const Input = forwardRef(function Input(
  {
    label,
    error,
    helperText,
    leftIcon,
    rightIcon,
    id,
    type = 'text',
    className = '',
    required,
    disabled,
    ...props
  },
  ref
) {
  const generatedId = useId();
  const inputId = id || generatedId;
  const helperId = helperText ? `${inputId}-helper` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;
  const describedBy = [errorId, helperId].filter(Boolean).join(' ') || undefined;

  return (
    <div className="w-full space-y-1.5 text-left">
      {label && (
        <label
          htmlFor={inputId}
          className="block text-xs font-semibold text-[var(--text-secondary)] tracking-wide"
        >
          {label}
          {required && <span className="text-[var(--status-risk)] ml-1" aria-hidden="true">*</span>}
        </label>
      )}

      <div className="relative flex items-center">
        {leftIcon && (
          <div className="absolute left-3.5 pointer-events-none text-[var(--text-muted)] flex items-center justify-center">
            {leftIcon}
          </div>
        )}

        <input
          ref={ref}
          id={inputId}
          type={type}
          disabled={disabled}
          required={required}
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby={describedBy}
          className={`w-full min-h-[44px] px-3.5 py-2 text-sm bg-[var(--surface-card)] text-[var(--text-primary)] rounded-md border transition-all duration-150 placeholder:text-[var(--text-muted)] disabled:opacity-50 disabled:cursor-not-allowed ${
            leftIcon ? 'pl-10' : ''
          } ${rightIcon ? 'pr-10' : ''} ${
            error
              ? 'border-[var(--status-risk)] focus:ring-2 focus:ring-[var(--status-risk)] focus:border-transparent'
              : 'border-[var(--border-hairline)] hover:border-slate-400 dark:hover:border-slate-600 focus:border-[var(--brand-clinical)] focus:ring-2 focus:ring-[var(--border-focus)] focus:outline-none'
          } ${className}`}
          {...props}
        />

        {rightIcon && (
          <div className="absolute right-3.5 pointer-events-none text-[var(--text-muted)] flex items-center justify-center">
            {rightIcon}
          </div>
        )}
      </div>

      {error ? (
        <p id={errorId} className="text-xs text-[var(--status-risk)] font-medium">
          {error}
        </p>
      ) : helperText ? (
        <p id={helperId} className="text-xs text-[var(--text-muted)]">
          {helperText}
        </p>
      ) : null}
    </div>
  );
});

export default Input;
