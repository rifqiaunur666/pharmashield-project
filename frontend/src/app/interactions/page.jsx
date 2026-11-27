/**
 * src/app/interactions/page.jsx
 * MedikaGuard ID — Precision Clinical Drug-Drug & Patient Allergy Interaction Checker.
 *
 * Designed according to anti-slop clinical standards:
 * - Clear clinical hierarchy, fast visual scanning
 * - Patient allergy cross-check with active user profile
 * - Preset clinical combinations for quick evaluation
 * - Pairwise interaction details with pharmacological mechanism and pharmacist recommendation
 * - Zero emoji, full keyboard navigation, WCAG AA contrast
 */
'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  GitCompare,
  Plus,
  X,
  AlertTriangle,
  AlertCircle,
  CheckCircle2,
  Info,
  ArrowRight,
  Pill,
  UserCheck,
  ShieldCheck,
  Sparkles,
  HelpCircle,
} from 'lucide-react';
import { checkDrugInteractions } from '@/lib/api';
import { useAuth } from '@/lib/AuthContext';
import { INDONESIA_MEDICINES } from '@/lib/indonesiaMedicineCatalog';
import {
  PageHeader,
  Input,
  Button,
  StatusPill,
  EmptyState,
} from '@/components/ui';

const PRESET_COMBINATIONS = [
  { label: 'Ibuprofen + Aspirin', drugs: ['Ibuprofen 400mg', 'Aspirin'] },
  { label: 'Warfarin + Aspirin', drugs: ['Warfarin', 'Aspirin'] },
  { label: 'Paracetamol + Ibuprofen', drugs: ['Paracetamol 500mg', 'Ibuprofen 400mg'] },
  { label: 'Metformin + Captopril', drugs: ['Metformin 500mg', 'Captopril'] },
];

