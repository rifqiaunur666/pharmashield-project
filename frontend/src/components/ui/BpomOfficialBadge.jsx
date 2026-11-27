/**
 * src/components/ui/BpomOfficialBadge.jsx
 * MedikaGuard ID — Official Indonesian BPOM Drug Classification Emblems (SVG Standard).
 *
 * Official classifications in Indonesia:
 * 1. Bebas (Over-The-Counter): Green circle with dark border.
 * 2. Bebas Terbatas: Blue circle with dark border.
 * 3. Keras & Psikotropika (List G): Red circle with dark border and bold black capital letter 'K' touching the edge.
 */
import React from 'react';

export default function BpomOfficialBadge({ type = 'bebas', size = 20, className = '' }) {
  if (type === 'bebas') {
    return (
      <svg
        viewBox="0 0 24 24"
        width={size}
        height={size}
        className={`shrink-0 ${className}`}
        aria-label="Logo Resmi Obat Bebas BPOM (Lingkaran Hijau Garis Tepi Hitam)"
      >
        <circle cx="12" cy="12" r="10" fill="#10b981" stroke="#0f172a" strokeWidth="2" />
      </svg>
    );
  }

  if (type === 'bebas-terbatas') {
    return (
      <svg
        viewBox="0 0 24 24"
        width={size}
        height={size}
        className={`shrink-0 ${className}`}
        aria-label="Logo Resmi Obat Bebas Terbatas BPOM (Lingkaran Biru Garis Tepi Hitam)"
      >
        <circle cx="12" cy="12" r="10" fill="#0284c7" stroke="#0f172a" strokeWidth="2" />
      </svg>
    );
  }

  // Obat Keras: Lingkaran merah garis tepi hitam dengan huruf K tebal di tengah
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      className={`shrink-0 ${className}`}
      aria-label="Logo Resmi Obat Keras BPOM (Lingkaran Merah Garis Tepi Hitam dengan Huruf K)"
    >
      <circle cx="12" cy="12" r="10" fill="#ef4444" stroke="#0f172a" strokeWidth="2" />
      <text
        x="12"
        y="15.8"
        textAnchor="middle"
        fill="#0f172a"
        fontSize="12.5"
        fontWeight="900"
        fontFamily="ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont"
      >
        K
      </text>
    </svg>
  );
}
