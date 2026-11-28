/**
 * src/lib/api.js
 * PharmaShield — Complete API Integration Client.
 *
 * Includes:
 * - Authentication (Register, Login, Me, Update Profile, Forgot Password, Reset Password)
 * - Single-Packaging AI Drug Safety Scanner (/api/scan-medicine)
 * - History and Dashboard Aggregate Stats
 */

const getBaseUrl = () => {
  if (process.env.NEXT_PUBLIC_API_URL) {
    return process.env.NEXT_PUBLIC_API_URL.replace(/\/+$/, '');
  }
  // Fallback for Vercel deployment when env var is not set in project settings
  if (typeof window !== 'undefined' && window.location.hostname.includes('vercel.app')) {
    return 'https://profiles-shepherd-suburban-flights.trycloudflare.com';
  }
  // Local dev only
  return 'http://127.0.0.1:8000';
};

/** Human-readable error when the backend server cannot be reached */
function handleNetworkError(err, context = '') {
  if (err instanceof TypeError && err.message.toLowerCase().includes('fetch')) {
    throw new Error(
      'Tidak dapat terhubung ke server. ' +
      (context ? `(${context}) ` : '') +
      'Pastikan koneksi internet Anda aktif, atau coba lagi nanti.'
    );
  }
  throw err;
}

const BASE_URL = getBaseUrl();

export const API_BASE = `${BASE_URL}/api`;

const toList = (v) => (Array.isArray(v) ? v : v ? [String(v)] : []);

// ─── Token Session Storage ───────────────────────────────────────────────────

export function getAuthToken() {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('pharmashield_token');
}

export function setAuthToken(token) {
  if (typeof window === 'undefined') return;
  if (token) {
    localStorage.setItem('pharmashield_token', token);
  } else {
    localStorage.removeItem('pharmashield_token');
  }
}

export function getStoredUser() {
  if (typeof window === 'undefined') return null;
  const raw = localStorage.getItem('pharmashield_user');
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function setStoredUser(user) {
  if (typeof window === 'undefined') return;
  if (user) {
    localStorage.setItem('pharmashield_user', JSON.stringify(user));
  } else {
    localStorage.removeItem('pharmashield_user');
  }
}

export function clearAuthSession() {
  setAuthToken(null);
  setStoredUser(null);
}

function getAuthHeaders() {
  const token = getAuthToken();
  const headers = {};
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  return headers;
}

// ─── Normalizer ─────────────────────────────────────────────────────────────

export function normalizeResult(raw = {}) {
  const d = raw.data ?? raw;

  const id = d.scan_id ?? d.id ?? `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
  const name = d.name ?? d.medicine_name ?? d.nama_obat ?? null;

  const expiryDate = d.expiry_date ?? d.expired_date ?? null;
  const mfgDate = d.mfg_date ?? null;

  // Status mapping: green | yellow | red | gray
  const rawStatus = String(d.status ?? d.safety_status ?? '').toLowerCase();
  let status = 'yellow';
  if (['green', 'yellow', 'red', 'gray'].includes(rawStatus)) {
    status = rawStatus;
  } else if (rawStatus === 'hijau' || rawStatus === 'aman') {
    status = 'green';
  } else if (rawStatus === 'merah' || rawStatus === 'bahaya') {
    status = 'red';
  }

  const identified = d.identified ?? Boolean(name && name !== 'Kemasan Tidak Teridentifikasi');

  return {
    id,
    scan_id: id,
    identified: Boolean(identified),
    name: name || (identified ? 'Obat Terdeteksi' : 'Kemasan Tidak Teridentifikasi'),
    medicineName: name || 'Kemasan Tidak Teridentifikasi',
    genericName: d.generic_name ?? name ?? 'Tidak terdata',
    brandNames: toList(d.brand_names ?? d.aliases),
    category: d.category ?? 'Pengobatan Umum',
    bpomClass: d.bpom_class ?? 'Pemeriksaan Fisik Diperlukan',
    dosageStrength: d.dosage_strength ?? 'Lihat label kemasan',
    dosageForm: d.dosage_form ?? 'Sediaan obat',
    purpose: d.function ?? d.purpose ?? d.fungsi ?? '',
    ingredients: toList(d.ingredients ?? d.kandungan),
    usage: d.usage ?? d.dosage ?? d.aturan_penggunaan ?? '',
    sideEffects: toList(d.side_effects ?? d.efek_samping),
    warnings: toList(d.warnings ?? d.warning ?? d.peringatan),
    contraindications: toList(d.contraindications),
    storageInfo: d.storage_info ?? 'Simpan pada tempat kering dan sejuk di bawah 30°C.',
    bpomRegistration: d.bpom_registration ?? '',
    bpomStatus: d.bpom_status ?? 'Pemeriksaan Fisik Diperlukan',
    dataSource: d.data_source ?? 'Ekstraksi OCR & Basis Data Obat ID',
    dataUpdatedAt: d.data_updated_at ?? 'Terbaru',
    disclaimer: d.disclaimer ?? 'Informasi ini bersifat edukasi dan bukan pengganti konsultasi dengan dokter atau apoteker.',
    expiryDate,
    mfgDate,
    status,
    statusId: d.status_id ?? (status === 'green' ? 'Aman' : status === 'yellow' ? 'Peringatan' : status === 'gray' ? 'Perlu Verifikasi' : 'Bahaya'),
    statusEmoji: '',
    readabilityStatus: d.readability_status ?? 'valid',
    readabilityLabel: d.readability_label ?? 'Label Terbaca',
    isSafeToConsume: Boolean(d.is_safe_to_consume),
    riskLevel: d.risk_level ?? 'Sedang',
    shelfLifeNote: d.shelf_life_note ?? '',
    recommendation: d.recommendation ?? '',
    confidencePercentage: d.confidence_percentage ?? Math.round((d.overall_confidence || 0) * 100),
    ocrConfidence: d.ocr_confidence ?? 0,
    matchConfidence: d.match_confidence ?? 0,
    overallConfidence: d.overall_confidence ?? 0,
    clinicalAssessment: d.clinical_assessment ?? null,
    notes: d.notes ?? [],
    scannedAt: d.scanned_at ?? new Date().toISOString(),
    scannedAtFormatted: d.scanned_at_formatted ?? '',
    rawText: d.raw_text ?? '',
  };
}


// ─── Authentication API Calls ────────────────────────────────────────────────

export async function registerUser({ fullName, email, password }) {
  let res;
  try {
    res = await fetch(`${API_BASE}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        full_name: fullName,
        email,
        password,
        accept_terms: true,
      }),
    });
  } catch (err) {
    handleNetworkError(err, 'register');
  }

  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.detail || data.message || 'Pendaftaran gagal.');
  }

  if (data.user?.token) {
    setAuthToken(data.user.token);
    setStoredUser(data.user);
  }
  return data.user;
}

