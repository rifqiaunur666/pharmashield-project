'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  ScanLine,
  Bell,
  GitCompare,
  BookOpen,
  History,
  BarChart2,
  Settings,
  SlidersHorizontal,
  ChevronLeft,
  ChevronRight,
  Search,
  Shield,
  Check,
  Globe,
} from 'lucide-react';
import { useSidebar } from './AdminShell';
import { useAccessibility } from '@/lib/AccessibilityContext';

// ─── Clean Navigation Items (Zero Decorative Badges) ──────────────────────────
const NAV_ITEMS = [
  { href: '/',             label: 'Halaman Utama',        Icon: Globe             },
  { href: '/app',          label: 'Pindai Foto Obat',     Icon: ScanLine          },
  { href: '/medicines',    label: 'Katalog Obat BPOM',    Icon: BookOpen          },
  { href: '/interactions', label: 'Cek Campuran Obat',    Icon: GitCompare        },
  { href: '/reminders',    label: 'Jadwal Minum Obat',    Icon: Bell              },
  { href: '/history',      label: 'Riwayat Pemeriksaan',  Icon: History           },
  { href: '/analytics',    label: 'Laporan & Statistik',  Icon: BarChart2         },
  { href: '/settings',     label: 'Pengaturan',           Icon: Settings          },
];

// ─── Single Nav Item ──────────────────────────────────────────────────────────
function NavLink({ href, label, Icon, collapsed, onClick }) {
  const pathname = usePathname();
  const isActive = pathname === href;

  return (
    <Link
      href={href}
      onClick={onClick}
      aria-current={isActive ? 'page' : undefined}
      title={collapsed ? label : undefined}
      className={`relative flex items-center min-h-[44px] px-3 py-2.5 my-0.5 rounded-md text-xs font-medium transition-all duration-150 select-none group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--border-focus)] ${
        isActive
          ? 'bg-[var(--brand-clinical-subtle)] text-[var(--brand-clinical)] border-l-2 border-[var(--brand-clinical)] font-semibold dark:text-teal-400'
          : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-subtle)]'
      }`}
    >
      <div className={`flex items-center gap-3 min-w-0 ${collapsed ? 'mx-auto justify-center' : ''}`}>
        <Icon
          size={18}
          strokeWidth={1.75}
          className={`shrink-0 transition-colors ${
            isActive
              ? 'text-[var(--brand-clinical)] dark:text-teal-400'
              : 'text-[var(--text-muted)] group-hover:text-[var(--text-primary)]'
          }`}
          aria-hidden="true"
        />
        {!collapsed && (
          <span className="truncate tracking-tight">
            {label}
          </span>
        )}
      </div>
    </Link>
  );
}

// ─── Accessibility Action Button (Modal trigger) ──────────────────────────────
function A11yNavButton({ collapsed }) {
  const { toggleA11yModal } = useSidebar();
  const { activeCount } = useAccessibility();

  return (
    <button
      type="button"
      onClick={toggleA11yModal}
      title={collapsed ? 'Aksesibilitas' : undefined}
      aria-label="Buka pengaturan aksesibilitas antarmuka"
      className="relative w-full flex items-center min-h-[44px] px-3 py-2.5 my-0.5 rounded-md text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-subtle)] transition-all duration-150 select-none group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--border-focus)]"
    >
      <div className={`flex items-center gap-3 min-w-0 ${collapsed ? 'mx-auto justify-center' : ''}`}>
        <SlidersHorizontal
          size={18}
          strokeWidth={1.75}
          className="shrink-0 text-[var(--text-muted)] group-hover:text-[var(--text-primary)]"
          aria-hidden="true"
        />
        {!collapsed && <span className="truncate">Aksesibilitas</span>}
      </div>

      {!collapsed && activeCount > 0 && (
        <span className="ml-auto inline-flex items-center justify-center px-1.5 py-0.5 rounded text-[10px] font-mono font-medium bg-[var(--surface-subtle)] text-[var(--brand-clinical)] border border-[var(--border-hairline)]">
          {activeCount} aktif
        </span>
      )}

      {collapsed && activeCount > 0 && (
        <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-[var(--brand-clinical)]" />
      )}
    </button>
  );
}

