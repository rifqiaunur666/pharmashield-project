/**
 * src/app/settings/page.jsx
 * MedikaGuard ID — Precision System & Integration Configuration.
 */
'use client';

import React, { useState } from 'react';
import { Settings, Server, Cpu, MessageSquare, CheckCircle2, AlertTriangle } from 'lucide-react';
import { API_BASE } from '@/lib/api';
import { PageHeader, Input, Button } from '@/components/ui';

export default function SettingsPage() {
  const [apiUrl, setApiUrl] = useState(API_BASE);
  const [statusMsg, setStatusMsg] = useState(null);
  const [isTesting, setIsTesting] = useState(false);

  const testConnection = async () => {
    setIsTesting(true);
    setStatusMsg(null);
    try {
      const res = await fetch(API_BASE.replace(/\/api$/, '') + '/', { cache: 'no-store' });
      if (res.ok) {
        const data = await res.json();
        setStatusMsg({
          type: 'success',
          text: `Koneksi berhasil: Terhubung ke ${data.service || 'Backend'} (v${data.version || '1.0'}) di ${API_BASE}`,
        });
      } else {
        setStatusMsg({ type: 'error', text: `Server merespons dengan HTTP ${res.status}` });
      }
    } catch (err) {
      setStatusMsg({ type: 'error', text: `Gagal terhubung ke backend: ${err.message}` });
    } finally {
      setIsTesting(false);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl animate-fade-in">
      <PageHeader
        title="Pengaturan Sistem &amp; Konektivitas"
        description="Konfigurasi parameter komunikasi endpoint FastAPI, status mesin OCR, dan integrasi gateway notifikasi."
        breadcrumbs={[
          { label: 'Konsol', href: '/app' },
          { label: 'Pengaturan Sistem' },
        ]}
      />

      <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-card)] p-5 sm:p-6 space-y-6">
        {/* Backend Connection */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <Server size={16} strokeWidth={1.75} className="text-[var(--brand-clinical)]" />
            <h2 className="text-sm font-bold text-[var(--text-primary)]">
              Koneksi Endpoint FastAPI
            </h2>
          </div>
          <p className="text-xs text-[var(--text-secondary)]">
            URL antarmuka pemrograman aplikasi (API) yang digunakan klien frontend untuk inferensi data.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 pt-1">
            <div className="flex-1">
              <Input
                readOnly
                value={apiUrl}
                className="font-mono text-xs bg-[var(--surface-subtle)]"
              />
            </div>
            <Button
              variant="primary"
              size="md"
              onClick={testConnection}
              isLoading={isTesting}
            >
              Uji Koneksi Backend
            </Button>
          </div>

          {statusMsg && (
            <div
              className={`p-3 rounded-md text-xs flex items-center gap-2 ${
                statusMsg.type === 'success'
                  ? 'border border-[var(--status-safe-border)] bg-[var(--status-safe-bg)] text-[var(--status-safe)]'
                  : 'border border-[var(--status-risk-border)] bg-[var(--status-risk-bg)] text-[var(--status-risk)]'
              }`}
            >
              {statusMsg.type === 'success' ? (
                <CheckCircle2 size={15} strokeWidth={2} className="shrink-0" />
              ) : (
                <AlertTriangle size={15} strokeWidth={2} className="shrink-0" />
              )}
              <span>{statusMsg.text}</span>
            </div>
          )}
        </div>

        {/* Tesseract OCR info */}
        <div className="border-t border-[var(--border-hairline)] pt-5 space-y-2">
          <div className="flex items-center gap-2">
            <Cpu size={16} strokeWidth={1.75} className="text-[var(--brand-clinical)]" />
            <h2 className="text-sm font-bold text-[var(--text-primary)]">
              Konfigurasi Ekstraksi Optik (Tesseract OCR)
            </h2>
          </div>
          <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
            Sistem menggunakan model optical character recognition untuk mengekstrak teks nama sediaan, nomor batch, takaran dosis, dan etiket dari kemasan sediaan fisik.
          </p>
        </div>

        {/* Gateway info */}
        <div className="border-t border-[var(--border-hairline)] pt-5 space-y-2">
          <div className="flex items-center gap-2">
            <MessageSquare size={16} strokeWidth={1.75} className="text-[var(--brand-clinical)]" />
            <h2 className="text-sm font-bold text-[var(--text-primary)]">
              Integrasi Pesan Jadwal &amp; Pengingat
            </h2>
          </div>
          <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
            Pengiriman ringkasan evaluasi sediaan dan pengingat waktu konsumsi obat dikirimkan secara otomatis melalui gateway notifikasi terenkripsi.
          </p>
        </div>
      </div>
    </div>
  );
}