export async function loginUser({ email, password }) {
  let res;
  try {
    res = await fetch(`${API_BASE}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
  } catch (err) {
    handleNetworkError(err, 'login');
  }

  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.detail || data.message || 'Login gagal.');
  }

  if (data.user?.token) {
    setAuthToken(data.user.token);
    setStoredUser(data.user);
  }
  return data.user;
}

export async function fetchCurrentUser() {
  const token = getAuthToken();
  if (!token) return null;

  try {
    const res = await fetch(`${API_BASE}/auth/me`, {
      headers: getAuthHeaders(),
      cache: 'no-store',
    });
    if (!res.ok) {
      if (res.status === 401) clearAuthSession();
      return null;
    }
    const user = await res.json();
    setStoredUser(user);
    return user;
  } catch {
    return getStoredUser();
  }
}

export async function updateMedicalProfile(profileData) {
  const res = await fetch(`${API_BASE}/auth/profile`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      ...getAuthHeaders(),
    },
    body: JSON.stringify(profileData),
  });

  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.detail || data.message || 'Gagal memperbarui profil medis.');
  }

  // Update stored user cached profile
  const cur = getStoredUser();
  if (cur) {
    cur.medical_profile = data.medical_profile;
    setStoredUser(cur);
  }
  return data.medical_profile;
}

export async function requestPasswordReset(email) {
  try {
    const res = await fetch(`${API_BASE}/auth/forgot-password`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email }),
    });
    return await res.json();
  } catch (err) {
    handleNetworkError(err, 'forgot-password');
  }
}

export async function confirmPasswordReset(resetToken, newPassword) {
  const res = await fetch(`${API_BASE}/auth/reset-password`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ reset_token: resetToken, new_password: newPassword }),
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.detail || data.message || 'Gagal mengatur ulang kata sandi.');
  }
  return data;
}

// ─── Single-Packaging Image Scanner API Call ────────────────────────────────

export async function scanMedicineImage(imageBlob, patientProfile = null) {
  if (!imageBlob) throw new Error('Silakan pilih 1 foto kemasan obat.');

  const formData = new FormData();
  formData.append('file', imageBlob, 'scan_packaging.jpg');

  if (patientProfile) {
    formData.append('patient_profile_json', JSON.stringify(patientProfile));
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 60000); // 60s timeout for AI processing

  let response;
  try {
    response = await fetch(`${API_BASE}/scan-medicine`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: formData,
      signal: controller.signal,
    });
  } catch (netErr) {
    clearTimeout(timer);
    if (netErr.name === 'AbortError') throw new Error('Pemindaian timeout — AI membutuhkan waktu terlalu lama. Coba lagi.');
    throw new Error(`Tidak dapat terhubung ke server backend di ${API_BASE}. Pastikan server aktif.`);
  }
  clearTimeout(timer);

  if (!response.ok) {
    let errText = 'Terjadi kesalahan saat memproses pemindaian.';
    try {
      const errJson = await response.json();
      errText = errJson.detail || errJson.message || errText;
    } catch {
      errText = await response.text().catch(() => errText);
    }
    throw new Error(`Server Error (${response.status}): ${errText}`);
  }

  const data = await response.json();
  return normalizeResult(data);
}

// Compatibility alias taking single or array input
export async function scanMedicineImages(images = [], patientProfile = null) {
  const targetBlob = Array.isArray(images) ? images[0] : images;
  return scanMedicineImage(targetBlob, patientProfile);
}

export async function searchMedicines(query = '') {
  try {
    const res = await fetch(`${API_BASE}/medicines?q=${encodeURIComponent(query)}`, {
      headers: getAuthHeaders(),
      cache: 'no-store',
    });
    if (!res.ok) return { total: 0, medicines: [] };
    return await res.json();
  } catch {
    return { total: 0, medicines: [] };
  }
}

export async function checkDrugInteractions(drugs = []) {
  let res;
  try {
    res = await fetch(`${API_BASE}/interactions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...getAuthHeaders(),
      },
      body: JSON.stringify({ drugs }),
    });
  } catch (err) {
    handleNetworkError(err, 'interactions');
  }

  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.detail || data.message || 'Gagal memeriksa interaksi obat.');
  }
  return data;
}


