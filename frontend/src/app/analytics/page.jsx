/**
 * src/app/analytics/page.jsx
 * MedikaGuard ID — Precision Clinical Analytics & Regulatory Distribution.
 *
 * Strict Principles:
 * 1. Single source of truth for all metrics.
 * 2. Status distribution: Safe / Caution / Contraindication (from real scan history) as horizontal stacked bar & minimal donut with legend.
 * 3. BPOM regulatory distribution: Obat Bebas 247, Bebas Terbatas 154, Obat Keras 822 with official SVG emblems.
 * 4. Scan activity trend over time with clear axes, tooltips, source citation, and timeframe.
 * 5. Zero emojis, pure SVG icons, tabular-nums, WCAG AA compliant.
 */
'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import {
  Activity,
  ShieldCheck,
  AlertTriangle,
  BookOpen,
  Calendar,
  Layers,
  ArrowRight,
  Info,
  Clock,
  Sparkles,
  BarChart3,
  PieChart as PieIcon,
} from 'lucide-react';
import { fetchHistory } from '@/lib/api';
import {
  PageHeader,
  StatBlock,
  ChartWrapper,
  EmptyState,
  StatusPill,
  Button,
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
  BpomOfficialBadge,
} from '@/components/ui';

// ── Single Source of Truth for BPOM Regulatory Benchmark Data ───────────────
export const BPOM_REGULATORY_BENCHMARK = [
  {
    code: 'keras',
    badgeType: 'keras',
    name: 'Obat Keras',
    classification: 'Daftar G (Gevaarlijk)',
    count: 822,
    percentage: 67.2,
    barColor: 'bg-rose-600 dark:bg-rose-500',
    regulation: 'Wajib resep dokter & supervisi apoteker',
    signage: 'Lingkaran merah bergaris tepi hitam dengan huruf K tebal',
    warningNote: 'Resiko toksisitas / efek samping berat jika tidak terpantau',
  },
  {
    code: 'bebas',
    badgeType: 'bebas',
    name: 'Obat Bebas',
    classification: 'Daftar W (Over-the-Counter)',
    count: 247,
    percentage: 20.2,
    barColor: 'bg-emerald-600 dark:bg-emerald-500',
    regulation: 'Dapat diperoleh bebas tanpa resep di sarana farmasi berizin',
    signage: 'Lingkaran hijau bergaris tepi hitam',
    warningNote: 'Ikuti dosis anjuran pada brosur dan etiket kemasan',
  },
  {
    code: 'bebas-terbatas',
    badgeType: 'bebas-terbatas',
    name: 'Obat Bebas Terbatas',
    classification: 'Daftar W Terbatas',
    count: 154,
    percentage: 12.6,
    barColor: 'bg-sky-600 dark:bg-sky-500',
    regulation: 'Dapat dibeli tanpa resep dengan tanda peringatan wajib P.No. 1–6',
    signage: 'Lingkaran biru bergaris tepi hitam',
    warningNote: 'Wajib memperhatikan tanda peringatan khusus (P.No. 1 s/d 6)',
  },
];

export const TOTAL_BPOM_REGULATORY = 1223; // 822 + 247 + 154 sediaan terverifikasi

