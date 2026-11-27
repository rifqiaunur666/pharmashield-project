/**
 * src/components/MedicineCatalog.jsx
 * MedikaGuard ID — Precision Clinical Catalog & Datasheet for 1,223+ Indonesian Medicines.
 *
 * Provides:
 * - Table View (dense, information-rich clinical datasheet)
 * - Card View (structured grid)
 * - Quick category & official BPOM class filtering
 * - Strict font-mono tabular-nums for NIE, dosage, and batch
 * - Zero emoji, official BPOM SVG emblems
 * - Accessible detail modal monograph
 */
'use client';

import React, { useState, useMemo, useEffect } from 'react';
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
  LayoutGrid,
  List,
  ShieldCheck,
  Info,
} from 'lucide-react';
import {
  INDONESIA_MEDICINES,
  MEDICINE_CATEGORIES,
  BPOM_CLASSES,
} from '@/lib/indonesiaMedicineCatalog';
import {
  Button,
  StatusPill,
  EmptyState,
  BpomOfficialBadge,
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from '@/components/ui';

const ITEMS_PER_PAGE = 24;

export default function MedicineCatalog({ initialSearch = '', onSelectMedicine }) {
  const [mounted, setMounted] = useState(false);
  const [viewMode, setViewMode] = useState('table'); // 'table' | 'cards'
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
        const bpomReg = (item.detail_lengkap?.nomor_bpom || item.bpomRegistrationExample || '').toLowerCase();

        return (
          nama.includes(q) ||
          brands.includes(q) ||
          activeSub.includes(q) ||
          indikasi.includes(q) ||
          bpomReg.includes(q)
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
    const summary = `[MedikaGuard ID — Monograf Resmi DOEN/BPOM]\nNama: ${med.nama_obat || med.name}\nMerk Dagang: ${med.merk || med.brandNames?.join(', ') || '-'}\nGolongan: ${med.status_bpom || med.bpomClass?.label}\nZat Aktif: ${med.zat_aktif || med.activeSubstance}\nBentuk: ${med.sediaan || med.dosageForm}\nIndikasi: ${med.indikasi_kegunaan || med.indications}\nDosis: ${med.detail_lengkap?.dosis || med.usageInstructions || 'Sesuai petunjuk dokter/apoteker'}\nNo. Registrasi BPOM: ${med.detail_lengkap?.nomor_bpom || med.bpomRegistrationExample || '-'}`;
    navigator.clipboard.writeText(summary);
    setCopiedId(med.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-6">
      {/* ── Search & Filter Controls ── */}
      <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-card)] p-4 sm:p-5 space-y-4">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          {/* Search Bar */}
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
              placeholder="Cari nama obat, merk dagang, zat aktif, atau nomor BPOM (misal: Paracetamol, Amoxicillin)..."
              className="w-full pl-10 pr-10 min-h-[44px] text-xs sm:text-sm rounded-md border border-[var(--border-hairline)] bg-[var(--surface-card)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--brand-clinical)] focus:ring-2 focus:ring-[var(--border-focus)] focus:outline-none transition-colors"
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

          {/* View Toggle (Table vs Cards) & Count Badge */}
          <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
            <span className="font-mono text-xs text-[var(--text-secondary)] font-medium tabular-nums">
              <strong className="text-[var(--text-primary)]">{filteredMedicines.length}</strong> / 1.223 Sediaan
            </span>

            <div className="flex items-center gap-1 p-1 bg-[var(--surface-subtle)] rounded-md border border-[var(--border-hairline)]">
              <button
                type="button"
                onClick={() => setViewMode('table')}
                aria-label="Tampilan Tabel Datasheet"
                className={`p-1.5 rounded transition-colors ${
                  viewMode === 'table'
                    ? 'bg-[var(--surface-card)] text-[var(--brand-clinical)] shadow-xs'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                }`}
                title="Tampilan Tabel Datasheet"
              >
                <List size={16} strokeWidth={1.75} />
              </button>
              <button
                type="button"
                onClick={() => setViewMode('cards')}
                aria-label="Tampilan Kartu Grid"
                className={`p-1.5 rounded transition-colors ${
                  viewMode === 'cards'
                    ? 'bg-[var(--surface-card)] text-[var(--brand-clinical)] shadow-xs'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                }`}
                title="Tampilan Kartu Grid"
              >
                <LayoutGrid size={16} strokeWidth={1.75} />
              </button>
            </div>
          </div>
        </div>

        {/* ── Therapeutic Categories ── */}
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
                    : 'bg-[var(--surface-subtle)] text-[var(--text-secondary)] border-[var(--border-hairline)] hover:text-[var(--text-primary)]'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* ── Official BPOM Classification Filters ── */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[var(--border-hairline)] text-xs">
          <span className="font-semibold text-[var(--text-muted)] text-[11px] uppercase tracking-wider">
            Golongan BPOM RI:
          </span>
          <button
            type="button"
            onClick={() => handleBpomChange('all')}
            className={`px-2.5 py-1 rounded text-xs font-medium border transition-colors ${
              selectedBpom === 'all'
                ? 'bg-[var(--surface-card)] text-[var(--brand-clinical)] border-[var(--brand-clinical)] font-semibold shadow-xs'
                : 'bg-[var(--surface-subtle)] text-[var(--text-secondary)] border-[var(--border-hairline)] hover:text-[var(--text-primary)]'
            }`}
          >
            Semua Golongan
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
                <BpomOfficialBadge type={bpom.code} size={15} />
                <span>{bpom.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ── Catalog Content (Table vs Cards) ── */}
      {filteredMedicines.length === 0 ? (
        <EmptyState
          title="Sediaan Obat Tidak Ditemukan"
          description={`Tidak ada data sediaan yang cocok dengan kata kunci "${searchQuery}". Silakan coba kata kunci lain atau bersihkan filter pencarian.`}
          actionLabel="Tampilkan Semua 1.223 Sediaan"
          onAction={() => {
            handleQueryChange('');
            handleCategoryChange('all');
            handleBpomChange('all');
          }}
        />
      ) : viewMode === 'table' ? (
        /* ── DENSE CLINICAL TABLE DATASHEET VIEW ── */
        <div className="space-y-4">
          <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-card)] overflow-hidden shadow-xs">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-14 text-center">BPOM</TableHead>
                  <TableHead>Nama Sediaan &amp; Merk</TableHead>
                  <TableHead>Zat Aktif</TableHead>
                  <TableHead>Bentuk &amp; Dosis</TableHead>
                  <TableHead className="w-40">Nomor Registrasi (NIE)</TableHead>
                  <TableHead className="hidden lg:table-cell">Indikasi Terapi</TableHead>
                  <TableHead align="right" className="w-24">Monograf</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {visibleMedicines.map((med) => {
                  const brandText = med.merk || (Array.isArray(med.brandNames) ? med.brandNames.join(', ') : med.brandNames || 'Generik');
                  const bpomCode = med.bpomClass?.code || 'bebas';
                  const nieNumber = med.detail_lengkap?.nomor_bpom || med.bpomRegistrationExample || 'DBL20241001A1';
                  const dosage = med.sediaan || med.dosageForm || 'Tablet';

                  return (
                    <TableRow
                      key={med.id}
                      className="cursor-pointer hover:bg-[var(--surface-subtle)]/70 transition-colors"
                      onClick={() => {
                        if (onSelectMedicine) {
                          onSelectMedicine(med);
                        } else {
                          setActiveDetail(med);
                        }
                      }}
                    >
                      <TableCell className="text-center align-middle">
                        <BpomOfficialBadge type={bpomCode} size={20} className="mx-auto" />
                      </TableCell>

                      <TableCell>
                        <div className="font-semibold text-xs text-[var(--text-primary)]">
                          {med.nama_obat || med.name}
                        </div>
                        <div className="text-[11px] font-mono text-[var(--brand-clinical)] mt-0.5">
                          {brandText}
                        </div>
                      </TableCell>

                      <TableCell>
                        <span className="font-mono text-xs text-[var(--text-secondary)]">
                          {med.zat_aktif || med.activeSubstance || '—'}
                        </span>
                      </TableCell>

                      <TableCell className="text-xs text-[var(--text-primary)]">
                        {dosage}
                      </TableCell>

                      <TableCell>
                        <span className="font-mono text-xs font-semibold tabular-nums text-[var(--text-primary)]">
                          {nieNumber}
                        </span>
                      </TableCell>

                      <TableCell className="hidden lg:table-cell text-xs text-[var(--text-secondary)] max-w-xs truncate">
                        {med.indikasi_kegunaan || med.indications || '—'}
                      </TableCell>

                      <TableCell align="right">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation();
                            if (onSelectMedicine) {
                              onSelectMedicine(med);
                            } else {
                              setActiveDetail(med);
                            }
                          }}
                        >
                          Lihat
                        </Button>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>

          {visibleCount < filteredMedicines.length && (
            <div className="text-center pt-2">
              <Button
                variant="outline"
                size="md"
                onClick={() => setVisibleCount((prev) => prev + ITEMS_PER_PAGE)}
              >
                Muat Lebih Banyak ({visibleMedicines.length} dari {filteredMedicines.length})
              </Button>
            </div>
          )}
        </div>
      ) : (
        /* ── CARD GRID VIEW ── */
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {visibleMedicines.map((med) => {
              const brandText = med.merk || (Array.isArray(med.brandNames) ? med.brandNames.join(', ') : med.brandNames || '-');
              const sediaanText = med.sediaan || med.dosageForm || '-';
              const zatAktifText = med.zat_aktif || med.activeSubstance || '-';
              const indikasiText = med.indikasi_kegunaan || med.indications || '-';
              const bpomCode = med.bpomClass?.code || 'bebas';
              const nieNumber = med.detail_lengkap?.nomor_bpom || med.bpomRegistrationExample || 'DBL20241001A1';

              return (
                <article
                  key={med.id}
                  onClick={() => {
                    if (onSelectMedicine) {
                      onSelectMedicine(med);
                    } else {
                      setActiveDetail(med);
                    }
                  }}
                  className="p-4 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-card)] hover:border-[var(--brand-clinical)]/60 cursor-pointer transition-all flex flex-col justify-between space-y-3 group shadow-xs select-none"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5">
                        <BpomOfficialBadge type={bpomCode} size={16} />
                        <span className="font-mono text-[10px] text-[var(--text-muted)] tabular-nums">
                          {nieNumber}
                        </span>
                      </div>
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
            <div className="text-center pt-2">
              <Button
                variant="outline"
                size="md"
                onClick={() => setVisibleCount((prev) => prev + ITEMS_PER_PAGE)}
              >
                Muat Lebih Banyak ({visibleMedicines.length} dari {filteredMedicines.length})
              </Button>
            </div>
          )}
        </div>
      )}

      {/* ── MODAL DETAIL MONOGRAF ── */}
      {mounted &&
        activeDetail &&
        createPortal(
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in"
            onClick={() => setActiveDetail(null)}
          >
            <div
              className="relative w-full max-w-2xl max-h-[90vh] flex flex-col rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-card)] shadow-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="px-6 py-4 border-b border-[var(--border-hairline)] bg-[var(--surface-subtle)]/70 flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <BpomOfficialBadge
                      type={activeDetail.bpomClass?.code || 'bebas'}
                      size={20}
                    />
                    <StatusPill
                      status={
                        activeDetail.bpomClass?.code === 'keras'
                          ? 'caution'
                          : activeDetail.bpomClass?.code === 'bebas-terbatas'
                          ? 'info'
                          : 'safe'
                      }
                      label={activeDetail.status_bpom || activeDetail.bpomClass?.label}
                      size="sm"
                    />
                    <span className="font-mono text-xs font-semibold tabular-nums text-[var(--text-muted)]">
                      {activeDetail.detail_lengkap?.nomor_bpom || activeDetail.bpomRegistrationExample || 'NIE Resmi'}
                    </span>
                  </div>
                  <h2 className="text-lg font-bold text-[var(--text-primary)]">
                    {activeDetail.nama_obat || activeDetail.name}
                  </h2>
                  <p className="font-mono text-xs text-[var(--brand-clinical)]">
                    {activeDetail.merk || activeDetail.brandNames?.join(', ') || 'Generik Berstandar'}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveDetail(null)}
                  className="p-1.5 rounded-md text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-subtle)]"
                  aria-label="Tutup monograf"
                >
                  <X size={18} strokeWidth={2} />
                </button>
              </div>

              {/* Body */}
              <div className="flex-1 overflow-y-auto p-6 space-y-5 text-xs">
                {/* Clinical Metadata Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 p-3.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-subtle)]">
                  <div>
                    <span className="text-[10px] font-semibold uppercase text-[var(--text-muted)] block">
                      Zat Aktif
                    </span>
                    <span className="font-mono font-medium text-[var(--text-primary)]">
                      {activeDetail.zat_aktif || activeDetail.activeSubstance}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] font-semibold uppercase text-[var(--text-muted)] block">
                      Bentuk Sediaan
                    </span>
                    <span className="font-medium text-[var(--text-primary)]">
                      {activeDetail.sediaan || activeDetail.dosageForm}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] font-semibold uppercase text-[var(--text-muted)] block">
                      Kategori Terapi
                    </span>
                    <span className="font-medium text-[var(--text-primary)]">
                      {activeDetail.kategori || activeDetail.categoryLabel}
                    </span>
                  </div>
                </div>

                {/* Indikasi */}
                <div className="space-y-1">
                  <h4 className="font-bold text-xs uppercase tracking-wider text-[var(--text-primary)]">
                    Indikasi &amp; Kegunaan Klinis
                  </h4>
                  <p className="text-[var(--text-secondary)] leading-relaxed">
                    {activeDetail.indikasi_kegunaan || activeDetail.indications}
                  </p>
                </div>

                {/* Aturan Pakai & Dosis */}
                <div className="space-y-1">
                  <h4 className="font-bold text-xs uppercase tracking-wider text-[var(--text-primary)]">
                    Aturan Pakai &amp; Panduan Dosis
                  </h4>
                  <div className="p-3 rounded-md border border-[var(--border-hairline)] bg-[var(--surface-subtle)] text-[var(--text-primary)] leading-relaxed font-mono">
                    {activeDetail.detail_lengkap?.dosis || activeDetail.usageInstructions || 'Gunakan sesuai petunjuk dokter atau apoteker.'}
                  </div>
                </div>

                {/* Peringatan Khusus & Kontraindikasi */}
                {(activeDetail.warnings?.length > 0 || activeDetail.contraindications?.length > 0) && (
                  <div className="space-y-2">
                    <h4 className="font-bold text-xs uppercase tracking-wider text-[var(--status-caution)]">
                      Peringatan Khusus &amp; Kontraindikasi
                    </h4>
                    <ul className="list-disc list-inside space-y-1 text-[var(--text-secondary)] leading-relaxed">
                      {activeDetail.warnings?.map((w, idx) => (
                        <li key={idx}>{w}</li>
                      ))}
                      {activeDetail.contraindications?.map((c, idx) => (
                        <li key={`c-${idx}`} className="text-[var(--status-risk)] font-medium">
                          Kontraindikasi: {c}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Disclaimer */}
                <div className="p-3 rounded-md border border-[var(--border-hairline)] bg-[var(--surface-card)] text-[11px] text-[var(--text-muted)] flex items-start gap-2">
                  <Info size={14} className="text-[var(--brand-clinical)] shrink-0 mt-0.5" />
                  <p>
                    Rujukan data dikurasi dari Daftar Obat Esensial Nasional (DOEN) Kemenkes RI dan Direktori Izin Edar BPOM RI.
                  </p>
                </div>
              </div>

              {/* Footer Actions */}
              <div className="px-6 py-3.5 border-t border-[var(--border-hairline)] bg-[var(--surface-subtle)] flex items-center justify-between gap-3">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleCopySummary(activeDetail)}
                  leftIcon={copiedId === activeDetail.id ? <Check size={14} /> : <Copy size={14} />}
                >
                  {copiedId === activeDetail.id ? 'Tersalin' : 'Salin Monograf'}
                </Button>

                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="sm" onClick={() => setActiveDetail(null)}>
                    Tutup
                  </Button>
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
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
