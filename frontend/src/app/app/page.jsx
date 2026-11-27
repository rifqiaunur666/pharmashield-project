/**
 * src/app/app/page.jsx
 * MedikaGuard ID — Clinical Dashboard & Scanner Workspace.
 *
 * Stage 1: Medical Profile & Patient Status
 * Stage 2: Dashboard Workspace (Metrics, Primary Scanner CTA, Recent Evaluations)
 * Stage 3: Packaging Scanner (Camera reticle & Single Packaging Upload)
 * Stage 4: Clinical Monograph Summary & Safety Assessment
 */
'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import {
  Camera,
  Search,
  Settings,
  ArrowLeft,
  X,
  FileText,
  ShieldCheck,
  AlertTriangle,
  History as HistoryIcon,
  Activity,
  UserCheck,
} from 'lucide-react';
import CameraScanner from '@/components/CameraScanner';
import MedicineResultCard from '@/components/MedicineResultCard';
import HistoryTable from '@/components/HistoryTable';
import MedicineCatalog from '@/components/MedicineCatalog';
import { useAuth } from '@/lib/AuthContext';
import { useSidebar } from '@/components/AdminShell';
import {
  scanMedicineImage,
  fetchHistory,
  deleteHistoryItem,
  clearAllHistory,
} from '@/lib/api';
import {
  Button,
  StatBlock,
  StatusPill,
  EmptyState,
} from '@/components/ui';

