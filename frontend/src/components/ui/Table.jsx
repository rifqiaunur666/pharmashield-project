'use client';

import React from 'react';

/**
 * Table — High-Density Clinical Data Table
 */
export function Table({ children, className = '', ...props }) {
  return (
    <div className="w-full overflow-x-auto rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-card)]">
      <table className={`w-full text-left text-xs border-collapse ${className}`} {...props}>
        {children}
      </table>
    </div>
  );
}

export function TableHeader({ children, className = '', ...props }) {
  return (
    <thead
      className={`bg-[var(--surface-subtle)] text-[var(--text-secondary)] border-b border-[var(--border-hairline)] ${className}`}
      {...props}
    >
      {children}
    </thead>
  );
}

export function TableBody({ children, className = '', ...props }) {
  return (
    <tbody className={`divide-y divide-[var(--border-hairline)] ${className}`} {...props}>
      {children}
    </tbody>
  );
}

export function TableRow({ children, className = '', ...props }) {
  return (
    <tr
      className={`hover:bg-[var(--surface-subtle)]/70 transition-colors duration-100 ${className}`}
      {...props}
    >
      {children}
    </tr>
  );
}

export function TableHead({ children, className = '', align = 'left', ...props }) {
  const alignClass = {
    left: 'text-left',
    center: 'text-center',
    right: 'text-right',
  }[align];

  return (
    <th
      scope="col"
      className={`px-4 py-3 font-semibold text-[11px] uppercase tracking-wider text-[var(--text-secondary)] ${alignClass} ${className}`}
      {...props}
    >
      {children}
    </th>
  );
}

export function TableCell({
  children,
  className = '',
  isMono = false,
  align = 'left',
  ...props
}) {
  const alignClass = {
    left: 'text-left',
    center: 'text-center',
    right: 'text-right',
  }[align];

  return (
    <td
      className={`px-4 py-3.5 text-[var(--text-primary)] ${alignClass} ${
        isMono ? 'font-mono tabular-nums text-xs' : ''
      } ${className}`}
      {...props}
    >
      {children}
    </td>
  );
}

export default Table;