export default function DrugInteractionsPage() {
  const { user } = useAuth();
  const [selectedDrugs, setSelectedDrugs] = useState(['Ibuprofen 400mg', 'Aspirin']);
  const [inputVal, setInputVal] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [showSuggestions, setShowSuggestions] = useState(false);

  // Cross-check selected drugs with patient profile allergies
  const patientAllergies = user?.medical_profile?.allergies || [];
  const detectedAllergyConflicts = useMemo(() => {
    if (!patientAllergies.length) return [];
    const conflicts = [];
    selectedDrugs.forEach((drug) => {
      const lowerDrug = drug.toLowerCase();
      patientAllergies.forEach((allergy) => {
        const lowerAllergy = allergy.toLowerCase();
        if (lowerDrug.includes(lowerAllergy) || lowerAllergy.includes(lowerDrug)) {
          conflicts.push({ drug, allergy });
        }
      });
    });
    return conflicts;
  }, [selectedDrugs, patientAllergies]);

  // Autocomplete suggestions
  const suggestions = useMemo(() => {
    if (!inputVal.trim()) return [];
    const q = inputVal.toLowerCase().trim();
    const matches = [];
    for (const med of INDONESIA_MEDICINES) {
      if (med.name.toLowerCase().includes(q)) {
        matches.push(med.name);
      }
      for (const brand of med.brandNames || []) {
        if (brand.toLowerCase().includes(q) && !matches.includes(brand)) {
          matches.push(brand);
        }
      }
      if (matches.length >= 8) break;
    }
    return matches;
  }, [inputVal]);

  const handleAddDrug = (name) => {
    const trimmed = (name || inputVal).trim();
    if (!trimmed) return;
    if (selectedDrugs.includes(trimmed)) {
      setError(`Sediaan "${trimmed}" sudah ada di dalam daftar pengujian.`);
      return;
    }
    if (selectedDrugs.length >= 8) {
      setError('Maksimal pengujian adalah 8 sediaan sekaligus.');
      return;
    }
    setSelectedDrugs([...selectedDrugs, trimmed]);
    setInputVal('');
    setShowSuggestions(false);
    setError(null);
    setResult(null);
  };

  const handleRemoveDrug = (index) => {
    const updated = selectedDrugs.filter((_, i) => i !== index);
    setSelectedDrugs(updated);
    setResult(null);
  };

  const handleApplyPreset = (drugs) => {
    setSelectedDrugs(drugs);
    setInputVal('');
    setShowSuggestions(false);
    setError(null);
    setResult(null);
  };

  const handleCheck = async () => {
    if (selectedDrugs.length < 2) {
      setError('Pilih minimal 2 obat untuk memeriksa potensi interaksi klinis.');
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const data = await checkDrugInteractions(selectedDrugs);
      setResult(data);
    } catch (err) {
      console.error('[Interactions] Pemeriksaan gagal:', err);
      setError(err.message || 'Gagal memeriksa interaksi obat. Pastikan server aktif.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader
        title="Uji Interaksi Antar-Obat &amp; Skrining Alergi"
        description="Analisis kompatibilitas farmakokinetik dan farmakodinamik antara kombinasi obat serta validasi silang terhadap rekam alergi pasien."
        breadcrumbs={[
          { label: 'Konsol', href: '/app' },
          { label: 'Uji Interaksi Obat' },
        ]}
      />

      {/* ── Selection & Input Workspace ── */}
      <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-card)] p-5 sm:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[var(--border-hairline)] pb-4">
          <div className="space-y-1">
            <h2 className="text-base font-bold text-[var(--text-primary)]">
              Daftar Sediaan yang Diuji
            </h2>
            <p className="text-xs text-[var(--text-secondary)]">
              Masukkan minimal dua jenis obat untuk menganalisis risiko toksisitas atau penurunan efikasi terapi.
            </p>
          </div>

          {/* Quick Presets */}
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-[11px] font-mono text-[var(--text-muted)] hidden sm:inline">
              Uji Cepat:
            </span>
            {PRESET_COMBINATIONS.map((preset, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handleApplyPreset(preset.drugs)}
                className="text-[11px] font-mono px-2 py-1 rounded bg-[var(--surface-subtle)] hover:bg-[var(--surface-card)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] border border-[var(--border-hairline)] transition-colors"
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        {/* Input & Autocomplete */}
        <div className="relative">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleAddDrug();
            }}
            className="flex flex-col sm:flex-row gap-2.5"
          >
            <div className="flex-1">
              <Input
                value={inputVal}
                onChange={(e) => {
                  setInputVal(e.target.value);
                  setShowSuggestions(true);
                  if (error) setError(null);
                }}
                onFocus={() => setShowSuggestions(true)}
                placeholder="Ketik nama generik atau merk obat (misal: Paracetamol, Ibuprofen, Warfarin, Aspirin)..."
                leftIcon={<Pill size={15} strokeWidth={1.75} />}
              />
            </div>
            <Button
              type="submit"
              variant="secondary"
              size="md"
              leftIcon={<Plus size={15} strokeWidth={2} />}
              disabled={!inputVal.trim()}
              className="sm:w-auto"
            >
              Tambahkan
            </Button>
          </form>

          {/* Autocomplete Dropdown */}
          {showSuggestions && suggestions.length > 0 && (
            <div className="absolute z-20 w-full mt-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--surface-card)] shadow-lg overflow-hidden divide-y divide-[var(--border-hairline)] text-xs">
              {suggestions.map((item, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleAddDrug(item)}
                  className="w-full text-left px-3.5 py-2.5 hover:bg-[var(--surface-subtle)] flex items-center justify-between text-[var(--text-primary)] transition-colors"
                >
                  <span className="font-medium">{item}</span>
                  <span className="text-[11px] font-mono text-[var(--brand-clinical)]">Pilih Sediaan</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Selected Drugs Chips */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold uppercase tracking-wider text-[var(--text-muted)] text-[11px]">
              Daftar Terpilih ({selectedDrugs.length} sediaan):
            </span>
            {selectedDrugs.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  setSelectedDrugs([]);
                  setResult(null);
                }}
                className="text-[11px] text-[var(--text-muted)] hover:text-[var(--status-risk)]"
              >
                Kosongkan Semua
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2 p-3 rounded-md border border-[var(--border-hairline)] bg-[var(--surface-subtle)] min-h-[52px]">
            {selectedDrugs.length === 0 ? (
              <span className="text-xs text-[var(--text-muted)] italic">
                Belum ada obat yang dipilih. Masukkan minimal 2 nama obat di atas untuk mengecek apakah aman diminum bersamaan.
              </span>
            ) : (
              selectedDrugs.map((drug, index) => (
                <span
                  key={index}
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md text-xs font-mono font-medium bg-[var(--surface-card)] text-[var(--text-primary)] border border-[var(--border-hairline)] shadow-2xs"
                >
                  <Pill size={13} strokeWidth={1.75} className="text-[var(--brand-clinical)]" />
                  <span>{drug}</span>
                  <button
                    type="button"
                    onClick={() => handleRemoveDrug(index)}
                    aria-label={`Hapus ${drug}`}
                    className="p-1 rounded text-[var(--text-muted)] hover:text-[var(--status-risk)] hover:bg-[var(--surface-subtle)] transition-colors"
                  >
                    <X size={13} strokeWidth={2} />
                  </button>
                </span>
              ))
            )}
          </div>
        </div>

        {/* Patient Allergy Alert Warning */}
        {detectedAllergyConflicts.length > 0 && (
          <div className="rounded-md border border-[var(--status-risk-border)] bg-[var(--status-risk-bg)] p-4 text-xs text-[var(--status-risk)] space-y-1.5 animate-fade-in">
            <div className="flex items-center gap-2 font-bold text-sm">
              <AlertTriangle size={16} strokeWidth={2} />
              <span>Peringatan: Kandungan Obat Cocok dengan Catatan Alergi Anda</span>
            </div>
            <p className="leading-relaxed">
              Profil kesehatan Anda mencatat adanya alergi terhadap obat yang Anda pilih:
            </p>
            <ul className="list-disc list-inside font-mono text-[11px] font-semibold space-y-0.5">
              {detectedAllergyConflicts.map((c, idx) => (
                <li key={idx}>
                  Obat &quot;{c.drug}&quot; berpotensi memicu reaksi alergi Anda (&quot;{c.allergy}&quot;)
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Error notification */}
        {error && (
          <div className="p-3.5 rounded-md border border-[var(--status-risk-border)] bg-[var(--status-risk-bg)] text-xs text-[var(--status-risk)] flex items-center gap-2">
            <AlertTriangle size={15} strokeWidth={2} className="shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Action Button */}
        <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-[var(--border-hairline)]">
          <p className="text-[11px] text-[var(--text-muted)]">
            Basis data pengujian mencakup 1.223 sediaan obat resmi terindeks DOEN &amp; BPOM RI.
          </p>

          <Button
            variant="primary"
            size="md"
            onClick={handleCheck}
            disabled={selectedDrugs.length < 2 || isLoading}
            isLoading={isLoading}
            leftIcon={<GitCompare size={16} strokeWidth={2} />}
            className="w-full sm:w-auto"
          >
            Mulai Uji Interaksi Klinis
          </Button>
        </div>
      </div>

      {/* ── Results Monograph Display ── */}
      {result && (
        <div className="space-y-5 animate-fade-in">
          {/* Main Status Header */}
          <div
            className={`rounded-lg border p-5 sm:p-6 space-y-4 ${
              result.status_code === 'dangerous'
                ? 'border-[var(--status-risk-border)] bg-[var(--status-risk-bg)]'
                : result.status_code === 'caution'
                ? 'border-[var(--status-caution-border)] bg-[var(--status-caution-bg)]'
                : 'border-[var(--status-safe-border)] bg-[var(--status-safe-bg)]'
            }`}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-1">
                <StatusPill
                  status={
                    result.status_code === 'dangerous'
                      ? 'risk'
                      : result.status_code === 'caution'
                      ? 'caution'
                      : 'safe'
                  }
                  label={
                    result.status_code === 'dangerous'
                      ? 'Tingkat Peringatan: Kontraindikasi Mayor'
                      : result.status_code === 'caution'
                      ? 'Tingkat Peringatan: Perhatian / Evaluasi Dosis'
                      : 'Tingkat Peringatan: Kompatibel Tanpa Interaksi Bermakna'
                  }
                  size="sm"
                />
                <h3 className="text-lg sm:text-xl font-bold tracking-tight text-[var(--text-primary)]">
                  {result.status}
                </h3>
              </div>

              <span className="font-mono text-xs text-[var(--text-muted)] tabular-nums">
                {selectedDrugs.length} Sediaan Teruji
              </span>
            </div>

            <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed max-w-3xl">
              {result.summary}
            </p>

            {/* Detailed Pairwise Interactions */}
            {result.interactions && result.interactions.length > 0 ? (
              <div className="space-y-4 pt-4 border-t border-[var(--border-hairline)]">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--text-primary)]">
                  Temuan Interaksi Terinci ({result.interactions.length}):
                </h4>

                <div className="space-y-3">
                  {result.interactions.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-4 sm:p-5 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-card)] space-y-3 text-xs shadow-2xs"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-2.5">
                        <div className="flex items-center gap-2">
                          <GitCompare size={15} className="text-[var(--brand-clinical)] shrink-0" />
                          <h5 className="font-bold text-sm text-[var(--text-primary)]">
                            {item.title}
                          </h5>
                        </div>
                        <StatusPill
                          status={item.severity === 'Berbahaya' ? 'risk' : 'caution'}
                          label={`Derajat Keparahan: ${item.severity}`}
                          size="sm"
                        />
                      </div>

                      <div className="space-y-2 text-xs">
                        <div>
                          <span className="font-semibold text-[var(--text-primary)] block">
                            Mekanisme Farmakologi:
                          </span>
                          <p className="text-[var(--text-secondary)] leading-relaxed mt-0.5">
                            {item.mechanism}
                          </p>
                        </div>

                        <div className="p-3 rounded-md bg-[var(--surface-subtle)] border border-[var(--border-hairline)]">
                          <span className="font-semibold text-[var(--brand-clinical)] block mb-0.5">
                            Rekomendasi Apoteker / Panduan Tindakan:
                          </span>
                          <p className="text-[var(--text-primary)] leading-relaxed">
                            {item.recommendation}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="p-4 rounded-md border border-[var(--border-hairline)] bg-[var(--surface-card)] text-xs text-[var(--text-secondary)] flex items-center gap-3">
                <CheckCircle2 size={18} strokeWidth={2} className="text-[var(--status-safe)] shrink-0" />
                <p className="leading-relaxed">
                  Tidak terdeteksi interaksi negatif yang signifikan secara klinis antara kombinasi sediaan ini berdasarkan standar formularium nasional. Tetap gunakan sesuai anjuran dosis tertera.
                </p>
              </div>
            )}
          </div>

          {/* Medical Legal Disclaimer */}
          <div className="p-4 rounded-md border border-[var(--border-hairline)] bg-[var(--surface-card)] text-xs text-[var(--text-muted)] space-y-1.5 leading-relaxed">
            <div className="flex items-center gap-1.5 font-semibold text-[var(--text-primary)]">
              <Info size={15} strokeWidth={1.75} className="text-[var(--brand-clinical)] shrink-0" />
              <span>Pemberitahuan Medis Penggunaan Kombinasi Obat:</span>
            </div>
            <p>
              {result.disclaimer ||
                'Hasil analisis komputasi interaksi ini berfungsi sebagai instrumen skrining dan verifikasi pendukung. Pasien tidak disarankan menghentikan atau mengubah dosis pengobatan rutin tanpa konsultasi langsung dengan dokter spesialis atau apoteker yang merawat.'}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
