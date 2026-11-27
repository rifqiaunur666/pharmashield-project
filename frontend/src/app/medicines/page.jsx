/**
 * src/app/medicines/page.jsx
 * MedikaGuard ID — Datasheet & Direktori Sediaan Obat Indonesia (DOEN & BPOM).
 */
import React from 'react';
import MedicineCatalog from '@/components/MedicineCatalog';
import { PageHeader } from '@/components/ui';

export const metadata = {
  title: 'Datasheet Obat Indonesia — MedikaGuard ID',
  description: 'Direktori sediaan obat esensial dan referensi klinis resmi BPOM RI dan DOEN Kemenkes RI.',
};

export default function MedicinesPage({ searchParams }) {
  const initialSearch = searchParams?.q || '';

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader
        title="Datasheet Obat &amp; Direktori Sediaan Nasional"
        description="Basis data sediaan obat esensial terkurasi berdasarkan Daftar Obat Esensial Nasional (DOEN) Kemenkes RI dan izin edar resmi BPOM RI."
        breadcrumbs={[
          { label: 'Konsol', href: '/app' },
          { label: 'Datasheet Obat ID' },
        ]}
      />

      <MedicineCatalog initialSearch={initialSearch} />
    </div>
  );
}
