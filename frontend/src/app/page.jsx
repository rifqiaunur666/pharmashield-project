/**
 * src/app/page.jsx
 * MedikaGuard ID — Website Pemeriksa Keamanan & Izin Obat Indonesia.
 *
 * Menggunakan bahasa sehari-hari yang formal, ramah, dan sangat mudah dipahami
 * oleh masyarakat umum tanpa memandang latar belakang teknis atau medis.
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
  title: 'MedikaGuard ID — Cek Keamanan & Izin Obat Resmi BPOM',
  description: 'Foto kemasan obat untuk mengetahui apakah obat aman diminum, terdaftar resmi di BPOM, dan cocok dengan kondisi kesehatan Anda.',
};

export default function LandingPage() {
  return (
    <div className="w-full space-y-16 sm:space-y-24 py-8 sm:py-16">
      {/* ── HERO SECTION ── */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[var(--border-hairline)] bg-[var(--surface-subtle)] text-[11px] font-medium text-[var(--text-secondary)]">
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--brand-clinical)]" aria-hidden="true" />
          <span>Aplikasi Cek Keamanan &amp; Izin Resmi Obat</span>
        </div>

        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[var(--text-primary)] max-w-4xl mx-auto leading-[1.15]">
          Foto kemasan obat. Ketahui apakah aman untuk Anda.
        </h1>

        <p className="text-sm sm:text-lg text-[var(--text-secondary)] max-w-2xl mx-auto leading-relaxed">
          Cukup ambil foto kemasan obat dari HP atau laptop. Kami akan membaca nama obatnya, memastikan terdaftar resmi di BPOM, dan mengecek apakah aman diminum sesuai kondisi tubuh Anda.
        </p>

        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link href="/app">
            <Button
              variant="primary"
              size="lg"
              rightIcon={<ArrowRight size={16} strokeWidth={2} />}
            >
              Coba Pindai Obat Sekarang
            </Button>
          </Link>
          <Link href="/medicines">
            <Button variant="outline" size="lg" leftIcon={<BookOpen size={16} strokeWidth={1.75} />}>
              Lihat Daftar Obat BPOM
            </Button>
          </Link>
        </div>

        {/* ── Visual Produk Nyata di Hero (Mockup Sederhana & Jelas) ── */}
        <div className="pt-6 max-w-4xl mx-auto text-left">
          <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-card)] shadow-xs overflow-hidden">
            {/* Window bar */}
            <div className="flex items-center justify-between px-4 py-2.5 bg-[var(--surface-subtle)] border-b border-[var(--border-hairline)] text-xs text-[var(--text-muted)]">
              <div className="flex items-center gap-2">
                <div className="flex gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-300 dark:bg-slate-700" />
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-300 dark:bg-slate-700" />
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-300 dark:bg-slate-700" />
                </div>
                <span className="ml-2 font-mono text-[11px] text-[var(--text-secondary)]">
                  medikaguard.id/contoh-hasil-pemeriksaan
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[10px] font-medium bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
                  Contoh Tampilan Hasil
                </span>
              </div>
            </div>

            {/* Konten Contoh Hasil */}
            <div className="p-5 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-6">
              {/* Kolom Kiri: Hasil Bacaan Foto */}
              <div className="md:col-span-5 space-y-3">
                <div className="flex items-center justify-between text-xs font-semibold text-[var(--text-primary)]">
                  <span className="flex items-center gap-1.5">
                    <ScanLine size={14} className="text-[var(--brand-clinical)]" />
                    <span>Hasil Pembacaan Foto</span>
                  </span>
                  <span className="font-mono text-[11px] text-[var(--status-safe)] tabular-nums">
                    Terbaca Jelas (98%)
                  </span>
                </div>

                <div className="rounded-md border border-teal-800 bg-slate-950 p-3.5 text-[11px] font-mono text-teal-300 space-y-1.5 shadow-inner">
                  <div className="flex justify-between text-[10px] text-teal-400 border-b border-teal-900 pb-1">
                    <span>AREA TULISAN OBAT</span>
                    <span className="text-emerald-400 font-semibold">FOKUS &amp; TAJAM</span>
                  </div>
                  <p className="font-bold text-white text-xs tracking-wide">
                    AMOXICILLIN TRIHYDRATE 500 MG
                  </p>
                  <p className="text-[10px] text-slate-300">
                    No. Izin BPOM: DKL1234567801A1
                  </p>
                  <p className="text-[10px] text-slate-400">
                    Nomor Batch: 24K891
                  </p>
                </div>

                <div className="text-[11px] space-y-1.5 text-[var(--text-secondary)]">
                  <div className="flex justify-between">
                    <span className="text-[var(--text-muted)]">Bentuk Obat:</span>
                    <span className="font-medium text-[var(--text-primary)]">Kaplet (Obat Minum)</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[var(--text-muted)]">Status di BPOM:</span>
                    <span className="font-medium text-[var(--status-safe)]">Resmi Terdaftar &amp; Asli</span>
                  </div>
                </div>
              </div>

              {/* Kolom Kanan: Penjelasan Keamanan & Aturan Minum */}
              <div className="md:col-span-7 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 border-b border-[var(--border-hairline)] pb-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-base font-bold text-[var(--text-primary)]">
                        Amoxicillin 500 mg
                      </h3>
                      <BpomOfficialBadge type="keras" size={18} />
                    </div>
                    <p className="text-xs text-[var(--text-secondary)] mt-0.5">
                      Antibiotik • Golongan Obat Keras (Resep Dokter)
                    </p>
                  </div>
                  <StatusPill status="caution" label="Perlu Resep Dokter" size="sm" />
                </div>

                <div className="rounded-md p-3 bg-[var(--surface-subtle)] border border-[var(--border-hairline)] space-y-1 text-xs">
                  <div className="flex items-center justify-between text-[11px] font-semibold text-[var(--text-primary)]">
                    <span>Petunjuk &amp; Anjuran Penting:</span>
                    <span className="text-[var(--brand-clinical)]">Harus Sampai Habis</span>
                  </div>
                  <p className="text-[11px] text-[var(--text-secondary)] leading-relaxed">
                    Obat ini adalah antibiotik untuk mengatasi infeksi bakteri. Wajib diminum sampai habis sesuai petunjuk dokter agar kuman penyakit tidak menjadi kebal.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="p-2.5 rounded border border-[var(--status-safe-border)] bg-[var(--status-safe-bg)]">
                    <p className="text-[10px] font-bold text-[var(--status-safe)] uppercase tracking-wider">
                      Pengecekan Alergi
                    </p>
                    <p className="font-semibold text-[var(--text-primary)] mt-0.5 text-[11px]">
                      Aman (Tidak Ada Alergi)
                    </p>
                  </div>

                  <div className="p-2.5 rounded border border-[var(--border-hairline)] bg-[var(--surface-card)]">
                    <p className="text-[10px] font-bold text-[var(--text-muted)] uppercase tracking-wider">
                      Nomor Izin BPOM
                    </p>
                    <p className="font-mono font-semibold text-[var(--text-primary)] mt-0.5 text-[11px]">
                      DKL1234567801A1
                    </p>
                  </div>
                </div>

                <div className="pt-1 flex items-center justify-between text-[11px] text-[var(--text-muted)]">
                  <span>Ingin coba memeriksa obat Anda sendiri?</span>
                  <Link href="/app" className="text-[var(--brand-clinical)] hover:underline font-semibold inline-flex items-center gap-1">
                    <span>Ambil Foto Sekarang</span>
                    <ArrowRight size={12} strokeWidth={2} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Kartu Fakta Penting */}
        <div className="pt-8 grid grid-cols-2 md:grid-cols-4 gap-4 border-t border-[var(--border-hairline)] max-w-4xl mx-auto text-left">
          <div className="p-4 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-card)]">
            <p className="text-[11px] font-semibold text-[var(--text-muted)] uppercase tracking-wider">
              Daftar Obat Resmi
            </p>
            <p className="mt-1 text-2xl font-bold font-mono tabular-nums text-[var(--text-primary)]">
              1.223
            </p>
            <p className="text-[11px] text-[var(--text-secondary)] mt-0.5">
              Obat terdata di BPOM RI
            </p>
          </div>

          <div className="p-4 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-card)]">
            <p className="text-[11px] font-semibold text-[var(--text-muted)] uppercase tracking-wider">
              Kategori Obat
            </p>
            <p className="mt-1 text-2xl font-bold font-mono tracking-tight text-[var(--text-primary)]">
              3 Golongan
            </p>
            <p className="text-[11px] text-[var(--text-secondary)] mt-0.5">
              Obat Bebas, Terbatas, &amp; Keras
            </p>
          </div>

          <div className="p-4 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-card)]">
            <p className="text-[11px] font-semibold text-[var(--text-muted)] uppercase tracking-wider">
              Keamanan Campuran
            </p>
            <p className="mt-1 text-2xl font-bold font-mono tracking-tight text-[var(--brand-clinical)]">
              Cek Interaksi
            </p>
            <p className="text-[11px] text-[var(--text-secondary)] mt-0.5">
              Cegah bahaya minum 2 obat sekaligus
            </p>
          </div>

          <div className="p-4 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-card)]">
            <p className="text-[11px] font-semibold text-[var(--text-muted)] uppercase tracking-wider">
              Cara Pakai
            </p>
            <p className="mt-1 text-2xl font-bold font-mono tracking-tight text-[var(--status-safe)]">
              Cukup Foto
            </p>
            <p className="text-[11px] text-[var(--text-secondary)] mt-0.5">
              Langsung dari kamera HP Anda
            </p>
          </div>
        </div>
      </section>

      {/* ── CARA KERJA 3 LANGKAH ── */}
      <section id="alur-verifikasi" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-left space-y-2 border-b border-[var(--border-hairline)] pb-4">
          <p className="text-xs font-semibold text-[var(--brand-clinical)] uppercase tracking-wider">
            Sangat Mudah Digunakan
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)] tracking-tight">
            Tiga Langkah Mudah Memeriksa Obat Anda
          </h2>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)] max-w-2xl">
            Tidak perlu paham istilah medis yang rumit. Sistem kami yang akan membaca dan memeriksa obat untuk Anda.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-card)] space-y-4">
            <div className="w-10 h-10 rounded-md bg-[var(--surface-subtle)] border border-[var(--border-hairline)] flex items-center justify-center text-sm font-mono font-bold text-[var(--brand-clinical)]">
              01
            </div>
            <div className="space-y-1.5">
              <h3 className="text-base font-bold text-[var(--text-primary)]">
                Ambil Foto Kemasan Obat
              </h3>
              <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                Foto strip obat, botol, atau kotak kemasan menggunakan kamera HP atau unggah gambar yang sudah Anda simpan.
              </p>
            </div>
          </div>

          <div className="p-6 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-card)] space-y-4">
            <div className="w-10 h-10 rounded-md bg-[var(--surface-subtle)] border border-[var(--border-hairline)] flex items-center justify-center text-sm font-mono font-bold text-[var(--brand-clinical)]">
              02
            </div>
            <div className="space-y-1.5">
              <h3 className="text-base font-bold text-[var(--text-primary)]">
                Sistem Mengecek Data Resmi
              </h3>
              <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                Sistem membaca tulisan di kemasan obat dan otomatis mencocokkannya dengan daftar izin edar resmi Badan POM RI.
              </p>
            </div>
          </div>

          <div className="p-6 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-card)] space-y-4">
            <div className="w-10 h-10 rounded-md bg-[var(--surface-subtle)] border border-[var(--border-hairline)] flex items-center justify-center text-sm font-mono font-bold text-[var(--brand-clinical)]">
              03
            </div>
            <div className="space-y-1.5">
              <h3 className="text-base font-bold text-[var(--text-primary)]">
                Lihat Hasil &amp; Petunjuk Minum
              </h3>
              <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                Anda langsung mengetahui apakah obat ini aman, aturan minumnya, serta peringatan apakah boleh diminum dengan obat lain.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── CORE CAPABILITIES / FITUR LENGKAP ── */}
      <section id="fitur" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-left space-y-2 border-b border-[var(--border-hairline)] pb-4">
          <p className="text-xs font-semibold text-[var(--brand-clinical)] uppercase tracking-wider">
            Fitur Bermanfaat
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)] tracking-tight">
            Fitur Lengkap untuk Menjaga Kesehatan Keluarga
          </h2>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)] max-w-2xl">
            Bantu Anda dan keluarga menghindari salah minum obat, obat palsu, atau efek samping yang berbahaya.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-card)] space-y-3">
            <div className="w-10 h-10 rounded-md bg-teal-50 dark:bg-teal-950/40 border border-teal-200 dark:border-teal-800 flex items-center justify-center text-[var(--brand-clinical)]">
              <ScanLine size={20} strokeWidth={1.75} />
            </div>
            <h3 className="text-base font-semibold text-[var(--text-primary)]">
              Pindai Kemasan Cepat
            </h3>
            <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
              Cukup arahkan kamera ke tulisan obat. Informasi kandungan, kegunaan obat, dan status izin edar langsung muncul di layar.
            </p>
          </div>

          <div className="p-6 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-card)] space-y-3">
            <div className="w-10 h-10 rounded-md bg-teal-50 dark:bg-teal-950/40 border border-teal-200 dark:border-teal-800 flex items-center justify-center text-[var(--brand-clinical)]">
              <GitCompare size={20} strokeWidth={1.75} />
            </div>
            <h3 className="text-base font-semibold text-[var(--text-primary)]">
              Cek Campuran Obat
            </h3>
            <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
              Punya 2 obat atau lebih yang harus diminum? Cek apakah obat-obatan tersebut boleh diminum berbarengan atau harus dijeda.
            </p>
          </div>

          <div className="p-6 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-card)] space-y-3">
            <div className="w-10 h-10 rounded-md bg-teal-50 dark:bg-teal-950/40 border border-teal-200 dark:border-teal-800 flex items-center justify-center text-[var(--brand-clinical)]">
              <Bell size={20} strokeWidth={1.75} />
            </div>
            <h3 className="text-base font-semibold text-[var(--text-primary)]">
              Pengingat Minum Obat WhatsApp
            </h3>
            <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
              Kirimkan jadwal minum obat langsung ke WhatsApp Anda atau orang tua agar tidak ada dosis yang terlewat.
            </p>
          </div>
        </div>
      </section>

      {/* ── METHODOLOGY & REGULATORY CITATION ── */}
      <section id="metodologi" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-6 sm:p-8 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-subtle)] space-y-4">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--brand-clinical)]">
            <Database size={16} strokeWidth={1.75} />
            <span>Sumber Data Resmi &amp; Terpercaya</span>
          </div>

          <h2 className="text-xl sm:text-2xl font-bold text-[var(--text-primary)] tracking-tight">
            Data Resmi dari Badan POM &amp; Kementerian Kesehatan RI
          </h2>

          <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed max-w-3xl">
            Semua nama obat, nomor izin edar, dan aturan penggunaan pada MedikaGuard ID diambil langsung dari rujukan resmi <strong>Badan Pengawas Obat dan Makanan (BPOM) RI</strong> serta <strong>Daftar Obat Esensial Nasional (DOEN) Kementerian Kesehatan RI</strong>. Kami tidak membuat data sendiri sehingga Anda mendapatkan informasi yang akurat dan dapat dipercaya.
          </p>

          <div className="pt-2 flex flex-wrap gap-4 text-xs font-mono text-[var(--text-muted)]">
            <span>• Data Terverifikasi BPOM RI</span>
            <span>• Informasi Aturan Minum Jelas</span>
            <span>• Privasi Anda Terjaga</span>
          </div>
        </div>
      </section>

      {/* ── FINAL CTA & DISCLAIMER ── */}
      <section id="faq" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        <div className="space-y-3">
          <h2 className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)] tracking-tight">
            Ingin Memastikan Obat Anda Aman?
          </h2>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)] max-w-xl mx-auto">
            Gunakan MedikaGuard ID sekarang langsung dari browser Anda. Gratis, mudah, dan tidak perlu mengunduh aplikasi tambahan.
          </p>
        </div>

        <div>
          <Link href="/app">
            <Button
              variant="primary"
              size="lg"
              rightIcon={<ArrowRight size={16} strokeWidth={2} />}
            >
              Mulai Periksa Obat Sekarang
            </Button>
          </Link>
        </div>

        {/* Pernyataan singkat yang ramah dan mudah dipahami */}
        <p className="text-xs text-[var(--text-muted)] max-w-lg mx-auto leading-relaxed">
          Catatan: Layanan ini adalah alat bantu informasi awal. Jika Anda ragu, mengalami gejala sakit berat, atau memiliki kondisi khusus, selalu tanyakan kepada dokter atau apoteker terdekat.
        </p>
      </section>
    </div>
  );
}