export default function AnalyticsPage() {
  const [stats, setStats] = useState({ total: 0, safe: 0, warning: 0, danger: 0, items: [] });
  const [loading, setLoading] = useState(true);
  const [activeTooltip, setActiveTooltip] = useState(null);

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

  // ── Single Source of Truth for Real History Evaluation Stats ───────────────
  const historyItems = stats.items || [];
  const totalScans = stats.total || historyItems.length || 0;
  const safeCount = stats.safe ?? historyItems.filter((i) => i.status === 'green').length;
  const warningCount = stats.warning ?? historyItems.filter((i) => i.status === 'yellow').length;
  const dangerCount = stats.danger ?? historyItems.filter((i) => i.status === 'red' || i.status === 'gray').length;

  const hasData = totalScans > 0;
  const safePct = hasData ? Math.round((safeCount / totalScans) * 100) : 0;
  const warnPct = hasData ? Math.round((warningCount / totalScans) * 100) : 0;
  const dangPct = hasData ? Math.round((dangerCount / totalScans) * 100) : 0;

  // ── Calculate 7-Day Scan Trend from Real History ────────────────────────────
  const scanTrendData = useMemo(() => {
    const days = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
    const now = new Date();
    const result = [];

    for (let i = 6; i >= 0; i--) {
      const d = new Date(now);
      d.setDate(d.getDate() - i);
      const dayName = days[d.getDay()];
      const dateStr = d.toISOString().split('T')[0];

      // Match items in history on this day
      const count = historyItems.filter((item) => {
        if (!item.timestamp && !item.created_at) return false;
        const itemDate = new Date(item.timestamp || item.created_at).toISOString().split('T')[0];
        return itemDate === dateStr;
      }).length;

      result.push({
        day: dayName,
        date: dateStr,
        count: count,
      });
    }

    const maxCount = Math.max(...result.map((r) => r.count), 4);
    return { days: result, maxCount };
  }, [historyItems]);

  return (
    <div className="space-y-8 animate-fade-in">
      <PageHeader
        title="Laporan &amp; Statistik Obat"
        description="Ringkasan hasil pemeriksaan obat Anda dan data golongan obat resmi dari BPOM RI."
        breadcrumbs={[
          { label: 'Beranda', href: '/app' },
          { label: 'Laporan & Statistik' },
        ]}
      />

      {/* ── Metric Summary Grid ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatBlock
          label="Total Obat Diperiksa"
          value={hasData ? totalScans : null}
          unit="obat"
          caption={hasData ? 'Tersimpan di riwayat Anda' : 'Belum ada obat yang diperiksa'}
          icon={<Activity size={16} strokeWidth={1.75} />}
        />
        <StatBlock
          label="Persentase Obat Aman"
          value={hasData ? `${safePct}%` : null}
          caption={hasData ? `${safeCount} dari ${totalScans} obat aman diminum` : 'Periksa obat pertama Anda'}
          intent={safePct >= 80 ? 'safe' : safePct > 0 ? 'caution' : 'default'}
          icon={<ShieldCheck size={16} strokeWidth={1.75} />}
        />
        <StatBlock
          label="Katalog Resmi BPOM"
          value={TOTAL_BPOM_REGULATORY}
          unit="obat"
          caption="Standar resmi DOEN & BPOM"
          icon={<BookOpen size={16} strokeWidth={1.75} />}
        />
        <StatBlock
          label="Proporsi Obat Keras (K)"
          value="67.2%"
          unit={`${BPOM_REGULATORY_BENCHMARK[0].count} obat`}
          caption="Wajib resep dan anjuran dokter"
          intent="caution"
          icon={<AlertTriangle size={16} strokeWidth={1.75} />}
        />
      </div>

      {/* ── SECTION 1: AI EVALUATION STATUS DISTRIBUTION ── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: AI Status Distribution (Stacked Bar & Donut) */}
        <div className="lg:col-span-7">
          <ChartWrapper
            title="Hasil Pemeriksaan Obat Anda"
            subtitle="Perbandingan obat yang aman diminum, perlu perhatian resep dokter, atau berisiko."
            isEmpty={!hasData}
            emptyText="Belum ada riwayat pemeriksaan obat. Foto kemasan obat Anda untuk melihat ringkasan keamanan di sini."
          >
            {hasData && (
              <div className="space-y-6 py-2">
                {/* Horizontal Stacked Bar */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs text-[var(--text-secondary)]">
                    <span className="font-semibold text-[var(--text-primary)]">
                      Komposisi Keamanan Obat
                    </span>
                    <span className="font-mono tabular-nums text-[11px]">
                      {totalScans} Total Obat Diperiksa
                    </span>
                  </div>

                  {/* Visual Stacked Bar */}
                  <div
                    className="h-5 w-full rounded-md bg-[var(--surface-subtle)] border border-[var(--border-hairline)] overflow-hidden flex select-none"
                    role="progressbar"
                    aria-label="Distribusi Keamanan Pemindaian"
                  >
                    {safeCount > 0 && (
                      <div
                        style={{ width: `${safePct}%` }}
                        className="h-full bg-[var(--status-safe)] transition-all duration-500 relative group cursor-pointer"
                        title={`Aman Diminum: ${safeCount} (${safePct}%)`}
                      />
                    )}
                    {warningCount > 0 && (
                      <div
                        style={{ width: `${warnPct}%` }}
                        className="h-full bg-[var(--status-caution)] transition-all duration-500 relative group cursor-pointer"
                        title={`Perlu Resep Dokter: ${warningCount} (${warnPct}%)`}
                      />
                    )}
                    {dangerCount > 0 && (
                      <div
                        style={{ width: `${dangPct}%` }}
                        className="h-full bg-[var(--status-risk)] transition-all duration-500 relative group cursor-pointer"
                        title={`Berbahaya / Dihindari: ${dangerCount} (${dangPct}%)`}
                      />
                    )}
                  </div>

                  {/* Stacked Bar Legend */}
                  <div className="grid grid-cols-3 gap-2 pt-1 text-[11px]">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-xs bg-[var(--status-safe)] shrink-0" />
                      <span className="text-[var(--text-secondary)]">Aman ({safePct}%)</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-xs bg-[var(--status-caution)] shrink-0" />
                      <span className="text-[var(--text-secondary)]">Perhatian ({warnPct}%)</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-xs bg-[var(--status-risk)] shrink-0" />
                      <span className="text-[var(--text-secondary)]">Bahaya ({dangPct}%)</span>
                    </div>
                  </div>
                </div>

                {/* Donut Minimal & Absolute Count Cards */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-4 border-t border-[var(--border-hairline)]">
                  {/* Minimal SVG Donut */}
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
                      {/* Safe segment */}
                      <circle
                        cx="50"
                        cy="50"
                        r="38"
                        stroke="var(--status-safe)"
                        strokeWidth="10"
                        strokeDasharray={`${(safePct / 100) * 238} 238`}
                        strokeDashoffset="0"
                        fill="transparent"
                        className="transition-all duration-700"
                      />
                      {/* Warning segment */}
                      {warnPct > 0 && (
                        <circle
                          cx="50"
                          cy="50"
                          r="38"
                          stroke="var(--status-caution)"
                          strokeWidth="10"
                          strokeDasharray={`${(warnPct / 100) * 238} 238`}
                          strokeDashoffset={`-${(safePct / 100) * 238}`}
                          fill="transparent"
                          className="transition-all duration-700"
                        />
                      )}
                      {/* Risk segment */}
                      {dangPct > 0 && (
                        <circle
                          cx="50"
                          cy="50"
                          r="38"
                          stroke="var(--status-risk)"
                          strokeWidth="10"
                          strokeDasharray={`${(dangPct / 100) * 238} 238`}
                          strokeDashoffset={`-${((safePct + warnPct) / 100) * 238}`}
                          fill="transparent"
                          className="transition-all duration-700"
                        />
                      )}
                    </svg>

                    <div className="absolute flex flex-col items-center justify-center text-center">
                      <span className="text-2xl font-bold font-mono tabular-nums text-[var(--text-primary)]">
                        {safePct}%
                      </span>
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--status-safe)]">
                        Aman
                      </span>
                    </div>
                  </div>

                  {/* Absolute Count Rows */}
                  <div className="space-y-2.5 w-full sm:flex-1">
                    <div className="p-2.5 rounded-md bg-[var(--surface-subtle)] border border-[var(--border-hairline)] flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-[var(--status-safe)]" />
                        <span className="font-medium text-[var(--text-primary)]">
                          Aman Diminum
                        </span>
                      </div>
                      <span className="font-mono font-semibold tabular-nums text-[var(--text-primary)]">
                        {safeCount} obat ({safePct}%)
                      </span>
                    </div>

                    <div className="p-2.5 rounded-md bg-[var(--surface-subtle)] border border-[var(--border-hairline)] flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-[var(--status-caution)]" />
                        <span className="font-medium text-[var(--text-primary)]">
                          Perlu Resep / Aturan Dokter
                        </span>
                      </div>
                      <span className="font-mono font-semibold tabular-nums text-[var(--text-primary)]">
                        {warningCount} obat ({warnPct}%)
                      </span>
                    </div>

                    <div className="p-2.5 rounded-md bg-[var(--surface-subtle)] border border-[var(--border-hairline)] flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-[var(--status-risk)]" />
                        <span className="font-medium text-[var(--text-primary)]">
                          Berbahaya / Ada Risiko Alergi
                        </span>
                      </div>
                      <span className="font-mono font-semibold tabular-nums text-[var(--text-primary)]">
                        {dangerCount} obat ({dangPct}%)
                      </span>
                    </div>
                  </div>
                </div>

                {/* Subtext info */}
                <p className="text-[11px] text-[var(--text-muted)] flex items-center gap-1.5 pt-1">
                  <Info size={13} className="shrink-0" />
                  <span>
                    Sumber data: Riwayat pemeriksaan foto obat di akun Anda.
                  </span>
                </p>
              </div>
            )}
          </ChartWrapper>
        </div>

        {/* Right: Scan Volume Trends (7-Day Bar Chart) */}
        <div className="lg:col-span-5">
          <ChartWrapper
            title="Aktivitas Pemeriksaan Mingguan"
            subtitle="Jumlah obat yang Anda periksa dalam 7 hari terakhir."
          >
            <div className="space-y-4 py-2">
              {/* SVG Accessible Bar Chart */}
              <div className="relative pt-6 pb-2">
                {/* Y-axis indicator */}
                <div className="flex justify-between items-center text-[10px] font-mono text-[var(--text-muted)] border-b border-dashed border-[var(--border-hairline)] pb-1">
                  <span>Maks: {scanTrendData.maxCount} obat</span>
                  <span>Hari Ini</span>
                </div>

                <div className="h-36 flex items-end justify-between gap-2 pt-4 px-1">
                  {scanTrendData.days.map((item, idx) => {
                    const heightPct =
                      scanTrendData.maxCount > 0
                        ? Math.max(Math.round((item.count / scanTrendData.maxCount) * 100), 4)
                        : 4;
                    const isHovered = activeTooltip === idx;

                    return (
                      <div
                        key={idx}
                        className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end group relative cursor-pointer"
                        onMouseEnter={() => setActiveTooltip(idx)}
                        onMouseLeave={() => setActiveTooltip(null)}
                      >
                        {/* Tooltip on hover */}
                        {isHovered && (
                          <div className="absolute -top-9 z-20 px-2 py-1 bg-slate-900 text-white text-[10px] rounded shadow-md whitespace-nowrap pointer-events-none font-mono">
                            {item.date}: {item.count} obat
                          </div>
                        )}

                        <div className="w-full max-w-[28px] h-full flex items-end">
                          <div
                            style={{ height: `${heightPct}%` }}
                            className={`w-full rounded-t-sm transition-all duration-300 ${
                              item.count > 0
                                ? 'bg-[var(--brand-clinical)] group-hover:bg-[var(--brand-clinical-hover)]'
                                : 'bg-[var(--surface-subtle)] border-t border-[var(--border-hairline)]'
                            }`}
                          />
                        </div>

                        <span className="text-[11px] font-mono text-[var(--text-secondary)]">
                          {item.day}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Chart footer */}
              <div className="pt-2 border-t border-[var(--border-hairline)] flex items-center justify-between text-[11px] text-[var(--text-muted)]">
                <span className="flex items-center gap-1">
                  <Calendar size={13} strokeWidth={1.75} />
                  <span>Periode: 7 Hari Terakhir</span>
                </span>
                <span className="font-mono tabular-nums">
                  Total: {historyItems.length} obat diperiksa
                </span>
              </div>
            </div>
          </ChartWrapper>
        </div>
      </div>

      {/* ── SECTION 2: BPOM REGULATORY DISTRIBUTION (OFFICIAL EMBLEMS & TABLE) ── */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-3">
          <div>
            <h2 className="text-lg font-bold text-[var(--text-primary)] tracking-tight">
              Golongan Obat Resmi BPOM RI
            </h2>
            <p className="text-xs text-[var(--text-secondary)]">
              Mengenal tanda lingkaran pada kemasan obat dan aturan pembeliannya di apotek.
            </p>
          </div>

          <div className="text-[11px] font-mono text-[var(--text-muted)]">
            Total Terdaftar: <strong className="text-[var(--text-primary)]">1.223 Obat</strong> (DOEN &amp; BPOM RI)
          </div>
        </div>

        {/* Visual Horizontal Segmented Bars */}
        <div className="p-4 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-card)] space-y-4">
          <div className="space-y-3">
            {BPOM_REGULATORY_BENCHMARK.map((cat) => (
              <div key={cat.code} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <BpomOfficialBadge type={cat.badgeType} size={18} />
                    <span className="font-semibold text-[var(--text-primary)]">
                      {cat.name}
                    </span>
                    <span className="text-[11px] text-[var(--text-muted)] hidden sm:inline">
                      ({cat.classification})
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-[var(--text-primary)] tabular-nums">
                      {cat.count} obat
                    </span>
                    <span className="text-[11px] font-mono text-[var(--text-muted)]">
                      ({cat.percentage}%)
                    </span>
                  </div>
                </div>

                <div className="h-2 rounded-full bg-[var(--surface-subtle)] border border-[var(--border-hairline)] overflow-hidden">
                  <div
                    className={`h-full ${cat.barColor} rounded-full transition-all duration-700`}
                    style={{ width: `${cat.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <p className="text-[11px] text-[var(--text-muted)] pt-2 border-t border-[var(--border-hairline)] flex items-center justify-between">
            <span>
              Keterangan: Lambang resmi sesuai standar penandaan obat dari Badan Pengawas Obat dan Makanan (BPOM) RI.
            </span>
            <Link
              href="/medicines"
              className="text-[var(--brand-clinical)] hover:underline inline-flex items-center gap-1 font-medium"
            >
              <span>Buka Katalog Obat</span>
              <ArrowRight size={12} strokeWidth={2} />
            </Link>
          </p>
        </div>

        {/* Detailed Regulatory Table */}
        <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-card)] overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-16">Tanda</TableHead>
                <TableHead>Golongan Obat</TableHead>
                <TableHead>Aturan Pembelian</TableHead>
                <TableHead className="text-right">Jumlah Terdaftar</TableHead>
                <TableHead className="text-right">Porsi</TableHead>
                <TableHead>Keterangan Simbol</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {BPOM_REGULATORY_BENCHMARK.map((cat) => (
                <TableRow key={cat.code}>
                  <TableCell className="align-middle">
                    <BpomOfficialBadge type={cat.badgeType} size={22} />
                  </TableCell>
                  <TableCell>
                    <div className="font-semibold text-[var(--text-primary)]">
                      {cat.name}
                    </div>
                    <div className="text-[11px] text-[var(--text-muted)]">
                      {cat.classification}
                    </div>
                  </TableCell>
                  <TableCell className="text-xs text-[var(--text-secondary)]">
                    {cat.regulation}
                  </TableCell>
                  <TableCell className="text-right font-mono font-bold text-[var(--text-primary)] tabular-nums">
                    {cat.count}
                  </TableCell>
                  <TableCell className="text-right font-mono text-[var(--text-primary)] tabular-nums">
                    {cat.percentage}%
                  </TableCell>
                  <TableCell className="text-xs text-[var(--text-muted)] max-w-xs">
                    {cat.signage}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
}
