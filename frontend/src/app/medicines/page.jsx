/**
 * src/app/medicines/page.jsx
 * MedikaGuard ID — Datasheet & Direktori Sediaan Obat Indonesia (DOEN & BPOM).
 */
import React from 'react';
import MedicineCatalog from '@/components/MedicineCatalog';
import { PageHeader } from '@/components/ui';

export const metadata = {
  title: 'Katalog Obat Resmi BPOM — MedikaGuard ID',
  description: 'Daftar obat resmi, aturan pakai, kandungan, dan nomor izin edar BPOM RI & Kemenkes RI.',
};

export default function MedicinesPage({ searchParams }) {
  const initialSearch = searchParams?.q || '';

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader
        title="Katalog Obat &amp; Informasi BPOM"
        description="Cari informasi resmi mengenai kegunaan, aturan minum, dosis, dan nomor izin edar obat sesuai data BPOM dan Kementerian Kesehatan RI."
        breadcrumbs={[
          { label: 'Beranda', href: '/app' },
          { label: 'Katalog Obat' },
        ]}
      />

      <MedicineCatalog initialSearch={initialSearch} />
    </div>
  );
}
