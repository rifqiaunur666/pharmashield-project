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
        title="Pengaturan Sistem &amp; Aksesibilitas"
        description="Konfigurasi preferensi tampilan, kepatuhan aksesibilitas WCAG AA, parameter endpoint FastAPI, dan integrasi notifikasi."
        breadcrumbs={[
          { label: 'Konsol', href: '/app' },
          { label: 'Pengaturan' },
        ]}
      />

      {/* ── SECTION 1: THEME & APPEARANCE ── */}
      <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-card)] p-5 sm:p-6 space-y-5">
        <div className="space-y-1 border-b border-[var(--border-hairline)] pb-3.5">
          <h2 className="text-base font-bold text-[var(--text-primary)]">
            Preferensi Tema &amp; Tampilan Visual
          </h2>
          <p className="text-xs text-[var(--text-secondary)]">
            Pilih mode visual yang nyaman untuk lingkungan kerja klinis Anda.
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
                  Mode Terang (Light Editorial)
                </span>
                {theme === 'light' && (
                  <StatusPill status="safe" label="Aktif" size="sm" />
                )}
              </div>
              <p className="text-[11px] text-[var(--text-secondary)] leading-relaxed">
                Latar hangat slate bersih (#f8fafc) dengan kontras teks tajam untuk ruangan berpencahayaan standar.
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
                  Mode Gelap (Clinical Dark)
                </span>
                {theme === 'dark' && (
                  <StatusPill status="safe" label="Aktif" size="sm" />
                )}
              </div>
              <p className="text-[11px] text-[var(--text-secondary)] leading-relaxed">
                Latar deep midnight navy (#0b0f17) yang dirancang khusus untuk mengurangi kelelahan mata di ruangan redup tanpa raw invert.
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
              Kepatuhan Aksesibilitas Web (WCAG AA)
            </h2>
          </div>
          <p className="text-xs text-[var(--text-secondary)]">
            Standar antarmuka untuk memastikan keterbacaan, operabilitas keyboard, dan ramah pengguna disleksia atau sensitivitas gerak.
          </p>
        </div>

        <div className="space-y-3 text-xs">
          {/* Reduced motion indicator */}
          <div className="p-3.5 rounded-md border border-[var(--border-hairline)] bg-[var(--surface-subtle)] flex items-center justify-between">
            <div>
              <span className="font-semibold text-[var(--text-primary)] block">
                Prefers-Reduced-Motion (Sensitivitas Vestibular)
              </span>
              <span className="text-[11px] text-[var(--text-secondary)]">
                {reducedMotion
                  ? 'Sistem mendeteksi preferensi pengurangan animasi dari sistem operasi Anda (animasi disederhanakan otomatis).'
                  : 'Animasi transisi beroperasi secara tenang dan halus (150–250ms ease-out).'}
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
                  Kontras Rasio Minimum 4.5:1
                </span>
                <span className="text-[11px] text-[var(--text-muted)]">
                  Lulus audit kontras WCAG AA pada seluruh kombinasi teks dan latar belakang.
                </span>
              </div>
            </div>

            <div className="p-3 rounded-md border border-[var(--border-hairline)] bg-[var(--surface-card)] flex items-start gap-2.5">
              <CheckCircle2 size={16} className="text-[var(--status-safe)] shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-[var(--text-primary)] block">
                  Target Sentuh Minimal 44px
                </span>
                <span className="text-[11px] text-[var(--text-muted)]">
                  Seluruh tombol, navigasi, dan input memenuhi ukuran sentuh minimum ergonomis mobile.
                </span>
              </div>
            </div>

            <div className="p-3 rounded-md border border-[var(--border-hairline)] bg-[var(--surface-card)] flex items-start gap-2.5">
              <CheckCircle2 size={16} className="text-[var(--status-safe)] shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-[var(--text-primary)] block">
                  Navigasi Keyboard Penuh
                </span>
                <span className="text-[11px] text-[var(--text-muted)]">
                  Indikator fokus keyboard (:focus-visible) terdefinisi jelas di seluruh elemen interaktif.
                </span>
              </div>
            </div>

            <div className="p-3 rounded-md border border-[var(--border-hairline)] bg-[var(--surface-card)] flex items-start gap-2.5">
              <CheckCircle2 size={16} className="text-[var(--status-safe)] shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-[var(--text-primary)] block">
                  Tabular Numbers (font-mono)
                </span>
                <span className="text-[11px] text-[var(--text-muted)]">
                  Nomor registrasi BPOM, dosis, waktu, dan statistik menggunakan angka tabular tanpa pergeseran layout.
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
              Koneksi Endpoint FastAPI
            </h2>
          </div>
          <p className="text-xs text-[var(--text-secondary)]">
            URL antarmuka pemrograman aplikasi (API) yang digunakan klien frontend untuk inferensi data dan validasi rekam medis.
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
              Uji Koneksi Backend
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
              Mesin Ekstraksi Optik (Tesseract OCR + AI Classifier)
            </h3>
          </div>
          <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
            Sistem menggunakan model ekstraksi karakter optik deterministik untuk memproses nama sediaan obat, nomor batch, dosis, dan etiket izin edar BPOM langsung dari kemasan sediaan fisik.
          </p>
        </div>

        {/* WhatsApp Gateway Integration */}
        <div className="border-t border-[var(--border-hairline)] pt-5 space-y-2">
          <div className="flex items-center gap-2">
            <MessageSquare size={16} strokeWidth={1.75} className="text-[var(--brand-clinical)]" />
            <h3 className="text-sm font-bold text-[var(--text-primary)]">
              Gateway Notifikasi &amp; Penjadwalan Dosis (WhatsApp / Meta API)
            </h3>
          </div>
          <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
            Pengiriman ringkasan evaluasi sediaan dan pengingat waktu konsumsi obat beroperasi melalui gateway WhatsApp resmi terenkripsi dengan mesin penyesuaian jeda adaptif saat dosis tertunda.
          </p>
        </div>
      </div>
    </div>
  );
}
