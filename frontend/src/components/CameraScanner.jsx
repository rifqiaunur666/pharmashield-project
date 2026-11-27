/**
 * src/components/CameraScanner.jsx
 * MedikaGuard ID — Precision Clinical Packaging Scanner.
 */
'use client';

import React, { useRef, useState, useEffect, useCallback } from 'react';
import {
  Camera,
  Upload,
  RefreshCw,
  Search,
  AlertTriangle,
  Info,
  CheckCircle2,
  X,
  FlipHorizontal,
  ArrowRight,
  Cpu,
} from 'lucide-react';
import { Button, StatusPill } from '@/components/ui';

function ScanReticle() {
  return (
    <div className="absolute inset-0 pointer-events-none p-6 flex flex-col justify-between">
      <div className="flex justify-between items-start">
        <div className="w-7 h-7 border-t-2 border-l-2 border-[var(--brand-clinical)] rounded-tl-sm" />
        <div className="w-7 h-7 border-t-2 border-r-2 border-[var(--brand-clinical)] rounded-tr-sm" />
      </div>
      <div className="flex justify-center items-center">
        <div className="w-48 sm:w-64 h-px bg-[var(--brand-clinical)] opacity-60" />
      </div>
      <div className="flex justify-between items-end">
        <div className="w-7 h-7 border-b-2 border-l-2 border-[var(--brand-clinical)] rounded-bl-sm" />
        <div className="w-7 h-7 border-b-2 border-r-2 border-[var(--brand-clinical)] rounded-br-sm" />
      </div>
    </div>
  );
}

