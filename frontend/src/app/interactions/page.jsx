/**
 * src/app/interactions/page.jsx
 * MedikaGuard ID — Precision Clinical Drug Interaction Checker.
 */
'use client';

import React, { useState, useMemo } from 'react';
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
} from 'lucide-react';
import { checkDrugInteractions } from '@/lib/api';
import { INDONESIA_MEDICINES } from '@/lib/indonesiaMedicineCatalog';
import { PageHeader, Input, Button, StatusPill } from '@/components/ui';

export default function DrugInteractionsPage() {
  const [selectedDrugs, setSelectedDrugs] = useState(['Ibuprofen 400mg', 'Aspirin']);
  const [inputVal, setInputVal] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [showSuggestions, setShowSuggestions] = useState(false);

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
      setError('Maksimal pengujian adalah 8 obat sekaligus.');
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
        title="Uji Interaksi Antar-Obat (Drug-Drug Interactions)"
        description="Analisis kompatibilitas farmakokinetik dan farmakodinamik antara dua atau lebih obat untuk mencegah efek samping yang merugikan."
        breadcrumbs={[
          { label: 'Konsol', href: '/app' },
          { label: 'Uji Interaksi Obat' },
        ]}
      />

      {/* ── Selection Form ── */}
      <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-card)] p-5 sm:p-6 space-y-5">
        <div className="space-y-1">
          <h2 className="text-sm font-bold text-[var(--text-primary)]">
            Tambahkan Nama Obat ke Daftar Pengujian
          </h2>
          <p className="text-xs text-[var(--text-secondary)]">
            Ketik nama generik atau merk dagang obat Indonesia yang ingin diuji bersamaan.
          </p>
        </div>

        {/* Input & Autocomplete */}
        <div className="relative">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleAddDrug();
            }}
            className="flex gap-2"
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
                placeholder="Ketik nama obat (misal: Paracetamol, Ibuprofen, Antasida, Warfarin)..."
              />
            </div>
            <Button
              type="submit"
              variant="secondary"
              size="md"
              leftIcon={<Plus size={15} strokeWidth={2} />}
              disabled={!inputVal.trim()}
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
                  <span className="text-[11px] font-mono text-[var(--brand-clinical)]">Pilih</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Selected Drugs Tags */}
        <div className="space-y-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] block">
            Sediaan yang Sedang Diuji ({selectedDrugs.length}):
          </span>
          <div className="flex flex-wrap items-center gap-2 p-3 rounded-md border border-[var(--border-hairline)] bg-[var(--surface-subtle)] min-h-[48px]">
            {selectedDrugs.length === 0 ? (
              <span className="text-xs text-[var(--text-muted)] italic">
                Belum ada obat yang dipilih. Masukkan minimal 2 sediaan di atas.
              </span>
            ) : (
              selectedDrugs.map((drug, index) => (
                <span
                  key={index}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-mono font-medium bg-[var(--surface-card)] text-[var(--text-primary)] border border-[var(--border-hairline)]"
                >
                  <Pill size={12} strokeWidth={1.75} className="text-[var(--brand-clinical)]" />
                  <span>{drug}</span>
                  <button
                    type="button"
                    onClick={() => handleRemoveDrug(index)}
                    aria-label={`Hapus ${drug}`}
                    className="p-0.5 rounded text-[var(--text-muted)] hover:text-[var(--status-risk)]"
                  >
                    <X size={13} strokeWidth={2} />
                  </button>
                </span>
              ))
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between pt-2">
          <Button
            variant="primary"
            size="md"
            onClick={handleCheck}
            disabled={selectedDrugs.length < 2 || isLoading}
            isLoading={isLoading}
            leftIcon={<GitCompare size={15} strokeWidth={2} />}
          >
            Mulai Uji Interaksi Klinis
          </Button>
        </div>

        {error && (
          <div className="p-3 rounded-md border border-[var(--status-risk-border)] bg-[var(--status-risk-bg)] text-xs text-[var(--status-risk)] flex items-center gap-2">
            <AlertTriangle size={15} strokeWidth={2} className="shrink-0" />
            <span>{error}</span>
          </div>
        )}
      </div>

      {/* ── Results Display ── */}
      {result && (
        <div className="space-y-5 animate-fade-in">
          <div
            className={`rounded-lg border p-5 space-y-4 ${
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
                      ? 'Kontraindikasi Kuat'
                      : result.status_code === 'caution'
                      ? 'Perlu Evaluasi Dosis'
                      : 'Kompatibel'
                  }
                  size="sm"
                />
                <h3 className="text-base sm:text-lg font-bold text-[var(--text-primary)]">
                  {result.status}
                </h3>
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                  {result.summary}
                </p>
              </div>
            </div>

            {/* Interactions details */}
            {result.interactions && result.interactions.length > 0 ? (
              <div className="space-y-3 pt-3 border-t border-[var(--border-hairline)]">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)]">
                  Rincian Temuan Klinis ({result.interactions.length}):
                </h4>
                <div className="space-y-3">
                  {result.interactions.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-md border border-[var(--border-hairline)] bg-[var(--surface-card)] space-y-2 text-xs"
                    >
                      <div className="flex items-center justify-between">
                        <h5 className="font-bold text-sm text-[var(--text-primary)]">
                          {item.title}
                        </h5>
                        <StatusPill
                          status={item.severity === 'Berbahaya' ? 'risk' : 'caution'}
                          label={item.severity}
                          size="sm"
                        />
                      </div>
                      <p className="text-[var(--text-secondary)] leading-relaxed">
                        <strong className="text-[var(--text-primary)]">Mekanisme:</strong> {item.mechanism}
                      </p>
                      <p className="p-2.5 rounded bg-[var(--surface-subtle)] border border-[var(--border-hairline)] text-[var(--text-primary)] leading-relaxed">
                        <strong>Rekomendasi Farmasis:</strong> {item.recommendation}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="p-3 rounded-md border border-[var(--border-hairline)] bg-[var(--surface-card)] text-xs text-[var(--text-secondary)] flex items-center gap-2">
                <CheckCircle2 size={16} strokeWidth={2} className="text-[var(--status-safe)] shrink-0" />
                <span>
                  Tidak terdeteksi interaksi negatif klinis langsung antara kombinasi sediaan yang Anda pilih.
                </span>
              </div>
            )}
          </div>

          {/* Medical Disclaimer */}
          <div className="p-4 rounded-md border border-[var(--border-hairline)] bg-[var(--surface-card)] text-xs text-[var(--text-muted)] space-y-1">
            <div className="flex items-center gap-1.5 font-semibold text-[var(--text-primary)]">
              <Info size={14} strokeWidth={1.75} className="text-[var(--brand-clinical)]" />
              <span>Pemberitahuan Medis Penggunaan Kombinasi Obat:</span>
            </div>
            <p className="leading-relaxed">
              {result.disclaimer || 'Hasil analisis ini bersumber dari pedoman interaksi farmasi standar. Hubungi apoteker atau dokter Anda sebelum mengubah jadwal, menghentikan, atau mengombinasikan obat secara mandiri.'}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