// ─── History & Stats ────────────────────────────────────────────────────────

export async function fetchHistory() {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
  let response;
  try {
    response = await fetch(`${API_BASE}/history`, {
      headers: getAuthHeaders(),
      cache: 'no-store',
      signal: controller.signal,
    });
  } catch (netErr) {
    clearTimeout(timer);
    if (netErr.name === 'AbortError') throw new Error('Request timeout — server tidak merespons dalam 8 detik.');
    throw new Error(`Gagal memuat riwayat: ${netErr.message}`);
  }
  clearTimeout(timer);

  if (!response.ok) {
    throw new Error(`Gagal memuat riwayat: HTTP ${response.status}`);
  }

  const data = await response.json();
  const rawList = Array.isArray(data) ? data : data.items ?? [];
  const items = rawList.map(normalizeResult);

  return {
    total: data.total ?? items.length,
    safe: data.safe ?? items.filter((i) => i.status === 'green').length,
    warning: data.warning ?? items.filter((i) => i.status === 'yellow').length,
    danger: data.danger ?? items.filter((i) => i.status === 'red' || i.status === 'gray').length,
    items,
  };
}

export async function fetchStats() {
  try {
    const res = await fetch(`${API_BASE}/stats`, { headers: getAuthHeaders(), cache: 'no-store' });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

export async function deleteHistoryItem(scanId) {
  try {
    const res = await fetch(`${API_BASE}/history/${encodeURIComponent(scanId)}`, {
      method: 'DELETE',
      headers: getAuthHeaders(),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function clearAllHistory() {
  try {
    const res = await fetch(`${API_BASE}/history`, {
      method: 'DELETE',
      headers: getAuthHeaders(),
    });
    return res.ok;
  } catch {
    return false;
  }
}

// ─── Generic safe-fetch wrapper ─────────────────────────────────────────────
// Wraps fetch with network-error handling so every API call gets a human-readable
// Indonesian error instead of the raw "Failed to fetch" TypeError.

async function safeFetch(url, options = {}) {
  try {
    return await fetch(url, options);
  } catch (err) {
    if (err instanceof TypeError && err.message.toLowerCase().includes('fetch')) {
      throw new Error(
        'Server backend tidak dapat dijangkau. ' +
        'Pastikan server lokal sedang berjalan atau hubungi administrator sistem.'
      );
    }
    throw err;
  }
}

// ─── Backend Health Check ─────────────────────────────────────────────────────
export async function checkBackendHealth() {
  try {
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), 5000);
    const res = await fetch(`${BASE_URL}/api/health`, { signal: ctrl.signal });
    clearTimeout(t);
    if (!res.ok) return { ok: false, status: res.status, url: BASE_URL };
    const data = await res.json();
    return { ok: true, ...data, url: BASE_URL };
  } catch {
    return { ok: false, url: BASE_URL };
  }
}

// ─── WhatsApp Reminders API ──────────────────────────────────────────────────

export async function createReminderPatient(data) {
  const res = await safeFetch(`${API_BASE}/reminders/patients`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Gagal mendaftarkan pasien');
  return await res.json();
}

export async function fetchReminderPatients() {
  const res = await safeFetch(`${API_BASE}/reminders/patients`, {
    headers: getAuthHeaders(),
    cache: 'no-store',
  });
  if (!res.ok) throw new Error('Gagal memuat data pasien');
  return await res.json();
}

export async function createReminderMedication(data) {
  const res = await safeFetch(`${API_BASE}/reminders/medications`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.detail || 'Gagal menambahkan jadwal obat');
  }
  return await res.json();
}

export async function fetchReminderMedications(patientId = null) {
  const url = patientId
    ? `${API_BASE}/reminders/medications?patient_id=${encodeURIComponent(patientId)}`
    : `${API_BASE}/reminders/medications`;
  const res = await safeFetch(url, { headers: getAuthHeaders(), cache: 'no-store' });
  if (!res.ok) throw new Error('Gagal memuat jadwal obat');
  return await res.json();
}

export async function fetchReminderLogs(patientId = null) {
  const url = patientId
    ? `${API_BASE}/reminders/logs?patient_id=${encodeURIComponent(patientId)}`
    : `${API_BASE}/reminders/logs`;
  const res = await safeFetch(url, { headers: getAuthHeaders(), cache: 'no-store' });
  if (!res.ok) throw new Error('Gagal memuat log pengingat');
  return await res.json();
}

export async function simulateReminderTick() {
  const res = await safeFetch(`${API_BASE}/reminders/simulate-tick`, {
    method: 'POST',
    headers: getAuthHeaders(),
  });
  return await res.json();
}

export async function simulateButtonInteraction(buttonId) {
  const res = await safeFetch(`${API_BASE}/reminders/simulate-interaction`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
    body: JSON.stringify({ button_id: buttonId }),
  });
  return await res.json();
}

export async function testSendWhatsApp(phone, text) {
  const url = `${API_BASE}/reminders/test-send?phone=${encodeURIComponent(phone)}&text=${encodeURIComponent(text)}`;
  const res = await safeFetch(url, {
    method: 'POST',
    headers: getAuthHeaders(),
  });
  return await res.json();
}

export async function deleteReminderPatient(patientId) {
  try {
    const res = await safeFetch(`${API_BASE}/reminders/patients/${encodeURIComponent(patientId)}`, {
      method: 'DELETE',
      headers: getAuthHeaders(),
    });
    return res.ok;
  } catch { return false; }
}

export async function deleteReminderMedication(medicationId) {
  try {
    const res = await safeFetch(`${API_BASE}/reminders/medications/${encodeURIComponent(medicationId)}`, {
      method: 'DELETE',
      headers: getAuthHeaders(),
    });
    return res.ok;
  } catch { return false; }
}

export async function deleteReminderLog(logId) {
  try {
    const res = await safeFetch(`${API_BASE}/reminders/logs/${encodeURIComponent(logId)}`, {
      method: 'DELETE',
      headers: getAuthHeaders(),
    });
    return res.ok;
  } catch { return false; }
}

export async function clearAllRemindersData() {
  try {
    const res = await safeFetch(`${API_BASE}/reminders/clear-all`, {
      method: 'DELETE',
      headers: getAuthHeaders(),
    });
    return res.ok;
  } catch { return false; }
}

export async function fetchGatewayStatus() {
  try {
    const res = await safeFetch(`${API_BASE}/reminders/gateway-status`, {
      headers: getAuthHeaders(),
      cache: 'no-store',
    });
    return await res.json();
  } catch { return { error: 'Server tidak dapat dijangkau' }; }
}

export async function updateGatewayCredentials(data) {
  const res = await safeFetch(`${API_BASE}/reminders/update-gateway`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
    body: JSON.stringify(data),
  });
  return await res.json();
}

export async function triggerDueReminder(logId) {
  const res = await safeFetch(`${API_BASE}/reminders/trigger-due/${encodeURIComponent(logId)}`, {
    method: 'POST',
    headers: getAuthHeaders(),
  });
  return await res.json();
}

export async function fetchActivityLogs() {
  try {
    const res = await safeFetch(`${API_BASE}/reminders/activity-logs?limit=30`, {
      headers: getAuthHeaders(),
      cache: 'no-store',
    });
    return await res.json();
  } catch { return []; }
}

export async function sendWelcomeNotification(data) {
  const res = await safeFetch(`${API_BASE}/reminders/send-welcome`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
    body: JSON.stringify(data),
  });
  return await res.json();
}

export async function scanWhatsAppQRCode(file) {
  const formData = new FormData();
  formData.append('file', file);
  const res = await safeFetch(`${API_BASE}/reminders/scan-qr-contact`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: formData,
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.detail || 'Gagal memindai Kode QR WhatsApp.');
  }
  return await res.json();
}

export async function triggerReminderStage(logId, stage = 'STAGE_3_DUE_0M') {
  const res = await fetch(`${API_BASE}/reminders/trigger-stage/${encodeURIComponent(logId)}?stage=${encodeURIComponent(stage)}`, {
    method: 'POST',
    headers: getAuthHeaders(),
  });
  return await res.json();
}