// ─── Clean Sidebar ─────────────────────────────────────────────────────────────
export default function Sidebar() {
  const { collapsed, mobileOpen, toggleCollapse, closeMobile } = useSidebar();
  const router = useRouter();
  const [sidebarSearch, setSidebarSearch] = useState('');

  return (
    <aside
      className={`fixed top-0 bottom-0 left-0 z-40 flex flex-col bg-[var(--surface-card)] border-r border-[var(--border-hairline)] transition-[width,transform] duration-200 ease-out select-none ${
        collapsed ? 'w-[var(--sidebar-collapsed-width)]' : 'w-[var(--sidebar-width)]'
      } ${
        mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
      }`}
      aria-label="Navigasi Utama MedikaGuard"
    >
      {/* ── Brand Title / Logo ── */}
      <div
        className={`flex items-center border-b border-[var(--border-hairline)] h-[var(--header-height)] shrink-0 px-4 ${
          collapsed ? 'justify-center px-0' : 'justify-between'
        }`}
      >
        <Link
          href="/"
          onClick={closeMobile}
          className="flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--border-focus)] rounded-md"
          aria-label="MedikaGuard ID Beranda"
        >
          <div className="w-8 h-8 rounded-md bg-[var(--brand-clinical)] text-white flex items-center justify-center shrink-0">
            <Shield size={18} strokeWidth={2} />
          </div>
          {!collapsed && (
            <div className="flex flex-col text-left leading-tight">
              <span className="font-bold text-sm tracking-tight text-[var(--text-primary)]">
                MedikaGuard <span className="font-normal text-[var(--text-muted)]">ID</span>
              </span>
              <span className="text-[10px] text-[var(--text-muted)] tracking-wide">
                Verifikasi Klinis
              </span>
            </div>
          )}
        </Link>
      </div>

      {/* ── Quick Search in Sidebar (Clean Minimalist Input) ── */}
      {!collapsed && (
        <div className="px-3 pt-3">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (sidebarSearch.trim()) {
                router.push(`/medicines?q=${encodeURIComponent(sidebarSearch.trim())}`);
                closeMobile();
              }
            }}
          >
            <div className="relative flex items-center">
              <Search
                size={14}
                strokeWidth={1.75}
                className="absolute left-2.5 text-[var(--text-muted)] pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="text"
                value={sidebarSearch}
                onChange={(e) => setSidebarSearch(e.target.value)}
                placeholder="Cari katalog obat..."
                className="w-full pl-8 pr-2.5 py-1.5 text-xs rounded-md bg-[var(--surface-subtle)] text-[var(--text-primary)] border border-transparent placeholder:text-[var(--text-muted)] hover:border-[var(--border-hairline)] focus:bg-[var(--surface-card)] focus:border-[var(--brand-clinical)] focus:outline-none focus:ring-1 focus:ring-[var(--brand-clinical)] transition-all"
              />
            </div>
          </form>
        </div>
      )}

      {/* ── Menu List ── */}
      <nav className="flex-1 overflow-y-auto px-2.5 py-3 space-y-0.5" aria-label="Menu Aplikasi">
        {!collapsed && (
          <p className="px-2 pt-1 pb-1.5 text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
            Navigasi Konsol
          </p>
        )}
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.href}
            {...item}
            collapsed={collapsed}
            onClick={closeMobile}
          />
        ))}

        <div className="pt-3">
          {!collapsed && (
            <p className="px-2 pt-1 pb-1.5 text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              Preferensi
            </p>
          )}
          <A11yNavButton collapsed={collapsed} />
        </div>
      </nav>

      {/* ── Clean System Indicator ── */}
      {!collapsed && (
        <div className="mx-2.5 mb-2 p-2.5 rounded-md border border-[var(--border-hairline)] bg-[var(--surface-subtle)] text-[11px] text-[var(--text-secondary)]">
          <div className="flex items-center gap-1.5 font-medium text-[var(--text-primary)]">
            <Check size={12} strokeWidth={2.5} className="text-[var(--status-safe)]" />
            <span>Katalog DOEN &amp; BPOM</span>
          </div>
          <p className="text-[10px] text-[var(--text-muted)] mt-0.5 leading-normal">
            Referensi sediaan farmasi aktif.
          </p>
        </div>
      )}

      {/* ── Collapse Toggle for Desktop ── */}
      <div className="hidden lg:flex items-center justify-between border-t border-[var(--border-hairline)] p-2">
        <button
          type="button"
          onClick={toggleCollapse}
          aria-label={collapsed ? 'Perluas sidebar' : 'Perkecil sidebar'}
          className="w-full flex items-center justify-center gap-2 min-h-[36px] py-1.5 px-2 rounded-md text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-subtle)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--border-focus)] transition-colors"
        >
          {collapsed ? (
            <ChevronRight size={16} strokeWidth={1.75} />
          ) : (
            <>
              <ChevronLeft size={16} strokeWidth={1.75} />
              <span>Perkecil Menu</span>
            </>
          )}
        </button>
      </div>
    </aside>
  );
}
