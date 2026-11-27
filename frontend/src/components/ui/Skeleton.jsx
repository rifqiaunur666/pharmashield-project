import React from 'react';

export default function Skeleton({ className = '', variant = 'rect', ...props }) {
  const variantStyles = {
    rect: 'rounded-md',
    circle: 'rounded-full',
    text: 'rounded h-3 w-full',
  };

  return (
    <div
      aria-hidden="true"
      className={`animate-pulse bg-[var(--surface-subtle)] border border-[var(--border-hairline)] ${variantStyles[variant] || 'rounded-md'} ${className}`}
      {...props}
    />
  );
}
