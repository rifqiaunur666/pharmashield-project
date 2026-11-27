/**
 * src/app/page.jsx
 * MedikaGuard ID — Public Clinical Editorial Landing Page.
 *
 * Professional, calm, trustworthy presentation of the MedikaGuard ID clinical system.
 * Designed for healthcare professionals, patients, and portfolio showcase.
 */
import React from 'react';
import Link from 'next/link';
import {
  ShieldCheck,
  ScanLine,
  BookOpen,
  GitCompare,
  Bell,
  ArrowRight,
  Database,
  Lock,
  FileCheck2,
  AlertCircle,
  Cpu,
  CheckCircle2,
  AlertTriangle,
  Camera,
  Activity,
  Layers,
  Sparkles,
} from 'lucide-react';
import { Button, StatusPill, BpomOfficialBadge } from '@/components/ui';

export const metadata = {
  title: 'MedikaGuard ID — Pemeriksa Keamanan & Registrasi Obat Indonesia',
  description: 'Foto kemasan obat. Ketahui apakah aman untuk Anda berbasis pengenalan optik etiket, katalog BPOM & DOEN, serta skrining alergi rekam medis.',
};

export default function LandingPage() {
  return (
    <div className="w-full space-y-16 sm:space-y-24 py-8 sm:py-16">
      {/* ── HERO SECTION ── */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[var(--border-hairline)] bg-[var(--surface-subtle)] text-[11px] font-medium text-[var(--text-secondary)]">
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--brand-clinical)]" aria-hidden="true" />
          <span>Pemeriksa Keamanan Obat</span>
        </div>

        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[var(--text-primary)] max-w-4xl mx-auto leading-[1.15]">
          Foto kemasan obat. Ketahui apakah aman untuk Anda.
        </h1>

        <p className="text-sm sm:text-lg text-[var(--text-secondary)] max-w-2xl mx-auto leading-relaxed">
          Pemeriksa keamanan sediaan farmasi berbasis AI, verifikasi registrasi BPOM RI, dan skrining alergi rekam medis sebelum dikonsumsi.
        </p>

        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link href="/app">
            <Button
              variant="primary"
              size="lg"
              rightIcon={<ArrowRight size={16} strokeWidth={2} />}
            >
              Buka Konsol MedikaGuard
            </Button>
          </Link>
          <Link href="/medicines">
            <Button variant="outline" size="lg" leftIcon={<BookOpen size={16} strokeWidth={1.75} />}>
              Eksplorasi Katalog DOEN
            </Button>
          </Link>
        </div>

        {/* ── Visual Produk Nyata di Hero (Mockup Browser dengan Contoh Evaluasi) ── */}
        <div className="pt-6 max-w-4xl mx-auto text-left">
          <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-card)] shadow-xs overflow-hidden">
            {/* Browser chrome header */}
            <div className="flex items-center justify-between px-4 py-2.5 bg-[var(--surface-subtle)] border-b border-[var(--border-hairline)] text-xs text-[var(--text-muted)]">
              <div className="flex items-center gap-2">
                <div className="flex gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-300 dark:bg-slate-700" />
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-300 dark:bg-slate-700" />
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-300 dark:bg-slate-700" />
                </div>
                <span className="ml-2 font-mono text-[11px] text-[var(--text-secondary)]">
                  app.medikaguard.id/evaluasi/DKL1234567801A1
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[10px] font-medium bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
                  Contoh Hasil Evaluasi
                </span>
                <span className="text-[11px] font-mono text-[var(--text-muted)] hidden sm:inline">
                  Inference Engine v2.4
                </span>
              </div>
            </div>

            {/* Mockup content */}
            <div className="p-5 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-6">
              {/* Left Column: BBOX Extraction Preview */}
              <div className="md:col-span-5 space-y-3">
                <div className="flex items-center justify-between text-xs font-semibold text-[var(--text-primary)]">
                  <span className="flex items-center gap-1.5">
                    <ScanLine size={14} className="text-[var(--brand-clinical)]" />
                    <span>Ekstraksi Optik Kemasan</span>
                  </span>
                  <span className="font-mono text-[11px] text-[var(--status-safe)] tabular-nums">
                    OCR 98.4%
                  </span>
                </div>

                <div className="rounded-md border border-teal-800 bg-slate-950 p-3 text-[11px] font-mono text-teal-300 space-y-1.5 shadow-inner">
                  <div className="flex justify-between text-[10px] text-teal-500 border-b border-teal-900 pb-1">
                    <span>BBOX [12, 45, 180, 72]</span>
                    <span className="text-teal-400">TAJAM &amp; FOKUS</span>
                  </div>
                  <p className="font-bold text-white tracking-wide">
                    AMOXICILLIN TRIHYDRATE 500 MG
                  </p>
                  <p className="text-[10px] text-slate-400">
                    NIE: DKL1234567801A1 | BATCH: 24K891
                  </p>
                  <p className="text-[9px] text-teal-600">
                    Resolusi: 1920x1080 • Sensitivitas Kontras AA
                  </p>
                </div>

                <div className="text-[11px] space-y-1 text-[var(--text-secondary)]">
                  <div className="flex justify-between">
                    <span className="text-[var(--text-muted)]">Format Sediaan:</span>
                    <span className="font-medium text-[var(--text-primary)]">Kaplet Salut Selaput</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[var(--text-muted)]">Verifikasi Registrasi:</span>
                    <span className="font-medium text-[var(--status-safe)]">Cocok Resmi BPOM</span>
                  </div>
                </div>
              </div>

              {/* Right Column: Clinical Evaluation & Safety Assessment */}
              <div className="md:col-span-7 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 border-b border-[var(--border-hairline)] pb-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-base font-bold text-[var(--text-primary)]">
                        Amoxicillin Trihydrate 500 mg
                      </h3>
                      <BpomOfficialBadge type="keras" size={18} />
                    </div>
                    <p className="text-xs text-[var(--text-secondary)] mt-0.5">
                      Antibiotik Golongan Penisilin • Sediaan Esensial DOEN 2024
                    </p>
                  </div>
                  <StatusPill status="caution" label="Perhatian Khusus" size="sm" />
                </div>

                <div className="rounded-md p-3 bg-[var(--surface-subtle)] border border-[var(--border-hairline)] space-y-1 text-xs">
                  <div className="flex items-center justify-between text-[11px] font-semibold text-[var(--text-primary)]">
                    <span>Aturan Konsumsi &amp; Kewaspadaan:</span>
                    <span className="text-[var(--brand-clinical)]">Wajib Resep Dokter</span>
                  </div>
                  <p className="text-[11px] text-[var(--text-secondary)] leading-relaxed">
                    Sediaan antibiotik bakterisid. Wajib dihabiskan sesuai periode terapi yang diresepkan dokter guna mencegah timbulnya resistensi antimikroba (AMR).
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="p-2.5 rounded border border-[var(--status-safe-border)] bg-[var(--status-safe-bg)]">
                    <p className="text-[10px] font-bold text-[var(--status-safe)] uppercase tracking-wider">
                      Skrining Alergi Pasien
                    </p>
                    <p className="font-semibold text-[var(--text-primary)] mt-0.5 text-[11px]">
                      Nihil Alergi Penisilin
                    </p>
                  </div>

                  <div className="p-2.5 rounded border border-[var(--border-hairline)] bg-[var(--surface-card)]">
                    <p className="text-[10px] font-bold text-[var(--text-muted)] uppercase tracking-wider">
                      Registrasi Izin Edar
                    </p>
                    <p className="font-mono font-semibold text-[var(--text-primary)] mt-0.5 text-[11px]">
                      DKL1234567801A1
                    </p>
                  </div>
                </div>

                <div className="pt-1 flex items-center justify-between text-[11px] text-[var(--text-muted)]">
                  <span>Waktu Audit: 27 Nov 2026, 17:50 WIB</span>
                  <Link href="/app" className="text-[var(--brand-clinical)] hover:underline font-medium inline-flex items-center gap-1">
                    <span>Uji Kemasan Anda Sendiri</span>
                    <ArrowRight size={12} strokeWidth={2} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Factual Data Highlights (Real Metrics Only) */}
        <div className="pt-8 grid grid-cols-2 md:grid-cols-4 gap-4 border-t border-[var(--border-hairline)] max-w-4xl mx-auto text-left">
          <div className="p-4 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-card)]">
            <p className="text-[11px] font-semibold text-[var(--text-muted)] uppercase tracking-wider">
              Katalog Terindeks
            </p>
            <p className="mt-1 text-2xl font-bold font-mono tabular-nums text-[var(--text-primary)]">
              1.223
            </p>
            <p className="text-[11px] text-[var(--text-secondary)] mt-0.5">
              Sediaan DOEN &amp; BPOM RI
            </p>
          </div>

          <div className="p-4 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-card)]">
            <p className="text-[11px] font-semibold text-[var(--text-muted)] uppercase tracking-wider">
              Golongan Regulasi
            </p>
            <p className="mt-1 text-2xl font-bold font-mono tracking-tight text-[var(--text-primary)]">
              3 Kategori
            </p>
            <p className="text-[11px] text-[var(--text-secondary)] mt-0.5">
              Bebas, Terbatas, Obat Keras
            </p>
          </div>

          <div className="p-4 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-card)]">
            <p className="text-[11px] font-semibold text-[var(--text-muted)] uppercase tracking-wider">
              Uji Kontraindikasi
            </p>
            <p className="mt-1 text-2xl font-bold font-mono tracking-tight text-[var(--brand-clinical)]">
              Interaksi Obat
            </p>
            <p className="text-[11px] text-[var(--text-secondary)] mt-0.5">
              Pencegahan efek antagonis
            </p>
          </div>

          <div className="p-4 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-card)]">
            <p className="text-[11px] font-semibold text-[var(--text-muted)] uppercase tracking-wider">
              Pemrosesan AI
            </p>
            <p className="mt-1 text-2xl font-bold font-mono tracking-tight text-[var(--status-safe)]">
              Server API
            </p>
            <p className="text-[11px] text-[var(--text-secondary)] mt-0.5">
              OCR &amp; inferensi terpusat
            </p>
          </div>
        </div>
      </section>

      {/* ── CARA KERJA 3 LANGKAH ── */}
      <section id="alur-verifikasi" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-left space-y-2 border-b border-[var(--border-hairline)] pb-4">
          <p className="text-xs font-semibold text-[var(--brand-clinical)] uppercase tracking-wider">
            Alur Kerja Sederhana
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)] tracking-tight">
            Cara Kerja Tiga Langkah MedikaGuard ID
          </h2>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)] max-w-2xl">
            Proses deterministik yang memadukan ekstraksi optik kemasan fisik dengan audit basis data klinis terpercaya.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-card)] space-y-4">
            <div className="w-10 h-10 rounded-md bg-[var(--surface-subtle)] border border-[var(--border-hairline)] flex items-center justify-center text-sm font-mono font-bold text-[var(--brand-clinical)]">
              01
            </div>
            <div className="space-y-1.5">
              <h3 className="text-base font-bold text-[var(--text-primary)]">
                Pemindaian Optik Kemasan
              </h3>
              <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                Bidik atau unggah satu foto kemasan obat. Sistem secara otomatis mengekstrak nama sediaan, takaran dosis, nomor batch, dan Nomor Izin Edar (NIE) BPOM.
              </p>
            </div>
          </div>

          <div className="p-6 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-card)] space-y-4">
            <div className="w-10 h-10 rounded-md bg-[var(--surface-subtle)] border border-[var(--border-hairline)] flex items-center justify-center text-sm font-mono font-bold text-[var(--brand-clinical)]">
              02
            </div>
            <div className="space-y-1.5">
              <h3 className="text-base font-bold text-[var(--text-primary)]">
                Validasi Silang BPOM &amp; DOEN
              </h3>
              <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                Mencocokkan zat aktif dengan kompendium obat nasional untuk memverifikasi keaslian izin edar, status registrasi, dan klasifikasi golongan (Bebas, Terbatas, Keras).
              </p>
            </div>
          </div>

          <div className="p-6 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-card)] space-y-4">
            <div className="w-10 h-10 rounded-md bg-[var(--surface-subtle)] border border-[var(--border-hairline)] flex items-center justify-center text-sm font-mono font-bold text-[var(--brand-clinical)]">
              03
            </div>
            <div className="space-y-1.5">
              <h3 className="text-base font-bold text-[var(--text-primary)]">
                Evaluasi Keamanan &amp; Rekomendasi
              </h3>
              <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                Membandingkan kandungan obat dengan profil alergi dan resep rutin pasien, kemudian menerbitkan status keamanan (Aman / Perhatian / Peringatan) beserta aturan pakainya.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── CORE CAPABILITIES ── */}
      <section id="fitur" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-left space-y-2 border-b border-[var(--border-hairline)] pb-4">
          <p className="text-xs font-semibold text-[var(--brand-clinical)] uppercase tracking-wider">
            Modul Fungsional Konsol
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)] tracking-tight">
            Kapabilitas Lengkap MedikaGuard ID
          </h2>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)] max-w-2xl">
            Seluruh fitur beroperasi terpadu untuk mendukung keamanan preventif di tingkat keluarga dan fasilitas layanan kesehatan primer.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-card)] space-y-3">
            <div className="w-10 h-10 rounded-md bg-teal-50 dark:bg-teal-950/40 border border-teal-200 dark:border-teal-800 flex items-center justify-center text-[var(--brand-clinical)]">
              <ScanLine size={20} strokeWidth={1.75} />
            </div>
            <h3 className="text-base font-semibold text-[var(--text-primary)]">
              Pemindai Kemasan Mandiri
            </h3>
            <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
              Dukungan kamera langsung dan unggah berkas gambar kemasan dengan visualisasi reticle presisi dan konfirmasi pratinjau.
            </p>
          </div>

          <div className="p-6 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-card)] space-y-3">
            <div className="w-10 h-10 rounded-md bg-teal-50 dark:bg-teal-950/40 border border-teal-200 dark:border-teal-800 flex items-center justify-center text-[var(--brand-clinical)]">
              <GitCompare size={20} strokeWidth={1.75} />
            </div>
            <h3 className="text-base font-semibold text-[var(--text-primary)]">
              Pemeriksaan Interaksi Obat
            </h3>
            <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
              Uji kompatibilitas antara dua atau lebih obat untuk mencegah efek antagonis atau peningkatan toksisitas tak terduga.
            </p>
          </div>

          <div className="p-6 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-card)] space-y-3">
            <div className="w-10 h-10 rounded-md bg-teal-50 dark:bg-teal-950/40 border border-teal-200 dark:border-teal-800 flex items-center justify-center text-[var(--brand-clinical)]">
              <Bell size={20} strokeWidth={1.75} />
            </div>
            <h3 className="text-base font-semibold text-[var(--text-primary)]">
              Penjadwalan Dosis Adaptif
            </h3>
            <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
              Integrasi pengingat waktu konsumsi via pesan terstruktur dengan perhitungan jeda medis ketika dosis tertunda.
            </p>
          </div>
        </div>
      </section>

      {/* ── METHODOLOGY & REGULATORY CITATION ── */}
      <section id="metodologi" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-6 sm:p-8 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-subtle)] space-y-4">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--brand-clinical)]">
            <Database size={16} strokeWidth={1.75} />
            <span>Transparansi Metodologi &amp; Sumber Rujukan</span>
          </div>

          <h2 className="text-xl sm:text-2xl font-bold text-[var(--text-primary)] tracking-tight">
            Integritas Sumber Data Tanpa Kompromi
          </h2>

          <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed max-w-3xl">
            Sistem katalog obat MedikaGuard ID dikurasi dari <strong>Daftar Obat Esensial Nasional (DOEN)</strong> yang diterbitkan oleh Kementerian Kesehatan Republik Indonesia, serta diselaraskan dengan klasifikasi izin edar resmi dari <strong>Badan Pengawas Obat dan Makanan (BPOM) RI</strong>. Setiap evaluasi memaparkan derajat keyakinan pencocokan data secara terbuka guna menghindari kesimpulan yang keliru.
          </p>

          <div className="pt-2 flex flex-wrap gap-4 text-xs font-mono text-[var(--text-muted)]">
            <span>• Ekstraksi OCR &amp; Inferensi di Server Backend</span>
            <span>• Tanpa Klaim Akurasi Fiktif</span>
            <span>• Pengelolaan Sesi Privat</span>
          </div>
        </div>
      </section>

      {/* ── FINAL CTA & DISCLAIMER ── */}
      <section id="faq" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        <div className="space-y-3">
          <h2 className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)] tracking-tight">
            Siap Memverifikasi Sediaan Obat Anda?
          </h2>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)] max-w-xl mx-auto">
            Buka konsol kerja MedikaGuard ID langsung dari peramban Anda tanpa perlu instalasi tambahan.
          </p>
        </div>

        <div>
          <Link href="/app">
            <Button
              variant="primary"
              size="lg"
              rightIcon={<ArrowRight size={16} strokeWidth={2} />}
            >
              Mulai Pemindaian di Konsol
            </Button>
          </Link>
        </div>

        {/* Pernyataan singkat dekat CTA */}
        <p className="text-xs text-[var(--text-muted)] max-w-lg mx-auto leading-relaxed">
          Pemberitahuan: Hasil evaluasi AI ini berfungsi sebagai instrumen skrining dan verifikasi pendukung, bukan pengganti penilaian dokter atau apoteker.
        </p>
      </section>
    </div>
  );
}
