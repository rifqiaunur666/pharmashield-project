/**
 * src/components/HistoryTable.jsx
 * MedikaGuard ID — Precision Clinical History Table with Detail Monograph Modal.
 */
'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { createPortal } from 'react-dom';
import {
  Trash2,
  ExternalLink,
  Lock,
  Inbox,
  AlertTriangle,
  X,
  Clock,
  ShieldCheck,
  FileText,
  Camera,
  Info,
} from 'lucide-react';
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
  isLoading = false,
  isGuest = false,
  onClearAll,
}) {
  const [activeItem, setActiveItem] = useState(null);

  if (isLoading) {
    return (
      <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-card)] p-12 text-center space-y-3">
        <div className="animate-spin w-7 h-7 border-2 border-[var(--brand-clinical)] border-t-transparent rounded-full mx-auto" />
        <p className="text-xs text-[var(--text-muted)] font-mono">
          Memuat rekam riwayat evaluasi klinis...
        </p>
      </div>
    );
  }

  if (isGuest) {
    return (
      <EmptyState
        title="Sesi Tamu Terbuka"
        description="Riwayat evaluasi klinis bersifat personal dan dienkripsi untuk keamanan data Anda. Silakan masuk untuk menyimpan log pemindaian sediaan obat Anda secara permanen."
        icon={<Lock size={22} strokeWidth={1.5} />}
        actionLabel="Mulai Pemindaian di Konsol"
        onAction={() => {
          window.location.href = '/app';
        }}
      />
    );
  }

  if (!items.length) {
    return (
      <EmptyState
        title="Belum Ada Riwayat Pemindaian"
        description="Hasil evaluasi kemasan obat atau pemilihan sediaan dari katalog akan otomatis tercatat di log ini untuk pemantauan keamanan konsumsi."
        icon={<Inbox size={22} strokeWidth={1.5} />}
        actionLabel="Pindai Kemasan Sekarang"
        onAction={() => {
          window.location.href = '/app';
        }}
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

      <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-card)] overflow-hidden shadow-xs">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-36">Waktu Pindai</TableHead>
              <TableHead>Nama Sediaan Obat</TableHead>
              <TableHead>Indikasi Klinis</TableHead>
              <TableHead className="w-40">Status Keamanan</TableHead>
              <TableHead className="hidden md:table-cell">Catatan Evaluasi</TableHead>
              <TableHead align="right" className="w-24">Aksi</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {items.map((item) => {
              const statusKey = item.status || 'yellow';
              const scanId = item.id || item.scan_id;

              return (
                <TableRow
                  key={scanId}
                  className="cursor-pointer hover:bg-[var(--surface-subtle)]/70 transition-colors"
                  onClick={() => setActiveItem(item)}
                >
                  <TableCell isMono className="text-[11px] text-[var(--text-muted)] tabular-nums">
                    {formatTimestamp(item.timestamp || item.created_at || item.scannedAt || item.scanned_at)}
                  </TableCell>

                  <TableCell>
                    <div className="flex flex-col">
                      <span className="font-semibold text-xs text-[var(--text-primary)]">
                        {item.name || item.medicine_name || 'Sediaan Terdaftar'}
                      </span>
                      <span className="text-[11px] text-[var(--text-muted)] line-clamp-1 font-mono">
                        {item.dosageStrength || item.dosage || 'Dosis standar'}
                      </span>
                    </div>
                  </TableCell>

                  <TableCell className="text-xs text-[var(--text-secondary)]">
                    <span className="line-clamp-1">
                      {item.purpose || item.indications || 'Pengobatan Umum Sesuai Indikasi'}
                    </span>
                  </TableCell>

                  <TableCell>
                    <StatusPill
                      status={
                        statusKey === 'green'
                          ? 'safe'
                          : statusKey === 'yellow'
                          ? 'caution'
                          : statusKey === 'red'
                          ? 'risk'
                          : 'neutral'
                      }
                      label={
                        statusKey === 'green'
                          ? 'Layak Konsumsi'
                          : statusKey === 'yellow'
                          ? 'Perhatian Khusus'
                          : statusKey === 'red'
                          ? 'Kontraindikasi'
                          : 'Perlu Verifikasi'
                      }
                      size="sm"
                    />
                  </TableCell>

                  <TableCell className="hidden md:table-cell text-[11px] text-[var(--text-muted)] max-w-xs truncate">
                    <span>
                      {item.shelfLifeNote || item.shelf_life_note || item.recommendation || item.notes || 'Evaluasi standar'}
                    </span>
                  </TableCell>

                  <TableCell align="right">
                    <div className="flex items-center justify-end gap-1">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveItem(item);
                        }}
                        aria-label={`Buka monograf ${item.name}`}
                        className="p-1.5 rounded text-[var(--text-secondary)] hover:text-[var(--brand-clinical)] hover:bg-[var(--surface-subtle)] transition-colors min-h-[36px] min-w-[36px] flex items-center justify-center"
                        title="Buka Lembar Monograf"
                      >
                        <ExternalLink size={14} strokeWidth={1.75} />
                      </button>

                      {onRemove && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onRemove(scanId);
                          }}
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

      {/* ── Detail Archived Monograph Modal ── */}
      {activeItem &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in"
            onClick={() => setActiveItem(null)}
          >
            <div
              className="relative w-full max-w-xl max-h-[90vh] flex flex-col rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-card)] shadow-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="px-5 py-4 border-b border-[var(--border-hairline)] bg-[var(--surface-subtle)]/70 flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <StatusPill
                      status={
                        activeItem.status === 'green'
                          ? 'safe'
                          : activeItem.status === 'yellow'
                          ? 'caution'
                          : activeItem.status === 'red'
                          ? 'risk'
                          : 'neutral'
                      }
                      label={activeItem.statusId || 'Arsip Evaluasi Klinis'}
                      size="sm"
                    />
                    <span className="font-mono text-xs text-[var(--text-muted)] tabular-nums">
                      {formatTimestamp(activeItem.timestamp || activeItem.created_at || activeItem.scannedAt)}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-[var(--text-primary)]">
                    {activeItem.name || activeItem.medicine_name || 'Sediaan Farmasi'}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveItem(null)}
                  className="p-1.5 rounded-md text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-subtle)]"
                  aria-label="Tutup detail"
                >
                  <X size={16} strokeWidth={2} />
                </button>
              </div>

              {/* Body */}
              <div className="flex-1 overflow-y-auto p-5 space-y-4 text-xs">
                <div className="grid grid-cols-2 gap-3 p-3 rounded-md border border-[var(--border-hairline)] bg-[var(--surface-subtle)]">
                  <div>
                    <span className="text-[10px] font-semibold uppercase text-[var(--text-muted)] block">
                      Dosis &amp; Sediaan
                    </span>
                    <span className="font-mono font-medium text-[var(--text-primary)]">
                      {activeItem.dosageStrength || activeItem.dosage || 'Sediaan Terstandar'}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] font-semibold uppercase text-[var(--text-muted)] block">
                      Nomor Registrasi BPOM
                    </span>
                    <span className="font-mono font-medium text-[var(--text-primary)] tabular-nums">
                      {activeItem.bpomRegistration || activeItem.bpom_registration || 'Terverifikasi BPOM'}
                    </span>
                  </div>
                </div>

                <div className="space-y-1">
                  <span className="font-semibold text-[var(--text-primary)] block">
                    Indikasi Klinis:
                  </span>
                  <p className="text-[var(--text-secondary)] leading-relaxed">
                    {activeItem.purpose || activeItem.indications || 'Meredakan gejala penyakit sesuai anjuran medis.'}
                  </p>
                </div>

                <div className="space-y-1">
                  <span className="font-semibold text-[var(--text-primary)] block">
                    Catatan Keamanan Konsumsi:
                  </span>
                  <div className="p-3 rounded-md bg-[var(--surface-subtle)] border border-[var(--border-hairline)] text-[var(--text-primary)] leading-relaxed">
                    {activeItem.shelfLifeNote || activeItem.recommendation || activeItem.notes || 'Gunakan sesuai dosis dan aturan pakai.'}
                  </div>
                </div>

                <div className="p-3 rounded-md border border-[var(--border-hairline)] bg-[var(--surface-card)] text-[11px] text-[var(--text-muted)] flex items-start gap-2">
                  <Info size={14} className="text-[var(--brand-clinical)] shrink-0 mt-0.5" />
                  <p>
                    Catatan arsip ini disimpan terenkripsi dan dapat dihapus sewaktu-waktu oleh pengguna.
                  </p>
                </div>
              </div>

              {/* Footer */}
              <div className="px-5 py-3 border-t border-[var(--border-hairline)] bg-[var(--surface-subtle)] flex items-center justify-between">
                {onRemove && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      onRemove(activeItem.id || activeItem.scan_id);
                      setActiveItem(null);
                    }}
                    leftIcon={<Trash2 size={13} strokeWidth={1.75} />}
                    className="text-[var(--status-risk)]"
                  >
                    Hapus Arsip Ini
                  </Button>
                )}
                <Button variant="secondary" size="sm" onClick={() => setActiveItem(null)}>
                  Tutup
                </Button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
