/**
 * src/app/page.jsx
 * MedikaGuard ID — Public Clinical Editorial Landing Page.
 *
 * Professional, calm, trustworthy presentation of the MedikaGuard ID clinical system.
 * Designed for healthcare professionals, patients, and LinkedIn portfolio showcase.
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
} from 'lucide-react';
import { Button, StatusPill } from '@/components/ui';

export const metadata = {
  title: 'MedikaGuard ID — Platform Verifikasi & Keamanan Sediaan Obat Indonesia',
  description: 'Infrastruktur evaluasi keamanan obat digital berbasis pengenalan optik kemasan, pencocokan katalog BPOM & DOEN, serta skrining kontraindikasi klinis.',
};

export default function LandingPage() {
  return (
    <div className="w-full space-y-16 sm:space-y-24 py-8 sm:py-16">
      {/* ── HERO SECTION ── */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[var(--border-hairline)] bg-[var(--surface-subtle)] text-[11px] font-medium text-[var(--text-secondary)]">
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--brand-clinical)]" aria-hidden="true" />
          <span>Infrastruktur Evaluasi Keamanan Sediaan Farmasi</span>
        </div>

        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[var(--text-primary)] max-w-4xl mx-auto leading-[1.15]">
          Keamanan Konsumsi Obat Berbasis Presisi Data Klinis.
        </h1>

        <p className="text-sm sm:text-lg text-[var(--text-secondary)] max-w-2xl mx-auto leading-relaxed">
          MedikaGuard ID memfasilitasi identifikasi kemasan sediaan farmasi, verifikasi registrasi resmi BPOM RI, serta skrining potensi interaksi dan alergi rekam medis melalui komputasi inferensi cerdas.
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

        {/* ── Deskripsi Ringkas Kemampuan Sistem ── */}
        <div className="pt-6 max-w-2xl mx-auto text-center space-y-2">
          <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
            Sistem mengevaluasi sediaan obat secara langsung melalui pembacaan etiket kemasan fisik, memvalidasi nomor izin edar resmi BPOM RI, serta mencocokkan riwayat alergi rekam medis pasien sebelum dikonsumsi.
          </p>
        </div>

        {/* Factual Data Highlights */}
        <div className="pt-8 grid grid-cols-2 md:grid-cols-4 gap-4 border-t border-[var(--border-hairline)] max-w-4xl mx-auto text-left">
          <div className="p-4 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-card)]">
            <p className="text-[11px] font-semibold text-[var(--text-muted)] uppercase tracking-wider">
              Katalog Nasional
            </p>
            <p className="mt-1 text-2xl font-bold font-mono tabular-nums text-[var(--text-primary)]">
              1.223
            </p>
            <p className="text-[11px] text-[var(--text-secondary)] mt-0.5">
              Sediaan terindeks DOEN &amp; BPOM
            </p>
          </div>

          <div className="p-4 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-card)]">
            <p className="text-[11px] font-semibold text-[var(--text-muted)] uppercase tracking-wider">
              Standar Regulasi
            </p>
            <p className="mt-1 text-2xl font-bold font-mono tracking-tight text-[var(--text-primary)]">
              BPOM &amp; DOEN
            </p>
            <p className="text-[11px] text-[var(--text-secondary)] mt-0.5">
              Rujukan izin edar sah
            </p>
          </div>

          <div className="p-4 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-card)]">
            <p className="text-[11px] font-semibold text-[var(--text-muted)] uppercase tracking-wider">
              Skrining Ganda
            </p>
            <p className="mt-1 text-2xl font-bold font-mono tracking-tight text-[var(--brand-clinical)]">
              OCR + Klinis
            </p>
            <p className="text-[11px] text-[var(--text-secondary)] mt-0.5">
              Etiket &amp; rekam alergi
            </p>
          </div>

          <div className="p-4 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-card)]">
            <p className="text-[11px] font-semibold text-[var(--text-muted)] uppercase tracking-wider">
              Aksesibilitas UI
            </p>
            <p className="mt-1 text-2xl font-bold font-mono tracking-tight text-[var(--status-safe)]">
              WCAG AA
            </p>
            <p className="text-[11px] text-[var(--text-secondary)] mt-0.5">
              Kontras &amp; tabular-nums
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
            <span>• Komputasi OCR Lokal &amp; Backend API</span>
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

        <div className="p-4 rounded-md border border-[var(--border-hairline)] bg-[var(--surface-card)] text-left text-xs text-[var(--text-muted)] leading-relaxed max-w-2xl mx-auto flex items-start gap-3">
          <AlertCircle size={18} strokeWidth={1.75} className="shrink-0 text-amber-600 dark:text-amber-400 mt-0.5" />
          <div>
            <span className="font-semibold text-[var(--text-primary)]">Pemberitahuan Klinis Resmi:</span> Hasil analisis komputasi inferensi cerdas ini berfungsi sebagai instrumen skrining dan verifikasi pendukung. Sistem ini tidak menggantikan penilaian profesional dokter spesialis, dokter umum, maupun apoteker.
          </div>
        </div>
      </section>
    </div>
  );
}
