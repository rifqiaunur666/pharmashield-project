/**
 * src/components/MedicineCatalog.jsx
 * MedikaGuard ID — Precision Clinical Catalog & Datasheet for 1,000+ Indonesian Medicines.
 */
'use client';

import React, { useState, useMemo, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import {
  Search,
  X,
  FileText,
  Clock,
  AlertTriangle,
  AlertCircle,
  Package,
  Check,
  ExternalLink,
  BookOpen,
  Filter,
  Copy,
} from 'lucide-react';
import {
  INDONESIA_MEDICINES,
  MEDICINE_CATEGORIES,
  BPOM_CLASSES,
} from '@/lib/indonesiaMedicineCatalog';
import { Button, StatusPill, EmptyState } from '@/components/ui';

const ITEMS_PER_PAGE = 24;

export default function MedicineCatalog({ initialSearch = '', onSelectMedicine }) {
  const [mounted, setMounted] = useState(false);
  const [inputValue, setInputValue] = useState(initialSearch);
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedBpom, setSelectedBpom] = useState('all');
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);
  const [activeDetail, setActiveDetail] = useState(null);
  const [copiedId, setCopiedId] = useState(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (activeDetail) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [activeDetail]);

  const filteredMedicines = useMemo(() => {
    return INDONESIA_MEDICINES.filter((item) => {
      if (selectedCategory !== 'all' && item.category !== selectedCategory) {
        return false;
      }
      if (selectedBpom !== 'all' && item.bpomClass?.code !== selectedBpom) {
        return false;
      }
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const nama = (item.nama_obat || item.name || '').toLowerCase();
        const brands = Array.isArray(item.brandNames)
          ? item.brandNames.join(' ').toLowerCase()
          : (item.merk || '').toLowerCase();
        const activeSub = (item.zat_aktif || item.activeSubstance || '').toLowerCase();
        const indikasi = (item.indikasi_kegunaan || item.indications || '').toLowerCase();

        return (
          nama.includes(q) ||
          brands.includes(q) ||
          activeSub.includes(q) ||
          indikasi.includes(q)
        );
      }
      return true;
    });
  }, [searchQuery, selectedCategory, selectedBpom]);

  const visibleMedicines = useMemo(() => {
    return filteredMedicines.slice(0, visibleCount);
  }, [filteredMedicines, visibleCount]);

  const handleQueryChange = (val) => {
    setInputValue(val);
    setSearchQuery(val);
    setVisibleCount(ITEMS_PER_PAGE);
  };

  const handleCategoryChange = (catId) => {
    setSelectedCategory(catId);
    setVisibleCount(ITEMS_PER_PAGE);
  };

  const handleBpomChange = (code) => {
    setSelectedBpom(code);
    setVisibleCount(ITEMS_PER_PAGE);
  };

  const handleCopySummary = (med) => {
    const summary = `[MedikaGuard ID — Monograf Resmi]\nNama: ${med.nama_obat || med.name}\nMerk Dagang: ${med.merk || med.brandNames?.join(', ') || '-'}\nGolongan: ${med.status_bpom || med.bpomClass?.label}\nZat Aktif: ${med.zat_aktif || med.activeSubstance}\nBentuk: ${med.sediaan || med.dosageForm}\nIndikasi: ${med.indikasi_kegunaan || med.indications}\nDosis: ${med.detail_lengkap?.dosis || med.usageInstructions || 'Sesuai petunjuk apoteker'}\nNo. BPOM: ${med.detail_lengkap?.nomor_bpom || med.bpomRegistrationExample || '-'}`;
    navigator.clipboard.writeText(summary);
    setCopiedId(med.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-6">
      {/* ── Search & Filter Bar ── */}
      <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-card)] p-4 sm:p-5 space-y-4">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSearchQuery(inputValue);
          }}
          className="flex flex-col sm:flex-row items-stretch gap-3"
        >
          <div className="relative flex-1">
            <Search
              size={16}
              strokeWidth={1.75}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)] pointer-events-none"
            />
            <input
              type="text"
              value={inputValue}
              onChange={(e) => handleQueryChange(e.target.value)}
              placeholder="Cari nama sediaan, merk, zat aktif, atau indikasi (misal: Paracetamol, Amoxicillin)..."
              className="w-full pl-10 pr-20 min-h-[44px] text-xs sm:text-sm rounded-md border border-[var(--border-hairline)] bg-[var(--surface-card)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--brand-clinical)] focus:ring-2 focus:ring-[var(--border-focus)] focus:outline-none transition-colors"
            />
            {inputValue && (
              <button
                type="button"
                onClick={() => handleQueryChange('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                aria-label="Hapus kata kunci"
              >
                <X size={15} strokeWidth={2} />
              </button>
            )}
          </div>

          <div className="flex items-center gap-2 self-center sm:self-auto shrink-0">
            <span className="font-mono text-xs text-[var(--text-secondary)] font-medium">
              {filteredMedicines.length} / {INDONESIA_MEDICINES.length} Sediaan Terindeks
            </span>
          </div>
        </form>

        {/* ── Category Filters ── */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs">
          {MEDICINE_CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleCategoryChange(cat.id)}
                className={`px-3 py-1.5 rounded-md whitespace-nowrap text-xs font-medium border transition-colors min-h-[36px] ${
                  isActive
                    ? 'bg-[var(--brand-clinical)] text-white border-[var(--brand-clinical)] dark:text-[#0b0f17] font-semibold'
                    : 'bg-[var(--surface-subtle)] text-[var(--text-secondary)] border-[var(--border-hairline)] hover:text-[var(--text-primary)] hover:border-slate-400 dark:hover:border-slate-600'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* ── BPOM Class Filter ── */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[var(--border-hairline)] text-xs">
          <span className="font-semibold text-[var(--text-muted)] text-[11px] uppercase tracking-wider">
            Golongan BPOM:
          </span>
          <button
            type="button"
            onClick={() => handleBpomChange('all')}
            className={`px-2.5 py-1 rounded text-xs font-medium border transition-colors ${
              selectedBpom === 'all'
                ? 'bg-[var(--surface-card)] text-[var(--brand-clinical)] border-[var(--brand-clinical)] font-semibold shadow-xs'
                : 'bg-[var(--surface-subtle)] text-[var(--text-secondary)] border-[var(--border-hairline)]'
            }`}
          >
            Semua
          </button>
          {Object.values(BPOM_CLASSES).map((bpom) => {
            const isSel = selectedBpom === bpom.code;
            return (
              <button
                key={bpom.code}
                type="button"
                onClick={() => handleBpomChange(bpom.code)}
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded border text-xs font-medium transition-colors ${
                  isSel
                    ? 'bg-[var(--surface-card)] text-[var(--brand-clinical)] border-[var(--brand-clinical)] font-semibold shadow-xs'
                    : 'bg-[var(--surface-subtle)] text-[var(--text-secondary)] border-[var(--border-hairline)] hover:text-[var(--text-primary)]'
                }`}
              >
                <span
                  className={`w-2 h-2 rounded-full ${
                    bpom.code === 'keras'
                      ? 'bg-rose-500'
                      : bpom.code === 'bebas-terbatas'
                      ? 'bg-sky-500'
                      : 'bg-emerald-500'
                  }`}
                />
                <span>{bpom.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ── Grid Sediaan ── */}
      {filteredMedicines.length === 0 ? (
        <EmptyState
          title="Sediaan Obat Tidak Ditemukan"
          description={`Tidak ada data sediaan yang cocok dengan kata kunci "${searchQuery}". Silakan coba kata kunci lain atau bersihkan filter pencarian.`}
          actionLabel="Tampilkan Semua 1.000+ Sediaan"
          onAction={() => {
            handleQueryChange('');
            handleCategoryChange('all');
            handleBpomChange('all');
          }}
        />
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {visibleMedicines.map((med) => {
              const brandText = med.merk || (Array.isArray(med.brandNames) ? med.brandNames.join(', ') : med.brandNames || '-');
              const sediaanText = med.sediaan || med.dosageForm || '-';
              const zatAktifText = med.zat_aktif || med.activeSubstance || '-';
              const indikasiText = med.indikasi_kegunaan || med.indications || '-';
              const bpomCode = med.bpomClass?.code || 'bebas';

              return (
                <article
                  key={med.id}
                  onClick={() => setActiveDetail(med)}
                  className="p-4 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-card)] hover:border-[var(--brand-clinical)]/60 cursor-pointer transition-all flex flex-col justify-between space-y-3 group shadow-xs select-none"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] text-[var(--text-muted)]">
                        {med.detail_lengkap?.nomor_bpom || med.bpomRegistrationExample || 'BPOM ID'}
                      </span>
                      <StatusPill
                        status={bpomCode === 'keras' ? 'caution' : bpomCode === 'bebas-terbatas' ? 'info' : 'safe'}
                        label={med.status_bpom || med.bpomClass?.label}
                        size="sm"
                      />
                    </div>

                    <div>
                      <h3 className="font-bold text-sm text-[var(--text-primary)] group-hover:text-[var(--brand-clinical)] transition-colors line-clamp-1">
                        {med.nama_obat || med.name}
                      </h3>
                      <p className="font-mono text-xs text-[var(--brand-clinical)] line-clamp-1 mt-0.5">
                        {brandText}
                      </p>
                    </div>

                    <div className="p-2.5 rounded bg-[var(--surface-subtle)] border border-[var(--border-hairline)] text-xs space-y-1">
                      <div className="flex justify-between">
                        <span className="text-[var(--text-muted)] text-[11px]">Sediaan:</span>
                        <span className="font-medium text-[var(--text-primary)] truncate max-w-[150px]">{sediaanText}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[var(--text-muted)] text-[11px]">Zat Aktif:</span>
                        <span className="font-mono text-[var(--text-primary)] truncate max-w-[150px]">{zatAktifText}</span>
                      </div>
                    </div>

                    <p className="text-xs text-[var(--text-secondary)] line-clamp-2 leading-relaxed">
                      {indikasiText}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-[var(--border-hairline)] flex items-center justify-between text-xs text-[var(--brand-clinical)] font-medium">
                    <span>Lihat Lembar Monograf</span>
                    <ExternalLink size={13} strokeWidth={1.75} />
                  </div>
                </article>
              );
            })}
          </div>

          {visibleCount < filteredMedicines.length && (
            <div className="text-center pt-4">
              <Button
                variant="outline"
                size="md"
                onClick={() => setVisibleCount((prev) => prev + ITEMS_PER_PAGE)}
              >
                Muat Lebih Banyak ({filteredMedicines.length - visibleCount} tersisa)
              </Button>
            </div>
          )}
        </>
      )}

      {/* ── Modal Detail Monograf ── */}
      {activeDetail && mounted && createPortal(
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setActiveDetail(null)}
        >
          <div
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-card)] p-5 sm:p-6 space-y-5 shadow-xl text-xs"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between border-b border-[var(--border-hairline)] pb-4">
              <div className="space-y-1">
                <StatusPill
                  status={activeDetail.bpomClass?.code === 'keras' ? 'caution' : 'safe'}
                  label={activeDetail.status_bpom || activeDetail.bpomClass?.label}
                  size="sm"
                />
                <h2 className="text-lg sm:text-xl font-bold text-[var(--text-primary)]">
                  {activeDetail.nama_obat || activeDetail.name}
                </h2>
                <p className="font-mono text-xs text-[var(--brand-clinical)]">
                  Merk Dagang: {activeDetail.merk || (activeDetail.brandNames?.join(', ') || '-')}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setActiveDetail(null)}
                className="p-1 rounded text-[var(--text-muted)] hover:text-[var(--text-primary)] min-h-[36px] min-w-[36px] flex items-center justify-center"
                aria-label="Tutup jendela monograf"
              >
                <X size={18} strokeWidth={2} />
              </button>
            </div>

            {/* Inset Properties */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-3.5 rounded-md bg-[var(--surface-subtle)] border border-[var(--border-hairline)]">
              <div>
                <span className="text-[10px] uppercase font-semibold text-[var(--text-muted)] block">Bentuk Sediaan</span>
                <span className="font-medium text-[var(--text-primary)] mt-0.5 block">{activeDetail.sediaan || activeDetail.dosageForm}</span>
              </div>
              <div>
                <span className="text-[10px] uppercase font-semibold text-[var(--text-muted)] block">Zat Aktif</span>
                <span className="font-mono font-medium text-[var(--text-primary)] mt-0.5 block">{activeDetail.zat_aktif || activeDetail.activeSubstance}</span>
              </div>
              <div>
                <span className="text-[10px] uppercase font-semibold text-[var(--text-muted)] block">No. Izin BPOM</span>
                <span className="font-mono font-medium text-[var(--brand-clinical)] mt-0.5 block">
                  {activeDetail.detail_lengkap?.nomor_bpom || activeDetail.bpomRegistrationExample || 'Terdaftar Resmi BPOM'}
                </span>
              </div>
            </div>

            {/* Indikasi */}
            <div className="space-y-1.5">
              <div className="flex items-center gap-1.5 font-semibold text-[var(--text-primary)] uppercase text-[11px]">
                <FileText size={14} strokeWidth={1.75} className="text-[var(--brand-clinical)]" />
                <span>Indikasi Medis &amp; Kegunaan</span>
              </div>
              <p className="text-xs text-[var(--text-secondary)] leading-relaxed p-3 rounded-md bg-[var(--surface-subtle)] border border-[var(--border-hairline)]">
                {activeDetail.indikasi_kegunaan || activeDetail.indications}
              </p>
            </div>

            {/* Dosis */}
            <div className="space-y-1.5">
              <div className="flex items-center gap-1.5 font-semibold text-[var(--text-primary)] uppercase text-[11px]">
                <Clock size={14} strokeWidth={1.75} className="text-[var(--brand-clinical)]" />
                <span>Dosis &amp; Aturan Pakai</span>
              </div>
              <div className="text-xs text-[var(--text-secondary)] leading-relaxed p-3 rounded-md bg-[var(--surface-subtle)] border border-[var(--border-hairline)] space-y-1.5">
                <p>
                  <strong className="text-[var(--text-primary)]">Dosis:</strong>{' '}
                  {activeDetail.detail_lengkap?.dosis || activeDetail.usageInstructions || 'Gunakan sesuai petunjuk apoteker atau dokter.'}
                </p>
                {activeDetail.detail_lengkap?.aturan_pakai && (
                  <p>
                    <strong className="text-[var(--text-primary)]">Aturan Pakai:</strong> {activeDetail.detail_lengkap.aturan_pakai}
                  </p>
                )}
              </div>
            </div>

            {/* Efek Samping & Kontraindikasi */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <div className="flex items-center gap-1.5 font-semibold text-[var(--status-caution)] uppercase text-[11px]">
                  <AlertTriangle size={14} strokeWidth={1.75} />
                  <span>Efek Samping Umum</span>
                </div>
                <ul className="list-disc pl-4 space-y-1 text-xs text-[var(--text-secondary)] p-3 rounded-md bg-[var(--surface-subtle)] border border-[var(--border-hairline)]">
                  {(activeDetail.detail_lengkap?.efek_samping || activeDetail.sideEffects || ['Jarang menimbulkan efek samping bila dosis tepat']).map((ef, i) => (
                    <li key={i}>{ef}</li>
                  ))}
                </ul>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center gap-1.5 font-semibold text-[var(--status-risk)] uppercase text-[11px]">
                  <AlertCircle size={14} strokeWidth={1.75} />
                  <span>Perhatian &amp; Kontraindikasi</span>
                </div>
                <div className="text-xs text-[var(--text-secondary)] p-3 rounded-md bg-[var(--surface-subtle)] border border-[var(--border-hairline)] space-y-1">
                  {activeDetail.detail_lengkap?.kontraindikasi ? (
                    <ul className="list-disc pl-4 space-y-1">
                      {activeDetail.detail_lengkap.kontraindikasi.map((c, i) => (
                        <li key={i}>{c}</li>
                      ))}
                    </ul>
                  ) : (
                    <p>{activeDetail.warnings?.join(' ') || 'Hati-hati pada pasien riwayat alergi atau kelainan fungsi organ.'}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Penyimpanan */}
            <div className="p-3 rounded-md bg-[var(--surface-subtle)] border border-[var(--border-hairline)] flex items-start gap-2 text-xs text-[var(--text-secondary)]">
              <Package size={15} strokeWidth={1.75} className="shrink-0 text-[var(--brand-clinical)] mt-0.5" />
              <p>
                <strong className="text-[var(--text-primary)]">Instruksi Penyimpanan: </strong>
                {activeDetail.detail_lengkap?.cara_penyimpanan || activeDetail.storageInfo || 'Simpan di bawah suhu 30°C di tempat kering terlindung dari cahaya matahari langsung.'}
              </p>
            </div>

            {/* Modal Actions */}
            <div className="pt-3 border-t border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-3">
              <Button
                variant="secondary"
                size="sm"
                onClick={() => handleCopySummary(activeDetail)}
                leftIcon={copiedId === activeDetail.id ? <Check size={13} strokeWidth={2} /> : <Copy size={13} strokeWidth={1.75} />}
              >
                {copiedId === activeDetail.id ? 'Tersalin' : 'Salin Ringkasan'}
              </Button>

              <div className="flex items-center gap-2">
                {onSelectMedicine && (
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => {
                      onSelectMedicine(activeDetail);
                      setActiveDetail(null);
                    }}
                  >
                    Pilih Sediaan Ini
                  </Button>
                )}
                <Button variant="ghost" size="sm" onClick={() => setActiveDetail(null)}>
                  Tutup
                </Button>
              </div>
            </div>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
}
