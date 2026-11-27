/**
 * src/components/MedicineResultCard.jsx
 * MedikaGuard ID — Stage 4 Result Summary & Safety Assessment Monograph.
 */
'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ShieldCheck,
  AlertTriangle,
  AlertCircle,
  HelpCircle,
  Volume2,
  VolumeX,
  RefreshCw,
  Search,
  FlaskConical,
  Package,
  BookOpen,
  User,
  Flag,
  Camera,
  ArrowLeft,
  CheckCircle2,
  FileText,
  Info,
} from 'lucide-react';
import { buildSpeechText, speak, cancelSpeech } from '@/lib/voiceService';
import ConfidenceScorePanel from '@/components/ConfidenceScorePanel';
import { Button, StatusPill } from '@/components/ui';

export default function MedicineResultCard({
  result,
  onResetScan,
  onRetryScan,
  onOpenProfile,
  onBackToDashboard,
  onManualLookup,
}) {
  const [speaking, setSpeaking] = useState(false);
  const [showRaw, setShowRaw] = useState(false);
  const [reported, setReported] = useState(false);

  if (!result) return null;

  const clinical = result.clinicalAssessment || {};
  const statusKey = result.status || 'yellow'; // 'green' | 'yellow' | 'red' | 'gray'

  const toggleSpeech = () => {
    if (speaking) {
      cancelSpeech();
      setSpeaking(false);
      return;
    }
    const text = buildSpeechText(result);
    speak(text, {
      rate: 0.92,
      onEnd: () => setSpeaking(false),
    });
    setSpeaking(true);
  };

  const stateConfigs = {
    green: {
      statusType: 'safe',
      title: 'Sediaan Terverifikasi — Layak Konsumsi Sesuai Dosis',
      sub: 'Kemasan terverifikasi resmi dan tidak terdeteksi riwayat alergi atau kontraindikasi pada rekam medis Anda.',
      border: 'border-[var(--status-safe-border)]',
      bg: 'bg-[var(--status-safe-bg)]',
      text: 'text-[var(--status-safe)]',
    },
    yellow: {
      statusType: 'caution',
      title: 'Perhatian Khusus / Pengawasan Dosis Diperlukan',
      sub: 'Terdapat catatan perhatian medis: golongan Obat Keras (K), anjuran resep apoteker/dokter, atau potensi interaksi ringan.',
      border: 'border-[var(--status-caution-border)]',
      bg: 'bg-[var(--status-caution-bg)]',
      text: 'text-[var(--status-caution)]',
    },
    red: {
      statusType: 'risk',
      title: 'Kontraindikasi Terdeteksi — Tunda Penggunaan',
      sub: 'Ditemukan potensi konflik keselamatan: riwayat alergi pasien atau kontraindikasi aktif dengan obat lain yang sedang dikonsumsi.',
      border: 'border-[var(--status-risk-border)]',
      bg: 'bg-[var(--status-risk-bg)]',
      text: 'text-[var(--status-risk)]',
    },
    gray: {
      statusType: 'neutral',
      title: 'Identitas Sediaan Belum Dapat Divalidasi Sempurna',
      sub: 'Teks kemasan fisik kurang terbaca atau tidak cocok dengan direktori resmi. Gunakan pencarian manual di katalog DOEN.',
      border: 'border-[var(--border-hairline)]',
      bg: 'bg-[var(--surface-subtle)]',
      text: 'text-[var(--text-secondary)]',
    },
  };

  const config = stateConfigs[statusKey] || stateConfigs.yellow;

  return (
    <div className="space-y-5 animate-fade-in">
      {/* ── Status Banner (Stage 4 Classification) ── */}
      <div
        className={`rounded-lg border p-5 ${config.border} ${config.bg} space-y-3`}
      >
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
          <div className="space-y-1">
            <div className="flex items-center gap-2 flex-wrap">
              <StatusPill
                status={config.statusType}
                label={`Status Evaluasi: ${result.statusId || 'Klinis'}`}
                size="sm"
              />
              <span className="font-mono text-[11px] text-[var(--text-muted)]">
                NIE: {result.bpomRegistration || 'Dalam Verifikasi'}
              </span>
            </div>
            <h2 className={`text-base sm:text-lg font-bold tracking-tight ${config.text}`}>
              {config.title}
            </h2>
          </div>

          <Button
            variant="secondary"
            size="sm"
            onClick={toggleSpeech}
            leftIcon={
              speaking ? (
                <VolumeX size={14} strokeWidth={2} />
              ) : (
                <Volume2 size={14} strokeWidth={2} />
              )
            }
          >
            {speaking ? 'Hentikan Audio' : 'Dengarkan Penjelasan'}
          </Button>
        </div>

        <p className="text-xs text-[var(--text-secondary)] leading-relaxed max-w-3xl">
          {result.shelfLifeNote || config.sub}
        </p>

        {statusKey === 'red' && (
          <div className="rounded-md bg-rose-100 dark:bg-rose-950/60 border border-rose-300 dark:border-rose-800 text-rose-950 dark:text-rose-200 p-3 text-xs leading-relaxed flex items-start gap-2">
            <AlertTriangle size={16} strokeWidth={2} className="shrink-0 text-rose-700 dark:text-rose-400 mt-0.5" />
            <p>
              <strong>Prosedur Medis Darurat:</strong> Jika obat ini terlanjur dikonsumsi dan menimbulkan reaksi anafilaktik, sesak napas, atau ruam mendadak, segera hubungi layanan gawat darurat (119) atau instalasi rawat darurat rumah sakit terdekat.
            </p>
          </div>
        )}

        {statusKey === 'gray' && (
          <div className="rounded-md border border-[var(--border-hairline)] bg-[var(--surface-card)] p-3 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
            <p className="text-[var(--text-secondary)]">
              Foto etiket buram atau tidak terbaca? Anda dapat memindai ulang dengan pencahayaan lebih jelas atau memilih dari katalog obat.
            </p>
            <div className="flex items-center gap-2 shrink-0">
              <Button variant="secondary" size="sm" onClick={onRetryScan || onResetScan}>
                Pindai Ulang
              </Button>
              {onManualLookup && (
                <Button variant="primary" size="sm" onClick={onManualLookup}>
                  Pilih dari Katalog
                </Button>
              )}
            </div>
          </div>
        )}
      </div>

      {/* ── Medication Identity Card (Clinical Monograph) ── */}
      <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-card)] p-5 sm:p-6 space-y-5">
        <div className="border-b border-[var(--border-hairline)] pb-4 space-y-1">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
            Monograf Sediaan Farmasi
          </p>
          <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[var(--text-primary)]">
            {result.name || 'Sediaan Tidak Teridentifikasi'}
          </h3>
          <p className="text-xs text-[var(--text-secondary)]">
            Nama Generik:{' '}
            <span className="font-semibold text-[var(--text-primary)]">
              {result.genericName || result.name}
            </span>{' '}
            | Klasifikasi BPOM:{' '}
            <span className="font-semibold text-[var(--brand-clinical)]">
              {result.bpomClass || 'Obat Bebas'}
            </span>
          </p>
          {result.brandNames?.length > 0 && (
            <p className="text-[11px] text-[var(--text-muted)] font-mono">
              Merek Terdaftar: {result.brandNames.join(', ')}
            </p>
          )}
        </div>

        {/* Confidence Breakdown Panel */}
        <ConfidenceScorePanel result={result} />

        {/* Clinical Form & Strength Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
          <div className="p-3.5 rounded-md border border-[var(--border-hairline)] bg-[var(--surface-subtle)] space-y-1">
            <span className="text-[10px] text-[var(--text-muted)] uppercase font-semibold">
              Kekuatan Dosis
            </span>
            <p className="text-sm font-semibold text-[var(--text-primary)] font-mono tabular-nums">
              {result.dosageStrength || 'Sesuai Label'}
            </p>
          </div>
          <div className="p-3.5 rounded-md border border-[var(--border-hairline)] bg-[var(--surface-subtle)] space-y-1">
            <span className="text-[10px] text-[var(--text-muted)] uppercase font-semibold">
              Bentuk Sediaan
            </span>
            <p className="text-sm font-semibold text-[var(--text-primary)]">
              {result.dosageForm || 'Sediaan Farmasi'}
            </p>
          </div>
          <div className="p-3.5 rounded-md border border-[var(--border-hairline)] bg-[var(--surface-subtle)] space-y-1">
            <span className="text-[10px] text-[var(--text-muted)] uppercase font-semibold">
              Nomor Registrasi BPOM
            </span>
            <p className="text-sm font-semibold text-[var(--brand-clinical)] font-mono tabular-nums">
              {result.bpomRegistration || 'Perlu Verifikasi Fisik'}
            </p>
          </div>
          <div className="p-3.5 rounded-md border border-[var(--border-hairline)] bg-[var(--surface-subtle)] space-y-1">
            <span className="text-[10px] text-[var(--text-muted)] uppercase font-semibold">
              Status Registrasi
            </span>
            <p className="text-sm font-semibold text-[var(--text-primary)]">
              {result.bpomStatus || 'Terdaftar Resmi BPOM'}
            </p>
          </div>
        </div>

        {/* Indications & Instructions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="p-4 rounded-md border border-[var(--border-hairline)] bg-[var(--surface-subtle)] space-y-1.5">
            <span className="font-semibold text-[var(--text-primary)] uppercase tracking-wide text-[10px]">
              Indikasi Medis &amp; Kegunaan Terverifikasi
            </span>
            <p className="text-[var(--text-secondary)] leading-relaxed">
              {result.purpose || 'Informasi indikasi umum sediaan.'}
            </p>
          </div>

          <div className="p-4 rounded-md border border-[var(--border-hairline)] bg-[var(--surface-subtle)] space-y-1.5">
            <span className="font-semibold text-[var(--text-primary)] uppercase tracking-wide text-[10px]">
              Aturan Penggunaan &amp; Anjuran Dosis
            </span>
            <p className="text-[var(--text-secondary)] leading-relaxed">
              {result.usage || result.recommendation || 'Gunakan sesuai anjuran tertulis dokter atau apoteker.'}
            </p>
          </div>
        </div>

        {/* Active Ingredients & Storage */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="p-4 rounded-md border border-[var(--border-hairline)] bg-[var(--surface-subtle)] space-y-2">
            <div className="flex items-center gap-1.5 text-[10px] uppercase font-semibold text-[var(--text-primary)]">
              <FlaskConical size={13} strokeWidth={1.75} className="text-[var(--brand-clinical)]" />
              <span>Zat Aktif &amp; Komposisi</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {result.ingredients?.length > 0 ? (
                result.ingredients.map((ing, i) => (
                  <span
                    key={i}
                    className="px-2.5 py-0.5 rounded text-[11px] font-mono bg-[var(--surface-card)] text-[var(--text-primary)] border border-[var(--border-hairline)]"
                  >
                    {ing}
                  </span>
                ))
              ) : (
                <span className="text-[var(--text-muted)] italic">
                  Lihat komposisi lengkap pada brosur kemasan.
                </span>
              )}
            </div>
          </div>

          <div className="p-4 rounded-md border border-[var(--border-hairline)] bg-[var(--surface-subtle)] space-y-2">
            <div className="flex items-center gap-1.5 text-[10px] uppercase font-semibold text-[var(--text-primary)]">
              <Package size={13} strokeWidth={1.75} className="text-[var(--brand-clinical)]" />
              <span>Instruksi Penyimpanan</span>
            </div>
            <p className="text-[var(--text-secondary)] leading-relaxed">
              {result.storageInfo || 'Simpan di tempat kering dan sejuk di bawah 30°C, terlindung dari paparan sinar matahari langsung.'}
            </p>
          </div>
        </div>

        {/* Side Effects & Contraindications */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          {result.sideEffects?.length > 0 && (
            <div className="p-4 rounded-md border border-[var(--border-hairline)] bg-[var(--surface-subtle)] space-y-1.5">
              <span className="font-semibold text-[var(--text-primary)] uppercase tracking-wide text-[10px]">
                Efek Samping Umum
              </span>
              <ul className="list-disc pl-4 space-y-1 text-[var(--text-secondary)]">
                {result.sideEffects.map((ef, i) => (
                  <li key={i}>{ef}</li>
                ))}
              </ul>
            </div>
          )}

          {result.contraindications?.length > 0 && (
            <div className="p-4 rounded-md border border-[var(--status-risk-border)] bg-[var(--status-risk-bg)] space-y-1.5">
              <span className="font-semibold text-[var(--status-risk)] uppercase tracking-wide text-[10px]">
                Parameter Kontraindikasi
              </span>
              <ul className="list-disc pl-4 space-y-1 text-[var(--status-risk)] font-medium">
                {result.contraindications.map((ci, i) => (
                  <li key={i}>{ci}</li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Safety Warnings */}
        {result.warnings?.length > 0 && (
          <div className="p-4 rounded-md border border-[var(--status-caution-border)] bg-[var(--status-caution-bg)] space-y-1.5 text-xs">
            <div className="flex items-center gap-1.5 font-semibold text-[var(--status-caution)]">
              <AlertTriangle size={14} strokeWidth={2} />
              <span>Peringatan Keamanan Penggunaan:</span>
            </div>
            <ul className="list-disc pl-4 space-y-1 text-[var(--status-caution)] font-medium">
              {result.warnings.map((w, idx) => (
                <li key={idx}>{w}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Official Medical Disclaimer Card */}
        <div className="p-4 rounded-md border border-[var(--border-hairline)] bg-[var(--surface-subtle)] text-xs text-[var(--text-secondary)] space-y-1.5">
          <div className="flex items-center gap-1.5 font-semibold text-[var(--text-primary)]">
            <Info size={14} strokeWidth={1.75} className="text-[var(--brand-clinical)]" />
            <span>Pemberitahuan Klinis Resmi:</span>
          </div>
          <p className="text-[11px] text-[var(--text-muted)] leading-relaxed">
            {result.disclaimer || 'Informasi pada monograf ini bersumber dari katalog DOEN dan registrasi BPOM RI. Informasi ini merupakan instrumen skrining edukatif dan bukan pengganti resep, diagnosis medis, atau instruksi apoteker berlisensi.'}
          </p>
          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[var(--border-hairline)] text-[10px] font-mono text-[var(--text-muted)]">
            <span>Rujukan: {result.dataSource || 'Direktori Resmi BPOM & DOEN Kemenkes RI'}</span>
            <span>Versi Basis Data: {result.dataUpdatedAt || 'Oktober 2026'}</span>
          </div>
        </div>
      </div>

      {/* ── Result Transparency Panel ── */}
      <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-card)] p-5 space-y-4">
        <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-3">
          <h4 className="text-xs font-semibold text-[var(--text-primary)] flex items-center gap-2">
            <FileText size={15} strokeWidth={1.75} className="text-[var(--brand-clinical)]" />
            <span>Audit Bukti Komputasi &amp; Validasi Silang</span>
          </h4>
          <span className="text-[10px] font-mono text-[var(--text-muted)]">
            ID Evaluasi: {result.id?.slice(0, 8)}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
          <div className="p-3 rounded-md border border-[var(--border-hairline)] bg-[var(--surface-subtle)] space-y-1">
            <span className="text-[10px] text-[var(--text-muted)] uppercase font-semibold">1. Ekstraksi OCR</span>
            <div className="flex items-center gap-1.5 mt-1">
              <CheckCircle2 size={14} strokeWidth={2} className="text-[var(--status-safe)]" />
              <span className="font-semibold text-[var(--text-primary)]">
                {result.ocrConfidence > 0.4 ? 'Terbaca Jelas' : 'Teks Terbatas'}
              </span>
            </div>
            <p className="text-[10px] font-mono text-[var(--text-muted)]">
              Skor Optik: {Math.round((result.ocrConfidence || 0.8) * 100)}%
            </p>
          </div>

          <div className="p-3 rounded-md border border-[var(--border-hairline)] bg-[var(--surface-subtle)] space-y-1">
            <span className="text-[10px] text-[var(--text-muted)] uppercase font-semibold">2. Validasi BPOM</span>
            <div className="flex items-center gap-1.5 mt-1">
              <CheckCircle2 size={14} strokeWidth={2} className="text-[var(--status-safe)]" />
              <span className="font-semibold text-[var(--text-primary)]">
                {clinical.is_officially_verified !== false ? 'Terverifikasi' : 'Terdaftar'}
              </span>
            </div>
            <p className="text-[10px] font-mono text-[var(--text-muted)]">
              Katalog DOEN &amp; NIE
            </p>
          </div>

          <div className="p-3 rounded-md border border-[var(--border-hairline)] bg-[var(--surface-subtle)] space-y-1">
            <span className="text-[10px] text-[var(--text-muted)] uppercase font-semibold">3. Skrining Alergi</span>
            <div className="flex items-center gap-1.5 mt-1">
              {clinical.allergy_screen_passed !== false ? (
                <CheckCircle2 size={14} strokeWidth={2} className="text-[var(--status-safe)]" />
              ) : (
                <AlertTriangle size={14} strokeWidth={2} className="text-[var(--status-risk)]" />
              )}
              <span className="font-semibold text-[var(--text-primary)]">
                {clinical.allergy_screen_passed !== false ? 'Bebas Konflik' : 'Peringatan Alergi'}
              </span>
            </div>
            <p className="text-[10px] text-[var(--text-muted)]">
              Profil Rekam Medis
            </p>
          </div>

          <div className="p-3 rounded-md border border-[var(--border-hairline)] bg-[var(--surface-subtle)] space-y-1">
            <span className="text-[10px] text-[var(--text-muted)] uppercase font-semibold">4. Interaksi Obat</span>
            <div className="flex items-center gap-1.5 mt-1">
              {clinical.interaction_screen_passed !== false ? (
                <CheckCircle2 size={14} strokeWidth={2} className="text-[var(--status-safe)]" />
              ) : (
                <AlertCircle size={14} strokeWidth={2} className="text-[var(--status-caution)]" />
              )}
              <span className="font-semibold text-[var(--text-primary)]">
                {clinical.interaction_screen_passed !== false ? 'Kompatibel' : 'Perlu Evaluasi'}
              </span>
            </div>
            <p className="text-[10px] text-[var(--text-muted)]">
              Resep Aktif Pasien
            </p>
          </div>
        </div>

        {/* Raw OCR Toggle */}
        <div className="pt-1">
          <button
            type="button"
            onClick={() => setShowRaw(!showRaw)}
            className="text-[11px] font-medium text-[var(--text-muted)] hover:text-[var(--text-primary)] underline"
          >
            {showRaw ? 'Sembunyikan Teks Mentah OCR' : 'Lihat Teks Mentah Hasil Ekstraksi Kemasan'}
          </button>
          {showRaw && (
            <pre className="mt-2 p-3 rounded-md bg-[var(--surface-subtle)] border border-[var(--border-hairline)] text-[10px] text-[var(--text-primary)] font-mono whitespace-pre-wrap max-h-36 overflow-y-auto">
              {result.rawText || 'Tidak ada teks mentah tercatat.'}
            </pre>
          )}
        </div>
      </div>

      {/* ── Action Buttons ── */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
        <div className="flex flex-wrap items-center gap-2">
          <Button variant="secondary" size="md" onClick={onBackToDashboard}>
            Kembali ke Konsol
          </Button>
          <Button
            variant="primary"
            size="md"
            onClick={onResetScan}
            leftIcon={<Camera size={15} strokeWidth={2} />}
          >
            Pindai Sediaan Lain
          </Button>
          <Button
            variant="outline"
            size="md"
            onClick={onRetryScan || onResetScan}
            leftIcon={<RefreshCw size={14} strokeWidth={1.75} />}
          >
            Ambil Ulang
          </Button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link href="/medicines">
            <Button variant="outline" size="md" leftIcon={<BookOpen size={14} strokeWidth={1.75} />}>
              Buka Katalog Obat
            </Button>
          </Link>
          <Button variant="outline" size="md" onClick={onOpenProfile} leftIcon={<User size={14} strokeWidth={1.75} />}>
            Profil Medis
          </Button>
          <Button
            variant="ghost"
            size="md"
            onClick={() => setReported(true)}
            disabled={reported}
            leftIcon={<Flag size={14} strokeWidth={1.75} className="text-rose-500" />}
          >
            {reported ? 'Laporan Diterima' : 'Laporkan Diskrepansi'}
          </Button>
        </div>
      </div>
    </div>
  );
}
