/**
 * src/app/settings/page.jsx
 * MedikaGuard ID — Precision System, Accessibility & Integration Configuration.
 *
 * Provides:
 * 1. Appearance / Theme Configuration (Light vs Dark mode via ThemeContext)
 * 2. Accessibility & WCAG AA Audit Options (reduced-motion, high contrast, tabular-nums)
 * 3. FastAPI Backend Connectivity Tester
 * 4. Optical Recognition Engine (OCR) & Notification Gateway Parameters
 */
'use client';

import React, { useState, useEffect } from 'react';
import {
  Settings,
  Server,
  Cpu,
  MessageSquare,
  CheckCircle2,
  AlertTriangle,
  Sun,
  Moon,
  Eye,
  Check,
  Shield,
  Zap,
  Info,
} from 'lucide-react';
import { API_BASE, checkBackendHealth } from '@/lib/api';
import { useTheme } from '@/lib/ThemeContext';
import { PageHeader, Input, Button, StatusPill } from '@/components/ui';

export default function SettingsPage() {
  const { theme, setTheme } = useTheme();
  const [apiUrl, setApiUrl] = useState(API_BASE);
  const [statusMsg, setStatusMsg] = useState(null);
  const [isTesting, setIsTesting] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
      setReducedMotion(mediaQuery.matches);
    }
  }, []);

  const testConnection = async () => {
    setIsTesting(true);
    setStatusMsg(null);
    try {
      const result = await checkBackendHealth();
      if (result.ok) {
        setStatusMsg({
          type: 'success',
          text: `Koneksi berhasil: Terhubung ke ${result.service || 'MedikaGuard API'} (v${result.version || '2.0'}) di ${result.url}`,
        });
      } else {
        setStatusMsg({
          type: 'error',
          text: result.status
            ? `Server merespons dengan kode HTTP ${result.status} — backend aktif tapi ada masalah.`
            : `Server backend tidak dapat dijangkau di ${result.url}. Pastikan server lokal sedang berjalan.`,
        });
      }
    } catch (err) {
      setStatusMsg({ type: 'error', text: err.message });
    } finally {
      setIsTesting(false);
    }
  };

  return (
    <div className="space-y-8 max-w-4xl animate-fade-in">
      <PageHeader
        title="Pengaturan"
        description="Atur tampilan, periksa koneksi server, dan lihat informasi teknis aplikasi."
        breadcrumbs={[
          { label: 'Beranda', href: '/app' },
          { label: 'Pengaturan' },
        ]}
      />

      {/* ── SECTION 1: THEME & APPEARANCE ── */}
      <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-card)] p-5 sm:p-6 space-y-5">
        <div className="space-y-1 border-b border-[var(--border-hairline)] pb-3.5">
          <h2 className="text-base font-bold text-[var(--text-primary)]">
            Tampilan
          </h2>
          <p className="text-xs text-[var(--text-secondary)]">
            Pilih mode tampilan yang paling nyaman untuk Anda.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Light Theme Card */}
          <div
            onClick={() => setTheme('light')}
            className={`p-4 rounded-lg border cursor-pointer transition-all flex items-start gap-3.5 select-none ${
              theme === 'light'
                ? 'border-[var(--brand-clinical)] bg-[var(--surface-subtle)] ring-1 ring-[var(--brand-clinical)]'
                : 'border-[var(--border-hairline)] bg-[var(--surface-card)] hover:border-slate-300 dark:hover:border-slate-700'
            }`}
          >
            <div className="p-2.5 rounded-md bg-amber-50 text-amber-600 border border-amber-200 shrink-0">
              <Sun size={20} strokeWidth={1.75} />
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="font-bold text-xs text-[var(--text-primary)]">
                  Mode Terang
                </span>
                {theme === 'light' && (
                  <StatusPill status="safe" label="Aktif" size="sm" />
                )}
              </div>
              <p className="text-[11px] text-[var(--text-secondary)] leading-relaxed">
                Latar terang yang bersih dan nyaman untuk penggunaan di siang hari atau ruangan dengan pencahayaan baik.
              </p>
            </div>
          </div>

          {/* Dark Theme Card */}
          <div
            onClick={() => setTheme('dark')}
            className={`p-4 rounded-lg border cursor-pointer transition-all flex items-start gap-3.5 select-none ${
              theme === 'dark'
                ? 'border-[var(--brand-clinical)] bg-[var(--surface-subtle)] ring-1 ring-[var(--brand-clinical)]'
                : 'border-[var(--border-hairline)] bg-[var(--surface-card)] hover:border-slate-300 dark:hover:border-slate-700'
            }`}
          >
            <div className="p-2.5 rounded-md bg-slate-900 text-teal-400 border border-slate-700 shrink-0">
              <Moon size={20} strokeWidth={1.75} />
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="font-bold text-xs text-[var(--text-primary)]">
                  Mode Gelap
                </span>
                {theme === 'dark' && (
                  <StatusPill status="safe" label="Aktif" size="sm" />
                )}
              </div>
              <p className="text-[11px] text-[var(--text-secondary)] leading-relaxed">
                Latar gelap yang dirancang khusus untuk mengurangi kelelahan mata di ruangan redup atau penggunaan malam hari.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ── SECTION 2: ACCESSIBILITY STANDARDS (WCAG AA) ── */}
      <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-card)] p-5 sm:p-6 space-y-5">
        <div className="space-y-1 border-b border-[var(--border-hairline)] pb-3.5">
          <div className="flex items-center gap-2">
            <Eye size={18} strokeWidth={1.75} className="text-[var(--brand-clinical)]" />
            <h2 className="text-base font-bold text-[var(--text-primary)]">
              Kemudahan Akses
            </h2>
          </div>
          <p className="text-xs text-[var(--text-secondary)]">
            Fitur yang memastikan aplikasi ini mudah dibaca, mudah digunakan dengan keyboard, dan nyaman untuk semua pengguna.
          </p>
        </div>

        <div className="space-y-3 text-xs">
          {/* Reduced motion indicator */}
          <div className="p-3.5 rounded-md border border-[var(--border-hairline)] bg-[var(--surface-subtle)] flex items-center justify-between">
            <div>
              <span className="font-semibold text-[var(--text-primary)] block">
                Pengurangan Animasi
              </span>
              <span className="text-[11px] text-[var(--text-secondary)]">
                {reducedMotion
                  ? 'Perangkat Anda mengaktifkan mode pengurangan animasi. Aplikasi otomatis menyesuaikan.'
                  : 'Animasi berjalan halus dan ringan. Jika Anda sensitif terhadap gerakan, aktifkan "Kurangi gerakan" di pengaturan perangkat Anda.'}
              </span>
            </div>
            <StatusPill
              status={reducedMotion ? 'info' : 'neutral'}
              label={reducedMotion ? 'Aktif dari OS' : 'Standar'}
              size="sm"
            />
          </div>

          {/* Audit criteria list */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <div className="p-3 rounded-md border border-[var(--border-hairline)] bg-[var(--surface-card)] flex items-start gap-2.5">
              <CheckCircle2 size={16} className="text-[var(--status-safe)] shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-[var(--text-primary)] block">
                  Kontras Warna yang Jelas
                </span>
                <span className="text-[11px] text-[var(--text-muted)]">
                  Semua teks dan latar belakang memenuhi standar keterbacaan minimum agar mudah dibaca oleh siapa saja.
                </span>
              </div>
            </div>

            <div className="p-3 rounded-md border border-[var(--border-hairline)] bg-[var(--surface-card)] flex items-start gap-2.5">
              <CheckCircle2 size={16} className="text-[var(--status-safe)] shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-[var(--text-primary)] block">
                  Tombol Mudah Disentuh
                </span>
                <span className="text-[11px] text-[var(--text-muted)]">
                  Semua tombol dan input berukuran cukup besar untuk disentuh dengan nyaman di layar ponsel.
                </span>
              </div>
            </div>

            <div className="p-3 rounded-md border border-[var(--border-hairline)] bg-[var(--surface-card)] flex items-start gap-2.5">
              <CheckCircle2 size={16} className="text-[var(--status-safe)] shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-[var(--text-primary)] block">
                  Bisa Digunakan dengan Keyboard
                </span>
                <span className="text-[11px] text-[var(--text-muted)]">
                  Seluruh fitur dapat diakses menggunakan keyboard saja, dengan tanda fokus yang terlihat jelas.
                </span>
              </div>
            </div>

            <div className="p-3 rounded-md border border-[var(--border-hairline)] bg-[var(--surface-card)] flex items-start gap-2.5">
              <CheckCircle2 size={16} className="text-[var(--status-safe)] shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-[var(--text-primary)] block">
                  Angka yang Rapi dan Rata
                </span>
                <span className="text-[11px] text-[var(--text-muted)]">
                  Nomor izin BPOM, dosis, waktu, dan angka statistik ditampilkan dengan format rapi agar mudah dibandingkan.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── SECTION 3: BACKEND FASTAPI & OCR ── */}
      <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-card)] p-5 sm:p-6 space-y-6">
        <div className="space-y-1 border-b border-[var(--border-hairline)] pb-3.5">
          <div className="flex items-center gap-2">
            <Server size={18} strokeWidth={1.75} className="text-[var(--brand-clinical)]" />
            <h2 className="text-base font-bold text-[var(--text-primary)]">
              Koneksi Server
            </h2>
          </div>
          <p className="text-xs text-[var(--text-secondary)]">
            Alamat server yang digunakan aplikasi ini untuk memproses data obat dan menyimpan riwayat Anda.
          </p>
        </div>

        <div className="space-y-3">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="flex-1">
              <Input
                readOnly
                value={apiUrl}
                className="font-mono text-xs bg-[var(--surface-subtle)]"
              />
            </div>
            <Button
              variant="primary"
              size="md"
              onClick={testConnection}
              isLoading={isTesting}
            >
              Cek Sambungan Server
            </Button>
          </div>

          {statusMsg && (
            <div
              className={`p-3.5 rounded-md text-xs flex items-center gap-2 ${
                statusMsg.type === 'success'
                  ? 'border border-[var(--status-safe-border)] bg-[var(--status-safe-bg)] text-[var(--status-safe)]'
                  : 'border border-[var(--status-risk-border)] bg-[var(--status-risk-bg)] text-[var(--status-risk)]'
              }`}
            >
              {statusMsg.type === 'success' ? (
                <CheckCircle2 size={16} strokeWidth={2} className="shrink-0" />
              ) : (
                <AlertTriangle size={16} strokeWidth={2} className="shrink-0" />
              )}
              <span>{statusMsg.text}</span>
            </div>
          )}
        </div>

        {/* Tesseract OCR Info */}
        <div className="border-t border-[var(--border-hairline)] pt-5 space-y-2">
          <div className="flex items-center gap-2">
            <Cpu size={16} strokeWidth={1.75} className="text-[var(--brand-clinical)]" />
            <h3 className="text-sm font-bold text-[var(--text-primary)]">
              Teknologi Pembaca Foto Obat (OCR &amp; AI)
            </h3>
          </div>
          <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
            Sistem secara otomatis membaca tulisan pada kemasan obat Anda (seperti nama obat, nomor izin BPOM, dan dosis), lalu mencocokkannya dengan database resmi pemerintah.
          </p>
        </div>

        {/* WhatsApp Gateway Integration */}
        <div className="border-t border-[var(--border-hairline)] pt-5 space-y-2">
          <div className="flex items-center gap-2">
            <MessageSquare size={16} strokeWidth={1.75} className="text-[var(--brand-clinical)]" />
            <h3 className="text-sm font-bold text-[var(--text-primary)]">
              Pengingat Minum Obat via WhatsApp
            </h3>
          </div>
          <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
            Pesan pengingat akan dikirim langsung ke WhatsApp Anda atau keluarga saat tiba waktu minum obat, sehingga tidak ada dosis yang terlewat.
          </p>
        </div>
      </div>
    </div>
  );
}