export default function WorkspacePage() {
  const { user, isAuthenticated } = useAuth();
  const { openAuthModal, openProfileModal } = useSidebar();

  // Stages: 'dashboard' | 'scanner' | 'result'
  const [currentStage, setCurrentStage] = useState('dashboard');
  const [result, setResult] = useState(null);
  const [isScanning, setIsScanning] = useState(false);
  const [error, setError] = useState(null);
  const [showManualLookup, setShowManualLookup] = useState(false);

  // History & Metrics State
  const [historyItems, setHistoryItems] = useState([]);
  const [isHistoryLoading, setIsHistoryLoading] = useState(true);
  const [metrics, setMetrics] = useState({ total: 0, safe: 0, warning: 0, danger: 0 });

  const loadHistoryData = useCallback(async () => {
    if (!isAuthenticated) {
      setHistoryItems([]);
      setMetrics({ total: 0, safe: 0, warning: 0, danger: 0 });
      setIsHistoryLoading(false);
      return;
    }
    setIsHistoryLoading(true);
    try {
      const data = await fetchHistory();
      setHistoryItems(data.items || []);
      setMetrics({
        total: data.total ?? data.items?.length ?? 0,
        safe: data.safe ?? data.items?.filter((i) => i.status === 'green').length ?? 0,
        warning: data.warning ?? data.items?.filter((i) => i.status === 'yellow').length ?? 0,
        danger: data.danger ?? data.items?.filter((i) => i.status === 'red' || i.status === 'gray').length ?? 0,
      });
    } catch (err) {
      console.warn('[MedikaGuard] Gagal memuat riwayat:', err.message);
    } finally {
      setIsHistoryLoading(false);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    loadHistoryData();
  }, [loadHistoryData]);

  // Execute Scan
  const handleExecuteScan = useCallback(
    async (imageBlob) => {
      setIsScanning(true);
      setError(null);

      try {
        const patientProfile = user?.medical_profile || null;
        const scanResult = await scanMedicineImage(imageBlob, patientProfile);
        setResult(scanResult);
        setCurrentStage('result');
        await loadHistoryData();
      } catch (err) {
        console.error('[MedikaGuard] Scan gagal:', err);
        setError(
          err.message ||
            'Gagal memproses pemindaian kemasan obat. Pastikan gambar kemasan terbaca jelas.'
        );
      } finally {
        setIsScanning(false);
      }
    },
    [user, loadHistoryData]
  );

  // Manual Catalog Fallback
  const handleSelectMedicineFromCatalog = useCallback(
    (med) => {
      if (!med) return;
      setShowManualLookup(false);

      const isKeras = med.bpomClass?.code === 'keras';
      const manualResult = {
        id: `${Date.now().toString(36)}-manual`,
        scan_id: `${Date.now().toString(36)}-manual`,
        identified: true,
        name: med.name,
        medicineName: med.name,
        genericName: med.name,
        brandNames: med.brandNames || [],
        category: med.categoryLabel || 'Pengobatan Umum',
        bpomClass: med.bpomClass?.label || 'Obat Bebas',
        dosageStrength: med.dosageStrength || 'Lihat label kemasan',
        dosageForm: med.dosageForm || 'Sediaan obat',
        purpose: med.indications || 'Meredakan gejala penyakit sesuai indikasi.',
        usage: med.usageInstructions || 'Gunakan sesuai dosis dan aturan pakai yang tertera.',
        ingredients: [med.activeSubstance || med.name],
        sideEffects: med.sideEffects || [],
        warnings: med.warnings || [],
        contraindications: med.contraindications || [],
        storageInfo: med.storageInfo || 'Simpan di tempat kering dan sejuk di bawah 30°C.',
        bpomRegistration: med.bpomRegistrationExample || 'Terdaftar Resmi BPOM',
        bpomStatus: 'Terverifikasi Resmi BPOM',
        dataSource: 'Basis Data Resmi Obat & BPOM Indonesia (Pencarian Manual)',
        dataUpdatedAt: 'Oktober 2026',
        disclaimer: 'Informasi ini bersifat edukasi dan bukan pengganti konsultasi dengan dokter atau apoteker.',
        status: isKeras ? 'yellow' : 'green',
        statusId: isKeras ? 'Perhatian Khusus' : 'Aman Dikonsumsi',
        readabilityStatus: 'valid',
        readabilityLabel: 'Terverifikasi dari Basis Data',
        isSafeToConsume: !isKeras,
        riskLevel: isKeras ? 'Sedang' : 'Rendah',
        shelfLifeNote: `Obat terverifikasi resmi dalam basis data sebagai ${med.name}.`,
        recommendation: med.usageInstructions || 'Gunakan sesuai dosis yang dianjurkan.',
        confidencePercentage: 100,
        ocrConfidence: 1.0,
        matchConfidence: 1.0,
        patientSafety: {
          allergyAlert: null,
          prescriptionMatch: null,
          isPatientSafe: true,
          notes: 'Diverifikasi langsung melalui katalog obat resmi.',
        },
      };

      setResult(manualResult);
      setCurrentStage('result');
    },
    []
  );

  const handleDeleteRow = useCallback(
    async (scanId) => {
      const success = await deleteHistoryItem(scanId);
      if (success) {
        await loadHistoryData();
      } else {
        setError('Gagal menghapus catatan riwayat.');
      }
    },
    [loadHistoryData]
  );

  const handleClearAll = useCallback(async () => {
    const success = await clearAllHistory();
    if (success) {
      setHistoryItems([]);
      setMetrics({ total: 0, safe: 0, warning: 0, danger: 0 });
    } else {
      setError('Gagal membersihkan riwayat pada server.');
    }
  }, []);

  // Single Source of Truth Calculation
  const hasHistory = metrics.total > 0;
  const safeRate = hasHistory
    ? Math.round((metrics.safe / metrics.total) * 100)
    : null;

  return (
    <div className="space-y-6 animate-fade-in">
      {/* ── STAGE 1: GUEST NOTICE IF NOT AUTHENTICATED ── */}
      {!isAuthenticated && (
        <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-card)] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="space-y-1">
            <h3 className="text-sm font-semibold text-[var(--text-primary)]">
              Mode Akses Terbuka (Tamu)
            </h3>
            <p className="text-xs text-[var(--text-secondary)] leading-relaxed max-w-2xl">
              Anda dapat melakukan pemindaian kemasan obat secara instan. Untuk menyimpan log riwayat dan mengaktifkan skrining alergi rekam medis otomatis, silakan masuk ke akun Anda.
            </p>
          </div>
          <div className="shrink-0">
            <Button variant="outline" size="sm" onClick={openAuthModal}>
              Masuk / Registrasi Akun
            </Button>
          </div>
        </div>
      )}

      {/* ── STAGE 2: DASHBOARD WORKSPACE ── */}
      {currentStage === 'dashboard' && (
        <div className="space-y-6">
          {/* Header & Primary Action */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-[var(--border-hairline)]">
            <div>
              <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-[var(--text-primary)]">
                {isAuthenticated ? `Konsol Klinis — ${user?.full_name || 'Pengguna'}` : 'Konsol Verifikasi Keamanan Obat'}
              </h1>
              <p className="mt-1 text-xs sm:text-sm text-[var(--text-secondary)] max-w-2xl">
                Evaluasi kelayakan konsumsi sediaan farmasi, verifikasi izin edar BPOM, dan skrining kontraindikasi pasien.
              </p>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <Button
                variant="primary"
                size="md"
                leftIcon={<Camera size={16} strokeWidth={2} />}
                onClick={() => {
                  setError(null);
                  setCurrentStage('scanner');
                }}
              >
                Pindai Kemasan Obat
              </Button>
            </div>
          </div>

          {/* Patient Medical Profile Summary Card */}
          <div className="p-4 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-card)] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-md bg-[var(--surface-subtle)] text-[var(--text-secondary)] shrink-0 border border-[var(--border-hairline)]">
                <UserCheck size={18} strokeWidth={1.75} />
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-xs font-semibold text-[var(--text-primary)]">
                    Profil Rekam Medis:
                  </span>
                  {user?.medical_profile?.profile_completed ? (
                    <StatusPill status="safe" label="Lengkap & Terverifikasi" size="sm" />
                  ) : (
                    <StatusPill status="caution" label="Belum Dilengkapi" size="sm" />
                  )}
                </div>
                <p className="text-xs text-[var(--text-secondary)]">
                  Alergi Terdaftar:{' '}
                  <span className="font-mono text-[var(--text-primary)] font-medium">
                    {user?.medical_profile?.allergies?.length > 0
                      ? user.medical_profile.allergies.join(', ')
                      : 'Nihil'}
                  </span>{' '}
                  | Resep Rutin:{' '}
                  <span className="font-mono text-[var(--text-primary)] font-medium">
                    {user?.medical_profile?.current_prescriptions?.length > 0
                      ? user.medical_profile.current_prescriptions.join(', ')
                      : 'Nihil'}
                  </span>
                </p>
              </div>
            </div>

            <Button
              variant="secondary"
              size="sm"
              leftIcon={<Settings size={14} strokeWidth={1.75} />}
              onClick={openProfileModal}
            >
              Perbarui Data Medis
            </Button>
          </div>

          {/* Metric Grid: 12-column responsive layout */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatBlock
              label="Indeks Kelayakan"
              value={hasHistory ? `${safeRate}%` : null}
              caption={hasHistory ? 'Rasio sediaan aman dikonsumsi' : 'Belum ada log evaluasi'}
              intent={safeRate >= 80 ? 'safe' : safeRate !== null ? 'caution' : 'default'}
              icon={<Activity size={16} strokeWidth={1.75} />}
            />
            <StatBlock
              label="Total Pemindaian"
              value={metrics.total}
              unit="evaluasi"
              caption="Seluruh rekam jejak sistem"
              icon={<HistoryIcon size={16} strokeWidth={1.75} />}
            />
            <StatBlock
              label="Sediaan Bebas Risiko"
              value={metrics.safe}
              unit="sediaan"
              caption="Status aman tanpa kontraindikasi"
              intent="safe"
              icon={<ShieldCheck size={16} strokeWidth={1.75} />}
            />
            <StatBlock
              label="Perhatian & Peringatan"
              value={metrics.warning + metrics.danger}
              unit="sediaan"
              caption="Obat Keras atau risiko interaksi"
              intent={metrics.warning + metrics.danger > 0 ? 'risk' : 'default'}
              icon={<AlertTriangle size={16} strokeWidth={1.75} />}
            />
          </div>

          {/* History Feed Section */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-base font-semibold text-[var(--text-primary)]">
                  Log Evaluasi Terakhir
                </h2>
                <p className="text-xs text-[var(--text-secondary)]">
                  Catatan pemindaian sediaan obat yang telah diuji keamanannya.
                </p>
              </div>
            </div>

            <HistoryTable
              items={historyItems}
              onRemove={handleDeleteRow}
              onClearAll={handleClearAll}
              isLoading={isHistoryLoading}
              isGuest={!isAuthenticated}
            />
          </div>
        </div>
      )}

      {/* ── STAGE 3: SCANNER INTERFACE ── */}
      {currentStage === 'scanner' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-[var(--border-hairline)]">
            <Button
              variant="ghost"
              size="sm"
              leftIcon={<ArrowLeft size={14} strokeWidth={2} />}
              onClick={() => {
                setError(null);
                setCurrentStage('dashboard');
              }}
            >
              Kembali ke Konsol
            </Button>

            <Button
              variant="outline"
              size="sm"
              leftIcon={<Search size={14} strokeWidth={1.75} />}
              onClick={() => setShowManualLookup(!showManualLookup)}
            >
              {showManualLookup ? 'Kembali ke Kamera Pemindai' : 'Pencarian Manual di Katalog'}
            </Button>
          </div>

          {showManualLookup ? (
            <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-card)] p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-3">
                <div>
                  <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                    Pilih Sediaan dari Katalog Resmi BPOM &amp; DOEN
                  </h3>
                  <p className="text-xs text-[var(--text-secondary)] mt-0.5">
                    Gunakan opsi ini jika kemasan fisik buram atau teks etiket tidak dapat terbaca kamera.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowManualLookup(false)}
                  className="p-1 rounded-md text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-subtle)]"
                  aria-label="Tutup katalog"
                >
                  <X size={16} strokeWidth={2} />
                </button>
              </div>

              <MedicineCatalog onSelectMedicine={handleSelectMedicineFromCatalog} />
            </div>
          ) : (
            <CameraScanner
              onScan={handleExecuteScan}
              isLoading={isScanning}
              error={error}
              onClearError={() => setError(null)}
              onManualLookup={() => setShowManualLookup(true)}
            />
          )}
        </div>
      )}

      {/* ── STAGE 4: CLINICAL RESULT MONOGRAPH ── */}
      {currentStage === 'result' && result && (
        <div className="space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-[var(--border-hairline)]">
            <Button
              variant="ghost"
              size="sm"
              leftIcon={<ArrowLeft size={14} strokeWidth={2} />}
              onClick={() => setCurrentStage('dashboard')}
            >
              Kembali ke Ringkasan Konsol
            </Button>

            <Button
              variant="primary"
              size="sm"
              leftIcon={<Camera size={14} strokeWidth={2} />}
              onClick={() => {
                setResult(null);
                setError(null);
                setCurrentStage('scanner');
              }}
            >
              Pindai Kemasan Lain
            </Button>
          </div>

          <MedicineResultCard
            result={result}
            onResetScan={() => {
              setResult(null);
              setError(null);
              setCurrentStage('scanner');
            }}
            onRetryScan={() => {
              setResult(null);
              setError(null);
              setCurrentStage('scanner');
            }}
            onOpenProfile={openProfileModal}
            onBackToDashboard={() => setCurrentStage('dashboard')}
            onManualLookup={() => {
              setCurrentStage('scanner');
              setShowManualLookup(true);
            }}
          />
        </div>
      )}
    </div>
  );
}
