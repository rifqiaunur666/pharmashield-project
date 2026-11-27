/**
 * src/app/history/page.jsx
 * MedikaGuard ID — Precision Clinical History Log.
 */
'use client';

import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { Search, RefreshCw, Trash2, CheckCircle2, AlertTriangle, AlertCircle } from 'lucide-react';
import HistoryTable from '@/components/HistoryTable';
import { useAuth } from '@/lib/AuthContext';
import { fetchHistory, deleteHistoryItem, clearAllHistory } from '@/lib/api';
import { PageHeader, Input, Button } from '@/components/ui';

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
    if (!window.confirm('Hapus seluruh riwayat pemindaian? Tindakan ini tidak dapat dibatalkan.')) return;
    const ok = await clearAllHistory();
    if (ok) {
      setItems([]);
    } else {
      alert('Gagal membersihkan riwayat.');
    }
  }, []);

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const name = (item.name || item.medicine_name || '').toLowerCase();
      const purpose = (item.purpose || '').toLowerCase();
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch = !q || name.includes(q) || purpose.includes(q);

      const status = item.status || 'yellow';
      const matchesStatus = statusFilter === 'all' || status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [items, searchQuery, statusFilter]);

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader
        title="Riwayat Pemindaian &amp; Evaluasi"
        description="Log rekaman lengkap hasil ekstraksi label sediaan obat, indikasi klinis, dan status evaluasi keamanan."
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

      {/* ── Filter & Search Bar ── */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1">
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari berdasarkan nama obat atau indikasi..."
            leftIcon={<Search size={15} strokeWidth={1.75} />}
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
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
                  ? 'bg-[var(--surface-card)] text-[var(--brand-clinical)] border-[var(--brand-clinical)] font-semibold shadow-xs'
                  : 'bg-[var(--surface-subtle)] text-[var(--text-secondary)] border-[var(--border-hairline)] hover:text-[var(--text-primary)]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Error alert */}
      {error && (
        <div className="rounded-md border border-[var(--status-risk-border)] bg-[var(--status-risk-bg)] p-3.5 text-xs text-[var(--status-risk)]">
          {error}
        </div>
      )}

      {/* Table */}
      <HistoryTable
        items={filteredItems}
        onRemove={handleRemove}
        isLoading={isLoading}
        isGuest={!isAuthenticated}
      />
    </div>
  );
}
