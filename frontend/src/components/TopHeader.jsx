'use client';

import React, { useState } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import {
  Menu,
  Sun,
  Moon,
  User,
  LogOut,
  FileBadge,
  ChevronDown,
  Globe,
} from 'lucide-react';
import { useSidebar } from './AdminShell';
import { useAuth } from '@/lib/AuthContext';
import { useTheme } from '@/lib/ThemeContext';

const PAGE_METADATA = {
  '/app':          { title: 'Pindai Foto Obat',    breadcrumb: 'Pemeriksaan / Ambil Foto' },
  '/':             { title: 'Halaman Utama',       breadcrumb: 'MedikaGuard ID / Beranda' },
  '/medicines':    { title: 'Katalog Obat BPOM',   breadcrumb: 'Informasi / Daftar Obat' },
  '/interactions': { title: 'Cek Campuran Obat',   breadcrumb: 'Pemeriksaan / Bahaya Campuran' },
  '/reminders':    { title: 'Jadwal Minum Obat',   breadcrumb: 'Pengingat / WhatsApp' },
  '/history':      { title: 'Riwayat Pemeriksaan', breadcrumb: 'Catatan / Obat Teruji' },
  '/analytics':    { title: 'Laporan & Statistik', breadcrumb: 'Data / Golongan Obat BPOM' },
  '/settings':     { title: 'Pengaturan',          breadcrumb: 'Akun & Tampilan' },
};

export default function TopHeader({ onOpenAuth, onOpenProfile }) {
  const { toggleMobile } = useSidebar();
  const { user, isAuthenticated, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const pathname = usePathname();
  const currentMeta = PAGE_METADATA[pathname] ?? {
    title: 'MedikaGuard ID',
    breadcrumb: 'Konsol Medis',
  };

  const [showUserMenu, setShowUserMenu] = useState(false);

  const initials = user?.full_name
    ? user.full_name
        .split(' ')
        .map((n) => n[0])
        .slice(0, 2)
        .join('')
        .toUpperCase()
    : 'MG';

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between h-[var(--header-height)] px-4 sm:px-6 bg-[var(--surface-card)] border-b border-[var(--border-hairline)] select-none">
      {/* ── Left: Mobile Hamburger & Page Context Breadcrumb ── */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={toggleMobile}
          aria-label="Buka menu navigasi"
          className="lg:hidden p-2 -ml-1 rounded-md text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-subtle)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--border-focus)] transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
        >
          <Menu size={20} strokeWidth={1.75} />
        </button>

        <div className="flex flex-col">
          <span className="text-[11px] font-medium text-[var(--text-muted)] tracking-wide">
            {currentMeta.breadcrumb}
          </span>
          <span className="text-xs sm:text-sm font-semibold text-[var(--text-primary)] leading-tight">
            {currentMeta.title}
          </span>
        </div>
      </div>

      {/* ── Right: Theme Toggle & User Auth Status ── */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Profile Shortcut if authenticated */}
        {isAuthenticated && (
          <button
            type="button"
            onClick={onOpenProfile}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-subtle)] border border-[var(--border-hairline)] min-h-[38px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--border-focus)]"
          >
            <FileBadge size={14} strokeWidth={1.75} className="text-[var(--brand-clinical)]" />
            <span>Profil Pasien</span>
          </button>
        )}

        {/* Shortcut to Public Website Landing Page */}
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-subtle)] border border-[var(--border-hairline)] min-h-[38px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--border-focus)]"
          title="Kembali ke Halaman Utama"
        >
          <Globe size={14} strokeWidth={1.75} className="text-[var(--brand-clinical)] shrink-0" />
          <span className="hidden sm:inline">Halaman Utama</span>
        </Link>

        {/* Theme Toggle (Sun / Moon) */}
        <button
          type="button"
          onClick={toggleTheme}
          title={theme === 'dark' ? 'Beralih ke mode terang' : 'Beralih ke mode gelap'}
          aria-label={theme === 'dark' ? 'Beralih ke mode terang' : 'Beralih ke mode gelap'}
          className="p-2 rounded-md text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-subtle)] border border-[var(--border-hairline)] min-h-[38px] min-w-[38px] sm:min-h-[40px] sm:min-w-[40px] flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--border-focus)]"
        >
          {theme === 'dark' ? (
            <Sun size={16} strokeWidth={1.75} className="text-amber-400" />
          ) : (
            <Moon size={16} strokeWidth={1.75} className="text-slate-600" />
          )}
        </button>

        {/* User Account / Login Button */}
        {isAuthenticated ? (
          <div className="relative">
            <button
              type="button"
              onClick={() => setShowUserMenu(!showUserMenu)}
              aria-expanded={showUserMenu}
              aria-label="Menu akun pengguna"
              className="flex items-center gap-2 p-1 rounded-md hover:bg-[var(--surface-subtle)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--border-focus)] min-h-[40px]"
            >
              <div className="w-8 h-8 rounded-full bg-[var(--brand-clinical)] text-white flex items-center justify-center font-mono font-semibold text-xs shrink-0 dark:text-[#0b0f17]">
                {initials}
              </div>
              <ChevronDown size={14} strokeWidth={1.75} className="text-[var(--text-muted)] hidden sm:block" />
            </button>

            {showUserMenu && (
              <>
                <div
                  className="fixed inset-0 z-40"
                  onClick={() => setShowUserMenu(false)}
                  aria-hidden="true"
                />
                <div className="absolute right-0 mt-2 w-52 rounded-md border border-[var(--border-hairline)] bg-[var(--surface-card)] p-1.5 shadow-lg z-50 animate-fade-in text-xs">
                  <div className="px-2.5 py-2 border-b border-[var(--border-hairline)] mb-1">
                    <p className="font-semibold text-[var(--text-primary)] truncate">
                      {user?.full_name || 'Pengguna MedikaGuard'}
                    </p>
                    <p className="text-[11px] text-[var(--text-muted)] truncate mt-0.5">
                      {user?.email || 'Sesi Aktif'}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setShowUserMenu(false);
                      if (onOpenProfile) onOpenProfile();
                    }}
                    className="w-full flex items-center gap-2 px-2.5 py-2 rounded text-left text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-subtle)] min-h-[38px] transition-colors"
                  >
                    <User size={14} strokeWidth={1.75} />
                    <span>Perbarui Profil &amp; Alergi</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setShowUserMenu(false);
                      logout();
                    }}
                    className="w-full flex items-center gap-2 px-2.5 py-2 rounded text-left text-[var(--status-risk)] hover:bg-rose-50 dark:hover:bg-rose-950/30 min-h-[38px] transition-colors mt-0.5"
                  >
                    <LogOut size={14} strokeWidth={1.75} />
                    <span>Keluar (Logout)</span>
                  </button>
                </div>
              </>
            )}
          </div>
        ) : (
          <button
            type="button"
            onClick={onOpenAuth}
            className="inline-flex items-center justify-center px-3.5 py-1.5 rounded-md text-xs font-semibold bg-[var(--brand-clinical)] text-white hover:bg-[var(--brand-clinical-hover)] min-h-[38px] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--border-focus)] dark:text-[#0b0f17]"
          >
            Masuk / Daftar
          </button>
        )}
      </div>
    </header>
  );
}
