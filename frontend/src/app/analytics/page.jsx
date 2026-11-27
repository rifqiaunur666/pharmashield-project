/**
 * src/app/analytics/page.jsx
 * MedikaGuard ID — Precision Clinical Analytics & Regulatory Distribution.
 */
'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import {
  BarChart2,
  PieChart,
  ShieldCheck,
  AlertTriangle,
  BookOpen,
  Activity,
  ArrowRight,
} from 'lucide-react';
import { fetchHistory } from '@/lib/api';
import { INDONESIA_MEDICINES } from '@/lib/indonesiaMedicineCatalog';
import {
  PageHeader,
  StatBlock,
  ChartWrapper,
  EmptyState,
  StatusPill,
  Button,
} from '@/components/ui';

export default function AnalyticsPage() {
  const [stats, setStats] = useState({ total: 0, safe: 0, warning: 0, danger: 0, items: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();
    fetchHistory()
      .then((data) => setStats(data || { total: 0, safe: 0, warning: 0, danger: 0, items: [] }))
      .catch((err) => {
        if (err.name !== 'AbortError') console.warn('[Analytics] Gagal memuat data:', err);
      })
      .finally(() => setLoading(false));
    return () => controller.abort();
  }, []);

  const totalScans = stats.total || stats.items?.length || 0;
  const safeCount = stats.safe || stats.items?.filter((i) => i.status === 'green').length || 0;
  const warningCount = stats.warning || stats.items?.filter((i) => i.status === 'yellow').length || 0;
  const dangerCount = stats.danger || stats.items?.filter((i) => i.status === 'red' || i.status === 'gray').length || 0;

  // Single Source of Truth — No fake numbers!
  const hasData = totalScans > 0;
  const safePct = hasData ? Math.round((safeCount / totalScans) * 100) : null;
  const warnPct = hasData ? Math.round((warningCount / totalScans) * 100) : null;
  const dangPct = hasData ? Math.round((dangerCount / totalScans) * 100) : null;

  // BPOM Catalog Static Distribution
  const { bebasCount, terbatasCount, kerasCount, totalCatalog } = useMemo(() => {
    const bebas = INDONESIA_MEDICINES.filter((m) => m.bpomClass?.code === 'bebas').length;
    const terbatas = INDONESIA_MEDICINES.filter((m) => m.bpomClass?.code === 'bebas-terbatas').length;
    const keras = INDONESIA_MEDICINES.filter((m) => m.bpomClass?.code === 'keras').length;
    return {
      bebasCount: bebas,
      terbatasCount: terbatas,
      kerasCount: keras,
      totalCatalog: INDONESIA_MEDICINES.length,
    };
  }, []);

  const bebasPct = Math.round((bebasCount / totalCatalog) * 100);
  const terbatasPct = Math.round((terbatasCount / totalCatalog) * 100);
  const kerasPct = Math.round((kerasCount / totalCatalog) * 100);

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader
        title="Analitik &amp; Distribusi Regulasi Sediaan"
        description="Pemetaan kuantitatif riwayat evaluasi keamanan obat dan sebaran klasifikasi regulasi BPOM RI."
        breadcrumbs={[
          { label: 'Konsol', href: '/app' },
          { label: 'Analitik & Grafik' },
        ]}
      />

      {/* ── Metric Summary Grid ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatBlock
          label="Total Log Pemindaian"
          value={totalScans}
          unit="evaluasi"
          caption={hasData ? 'Rekam jejak komputasi tersimpan' : 'Belum ada log riwayat'}
          icon={<Activity size={16} strokeWidth={1.75} />}
        />
        <StatBlock
          label="Tingkat Kelayakan"
          value={hasData ? `${safePct}%` : null}
          caption={hasData ? 'Rasio sediaan layak konsumsi' : 'Perlu pemindaian pertama'}
          intent={safePct >= 80 ? 'safe' : safePct !== null ? 'caution' : 'default'}
          icon={<ShieldCheck size={16} strokeWidth={1.75} />}
        />
        <StatBlock
          label="Total Katalog DOEN"
          value={totalCatalog}
          unit="sediaan"
          caption="Direktori obat esensial resmi"
          icon={<BookOpen size={16} strokeWidth={1.75} />}
        />
        <StatBlock
          label="Sediaan Obat Keras (K)"
          value={kerasCount}
          unit="sediaan"
          caption={`${kerasPct}% dari katalog memerlukan resep`}
          intent="caution"
          icon={<AlertTriangle size={16} strokeWidth={1.75} />}
        />
      </div>

      {/* ── Visualizations Grid ── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Evaluation History Distribution */}
        <ChartWrapper
          title="Distribusi Keamanan Riwayat Pemindaian"
          subtitle="Rasio hasil klasifikasi sediaan obat yang telah dipindai pengguna."
          isEmpty={!hasData}
          emptyText="Belum ada riwayat pemindaian. Lakukan pemindaian kemasan obat di konsol untuk memetakan distribusi keamanan."
        >
          {hasData && (
            <div className="w-full flex flex-col sm:flex-row items-center justify-around gap-6 py-2">
              <div className="relative w-36 h-36 flex items-center justify-center shrink-0">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                  <circle
                    cx="50"
                    cy="50"
                    r="38"
                    className="stroke-[var(--border-hairline)]"
                    strokeWidth="10"
                    fill="transparent"
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r="38"
                    stroke="var(--status-safe)"
                    strokeWidth="10"
                    strokeDasharray={`${(safePct / 100) * 238} 238`}
                    strokeLinecap="round"
                    fill="transparent"
                    className="transition-all duration-700"
                  />
                </svg>
                <div className="absolute flex flex-col items-center justify-center text-center">
                  <span className="text-2xl font-bold font-mono tabular-nums text-[var(--text-primary)]">
                    {safePct}%
                  </span>
                  <span className="text-[10px] font-semibold uppercase text-[var(--status-safe)]">
                    Layak
                  </span>
                </div>
              </div>

              <div className="space-y-3 w-full sm:w-auto">
                <div className="p-3 rounded-md bg-[var(--surface-subtle)] border border-[var(--border-hairline)]">
                  <div className="flex items-center justify-between text-xs font-medium">
                    <span className="text-[var(--status-safe)] font-semibold">Layak Konsumsi</span>
                    <span className="font-mono tabular-nums text-[var(--text-primary)]">{safeCount} ({safePct}%)</span>
                  </div>
                </div>

                <div className="p-3 rounded-md bg-[var(--surface-subtle)] border border-[var(--border-hairline)]">
                  <div className="flex items-center justify-between text-xs font-medium">
                    <span className="text-[var(--status-caution)] font-semibold">Perhatian Khusus</span>
                    <span className="font-mono tabular-nums text-[var(--text-primary)]">{warningCount} ({warnPct}%)</span>
                  </div>
                </div>

                <div className="p-3 rounded-md bg-[var(--surface-subtle)] border border-[var(--border-hairline)]">
                  <div className="flex items-center justify-between text-xs font-medium">
                    <span className="text-[var(--status-risk)] font-semibold">Kontraindikasi</span>
                    <span className="font-mono tabular-nums text-[var(--text-primary)]">{dangerCount} ({dangPct}%)</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </ChartWrapper>

        {/* BPOM Regulatory Distribution */}
        <ChartWrapper
          title="Distribusi Klasifikasi Regulasi BPOM RI"
          subtitle="Sebaran kategori izin edar sediaan dalam katalog nasional DOEN."
        >
          <div className="w-full space-y-4 py-2">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-[var(--text-primary)]">
                  Obat Bebas (Hijau — Konsumsi Mandiri)
                </span>
                <span className="font-mono font-semibold text-[var(--text-primary)] tabular-nums">
                  {bebasCount} ({bebasPct}%)
                </span>
              </div>
              <div className="h-2 rounded-full bg-[var(--surface-subtle)] border border-[var(--border-hairline)] overflow-hidden">
                <div
                  className="h-full bg-emerald-600 dark:bg-emerald-500 rounded-full"
                  style={{ width: `${bebasPct}%` }}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-[var(--text-primary)]">
                  Obat Bebas Terbatas (Biru — Peringatan Wajib P.No. 1–6)
                </span>
                <span className="font-mono font-semibold text-[var(--text-primary)] tabular-nums">
                  {terbatasCount} ({terbatasPct}%)
                </span>
              </div>
              <div className="h-2 rounded-full bg-[var(--surface-subtle)] border border-[var(--border-hairline)] overflow-hidden">
                <div
                  className="h-full bg-sky-600 dark:bg-sky-500 rounded-full"
                  style={{ width: `${terbatasPct}%` }}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-[var(--text-primary)]">
                  Obat Keras (Merah / K — Wajib Resep Dokter)
                </span>
                <span className="font-mono font-semibold text-[var(--text-primary)] tabular-nums">
                  {kerasCount} ({kerasPct}%)
                </span>
              </div>
              <div className="h-2 rounded-full bg-[var(--surface-subtle)] border border-[var(--border-hairline)] overflow-hidden">
                <div
                  className="h-full bg-rose-600 dark:bg-rose-500 rounded-full"
                  style={{ width: `${kerasPct}%` }}
                />
              </div>
            </div>

            <div className="pt-2 border-t border-[var(--border-hairline)] flex items-center justify-between text-[11px] text-[var(--text-muted)]">
              <span>Basis Data Terpadu: 1.000+ Sediaan</span>
              <Link href="/medicines" className="text-[var(--brand-clinical)] hover:underline inline-flex items-center gap-1 font-medium">
                <span>Buka Katalog Obat</span>
                <ArrowRight size={12} strokeWidth={2} />
              </Link>
            </div>
          </div>
        </ChartWrapper>
      </div>
    </div>
  );
}