export default function CameraScanner({
  onScan,
  isLoading = false,
  error = null,
  onClearError,
  onManualLookup,
}) {
  const [mode, setMode] = useState('camera'); // 'camera' | 'upload'
  const [selectedImage, setSelectedImage] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [cameraError, setCameraError] = useState(null);
  const [isCameraReady, setIsCameraReady] = useState(false);
  const [facingMode, setFacingMode] = useState('environment'); // prefer back camera
  const [validationError, setValidationError] = useState(null);

  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const fileInputRef = useRef(null);
  const streamRef = useRef(null);

  // ─── Camera Lifecycle ────────────────────────────────────────────────────────
  const startCamera = useCallback(async () => {
    setCameraError(null);
    setIsCameraReady(false);

    if (typeof navigator === 'undefined' || !navigator.mediaDevices?.getUserMedia) {
      setCameraError('Akses kamera tidak didukung pada browser ini. Silakan gunakan opsi unggah berkas.');
      setMode('upload');
      return;
    }

    try {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop());
      }

      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: { ideal: facingMode },
          width: { ideal: 1280 },
          height: { ideal: 720 },
        },
        audio: false,
      });

      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      console.warn('[MedikaGuard Camera] getUserMedia error:', err);
      const isDenied = err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError';
      const isNotFound = err.name === 'NotFoundError' || err.name === 'DevicesNotFoundError';

      if (isDenied) {
        setCameraError('Izin akses kamera ditolak. Silakan berikan izin pada browser atau unggah foto kemasan.');
      } else if (isNotFound) {
        setCameraError('Perangkat kamera fisik tidak terdeteksi. Silakan gunakan opsi unggah foto.');
      } else {
        setCameraError('Tidak dapat menginisialisasi kamera. Silakan pilih opsi unggah foto.');
      }
      setMode('upload');
    }
  }, [facingMode]);

  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setIsCameraReady(false);
  }, []);

  useEffect(() => {
    if (mode === 'camera' && !selectedImage) {
      startCamera();
    } else {
      stopCamera();
    }
    return () => {
      stopCamera();
    };
  }, [mode, selectedImage, startCamera, stopCamera]);

  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  const toggleFacingMode = () => {
    setFacingMode((prev) => (prev === 'user' ? 'environment' : 'user'));
  };

  // Capture from live stream
  const handleSnap = () => {
    if (!videoRef.current || !canvasRef.current || !isCameraReady) return;

    const video = videoRef.current;
    const canvas = canvasRef.current;
    canvas.width = video.videoWidth || 1280;
    canvas.height = video.videoHeight || 720;

    const ctx = canvas.getContext('2d');
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    canvas.toBlob(
      (blob) => {
        if (!blob) return;
        stopCamera();
        const url = URL.createObjectURL(blob);
        setSelectedImage(blob);
        setPreviewUrl(url);
        setValidationError(null);
      },
      'image/jpeg',
      0.92
    );
  };

  // Upload handler
  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const validTypes = ['image/jpeg', 'image/png', 'image/webp'];
    if (!validTypes.includes(file.type)) {
      setValidationError('Format berkas harus berupa JPG, PNG, atau WEBP.');
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      setValidationError('Ukuran berkas melebihi batas maksimal 10MB.');
      return;
    }

    setValidationError(null);
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    const url = URL.createObjectURL(file);
    setSelectedImage(file);
    setPreviewUrl(url);
  };

  // Retake
  const handleRetake = () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setSelectedImage(null);
    setPreviewUrl(null);
    setValidationError(null);
    if (onClearError) onClearError();
    if (fileInputRef.current) fileInputRef.current.value = '';
    if (mode === 'camera') {
      startCamera();
    }
  };

  // Process
  const handleProcess = () => {
    if (!selectedImage || isLoading) return;
    onScan(selectedImage);
  };

  return (
    <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-card)] p-5 sm:p-6 space-y-5">
      {/* ── Header ── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[var(--border-hairline)] pb-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-bold text-[var(--text-primary)]">
              Pemindaian Kemasan Obat
            </h2>
            <StatusPill
              status={isLoading ? 'info' : selectedImage ? 'caution' : 'safe'}
              label={isLoading ? 'Mengevaluasi' : selectedImage ? 'Pratinjau Foto' : 'Siap Memindai'}
              size="sm"
            />
          </div>
          <p className="text-xs text-[var(--text-secondary)] mt-0.5">
            Gunakan kamera untuk membidik teks etiket kemasan atau unggah foto dari perangkat.
          </p>
        </div>

        {/* Mode Toggle (Camera vs Upload) */}
        {!selectedImage && (
          <div className="flex items-center gap-1 p-1 bg-[var(--surface-subtle)] rounded-md border border-[var(--border-hairline)] self-start sm:self-auto">
            <button
              type="button"
              onClick={() => {
                setMode('camera');
                setValidationError(null);
              }}
              className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded transition-colors ${
                mode === 'camera'
                  ? 'bg-[var(--surface-card)] text-[var(--text-primary)] shadow-xs font-semibold'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              <Camera size={14} strokeWidth={1.75} />
              <span>Kamera Langsung</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('upload');
                setValidationError(null);
              }}
              className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded transition-colors ${
                mode === 'upload'
                  ? 'bg-[var(--surface-card)] text-[var(--text-primary)] shadow-xs font-semibold'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              <Upload size={14} strokeWidth={1.75} />
              <span>Unggah Berkas</span>
            </button>
          </div>
        )}
      </div>

      {/* ── Guidelines Note ── */}
      <div className="p-3.5 rounded-md border border-[var(--border-hairline)] bg-[var(--surface-subtle)] text-xs text-[var(--text-secondary)] flex items-start gap-2.5">
        <Info size={16} strokeWidth={1.75} className="shrink-0 text-[var(--brand-clinical)] mt-0.5" />
        <p className="leading-relaxed">
          <strong className="text-[var(--text-primary)]">Petunjuk Klinis:</strong> Pastikan nama obat, takaran dosis, dan nomor registrasi BPOM terlihat jelas tanpa pantulan cahaya lampu berlebih. Cukup satu foto kemasan tajam untuk memulai proses ekstraksi teks optik.
        </p>
      </div>

      {/* ── Error Alerts ── */}
      {(error || validationError) && (
        <div className="rounded-md border border-[var(--status-risk-border)] bg-[var(--status-risk-bg)] p-3.5 text-xs text-[var(--status-risk)] space-y-1.5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 font-semibold">
              <AlertTriangle size={15} strokeWidth={2} />
              <span>{error ? 'Evaluasi Pemindaian Terkendala' : 'Peringatan Format Berkas'}</span>
            </div>
            {onManualLookup && (
              <button
                type="button"
                onClick={onManualLookup}
                className="text-[11px] font-semibold underline hover:opacity-80"
              >
                Pilih Manual dari Katalog DOEN
              </button>
            )}
          </div>
          <p>{error || validationError}</p>
        </div>
      )}

      {/* ── Viewport Area ── */}
      {selectedImage ? (
        /* Image Preview State */
        <div className="space-y-3">
          <div className="relative aspect-video max-h-[420px] w-full rounded-md overflow-hidden bg-slate-950 border border-[var(--border-hairline)] flex items-center justify-center">
            {previewUrl && (
              <img
                src={previewUrl}
                alt="Pratinjau Kemasan Obat"
                className={`w-full h-full object-contain transition-opacity duration-300 ${
                  isLoading ? 'opacity-30' : 'opacity-100'
                }`}
              />
            )}
            <div className="absolute top-3 left-3 bg-slate-900/80 px-2.5 py-1 rounded text-[11px] font-mono text-slate-200 border border-slate-700 flex items-center gap-1.5">
              <CheckCircle2 size={13} strokeWidth={2} className="text-emerald-400" />
              <span>1 Foto Kemasan Siap Dievaluasi</span>
            </div>

            {/* Clinical Evaluation Loading Skeleton Overlay */}
            {isLoading && (
              <div className="absolute inset-0 bg-slate-950/85 backdrop-blur-xs flex flex-col items-center justify-center p-6 text-center space-y-4 animate-fade-in">
                <div className="w-12 h-12 rounded-full border-2 border-t-teal-400 border-teal-900 animate-spin flex items-center justify-center text-teal-400">
                  <Cpu size={20} strokeWidth={2} />
                </div>

                <div className="space-y-1 max-w-sm">
                  <h3 className="text-sm font-bold text-slate-100">
                    Menjalankan Evaluasi Keamanan Sediaan
                  </h3>
                  <p className="text-xs text-slate-400">
                    Mengekstrak karakter optik (OCR) kemasan dan memvalidasi izin edar BPOM RI...
                  </p>
                </div>

                {/* Staged checklist skeleton */}
                <div className="w-full max-w-xs space-y-2 text-left bg-slate-900/90 p-3 rounded-md border border-slate-800 text-[11px] font-mono">
                  <div className="flex items-center gap-2 text-teal-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-ping" />
                    <span>01. Ekstraksi Teks Etiket &amp; NIE BPOM</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-400">
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-600" />
                    <span>02. Validasi Silang Registri DOEN</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-400">
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-600" />
                    <span>03. Skrining Interaksi &amp; Alergi Pasien</span>
                  </div>
                </div>
              </div>
            )}
          </div>
          <p className="text-[11px] text-[var(--text-muted)] text-center">
            Periksa kejelasan teks pada pratinjau di atas. Bila buram atau terpotong, silakan klik tombol <strong>Ambil Ulang</strong>.
          </p>
        </div>
      ) : mode === 'camera' ? (
        /* Live Camera Viewport */
        <div className="relative aspect-video max-h-[420px] w-full rounded-md overflow-hidden bg-slate-950 border border-[var(--border-hairline)] flex items-center justify-center">
          {cameraError ? (
            <div className="flex flex-col items-center justify-center gap-3 p-6 text-center text-slate-200 bg-slate-950 h-full w-full">
              <AlertTriangle size={32} strokeWidth={1.5} className="text-amber-400" />
              <p className="font-semibold text-sm text-slate-100">Koneksi Kamera Fisik Terkendala</p>
              <p className="text-xs text-slate-400 max-w-sm">{cameraError}</p>
              <div className="flex gap-2 mt-2">
                <Button variant="secondary" size="sm" onClick={startCamera}>
                  Coba Akses Kamera Lagi
                </Button>
                <Button variant="primary" size="sm" onClick={() => setMode('upload')}>
                  Pilih Foto dari Perangkat
                </Button>
              </div>
            </div>
          ) : (
            <>
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                onCanPlay={() => setIsCameraReady(true)}
                className="w-full h-full object-cover"
                aria-label="Tampilan kamera pemindai obat"
              />
              <ScanReticle />

              {/* Status & Camera Switch Overlay */}
              <div className="absolute top-3 inset-x-3 flex items-center justify-between pointer-events-none">
                <span className="flex items-center gap-1.5 text-[11px] font-mono font-medium text-slate-200 bg-slate-900/80 px-2.5 py-1 rounded border border-slate-700">
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      isCameraReady ? 'bg-emerald-400' : 'bg-amber-400'
                    }`}
                  />
                  {isCameraReady ? 'Lensa Aktif' : 'Menghubungkan Lensa…'}
                </span>

                <button
                  type="button"
                  onClick={toggleFacingMode}
                  className="pointer-events-auto p-1.5 rounded bg-slate-900/80 text-slate-300 hover:text-white transition-colors border border-slate-700"
                  title="Alihkan Kamera Depan / Belakang"
                  aria-label="Alihkan Kamera Depan / Belakang"
                >
                  <FlipHorizontal size={15} strokeWidth={1.75} />
                </button>
              </div>

              {/* Bottom Target Notice */}
              <div className="absolute bottom-3 inset-x-3 flex justify-center pointer-events-none">
                <span className="text-[11px] text-slate-300 bg-slate-900/85 px-3 py-1 rounded border border-slate-700">
                  Posisikan nama sediaan atau label etiket di dalam kotak pembidik
                </span>
              </div>
            </>
          )}

          <canvas ref={canvasRef} className="hidden" />
        </div>
      ) : (
        /* File Upload Picker */
        <div
          onClick={() => fileInputRef.current?.click()}
          className="border border-dashed border-[var(--border-hairline)] hover:border-[var(--brand-clinical)] rounded-md p-8 sm:p-12 text-center bg-[var(--surface-subtle)]/40 hover:bg-[var(--surface-subtle)] transition-all cursor-pointer flex flex-col items-center justify-center gap-2.5"
        >
          <div className="p-3 rounded-full bg-[var(--surface-card)] border border-[var(--border-hairline)] text-[var(--brand-clinical)]">
            <Upload size={22} strokeWidth={1.75} />
          </div>
          <p className="text-xs font-semibold text-[var(--text-primary)]">
            Pilih Berkas Foto Kemasan Obat
          </p>
          <p className="text-xs text-[var(--text-muted)] max-w-sm">
            Klik untuk memilih foto dari penyimpanan perangkat (format JPG, PNG, atau WEBP, maks 10MB).
          </p>
          <Button variant="outline" size="sm" className="mt-2 pointer-events-none">
            Jelajahi Berkas
          </Button>
        </div>
      )}

      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        onChange={handleFileChange}
        className="hidden"
      />

      {/* ── Action Buttons ── */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-3 border-t border-[var(--border-hairline)]">
        <div>
          {onManualLookup && (
            <button
              type="button"
              onClick={onManualLookup}
              className="text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--brand-clinical)] transition-colors flex items-center gap-1.5"
            >
              <Search size={14} strokeWidth={1.75} />
              <span>Masukkan Nama Sediaan Secara Manual</span>
            </button>
          )}
        </div>

        <div className="flex items-center gap-2.5 w-full sm:w-auto">
          {selectedImage ? (
            <>
              <Button
                variant="outline"
                size="md"
                onClick={handleRetake}
                disabled={isLoading}
                leftIcon={<RefreshCw size={14} strokeWidth={1.75} />}
                className="flex-1 sm:flex-none"
              >
                Ambil Ulang
              </Button>

              <Button
                variant="primary"
                size="md"
                onClick={handleProcess}
                isLoading={isLoading}
                rightIcon={<ArrowRight size={15} strokeWidth={2} />}
                className="flex-1 sm:flex-none"
              >
                Mulai Evaluasi Klinis
              </Button>
            </>
          ) : mode === 'camera' ? (
            <Button
              variant="primary"
              size="md"
              onClick={handleSnap}
              disabled={!isCameraReady || isLoading || Boolean(cameraError)}
              leftIcon={<Camera size={16} strokeWidth={2} />}
              className="w-full sm:w-auto"
            >
              Bidik &amp; Simpan Foto
            </Button>
          ) : (
            <Button
              variant="primary"
              size="md"
              onClick={() => fileInputRef.current?.click()}
              leftIcon={<Upload size={16} strokeWidth={1.75} />}
              className="w-full sm:w-auto"
            >
              Pilih Berkas Foto
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
