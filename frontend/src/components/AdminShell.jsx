'use client';

import React, { useState, useEffect, useCallback, createContext, useContext } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { Shield, Sun, Moon, ArrowRight } from 'lucide-react';
import Sidebar from './Sidebar';
import TopHeader from './TopHeader';
import AuthModal from './AuthModal';
import MedicalProfileModal from './MedicalProfileModal';
import AccessibilityModal from './AccessibilityModal';
import { useAuth } from '@/lib/AuthContext';
import { useTheme } from '@/lib/ThemeContext';
import { AccessibilityProvider, useAccessibility } from '@/lib/AccessibilityContext';

// ─── Sidebar Context ──────────────────────────────────────────────────────────
const SidebarCtx = createContext(null);
export function useSidebar() {
  return useContext(SidebarCtx);
}

// ─── Public Landing Navbar ────────────────────────────────────────────────────
function PublicLandingNavbar({ onOpenAuth }) {
  const { theme, toggleTheme } = useTheme();
  const { isAuthenticated, user } = useAuth();

  return (
    <header className="sticky top-0 z-40 w-full bg-[var(--surface-card)]/90 backdrop-blur-md border-b border-[var(--border-hairline)] select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-2.5 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--border-focus)]"
          aria-label="MedikaGuard ID Beranda"
        >
          <div className="w-8 h-8 rounded-md bg-[var(--brand-clinical)] text-white flex items-center justify-center shrink-0">
            <Shield size={18} strokeWidth={2} />
          </div>
          <span className="font-bold text-base tracking-tight text-[var(--text-primary)]">
            MedikaGuard <span className="font-normal text-[var(--text-muted)]">ID</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-6 text-xs font-medium text-[var(--text-secondary)]">
          <a href="#fitur" className="hover:text-[var(--text-primary)] transition-colors">
            Fitur Utama
          </a>
          <a href="#metodologi" className="hover:text-[var(--text-primary)] transition-colors">
            Sumber Data
          </a>
          <a href="#alur-verifikasi" className="hover:text-[var(--text-primary)] transition-colors">
            Cara Pakai
          </a>
          <a href="#faq" className="hover:text-[var(--text-primary)] transition-colors">
            Pemberitahuan Medis
          </a>
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Beralih ke mode terang' : 'Beralih ke mode gelap'}
            className="p-2 rounded-md text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-subtle)] border border-[var(--border-hairline)] min-h-[38px] min-w-[38px] flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--border-focus)]"
          >
            {theme === 'dark' ? (
              <Sun size={16} strokeWidth={1.75} className="text-amber-400" />
            ) : (
              <Moon size={16} strokeWidth={1.75} className="text-slate-600" />
            )}
          </button>

          <Link
            href="/app"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md text-xs font-semibold bg-[var(--brand-clinical)] text-white hover:bg-[var(--brand-clinical-hover)] min-h-[38px] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--border-focus)] dark:text-[#0b0f17]"
          >
            <span>Mulai Periksa Obat</span>
            <ArrowRight size={14} strokeWidth={2} />
          </Link>
        </div>
      </div>
    </header>
  );
}

