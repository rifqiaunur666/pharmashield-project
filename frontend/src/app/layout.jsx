/**
 * src/app/layout.jsx
 * PharmaShield — Root Layout with AuthProvider.
 */
import { Manrope, JetBrains_Mono } from 'next/font/google';
import AdminShell from '@/components/AdminShell';
import { AuthProvider } from '@/lib/AuthContext';
import { ThemeProvider } from '@/lib/ThemeContext';
import './globals.css';

const manrope = Manrope({
  subsets:  ['latin'],
  display:  'swap',
  variable: '--font-sans',
  weight:   ['400', '500', '600', '700'],
  preload:  true,
});

const jetbrainsMono = JetBrains_Mono({
  subsets:  ['latin'],
  display:  'swap',
  variable: '--font-mono',
  weight:   ['400', '500', '600'],
  preload:  true,
});

export const metadata = {
  title:       'MedikaGuard ID — Sistem Verifikasi & Keamanan Obat Indonesia',
  description: 'Sistem evaluasi keamanan dan verifikasi sediaan obat berbasis pemindaian kemasan, skrining kontraindikasi klinis, serta integrasi rujukan DOEN dan BPOM RI.',
  keywords:    ['obat', 'farmasi', 'OCR', 'keamanan obat', 'interaksi obat', 'BPOM', 'DOEN', 'klinis'],
};

export const viewport = {
  themeColor: '#0f766e',
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="id"
      className={`${manrope.variable} ${jetbrainsMono.variable} light`}
      suppressHydrationWarning
    >
      <body className={`${manrope.className} antialiased bg-[var(--canvas-bg)] text-[var(--text-primary)] min-h-screen selection:bg-teal-100 selection:text-teal-900 dark:selection:bg-teal-900/40 dark:selection:text-teal-200`}>
        <ThemeProvider>
          <AuthProvider>
            <AdminShell>{children}</AdminShell>
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}