/**
 * src/components/AuthModal.jsx
 * MedikaGuard ID — Clinical Authentication Flow (Sign In, Sign Up, Password Recovery).
 *
 * Strict Compliance:
 * - Design tokens: deep teal accent, surface-card, hairline borders, focus rings
 * - Accessible form controls with min-h-[44px] touch targets
 * - Form validation and error states
 * - Zero emojis, uniform SVG icons
 */
'use client';

import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X, AlertTriangle, CheckCircle2, Lock, Mail, User, Shield, WifiOff } from 'lucide-react';
import { useAuth } from '@/lib/AuthContext';
import { requestPasswordReset, checkBackendHealth } from '@/lib/api';
import { Button, Input } from '@/components/ui';

// ── Validation Helpers ─────────────────────────────────────────────────────────
function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

function validatePassword(password) {
  if (password.length < 8) return 'Kata sandi minimal 8 karakter.';
  if (!/[A-Za-z]/.test(password)) return 'Kata sandi harus mengandung kombinasi huruf dan angka.';
  if (!/\d/.test(password)) return 'Kata sandi harus mengandung kombinasi huruf dan angka.';
  return null;
}

export default function AuthModal({ isOpen, onClose, initialMode = 'login', onSuccess }) {
  const [mounted, setMounted] = useState(false);
  const { login, register, loginAsDemo } = useAuth();
  const [mode, setMode] = useState(initialMode); // 'login' | 'register' | 'forgot'
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordConfirm, setPasswordConfirm] = useState('');
  const [acceptTerms, setAcceptTerms] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [successMsg, setSuccessMsg] = useState(null);
  const [backendOffline, setBackendOffline] = useState(false);

  // Ping backend when modal opens to give early feedback
  useEffect(() => {
    if (isOpen) {
      checkBackendHealth().then((r) => setBackendOffline(!r.ok));
    }
  }, [isOpen]);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      setError(null);
      setSuccessMsg(null);
      setLoading(false);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const handleDemoLogin = () => {
    loginAsDemo();
    if (onSuccess) onSuccess('login');
    onClose();
    window.location.href = '/app';
  };

  const switchMode = (newMode) => {
    setMode(newMode);
    setError(null);
    setSuccessMsg(null);
    setPassword('');
    setPasswordConfirm('');
  };

  if (!isOpen || !mounted) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccessMsg(null);

    if (!validateEmail(email)) {
      setError('Format email tidak valid. Contoh: nama@email.com');
      return;
    }

    if (mode === 'register') {
      const pwdErr = validatePassword(password);
      if (pwdErr) {
        setError(pwdErr);
        return;
      }
      if (password !== passwordConfirm) {
        setError('Konfirmasi kata sandi tidak cocok.');
        return;
      }
      if (!acceptTerms) {
        setError('Anda harus menyetujui kebijakan privasi terlebih dahulu.');
        return;
      }
    }

    setLoading(true);
    try {
      if (mode === 'login') {
        await login(email, password);
        if (onSuccess) onSuccess('login');
        onClose();
        window.location.href = '/app';
      } else if (mode === 'register') {
        await register(fullName, email, password);
        if (onSuccess) onSuccess('register');
        onClose();
        window.location.href = '/app';
      } else if (mode === 'forgot') {
        const res = await requestPasswordReset(email);
        setSuccessMsg(res.message || 'Tautan pemulihan akun telah dikirim ke email terdaftar Anda.');
      }
    } catch (err) {
      setError(err.message || 'Gagal masuk. Silakan periksa kembali email dan kata sandi Anda.');
    } finally {
      setLoading(false);
    }
  };

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs overflow-y-auto animate-fade-in"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-md my-auto max-h-[90vh] overflow-y-auto rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-card)] p-6 shadow-2xl space-y-5 text-left">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-3.5">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-md bg-[var(--brand-clinical)] text-white flex items-center justify-center shrink-0">
              <Shield size={16} strokeWidth={2} />
            </div>
            <div>
              <h3 id="auth-modal-title" className="text-base font-bold text-[var(--text-primary)]">
                {mode === 'login' && 'Masuk ke Akun Anda'}
                {mode === 'register' && 'Daftar Akun Baru'}
                {mode === 'forgot' && 'Lupa Kata Sandi'}
              </h3>
              <p className="text-[11px] text-[var(--text-muted)]">
                Platform Verifikasi &amp; Keamanan Obat
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-subtle)] rounded-md transition-colors"
            aria-label="Tutup"
          >
            <X size={18} strokeWidth={2} />
          </button>
        </div>

        {/* Backend Offline Warning */}
        {backendOffline && (
          <div className="rounded-md border border-amber-200 bg-amber-50 dark:border-amber-800 dark:bg-amber-950/40 p-3 text-xs text-amber-700 dark:text-amber-300 space-y-2">
            <div className="flex items-start gap-2">
              <WifiOff size={15} strokeWidth={2} className="mt-0.5 shrink-0" />
              <span>
                Server backend lokal belum terhubung. Anda tetap dapat mencoba seluruh fitur aplikasi secara langsung menggunakan <strong>Akun Demo</strong>.
              </span>
            </div>
            <button
              type="button"
              onClick={handleDemoLogin}
              className="w-full py-2 px-3 rounded-md bg-amber-600 hover:bg-amber-700 text-white font-semibold text-xs transition-colors"
            >
              Masuk Cepat Mode Demo &rarr;
            </button>
          </div>
        )}

        {/* Error Alert */}
        {error && (
          <div className="rounded-md border border-[var(--status-risk-border)] bg-[var(--status-risk-bg)] p-3 text-xs text-[var(--status-risk)] flex items-start gap-2">
            <AlertTriangle size={15} strokeWidth={2} className="mt-0.5 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Success Alert */}
        {successMsg && (
          <div className="rounded-md border border-[var(--status-safe-border)] bg-[var(--status-safe-bg)] p-3 text-xs text-[var(--status-safe)] flex items-start gap-2">
            <CheckCircle2 size={15} strokeWidth={2} className="mt-0.5 shrink-0" />
            <span>{successMsg}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4 text-xs" noValidate>
          {/* Full Name (Register Only) */}
          {mode === 'register' && (
            <div className="space-y-1">
              <label className="font-semibold text-[var(--text-primary)]">
                Nama Lengkap
              </label>
              <Input
                type="text"
                required
                autoComplete="name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Nama lengkap Anda"
                leftIcon={<User size={15} strokeWidth={1.75} />}
              />
            </div>
          )}

          {/* Email */}
          <div className="space-y-1">
            <label className="font-semibold text-[var(--text-primary)]">
              Alamat Email
            </label>
            <Input
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="nama@domain.com"
              leftIcon={<Mail size={15} strokeWidth={1.75} />}
            />
          </div>

          {/* Password */}
          {mode !== 'forgot' && (
            <div className="space-y-1">
              <div className="flex justify-between items-center">
                <label className="font-semibold text-[var(--text-primary)]">
                  Kata Sandi
                </label>
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-[11px] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                >
                  {showPassword ? 'Sembunyikan' : 'Tampilkan'}
                </button>
              </div>
              <Input
                type={showPassword ? 'text' : 'password'}
                required
                autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={mode === 'register' ? 'Min. 8 karakter (huruf & angka)' : 'Masukkan kata sandi'}
                leftIcon={<Lock size={15} strokeWidth={1.75} />}
              />
            </div>
          )}

          {/* Confirm Password & Terms (Register Only) */}
          {mode === 'register' && (
            <>
              <div className="space-y-1">
                <label className="font-semibold text-[var(--text-primary)]">
                  Konfirmasi Kata Sandi
                </label>
                <Input
                  type={showPassword ? 'text' : 'password'}
                  required
                  autoComplete="new-password"
                  value={passwordConfirm}
                  onChange={(e) => setPasswordConfirm(e.target.value)}
                  placeholder="Ulangi kata sandi"
                  leftIcon={<Lock size={15} strokeWidth={1.75} />}
                />
              </div>

              <label className="flex items-center gap-2 cursor-pointer pt-1 text-[var(--text-secondary)] text-[11px]">
                <input
                  type="checkbox"
                  checked={acceptTerms}
                  onChange={(e) => setAcceptTerms(e.target.checked)}
                  className="rounded border-[var(--border-hairline)] text-[var(--brand-clinical)] focus:ring-[var(--border-focus)]"
                />
                <span>Saya menyetujui Kebijakan Privasi MedikaGuard ID.</span>
              </label>
            </>
          )}

          {/* Forgot Password Link (Login Only) */}
          {mode === 'login' && (
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => switchMode('forgot')}
                className="text-[11px] text-[var(--brand-clinical)] hover:underline font-medium"
              >
                Lupa kata sandi?
              </button>
            </div>
          )}

          {/* Submit Button */}
          <div className="pt-1 space-y-2">
            <Button
              type="submit"
              variant="primary"
              size="md"
              className="w-full"
              isLoading={loading}
            >
              {loading
                ? 'Memproses...'
                : mode === 'login'
                ? 'Masuk'
                : mode === 'register'
                ? 'Daftar Akun'
                : 'Kirim Tautan Pemulihan'}
            </Button>

            {mode !== 'forgot' && (
              <button
                type="button"
                onClick={handleDemoLogin}
                className="w-full py-2.5 px-3 rounded-md border border-[var(--border-hairline)] bg-[var(--surface-subtle)] hover:bg-[var(--surface-card)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors text-xs font-semibold flex items-center justify-center gap-1.5"
              >
                <span>Coba Masuk Akun Demo (Tanpa Daftar)</span>
              </button>
            )}
          </div>
        </form>

        {/* Footer Navigation */}
        <div className="border-t border-[var(--border-hairline)] pt-3 text-center text-xs text-[var(--text-secondary)]">
          {mode === 'login' && (
            <p>
              Belum memiliki akun?{' '}
              <button
                type="button"
                onClick={() => switchMode('register')}
                className="text-[var(--brand-clinical)] font-semibold hover:underline"
              >
                Daftar Akun Baru
              </button>
            </p>
          )}
          {mode === 'register' && (
            <p>
              Sudah memiliki akun?{' '}
              <button
                type="button"
                onClick={() => switchMode('login')}
                className="text-[var(--brand-clinical)] font-semibold hover:underline"
              >
                Masuk di Sini
              </button>
            </p>
          )}
          {mode === 'forgot' && (
            <p>
              Kembali ke{' '}
              <button
                type="button"
                onClick={() => switchMode('login')}
                className="text-[var(--brand-clinical)] font-semibold hover:underline"
              >
                Halaman Masuk
              </button>
            </p>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}