// ─── Inner Shell Component ────────────────────────────────────────────────────
function AdminShellInner({ children }) {
  const pathname = usePathname();
  const isLandingPage = !pathname || pathname === '/' || pathname.replace(/\/$/, '') === '';

  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const { user, saveMedicalProfile } = useAuth();
  const { toggleModal: toggleA11y } = useAccessibility();

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const toggleCollapse = useCallback(() => setCollapsed((v) => !v), []);
  const toggleMobile = useCallback(() => setMobileOpen((v) => !v), []);
  const closeMobile = useCallback(() => setMobileOpen(false), []);

  const ctx = {
    collapsed,
    mobileOpen,
    toggleCollapse,
    toggleMobile,
    closeMobile,
    openAuthModal: () => setAuthModalOpen(true),
    openProfileModal: () => setProfileModalOpen(true),
    toggleA11yModal: toggleA11y,
  };

  // If on landing page, display clean full-width presentation without sidebar
  if (isLandingPage) {
    return (
      <SidebarCtx.Provider value={ctx}>
        <div className="min-h-screen bg-[var(--canvas-bg)] text-[var(--text-primary)] flex flex-col">
          <PublicLandingNavbar onOpenAuth={() => setAuthModalOpen(true)} />
          <main className="flex-1 w-full">
            {children}
          </main>
          <footer className="border-t border-[var(--border-hairline)] bg-[var(--surface-card)] py-8 px-4 sm:px-6 lg:px-8 text-xs text-[var(--text-secondary)] select-none">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-sm text-[var(--text-primary)]">MedikaGuard ID</span>
                  <span className="text-[11px] text-[var(--text-muted)]">— Layanan Cek Keamanan &amp; Izin Resmi Obat</span>
                </div>
                <p className="text-[11px] text-[var(--text-muted)] max-w-2xl leading-relaxed">
                  Pemberitahuan: Informasi pada MedikaGuard ID bersumber dari data resmi pemerintah dan ditujukan sebagai alat bantu informasi awal. Layanan ini bukan pengganti diagnosis medis, resep, atau pemeriksaan langsung oleh dokter atau apoteker.
                </p>
              </div>

              <div className="shrink-0 text-left md:text-right text-[11px] text-[var(--text-muted)] space-y-1">
                <p className="font-medium text-[var(--text-primary)]">Data Rujukan Resmi:</p>
                <p className="font-mono text-[10px] text-[var(--text-secondary)]">
                  Badan Pengawas Obat dan Makanan (BPOM) RI
                </p>
                <p className="font-mono text-[10px] text-[var(--text-secondary)]">
                  Daftar Obat Esensial Nasional (DOEN) Kemenkes RI
                </p>
              </div>
            </div>
          </footer>
          <AuthModal
            isOpen={authModalOpen}
            onClose={() => setAuthModalOpen(false)}
            onSuccess={(action) => {
              if (action === 'register') setProfileModalOpen(true);
            }}
          />
          <AccessibilityModal />
        </div>
      </SidebarCtx.Provider>
    );
  }

  return (
    <SidebarCtx.Provider value={ctx}>
      <div className="admin-layout min-h-screen bg-[var(--canvas-bg)] text-[var(--text-primary)]">
        {/* Responsive Clinical Sidebar */}
        <Sidebar />

        {/* Mobile Backdrop Overlay */}
        {mobileOpen && (
          <div
            className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-30 lg:hidden"
            onClick={closeMobile}
            aria-hidden="true"
          />
        )}

        {/* Main Content Area */}
        <div
          className={`main-content flex flex-col min-h-screen ${
            collapsed ? 'sidebar-collapsed' : ''
          }`}
        >
          <TopHeader
            onOpenAuth={() => setAuthModalOpen(true)}
            onOpenProfile={() => setProfileModalOpen(true)}
          />

          <main id="main-content" className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            {children}
          </main>

          {/* Clinical Editorial Footer with Legal / BPOM Citation */}
          <footer className="border-t border-[var(--border-hairline)] bg-[var(--surface-card)] py-6 px-4 sm:px-6 lg:px-8 text-xs text-[var(--text-secondary)] mt-auto select-none">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div className="space-y-1">
                <p className="font-semibold text-[var(--text-primary)]">
                  MedikaGuard ID — Sistem Verifikasi &amp; Keamanan Sediaan Obat Indonesia
                </p>
                <p className="text-[11px] text-[var(--text-muted)] max-w-2xl leading-relaxed">
                  Pemberitahuan Klinis: Hasil evaluasi komputasi cerdas dan pemindaian OCR kemasan ini ditujukan untuk edukasi dan skrining pendukung. Selalu konfirmasikan instruksi dan dosis obat dengan dokter atau apoteker berwenang.
                </p>
              </div>

              <div className="shrink-0 text-left md:text-right text-[11px] text-[var(--text-muted)]">
                <p>Sumber Data Rujukan Resmi:</p>
                <p className="font-mono text-[10px] text-[var(--text-secondary)] mt-0.5">
                  DOEN Kemenkes RI &amp; Direktori Registrasi BPOM RI
                </p>
              </div>
            </div>
          </footer>
        </div>

        {/* Global Modals */}
        <AuthModal
          isOpen={authModalOpen}
          onClose={() => setAuthModalOpen(false)}
          onSuccess={(action) => {
            if (action === 'register') setProfileModalOpen(true);
          }}
        />

        <MedicalProfileModal
          isOpen={profileModalOpen}
          onClose={() => setProfileModalOpen(false)}
          initialProfile={user?.medical_profile}
          onSave={saveMedicalProfile}
        />

        <AccessibilityModal />
      </div>
    </SidebarCtx.Provider>
  );
}

// ─── Shell Provider Wrapper ───────────────────────────────────────────────────
export default function AdminShell({ children }) {
  return (
    <AccessibilityProvider>
      <AdminShellInner>{children}</AdminShellInner>
    </AccessibilityProvider>
  );
}

export { AdminShell as AppShell };
