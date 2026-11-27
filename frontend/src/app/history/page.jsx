/**
 * src/app/history/page.jsx
 * MedikaGuard ID — Precision Clinical History Log.
 */
'use client';

import React, { useState, useEffect, useCallback, useMemo } from 'react';
import Link from 'next/link';
import {
  Search,
  RefreshCw,
  Trash2,
  CheckCircle2,
  AlertTriangle,
  AlertCircle,
  Activity,
  ShieldCheck,
  Camera,
  Layers,
  Inbox,
} from 'lucide-react';
import HistoryTable from '@/components/HistoryTable';
import { useAuth } from '@/lib/AuthContext';
import { fetchHistory, deleteHistoryItem, clearAllHistory } from '@/lib/api';
import {
  PageHeader,
  Input,
  Button,
  StatBlock,
  StatusPill,
  EmptyState,
} from '@/components/ui';

export default function HistoryPage() {
  const { isAuthenticated } = useAuth();
  const [items, setItems] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const loadHistory = useCallback(async () => {
    if (!isAuthenticated) {
      setItems([]);
      setIsLoading(false);
      return;
    }
    setIsLoading(true);
    setError(null);
    try {
      const data = await fetchHistory();
      setItems(data.items || []);
    } catch (err) {
      console.error('[History] Failed loading:', err);
      setError(err.message || 'Gagal mengambil data riwayat pemindaian.');
    } finally {
      setIsLoading(false);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    loadHistory();
  }, [loadHistory]);

  const handleRemove = useCallback(async (id) => {
    if (!id) return;
    const ok = await deleteHistoryItem(id);
    if (ok) {
      setItems((prev) => prev.filter((i) => (i.id || i.scan_id) !== id));
    } else {
      alert('Gagal menghapus entri riwayat.');
    }
  }, []);

  const handleClear = useCallback(async () => {
    if (!window.confirm('Hapus seluruh rekam jejak evaluasi pemindaian? Tindakan ini tidak dapat dibatalkan.')) return;
    const ok = await clearAllHistory();
    if (ok) {
      setItems([]);
    } else {
      alert('Gagal membersihkan riwayat.');
    }
  }, []);

  // Filtered dataset
  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const name = (item.name || item.medicine_name || '').toLowerCase();
      const purpose = (item.purpose || item.indications || '').toLowerCase();
      const nie = (item.bpomRegistration || item.bpom_registration || '').toLowerCase();
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch = !q || name.includes(q) || purpose.includes(q) || nie.includes(q);

      const status = item.status || 'yellow';
      const matchesStatus = statusFilter === 'all' || status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [items, searchQuery, statusFilter]);

  // Metric counts
  const totalCount = items.length;
  const safeCount = items.filter((i) => i.status === 'green').length;
  const cautionCount = items.filter((i) => i.status === 'yellow').length;
  const riskCount = items.filter((i) => i.status === 'red' || i.status === 'gray').length;

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader
        title="Riwayat Evaluasi Sediaan"
        description="Log rekaman lengkap hasil ekstraksi label sediaan obat, indikasi klinis, dan status evaluasi keamanan konsumsi."
        breadcrumbs={[
          { label: 'Konsol', href: '/app' },
          { label: 'Riwayat Pemindaian' },
        ]}
        actions={
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={loadHistory}
              disabled={isLoading}
              leftIcon={<RefreshCw size={13} strokeWidth={1.75} className={isLoading ? 'animate-spin' : ''} />}
            >
              Segarkan
            </Button>
            {items.length > 0 && (
              <Button
                variant="destructive"
                size="sm"
                onClick={handleClear}
                leftIcon={<Trash2 size={13} strokeWidth={1.75} />}
              >
                Hapus Semua
              </Button>
            )}
          </div>
        }
      />

      {/* ── Metric Summary Blocks ── */}
      {items.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
          <StatBlock
            label="Total Log Tersimpan"
            value={totalCount}
            unit="evaluasi"
            caption="Rekam jejak terenkripsi"
            icon={<Activity size={16} strokeWidth={1.75} />}
          />
          <StatBlock
            label="Layak Konsumsi"
            value={safeCount}
            unit="sediaan"
            caption="Tanpa kontraindikasi"
            intent="safe"
            icon={<ShieldCheck size={16} strokeWidth={1.75} />}
          />
          <StatBlock
            label="Perhatian Khusus"
            value={cautionCount}
            unit="sediaan"
            caption="Obat Keras / anjuran dokter"
            intent="caution"
            icon={<AlertTriangle size={16} strokeWidth={1.75} />}
          />
          <StatBlock
            label="Kontraindikasi"
            value={riskCount}
            unit="sediaan"
            caption="Risiko alergi / interaksi"
            intent={riskCount > 0 ? 'risk' : 'default'}
            icon={<AlertCircle size={16} strokeWidth={1.75} />}
          />
        </div>
      )}

      {/* ── Filter & Search Bar ── */}
      <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-card)] p-4 space-y-3">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1">
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari nama sediaan obat, indikasi klinis, atau nomor BPOM..."
              leftIcon={<Search size={15} strokeWidth={1.75} />}
            />
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 text-xs">
            {[
              { id: 'all', label: 'Semua Status' },
              { id: 'green', label: 'Layak Konsumsi' },
              { id: 'yellow', label: 'Perhatian Khusus' },
              { id: 'red', label: 'Kontraindikasi' },
            ].map(({ id, label }) => (
              <button
                key={id}
                type="button"
                onClick={() => setStatusFilter(id)}
                className={`px-3 py-2 text-xs font-medium rounded-md border whitespace-nowrap transition-colors min-h-[44px] ${
                  statusFilter === id
                    ? 'bg-[var(--brand-clinical)] text-white border-[var(--brand-clinical)] dark:text-[#0b0f17] font-semibold'
                    : 'bg-[var(--surface-subtle)] text-[var(--text-secondary)] border-[var(--border-hairline)] hover:text-[var(--text-primary)]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Query result indicator */}
        {searchQuery && (
          <div className="flex items-center justify-between text-xs text-[var(--text-muted)] pt-1">
            <span>
              Menampilkan {filteredItems.length} dari {items.length} riwayat untuk kata kunci &quot;{searchQuery}&quot;
            </span>
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="text-[var(--brand-clinical)] hover:underline"
            >
              Bersihkan Pencarian
            </button>
          </div>
        )}
      </div>

      {/* Error alert */}
      {error && (
        <div className="rounded-md border border-[var(--status-risk-border)] bg-[var(--status-risk-bg)] p-3.5 text-xs text-[var(--status-risk)]">
          {error}
        </div>
      )}

      {/* Table */}
      {items.length > 0 && filteredItems.length === 0 ? (
        <EmptyState
          title="Tidak Ada Riwayat yang Cocok"
          description={`Pencarian untuk "${searchQuery}" tidak membuahkan hasil. Silakan coba kata kunci lain atau ubah filter status.`}
          actionLabel="Tampilkan Seluruh Riwayat"
          onAction={() => {
            setSearchQuery('');
            setStatusFilter('all');
          }}
        />
      ) : (
        <HistoryTable
          items={filteredItems}
          onRemove={handleRemove}
          isLoading={isLoading}
          isGuest={!isAuthenticated}
          onClearAll={items.length > 1 ? handleClear : null}
        />
      )}
    </div>
  );
}
