/**
 * src/app/page.jsx
 * MedikaGuard ID — Public Clinical Editorial Landing Page.
 *
 * Professional, calm, trustworthy presentation of the MedikaGuard ID clinical system.
 * Designed for healthcare professionals, patients, and portfolio presentation.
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
} from 'lucide-react';
import { Button } from '@/components/ui';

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

        {/* Factual Data Highlights */}
        <div className="pt-10 grid grid-cols-2 md:grid-cols-4 gap-4 border-t border-[var(--border-hairline)] max-w-4xl mx-auto text-left">
          <div className="p-4 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-card)]">
            <p className="text-[11px] font-semibold text-[var(--text-muted)] uppercase tracking-wider">
              Katalog Nasional
            </p>
            <p className="mt-1 text-2xl font-bold font-mono tabular-nums text-[var(--text-primary)]">
              1.000+
            </p>
            <p className="text-[11px] text-[var(--text-secondary)] mt-0.5">
              Sediaan terindeks resmi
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
              Etiket &amp; profil pasien
            </p>
          </div>

          <div className="p-4 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-card)]">
            <p className="text-[11px] font-semibold text-[var(--text-muted)] uppercase tracking-wider">
              Audit Aksesibilitas
            </p>
            <p className="mt-1 text-2xl font-bold font-mono tracking-tight text-[var(--status-safe)]">
              WCAG AA
            </p>
            <p className="text-[11px] text-[var(--text-secondary)] mt-0.5">
              Kontras &amp; ramah disleksia
            </p>
          </div>
        </div>
      </section>

      {/* ── WORKFLOW ARCHITECTURE ── */}
      <section id="alur-verifikasi" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-left space-y-2 border-b border-[var(--border-hairline)] pb-4">
          <p className="text-xs font-semibold text-[var(--brand-clinical)] uppercase tracking-wider">
            Arsitektur Penjaminan Mutu
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)] tracking-tight">
            Alur Verifikasi Kemasan Obat Empat Langkah
          </h2>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)] max-w-2xl">
            Setiap gambar kemasan diproses melalui alur komputasi deterministik yang mengutamakan validasi silang data resmi.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="p-5 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-card)] space-y-3">
            <div className="w-8 h-8 rounded-md bg-[var(--surface-subtle)] border border-[var(--border-hairline)] flex items-center justify-center text-xs font-mono font-bold text-[var(--brand-clinical)]">
              01
            </div>
            <h3 className="text-sm font-semibold text-[var(--text-primary)]">
              Ekstraksi Optik (OCR)
            </h3>
            <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
              Memindai nama sediaan, nomor batch, kekuatan dosis, dan NIE (Nomor Izin Edar) langsung dari etiket kemasan.
            </p>
          </div>

          <div className="p-5 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-card)] space-y-3">
            <div className="w-8 h-8 rounded-md bg-[var(--surface-subtle)] border border-[var(--border-hairline)] flex items-center justify-center text-xs font-mono font-bold text-[var(--brand-clinical)]">
              02
            </div>
            <h3 className="text-sm font-semibold text-[var(--text-primary)]">
              Validasi Silang BPOM
            </h3>
            <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
              Mencocokkan zat aktif dan kategori obat (Bebas, Terbatas, Keras) dengan data registrasi farmasi nasional.
            </p>
          </div>

          <div className="p-5 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-card)] space-y-3">
            <div className="w-8 h-8 rounded-md bg-[var(--surface-subtle)] border border-[var(--border-hairline)] flex items-center justify-center text-xs font-mono font-bold text-[var(--brand-clinical)]">
              03
            </div>
            <h3 className="text-sm font-semibold text-[var(--text-primary)]">
              Skrining Kontraindikasi
            </h3>
            <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
              Membandingkan kandungan aktif dengan resep rutin pasien dan riwayat alergi yang tersimpan di profil.
            </p>
          </div>

          <div className="p-5 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-card)] space-y-3">
            <div className="w-8 h-8 rounded-md bg-[var(--surface-subtle)] border border-[var(--border-hairline)] flex items-center justify-center text-xs font-mono font-bold text-[var(--brand-clinical)]">
              04
            </div>
            <h3 className="text-sm font-semibold text-[var(--text-primary)]">
              Penerbitan Monograf
            </h3>
            <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
              Menghasilkan ringkasan status keamanan empat-tingkat yang transparan, lengkap dengan panduan aturan pakai.
            </p>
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
              Dukungan kamera langsung dan unggah file gambar kemasan dengan visualisasi reticle presisi dan preview konfirmasi.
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
