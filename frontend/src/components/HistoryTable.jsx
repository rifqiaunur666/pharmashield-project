/**
 * src/components/HistoryTable.jsx
 * MedikaGuard ID — Precision Clinical History Table.
 */
'use client';

import React from 'react';
import { Trash2, ExternalLink, Lock, Inbox, AlertTriangle } from 'lucide-react';
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
  StatusPill,
  EmptyState,
  Button,
} from '@/components/ui';

function formatTimestamp(iso) {
  if (!iso) return '—';
  try {
    return new Date(iso).toLocaleString('id-ID', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return iso;
  }
}

export default function HistoryTable({
  items = [],
  onRemove,
  onSelect,
  isLoading = false,
  isGuest = false,
  onClearAll,
}) {
  if (isLoading) {
    return (
      <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-card)] p-8 text-center space-y-3">
        <div className="animate-spin w-6 h-6 border-2 border-[var(--brand-clinical)] border-t-transparent rounded-full mx-auto" />
        <p className="text-xs text-[var(--text-muted)] font-mono">
          Memuat rekam riwayat evaluasi...
        </p>
      </div>
    );
  }

  if (isGuest) {
    return (
      <EmptyState
        title="Sesi Tamu Terbuka"
        description="Riwayat evaluasi klinis bersifat personal dan tersimpan terenkripsi. Silakan masuk untuk menyimpan dan meninjau log pemindaian obat Anda."
        icon={<Lock size={22} strokeWidth={1.5} />}
      />
    );
  }

  if (!items.length) {
    return (
      <EmptyState
        title="Belum Ada Riwayat Pemindaian"
        description="Hasil pemindaian kemasan obat atau pemilihan sediaan dari katalog akan otomatis tercatat di log ini untuk pemantauan keamanan konsumsi."
        icon={<Inbox size={22} strokeWidth={1.5} />}
      />
    );
  }

  return (
    <div className="space-y-3">
      {onClearAll && items.length > 0 && (
        <div className="flex justify-end">
          <Button
            variant="ghost"
            size="sm"
            onClick={onClearAll}
            leftIcon={<Trash2 size={13} strokeWidth={1.75} />}
            className="text-[var(--status-risk)]"
          >
            Bersihkan Seluruh Riwayat
          </Button>
        </div>
      )}

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-36">Waktu Pindai</TableHead>
            <TableHead>Nama Sediaan Obat</TableHead>
            <TableHead>Indikasi Klinis</TableHead>
            <TableHead className="w-36">Status Keamanan</TableHead>
            <TableHead className="hidden md:table-cell">Catatan Evaluasi</TableHead>
            <TableHead align="right" className="w-24">Aksi</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {items.map((item) => {
            const statusKey = item.status || 'yellow';
            const scanId = item.id || item.scan_id;

            return (
              <TableRow key={scanId}>
                <TableCell isMono className="text-[11px] text-[var(--text-muted)]">
                  {formatTimestamp(item.scannedAt || item.scanned_at)}
                </TableCell>

                <TableCell>
                  <div className="flex flex-col">
                    <span className="font-semibold text-xs text-[var(--text-primary)]">
                      {item.name || item.medicine_name || 'Tidak Teridentifikasi'}
                    </span>
                    <span className="text-[11px] text-[var(--text-muted)] line-clamp-1 font-mono">
                      {item.dosageStrength || 'Dosis standar'}
                    </span>
                  </div>
                </TableCell>

                <TableCell className="text-xs text-[var(--text-secondary)]">
                  <span className="line-clamp-1">
                    {item.purpose || 'Pengobatan / Suplemen'}
                  </span>
                </TableCell>

                <TableCell>
                  <StatusPill status={statusKey} size="sm" />
                </TableCell>

                <TableCell className="hidden md:table-cell text-[11px] text-[var(--text-muted)] max-w-xs">
                  <span className="line-clamp-1">
                    {item.shelfLifeNote || item.shelf_life_note || item.recommendation || 'Evaluasi standar'}
                  </span>
                </TableCell>

                <TableCell align="right">
                  <div className="flex items-center justify-end gap-1">
                    {onSelect && (
                      <button
                        type="button"
                        onClick={() => onSelect(item)}
                        aria-label={`Lihat detail ${item.name}`}
                        className="p-1.5 rounded text-[var(--text-secondary)] hover:text-[var(--brand-clinical)] hover:bg-[var(--surface-subtle)] transition-colors min-h-[36px] min-w-[36px] flex items-center justify-center"
                        title="Buka Lembar Monograf"
                      >
                        <ExternalLink size={14} strokeWidth={1.75} />
                      </button>
                    )}

                    {onRemove && (
                      <button
                        type="button"
                        onClick={() => onRemove(scanId)}
                        aria-label={`Hapus ${item.name}`}
                        className="p-1.5 rounded text-[var(--text-muted)] hover:text-[var(--status-risk)] hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors min-h-[36px] min-w-[36px] flex items-center justify-center"
                        title="Hapus Entri Ini"
                      >
                        <Trash2 size={14} strokeWidth={1.75} />
                      </button>
                    )}
                  </div>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
}
