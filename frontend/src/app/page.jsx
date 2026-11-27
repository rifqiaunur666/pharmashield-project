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

        {/* ── REAL PRODUCT SHOWCASE (Tampilan Produk Nyata) ── */}
        <div className="pt-8 max-w-4xl mx-auto text-left">
          <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-card)] shadow-sm overflow-hidden">
            {/* Top Bar of the Mockup */}
            <div className="bg-[var(--surface-subtle)] border-b border-[var(--border-hairline)] px-4 py-2.5 flex items-center justify-between text-xs select-none">
              <div className="flex items-center gap-2">
                <div className="flex gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-300 dark:bg-slate-700" />
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-300 dark:bg-slate-700" />
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-300 dark:bg-slate-700" />
                </div>
                <span className="ml-2 font-mono text-[11px] text-[var(--text-muted)]">
                  app.medikaguard.id/evaluasi/DKL1234567801A1
                </span>
              </div>
              <div className="flex items-center gap-2 text-[11px] text-[var(--text-secondary)]">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="font-mono">Inference Engine v2.4</span>
              </div>
            </div>

            {/* Inner Grid of the Mockup */}
            <div className="p-5 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-6 bg-[var(--surface-card)]">
              {/* Left Column: Simulated Packaging Extraction */}
              <div className="md:col-span-5 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-subtle)]/50 p-4 space-y-3">
                <div className="flex items-center justify-between text-xs pb-2 border-b border-[var(--border-hairline)]">
                  <span className="font-semibold text-[var(--text-primary)] flex items-center gap-1.5">
                    <ScanLine size={14} className="text-[var(--brand-clinical)]" />
                    <span>Ekstraksi Optik Kemasan</span>
                  </span>
                  <span className="font-mono text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold">
                    OCR 98.4%
                  </span>
                </div>

                {/* Packaging preview frame */}
                <div className="relative aspect-4/3 rounded border border-[var(--border-hairline)] bg-slate-900 overflow-hidden flex flex-col justify-between p-3 select-none">
                  <div className="flex justify-between items-start">
                    <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-teal-500/20 text-teal-300 border border-teal-500/30">
                      BBOX [12, 45, 180, 72]
                    </span>
                    <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300">
                      TAJAM &amp; FOKUS
                    </span>
                  </div>

                  <div className="border border-teal-400/80 bg-teal-950/40 p-2 rounded text-left">
                    <p className="text-[10px] font-mono text-teal-200 font-bold uppercase">
                      AMOXICILLIN TRIHYDRATE 500 MG
                    </p>
                    <p className="text-[9px] font-mono text-teal-400">
                      NIE: DKL1234567801A1 | BATCH: 24K891
                    </p>
                  </div>

                  <div className="text-[9px] font-mono text-slate-400">
                    Resolusi: 1920×1080 • Sensitivitas Kontras AA
                  </div>
                </div>

                <div className="text-[11px] text-[var(--text-muted)] space-y-1">
                  <div className="flex justify-between">
                    <span>Format Sediaan:</span>
                    <span className="font-semibold text-[var(--text-primary)]">Kaplet Salut Selaput</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Verifikasi Registri:</span>
                    <span className="font-semibold text-[var(--status-safe)]">Cocok Resmi BPOM</span>
                  </div>
                </div>
              </div>

              {/* Right Column: Simulated Monograph Assessment */}
              <div className="md:col-span-7 space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-base font-bold text-[var(--text-primary)]">
                        Amoxicillin Trihydrate 500 mg
                      </h3>
                      {/* Official BPOM K badge */}
                      <svg
                        viewBox="0 0 24 24"
                        width={20}
                        height={20}
                        className="shrink-0"
                        aria-label="Obat Keras BPOM"
                      >
                        <circle cx="12" cy="12" r="10" fill="#ef4444" stroke="#0f172a" strokeWidth="2" />
                        <text
                          x="12"
                          y="15.8"
                          textAnchor="middle"
                          fill="#0f172a"
                          fontSize="12.5"
                          fontWeight="900"
                          fontFamily="sans-serif"
                        >
                          K
                        </text>
                      </svg>
                    </div>
                    <p className="text-xs text-[var(--text-muted)] mt-0.5">
                      Antibiotik Golongan Penisilin • Sediaan Esensial DOEN 2024
                    </p>
                  </div>

                  <StatusPill status="caution" label="Perhatian Khusus" size="sm" />
                </div>

                {/* Clinical Assessment Box */}
                <div className="p-3.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-subtle)] space-y-2 text-xs">
                  <div className="flex items-center justify-between text-[11px] font-semibold text-[var(--text-primary)]">
                    <span>Aturan Konsumsi &amp; Kewaspadaan:</span>
                    <span className="font-mono text-[var(--brand-clinical)]">Wajib Resep Dokter</span>
                  </div>
                  <p className="text-[var(--text-secondary)] leading-relaxed">
                    Sediaan antibiotik bakterisid. Wajib dihabiskan sesuai periode terapi yang diresepkan dokter guna mencegah timbulnya resistensi antimikroba (AMR).
                  </p>
                </div>

                {/* Patient Safety Cross-Check */}
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="p-2.5 rounded border border-[var(--status-safe-border)] bg-[var(--status-safe-bg)]">
                    <span className="text-[10px] font-bold text-[var(--status-safe)] block uppercase">
                      Skrining Alergi Pasien
                    </span>
                    <span className="font-semibold text-[var(--status-safe)] text-[11px]">
                      Nihil Alergi Penisilin
                    </span>
                  </div>

                  <div className="p-2.5 rounded border border-[var(--border-hairline)] bg-[var(--surface-card)]">
                    <span className="text-[10px] font-bold text-[var(--text-muted)] block uppercase">
                      Registrasi Izin Edar
                    </span>
                    <span className="font-mono font-semibold text-[var(--text-primary)] text-[11px]">
                      DKL1234567801A1
                    </span>
                  </div>
                </div>

                {/* Simulated action */}
                <div className="pt-2 flex items-center justify-between border-t border-[var(--border-hairline)] text-xs">
                  <span className="text-[11px] text-[var(--text-muted)] font-mono">
                    Waktu Audit: 27 Nov 2026, 17:50 WIB
                  </span>
                  <Link
                    href="/app"
                    className="text-[var(--brand-clinical)] hover:underline inline-flex items-center gap-1 font-semibold text-xs"
                  >
                    <span>Uji Kemasan Anda Sendiri</span>
                    <ArrowRight size={13} strokeWidth={2} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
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
